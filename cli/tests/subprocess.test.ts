import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer, type Server } from 'node:http';
import { mkdtempSync, rmSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AddressInfo } from 'node:net';

const CLI_ROOT = resolve(fileURLToPath(import.meta.url), '..', '..');
const CLI_ENTRY = join(CLI_ROOT, 'src', 'cli.ts');
const SESSION_TOKEN = 'uh_cli_subprocessSessionToken1234567890';

let server: Server;
let origin = '';
let mcpUrl = '';
let tmpRoot = '';
const revokeCalls: string[] = [];
let rejectSession = false;

function toolResult(data: unknown, isError = false) {
  return { content: [{ type: 'text', text: JSON.stringify(data) }], ...(isError ? { isError: true } : {}) };
}

function startMockServer(): Promise<string> {
  server = createServer((req, res) => {
    let raw = '';
    req.on('data', (c) => { raw += String(c); });
    req.on('end', () => {
      const send = (status: number, body: unknown) => {
        res.writeHead(status, { 'content-type': 'application/json' });
        res.end(JSON.stringify(body));
      };
      const url = req.url || '';
      const auth = String(req.headers.authorization || '');
      const token = auth.replace(/^Bearer /, '');

      if (req.method === 'POST' && (url === '/mcp' || url === '/api/mcp')) {
        const msg = raw ? JSON.parse(raw) : {};
        const bearer = token;
        const liveOk = bearer.startsWith('uh_live_') && bearer !== 'uh_live_invalid0001';
        const sessOk = bearer === SESSION_TOKEN && !rejectSession;
        if (!liveOk && !sessOk) {
          return send(200, { jsonrpc: '2.0', id: msg.id ?? 1, error: { code: -32001, message: 'Unauthorized or revoked credential' } });
        }
        if (msg.method === 'tools/list') {
          return send(200, { jsonrpc: '2.0', id: msg.id, result: { tools: [{ name: 'search_components' }, { name: 'get_component_code' }, { name: 'get_template_source' }] } });
        }
        if (msg.method === 'tools/call') {
          const name = msg.params?.name;
          if (name === 'get_component_code') {
            return send(200, { jsonrpc: '2.0', id: msg.id, result: toolResult({ name: 'NeonButton', code: 'export const NeonButton = () => null;', dependencies: ['motion', 'lucide-react'] }) });
          }
          if (name === 'get_template_source') {
            return send(200, { jsonrpc: '2.0', id: msg.id, result: toolResult({ title: 'SaaS Template', source: 'export default function Page() { return null; }', dependencies: ['next'] }) });
          }
          return send(200, { jsonrpc: '2.0', id: msg.id, result: toolResult({ results: [] }) });
        }
        return send(200, { jsonrpc: '2.0', id: msg?.id ?? 1, result: {} });
      }

      if (url.startsWith('/api/cli/auth/me')) {
        if (token !== SESSION_TOKEN || rejectSession) return send(401, { error: 'session_revoked', message: 'Session revoked' });
        return send(200, { user: { uid: 'u1', email: 'sub@example.com', name: 'Sub User' }, tier: 'PRO', authType: 'cli_session', scopes: ['components:read'], session: null, key: null });
      }
      if (url.startsWith('/api/cli/auth/usage')) {
        if (token !== SESSION_TOKEN || rejectSession) return send(401, { error: 'session_revoked', message: 'Session revoked' });
        return send(200, { user: { uid: 'u1', email: 'sub@example.com', name: 'Sub User' }, plan: { tier: 'PRO' }, limits: { dailyLimit: 5000, unlimited: false, window: 'day', resetAt: 1, source: 'db' }, usage: { today: 3, remaining: 4997, window: 'day', resetAt: 1, source: 'db' }, permissions: { authType: 'cli_session', scopes: ['components:read'] } });
      }
      if (url.startsWith('/api/cli/auth/revoke') && req.method === 'POST') {
        revokeCalls.push(token);
        return send(200, { ok: true, revoked: true });
      }
      send(404, { error: 'not_found' });
    });
  });
  return new Promise((resolvePromise) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address() as AddressInfo;
      origin = `http://127.0.0.1:${addr.port}`;
      mcpUrl = `${origin}/mcp`;
      resolvePromise(origin);
    });
  });
}
function cleanEnv(configDir: string, extra: Record<string, string | undefined> = {}): NodeJS.ProcessEnv {
  const env: NodeJS.ProcessEnv = { ...process.env };
  for (const k of Object.keys(env)) {
    if (k.startsWith('UI_HUB_') || k === 'CI') delete env[k];
  }
  env.HOME = join(tmpRoot, 'home');
  env.USERPROFILE = join(tmpRoot, 'home');
  env.APPDATA = join(tmpRoot, 'appdata');
  env.XDG_CONFIG_HOME = join(tmpRoot, 'xdg');
  env.UI_HUB_CONFIG_DIR = configDir;
  env.UI_HUB_HOME = join(tmpRoot, 'home');
  env.UI_HUB_SKIP_CLAUDE_CODE = '1';
  env.UI_HUB_NO_AUTO_LOGIN = '1';
  env.UI_HUB_DISABLE_OS_KEYSTORE = '1';
  for (const [k, v] of Object.entries(extra)) {
    if (v === undefined) delete env[k];
    else env[k] = v;
  }
  return env;
}

interface SpawnOut { code: number | null; stdout: string; stderr: string }

function runSub(args: string[], configDir: string, extraEnv: Record<string, string | undefined> = {}, cwd = CLI_ROOT): Promise<SpawnOut> {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(process.execPath, ['--import', 'tsx', CLI_ENTRY, ...args], {
      cwd,
      env: cleanEnv(configDir, extraEnv),
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (d) => { stdout += String(d); });
    child.stderr.on('data', (d) => { stderr += String(d); });
    child.on('error', rejectPromise);
    child.on('close', (code) => resolvePromise({ code, stdout, stderr }));
  });
}

before(async () => {
  tmpRoot = mkdtempSync(join(tmpdir(), 'uihub-sub-test-'));
  await startMockServer();
});

after(async () => {
  await new Promise<void>((r) => server.close(() => r()));
  rmSync(tmpRoot, { recursive: true, force: true });
});

test('subprocess help variants exit 0, are ASCII-only, and include all commands', async () => {
  const cfg = join(tmpRoot, 'cfg-help');
  for (const args of [['help'], ['help', '--all'], ['help', 'login'], ['help', 'doctor'], ['login', '--help'], ['mcp', '--help']]) {
    const r = await runSub(args, cfg);
    assert.equal(r.code, 0, `${args.join(' ')} stderr=${r.stderr}`);
    assert.match(r.stdout, /^[\x00-\x7F]*$/);
    assert.equal(r.stderr, '');
  }
  const h = await runSub(['help'], cfg);
  for (const cmd of ['login', 'logout', 'whoami', 'usage', 'doctor', 'search', 'use', 'mcp', 'init']) {
    assert.ok(h.stdout.includes(cmd), `help lists ${cmd}`);
  }
});

test('subprocess unknown command: --json emits single pure JSON error on stdout (exit 2); human uses stderr', async () => {
  const cfg = join(tmpRoot, 'cfg-err');
  const j = await runSub(['nonexistent-cmd', '--json'], cfg);
  assert.equal(j.code, 2);
  const parsed = JSON.parse(j.stdout);
  assert.equal(parsed.error, 'USAGE_ERROR');
  assert.equal(typeof parsed.message, 'string');
  assert.deepEqual(Object.keys(parsed).sort(), ['error', 'message']);

  const human = await runSub(['nonexistent-cmd'], cfg);
  assert.equal(human.code, 2);
  assert.equal(human.stdout, '');
  assert.ok(human.stderr.includes('error:'));
  assert.ok(human.stderr.includes('Run "ui-hub help" for usage.'));
});

test('subprocess signed-out protected command in non-TTY exits 3 with JSON envelope and never opens browser', async () => {
  const cfg = join(tmpRoot, 'cfg-signedout');
  const r = await runSub(['search', 'button', '--json'], cfg);
  assert.equal(r.code, 3);
  assert.equal(JSON.parse(r.stdout).error, 'AUTH_ERROR');
  assert.equal(r.stderr.includes('Opening your browser'), false);
});
test('end-to-end against localhost mock: login --key -> whoami -> usage -> mcp init -> safe writes -> logout', async () => {
  const cfg = join(tmpRoot, 'cfg-e2e');
  const work = join(tmpRoot, 'work-e2e');
  const endpointFlag = ['--endpoint', mcpUrl, '--auth-url', origin + '/api/cli/auth'];

  // 1. Signed-out / invalid credential never auto-logs in (non-TTY subprocess)
  const badKey = await runSub(['login', '--key', 'uh_live_invalid0001', ...endpointFlag, '--json'], cfg);
  assert.equal(badKey.code, 3);
  assert.equal(JSON.parse(badKey.stdout).error, 'AUTH_ERROR');

  // 2. login --key validates via listTools and saves to 0600 fallback store
  const loginRes = await runSub(['login', '--key', SESSION_TOKEN, ...endpointFlag, '--json'], cfg);
  assert.equal(loginRes.code, 0, `login stderr=${loginRes.stderr} stdout=${loginRes.stdout}`);
  const loginJson = JSON.parse(loginRes.stdout);
  assert.equal(loginJson.ok, true);
  assert.equal(loginRes.stdout.includes(SESSION_TOKEN), false);

  // 3. whoami --json works without passing --key (loaded from store)
  const who = await runSub(['whoami', ...endpointFlag, '--json'], cfg);
  assert.equal(who.code, 0, `whoami stderr=${who.stderr}`);
  assert.equal(JSON.parse(who.stdout).user.email, 'sub@example.com');
  assert.equal(who.stdout.includes(SESSION_TOKEN), false);

  // 4. usage --json
  const us = await runSub(['usage', ...endpointFlag, '--json'], cfg);
  assert.equal(us.code, 0);
  assert.equal(JSON.parse(us.stdout).usage.today, 3);

  // 5. mcp init never leaks uh_cli_ session token
  const mcpJ = await runSub(['mcp', 'init', '--print', ...endpointFlag, '--json'], cfg);
  assert.equal(mcpJ.code, 0);
  assert.equal(mcpJ.stdout.includes(SESSION_TOKEN), false);
  assert.equal(mcpJ.stdout.includes('uh_cli_'), false);
  assert.equal(JSON.parse(mcpJ.stdout).key, 'YOUR_UI_HUB_API_KEY');

  // 5b. direct-connect mode writes real config without leaking the session token
  const mcpConnect = await runSub(['mcp', 'init', '--all', ...endpointFlag, '--json'], cfg);
  assert.equal(mcpConnect.code, 0, `mcp connect stderr=${mcpConnect.stderr}`);
  assert.equal(mcpConnect.stdout.includes(SESSION_TOKEN), false);
  const connectJson = JSON.parse(mcpConnect.stdout);
  assert.equal(connectJson.connected, true);
  assert.equal(connectJson.authType, 'cli_session');
  assert.ok(Array.isArray(connectJson.updated) && connectJson.updated.length > 0);

  // 6. code -o refuses overwrite in non-TTY without --force; --dry-run and --force succeed; stdout is pure JSON
  const outFile = join(work, 'NeonButton.tsx');
  const firstWrite = await runSub(['code', 'neon-button', '-o', outFile, ...endpointFlag, '--json'], cfg);
  assert.equal(firstWrite.code, 0, `code -o stderr=${firstWrite.stderr}`);
  assert.equal(JSON.parse(firstWrite.stdout).written, true);
  assert.ok(firstWrite.stderr.includes('Planned file change:'));

  const refuse = await runSub(['code', 'neon-button', '-o', outFile, ...endpointFlag, '--json'], cfg);
  assert.equal(refuse.code, 1);
  assert.equal(JSON.parse(refuse.stdout).error, 'FILE_EXISTS');

  writeFileSync(outFile, 'USER_EDITED', 'utf8');
  const dry = await runSub(['code', 'neon-button', '-o', outFile, ...endpointFlag, '--dry-run', '--json'], cfg);
  assert.equal(dry.code, 0);
  assert.equal(JSON.parse(dry.stdout).dryRun, true);
  assert.equal(readFileSync(outFile, 'utf8'), 'USER_EDITED');

  const forced = await runSub(['code', 'neon-button', '-o', outFile, '--force', ...endpointFlag, '--json'], cfg);
  assert.equal(forced.code, 0);
  assert.equal(JSON.parse(forced.stdout).written, true);
  assert.ok(readFileSync(outFile, 'utf8').includes('NeonButton'));
});
test('template source -o safe write + use --json + logout revokes session on server and locally', async () => {
  const cfg = join(tmpRoot, 'cfg-e2e-2');
  const work = join(tmpRoot, 'work-e2e-2');
  const endpointFlag = ['--endpoint', mcpUrl, '--auth-url', origin + '/api/cli/auth'];

  const loginRes = await runSub(['login', '--key', SESSION_TOKEN, ...endpointFlag, '--json'], cfg);
  assert.equal(loginRes.code, 0);

  const tplOut = join(work, 'page.tsx');
  const tpl1 = await runSub(['template', 'source', 'tpl-saas', '-o', tplOut, ...endpointFlag, '--json'], cfg);
  assert.equal(tpl1.code, 0, `template source stderr=${tpl1.stderr}`);
  assert.equal(JSON.parse(tpl1.stdout).written, true);
  assert.ok(existsSync(tplOut));

  const tplRefuse = await runSub(['template', 'source', 'tpl-saas', '-o', tplOut, ...endpointFlag, '--json'], cfg);
  assert.equal(tplRefuse.code, 1);
  assert.equal(JSON.parse(tplRefuse.stdout).error, 'FILE_EXISTS');

  const useDir = join(work, 'components');
  const useRes = await runSub(['use', 'neon-button', useDir, ...endpointFlag, '--json'], cfg);
  assert.equal(useRes.code, 0, `use stderr=${useRes.stderr}`);
  assert.equal(JSON.parse(useRes.stdout).written, true);

  // Logout revokes session on server and removes local credential
  revokeCalls.length = 0;
  const outRes = await runSub(['logout', ...endpointFlag, '--json'], cfg);
  assert.equal(outRes.code, 0);
  const outJson = JSON.parse(outRes.stdout);
  assert.equal(outJson.revokedSessions, 1);
  assert.deepEqual(revokeCalls, [SESSION_TOKEN]);

  const afterOut = await runSub(['whoami', ...endpointFlag, '--json'], cfg);
  assert.equal(afterOut.code, 3, 'signed-out whoami fails with exit 3 after logout');

  // CI=1 with UI_HUB_NO_AUTO_LOGIN unset still refuses interactive auto-login
  const ciRes = await runSub(['whoami', ...endpointFlag, '--json'], cfg, { CI: '1', UI_HUB_NO_AUTO_LOGIN: undefined });
  assert.equal(ciRes.code, 3);
  assert.equal(ciRes.stderr.includes('Opening your browser'), false);
});