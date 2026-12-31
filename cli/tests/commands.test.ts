import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runCli } from '../src/cli.js';
import { McpClient } from '../src/mcp.js';
import { CliError } from '../src/errors.js';
import { whoami } from '../src/commands/whoami.js';
import { usageCommand } from '../src/commands/usage.js';
import { doctor } from '../src/commands/doctor.js';
import { logout } from '../src/commands/config.js';
import { mcp } from '../src/commands/mcp-cmd.js';
import { EDITOR_CHOICES } from '../src/commands/mcpPrompts.js';
import { toEditorTargetId } from '../src/commands/mcpSetup.js';
import { login } from '../src/commands/login.js';
import { loadCredential, saveCredential } from '../src/auth/storage.js';
import { userConfigPath } from '../src/config.js';

const ENDPOINT = 'https://www.uihub.codes/api/mcp';
const AUTH_BASE = 'https://www.uihub.codes/api/cli/auth';

function jsonRes(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
}

async function withEnv<T>(fn: () => Promise<T>): Promise<T> {
  const keys = ['UI_HUB_CONFIG_DIR', 'UI_HUB_HOME', 'APPDATA', 'UI_HUB_SKIP_CLAUDE_CODE', 'UI_HUB_DISABLE_OS_KEYSTORE', 'UI_HUB_NO_AUTO_LOGIN', 'UI_HUB_API_KEY', 'UI_HUB_ENDPOINT', 'UI_HUB_AUTH_URL'];
  const prev: Record<string, string | undefined> = {};
  for (const k of keys) prev[k] = process.env[k];
  const tmp = mkdtempSync(join(tmpdir(), 'uihub-cmd-test-'));
  process.env.UI_HUB_CONFIG_DIR = tmp;
  process.env.UI_HUB_HOME = tmp;
  process.env.APPDATA = tmp;
  process.env.UI_HUB_SKIP_CLAUDE_CODE = '1';
  process.env.UI_HUB_DISABLE_OS_KEYSTORE = '1';
  process.env.UI_HUB_NO_AUTO_LOGIN = '1';
  delete process.env.UI_HUB_API_KEY;
  delete process.env.UI_HUB_ENDPOINT;
  delete process.env.UI_HUB_AUTH_URL;
  const prevExit = process.exitCode;
  try {
    return await fn();
  } finally {
    process.exitCode = prevExit;
    for (const k of keys) {
      if (prev[k] === undefined) delete process.env[k];
      else process.env[k] = prev[k]!;
    }
    rmSync(tmp, { recursive: true, force: true });
  }
}

async function capture(fn: () => Promise<void>): Promise<{ stdout: string; stderr: string }> {
  const origOut = process.stdout.write;
  const origErr = process.stderr.write;
  let stdout = '';
  let stderr = '';
  // Ignore Node's test-runner IPC Uint8Array frames on stdout/stderr; only capture string writes.
  (process.stdout as any).write = (chunk: any) => { if (typeof chunk === 'string') stdout += chunk; return true; };
  (process.stderr as any).write = (chunk: any) => { if (typeof chunk === 'string') stderr += chunk; return true; };
  try {
    await fn();
    return { stdout, stderr };
  } finally {
    process.stdout.write = origOut;
    process.stderr.write = origErr;
  }
}

function ctxFor(token?: string, json = true, client?: McpClient) {
  return {
    client: client ?? new McpClient(ENDPOINT, token),
    json,
    endpoint: ENDPOINT,
    apiKey: token,
    authBase: AUTH_BASE,
    credentialSource: token ? 'store' : 'none',
  };
}
const ME_BODY = {
  user: { uid: 'user-1', email: 'u1@example.com', name: 'User One' },
  tier: 'PRO',
  authType: 'cli_session',
  scopes: ['components:read', 'code:read'],
  session: { id: 'sess-1', createdAt: 1, lastUsedAt: 2, expiresAt: Date.now() + 100000, deviceName: 'PC', scopes: ['components:read'] },
  key: null,
};

const USAGE_BODY = {
  user: { uid: 'user-1', email: 'u1@example.com', name: 'User One' },
  plan: { tier: 'PRO' },
  limits: { dailyLimit: 10000, unlimited: false, window: 'day', resetAt: 12345, source: 'memory' },
  usage: { today: 12, remaining: 9988, window: 'day', resetAt: 12345, source: 'memory' },
  permissions: { authType: 'cli_session', scopes: ['components:read'] },
};

test('whoami prints account and --json without leaking the raw session token', async () => {
  await withEnv(async () => {
    const token = 'uh_cli_whoamiSecretToken1234567890';
    const origFetch = globalThis.fetch;
    globalThis.fetch = (async (url: any, init: any) => {
      const u = String(url);
      if (u.endsWith('/api/cli/auth/me')) {
        assert.equal(init.headers.Authorization, `Bearer ${token}`);
        return jsonRes(200, ME_BODY);
      }
      if (u.endsWith('/api/mcp')) {
        return jsonRes(200, { jsonrpc: '2.0', id: 1, result: { tools: [{ name: 'search_components' }, { name: 'get_component' }] } });
      }
      throw new Error('unexpected URL ' + u);
    }) as typeof fetch;
    try {
      const h = await capture(() => whoami.run(ctxFor(token, false), { pos: [], flags: {} }));
      assert.ok(h.stdout.includes('u1@example.com'));
      assert.ok(h.stdout.includes('PRO'));
      assert.equal(h.stdout.includes(token), false);
      assert.ok(h.stdout.includes('7890'), 'shows last 4 chars of token');

      const j = await capture(() => whoami.run(ctxFor(token, true), { pos: [], flags: { json: true } }));
      const parsed = JSON.parse(j.stdout);
      assert.equal(parsed.ok, true);
      assert.equal(parsed.user.email, 'u1@example.com');
      assert.equal(parsed.toolsAvailable, 2);
      assert.equal(j.stdout.includes(token), false);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

test('usage prints real plan/limits and --json, and surfaces SCOPE_INSUFFICIENT with exit 1', async () => {
  await withEnv(async () => {
    const token = 'uh_cli_usageSecretToken1234567890';
    const origFetch = globalThis.fetch;
    let scopeDenied = false;
    globalThis.fetch = (async (url: any) => {
      assert.equal(String(url), `${AUTH_BASE}/usage`);
      if (scopeDenied) return jsonRes(403, { error: 'SCOPE_INSUFFICIENT', message: 'Missing usage:read scope' });
      return jsonRes(200, USAGE_BODY);
    }) as typeof fetch;
    try {
      const h = await capture(() => usageCommand.run(ctxFor(token, false), { pos: [], flags: {} }));
      assert.ok(h.stdout.includes('u1@example.com'));
      assert.ok(h.stdout.includes('10000'));

      const j = await capture(() => usageCommand.run(ctxFor(token, true), { pos: [], flags: { json: true } }));
      assert.equal(JSON.parse(j.stdout).usage.today, 12);

      scopeDenied = true;
      let thrown: unknown;
      try {
        await capture(() => usageCommand.run(ctxFor(token, true), { pos: [], flags: { json: true } }));
      } catch (err) {
        thrown = err;
      }
      assert.ok(thrown instanceof CliError);
      assert.equal((thrown as CliError).code, 'SCOPE_INSUFFICIENT');
      assert.equal((thrown as CliError).exitCode, 1);

      let code = -1;
      const r = await capture(async () => {
        code = await runCli(['usage', '--json'], { credential: { apiKey: token, source: 'store' } });
      });
      assert.equal(code, 1);
      assert.equal(JSON.parse(r.stdout).error, 'SCOPE_INSUFFICIENT');
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});
test('doctor returns exit 0 when signed out (informational) and when credential valid, 1 on network fail, 3 on rejected credential', async () => {
  await withEnv(async () => {
    const origFetch = globalThis.fetch;
    const makeFetch = (opts: { netFail?: boolean; meStatus?: number }) => (async (url: any) => {
      if (opts.netFail) throw new Error('ECONNREFUSED');
      const u = String(url);
      if (u.endsWith('/api/cli/auth/health')) return jsonRes(200, { ok: true, status: 'ok', mongo: 'connected' });
      if (u.endsWith('/api/health')) return jsonRes(200, { status: 'ok' });
      if (u.endsWith('/api/mcp/health')) return jsonRes(200, { status: 'ok', service: 'ui-hub-mcp' });
      if (u.endsWith('/api/cli/auth/me')) {
        if (opts.meStatus === 401) return jsonRes(401, { error: 'session_revoked', message: 'Session revoked' });
        return jsonRes(200, ME_BODY);
      }
      return jsonRes(404, { error: 'not_found' });
    }) as typeof fetch;

    try {
      globalThis.fetch = makeFetch({});
      let cap = await capture(() => doctor.run(ctxFor(undefined, true), { pos: [], flags: { json: true } }));
      assert.equal(process.exitCode, 0);
      let report = JSON.parse(cap.stdout);
      assert.equal(report.ok, true);
      const authCheck = report.checks.find((c: any) => c.name === 'authentication');
      assert.equal(authCheck.ok, true);
      assert.equal(authCheck.fix, undefined);

      cap = await capture(() => doctor.run(ctxFor('uh_cli_validSession123456789', true), { pos: [], flags: { json: true } }));
      assert.equal(process.exitCode, 0);
      assert.equal(JSON.parse(cap.stdout).ok, true);

      globalThis.fetch = makeFetch({ netFail: true });
      cap = await capture(() => doctor.run(ctxFor(undefined, true), { pos: [], flags: { json: true } }));
      assert.equal(process.exitCode, 1);
      assert.equal(JSON.parse(cap.stdout).ok, false);

      globalThis.fetch = makeFetch({ meStatus: 401 });
      cap = await capture(() => doctor.run(ctxFor('uh_cli_revokedSession123456789', true), { pos: [], flags: { json: true } }));
      assert.equal(process.exitCode, 3, 'rejected credential exits 3 AUTH');
      assert.equal(JSON.parse(cap.stdout).ok, false);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

test('logout revokes uh_cli_ on server and clears store + legacy config.json key', async () => {
  await withEnv(async () => {
    const token = 'uh_cli_logoutSecretToken1234567890';
    saveCredential(token);
    writeFileSync(userConfigPath(), JSON.stringify({ endpoint: ENDPOINT, apiKey: token }), 'utf8');

    const origFetch = globalThis.fetch;
    const revokeAuth: Array<string | undefined> = [];
    globalThis.fetch = (async (url: any, init: any) => {
      assert.ok(String(url).endsWith('/api/cli/auth/revoke'));
      revokeAuth.push(init?.headers?.Authorization);
      return jsonRes(200, { ok: true, revoked: true });
    }) as typeof fetch;
    try {
      let code = -1;
      const cap = await capture(async () => {
        code = await runCli(['logout', '--json']);
      });
      assert.equal(code, 0);
      const body = JSON.parse(cap.stdout);
      assert.equal(body.ok, true);
      assert.equal(body.revokedSessions, 1);
      assert.deepEqual(revokeAuth, [`Bearer ${token}`]);
      assert.equal(loadCredential(), undefined);
      assert.equal(existsSync(userConfigPath()) ? JSON.parse(readFileSync(userConfigPath(), 'utf8')).apiKey : undefined, undefined);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});
test('logout with uh_live_ key is local-only and never calls server /revoke', async () => {
  await withEnv(async () => {
    saveCredential('uh_live_localOnlyKey123456789');
    const origFetch = globalThis.fetch;
    let fetchCalls = 0;
    globalThis.fetch = (async () => { fetchCalls += 1; return jsonRes(200, { ok: true }); }) as typeof fetch;
    try {
      const cap = await capture(() => logout.run(ctxFor(undefined, true), { pos: [], flags: { json: true } }));
      assert.equal(fetchCalls, 0);
      const body = JSON.parse(cap.stdout);
      assert.equal(body.apiKeyLocalOnly, true);
      assert.equal(body.revokedSessions, 0);
      assert.match(body.message, /uh_live_/);
      assert.equal(loadCredential(), undefined);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

test('logout still clears local credentials and exits 0 when server revocation fails', async () => {
  await withEnv(async () => {
    saveCredential('uh_cli_unreachableServerToken123456');
    const origFetch = globalThis.fetch;
    globalThis.fetch = (async () => { throw new Error('network down'); }) as typeof fetch;
    try {
      let code = -1;
      const cap = await capture(async () => {
        code = await runCli(['logout', '--json']);
      });
      assert.equal(code, 0);
      const body = JSON.parse(cap.stdout);
      assert.equal(body.ok, true);
      assert.equal(body.serverRevokeFailed, true);
      assert.equal(loadCredential(), undefined);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

test('mcp init never embeds uh_cli_ session tokens in human or --json output', async () => {
  await withEnv(async () => {
    const sessToken = 'uh_cli_sessionTokenMustNeverLeak123456';
    const fakeClient = { listTools: async () => ({ tools: [{ name: 'search_components' }] }) } as unknown as McpClient;

    const human = await capture(() => mcp.run(ctxFor(sessToken, false, fakeClient), { pos: ['init'], flags: { print: true } }));
    assert.equal(human.stdout.includes(sessToken), false);
    assert.equal(human.stdout.includes('uh_cli_'), false);
    assert.ok(human.stdout.includes('YOUR_UI_HUB_API_KEY'));

    const js = await capture(() => mcp.run(ctxFor(sessToken, true, fakeClient), { pos: ['init'], flags: { print: true, json: true } }));
    assert.equal(js.stdout.includes(sessToken), false);
    assert.equal(js.stdout.includes('uh_cli_'), false);
    const parsed = JSON.parse(js.stdout);
    assert.equal(parsed.key, 'YOUR_UI_HUB_API_KEY');
    assert.equal(parsed.cursor.mcpServers['ui-hub'].headers.Authorization, 'Bearer YOUR_UI_HUB_API_KEY');
    assert.equal(parsed.verified, true);
    assert.equal(parsed.toolCount, 1);

    // Legacy uh_live_ behavior preserved
    const live = 'uh_live_1234567890abcdefghijkl';
    const lj = await capture(() => mcp.run(ctxFor(live, true, fakeClient), { pos: ['init'], flags: { print: true, json: true } }));
    const lp = JSON.parse(lj.stdout);
    assert.equal(lp.key, live.slice(0, 12) + '...' + live.slice(-4));
    assert.equal(lp.cursor.mcpServers['ui-hub'].headers.Authorization, `Bearer ${live}`);
  });
});
test('login --key and --api-key validate via MCP listTools, save to store, clear legacy config key', async () => {
  await withEnv(async () => {
    const origFetch = globalThis.fetch;
    const seenKeys: string[] = [];
    globalThis.fetch = (async (url: any, init: any) => {
      assert.equal(String(url), ENDPOINT);
      const auth = String(init?.headers?.Authorization ?? '');
      const key = auth.replace(/^Bearer /, '');
      seenKeys.push(key);
      if (key === 'uh_live_badKey1234567890123') {
        return jsonRes(200, { jsonrpc: '2.0', id: 1, error: { code: -32001, message: 'Invalid API key' } });
      }
      return jsonRes(200, { jsonrpc: '2.0', id: 1, result: { tools: [{ name: 'search_components' }, { name: 'get_component' }] } });
    }) as typeof fetch;

    try {
      writeFileSync(userConfigPath(), JSON.stringify({ endpoint: ENDPOINT, apiKey: 'uh_live_oldLegacyKey999999' }), 'utf8');
      const goodKey = 'uh_live_newValidKey1234567890';
      const cap = await capture(() => login.run(ctxFor(undefined, true), { pos: [], flags: { key: goodKey, json: true } }));
      assert.deepEqual(seenKeys, [goodKey]);
      const body = JSON.parse(cap.stdout);
      assert.equal(body.ok, true);
      assert.equal(body.authType, 'api_key');
      assert.equal(body.toolCount, 2);
      assert.equal(cap.stdout.includes(goodKey), false, 'full key not echoed');
      assert.equal(loadCredential()?.token, goodKey);
      const cfgAfter = JSON.parse(readFileSync(userConfigPath(), 'utf8'));
      assert.equal(cfgAfter.apiKey, undefined);
      assert.equal(cfgAfter.endpoint, ENDPOINT);

      const goodKey2 = 'uh_live_secondValidKey9876543';
      await capture(() => login.run(ctxFor(undefined, true), { pos: [], flags: { 'api-key': goodKey2, json: true } }));
      assert.equal(loadCredential()?.token, goodKey2);

      await assert.rejects(
        async () => capture(() => login.run(ctxFor(undefined, true), { pos: [], flags: { key: 'uh_live_badKey1234567890123' } })),
        (err: unknown) => err instanceof CliError && err.code === 'AUTH_ERROR' && err.exitCode === 3,
      );
      assert.equal(loadCredential()?.token, goodKey2, 'failed key validation leaves existing credential untouched');
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});
test('mcp init direct-connect opens connect=1 URL and writes real editor config without echoing the token', async () => {
  await withEnv(async () => {
    const token = 'uh_cli_directConnectSecretToken9876';
    const fakeClient = { listTools: async () => ({ tools: [{ name: 'search_components' }] }) } as unknown as McpClient;
    let seenConnect = false;
    let seenPasteOnly = false;
    const ctx = {
      ...ctxFor(undefined, false, fakeClient),
      deviceFlowImpl: async (opts: any) => {
        seenConnect = opts.connectMode === true;
        seenPasteOnly = opts.pasteOnly === true;
        return {
          token,
          authType: 'cli_session',
          mcpEndpoint: ENDPOINT,
          sessionId: 'sess-direct',
          scopes: ['components:read'],
          storageBackend: 'file',
          user: { uid: 'u1', email: 'u1@example.com', name: 'User One' },
          tier: 'PRO',
          expiresIn: 2592000,
          expiresAt: Date.now() + 2592000000,
          userCode: 'ABCD-EFGH',
          verificationUri: 'https://www.uihub.codes/cli/auth',
          openedBrowser: true,
        };
      },
    };

    const cap = await capture(() => mcp.run(ctx, { pos: ['init'], flags: {} }));
    assert.equal(seenConnect, true);
    assert.equal(seenPasteOnly, false);
    const cfgPath = join(process.env.UI_HUB_HOME!, '.cursor', 'mcp.json');
    assert.equal(existsSync(cfgPath), true);
    const cfg = JSON.parse(readFileSync(cfgPath, 'utf8'));
    assert.equal(cfg.mcpServers['ui-hub'].headers.Authorization, `Bearer ${token}`);
    assert.equal(cap.stdout.includes(token), false);
    assert.equal(cap.stderr.includes(token), false);
    assert.ok(cap.stdout.includes('Connected to UI HUB'));
    assert.ok(cap.stdout.includes('MCP Server configured successfully!'));
    assert.equal(existsSync(`${cfgPath}.bak`), false);

    const existing = JSON.parse(readFileSync(cfgPath, 'utf8'));
    existing.mcpServers['other-server'] = { url: 'https://example.com/mcp' };
    writeFileSync(cfgPath, JSON.stringify(existing, null, 2));

    const cap2 = await capture(() => mcp.run(ctxFor(token, true, fakeClient), { pos: ['init'], flags: { json: true } }));
    assert.equal(existsSync(`${cfgPath}.bak`), true);
    const cfg2 = JSON.parse(readFileSync(cfgPath, 'utf8'));
    assert.equal(cfg2.mcpServers['other-server'].url, 'https://example.com/mcp');
    assert.equal(cfg2.mcpServers['ui-hub'].headers.Authorization, `Bearer ${token}`);
    assert.equal(cap2.stdout.includes(token), false);
    const parsed2 = JSON.parse(cap2.stdout);
    assert.equal(parsed2.connected, true);
    assert.equal(parsed2.authType, 'cli_session');
  });
});

test('mcp init --dry-run writes nothing and preserves codex TOML sections', async () => {
  await withEnv(async () => {
    const token = 'uh_cli_dryRunSecretToken12345';
    const fakeClient = { listTools: async () => ({ tools: [{ name: 'search_components' }] }) } as unknown as McpClient;
    const home = process.env.UI_HUB_HOME!;

    const dry = await capture(() => mcp.run(ctxFor(token, false, fakeClient), { pos: ['init'], flags: { 'dry-run': true, all: true } }));
    assert.equal(existsSync(join(home, '.cursor', 'mcp.json')), false);
    assert.equal(existsSync(join(home, '.codex', 'config.toml')), false);
    assert.equal(dry.stdout.includes(token), false);
    assert.ok(dry.stdout.includes('[dry-run]'));

    mkdirSync(join(home, '.codex'), { recursive: true });
    const tomlPath = join(home, '.codex', 'config.toml');
    writeFileSync(tomlPath, '[mcp_servers.other]\nurl = "https://example.com"\n');
    const cap = await capture(() => mcp.run(ctxFor(token, false, fakeClient), { pos: ['init'], flags: {} }));
    assert.equal(cap.stdout.includes(token), false);
    const toml = readFileSync(tomlPath, 'utf8');
    assert.ok(toml.includes('[mcp_servers.other]'));

    assert.ok(toml.includes('[mcp_servers.ui-hub]'));
    assert.ok(toml.includes(`Bearer ${token}`));
    assert.equal(existsSync(`${tomlPath}.bak`), true);
  });
});
test('Manual editor picker shows only the 6 website Works-in agents', () => {
  assert.deepEqual(EDITOR_CHOICES.map((c) => c.id), ['antigravity', 'claude', 'cursor', 'codex', 'lovable', 'advance']);
  assert.equal(toEditorTargetId('cursor'), 'cursor');
  assert.equal(toEditorTargetId('codex'), 'codex');
  assert.equal(toEditorTargetId('claude'), 'claude-desktop');
  assert.equal(toEditorTargetId('lovable'), 'other');
  assert.equal(toEditorTargetId('advance'), 'other');
  assert.equal(toEditorTargetId('antigravity'), 'antigravity');
});

test('mcp init Manual always redirects to the website AI setup page even with a stored uh_cli_ session', async () => {
  await withEnv(async () => {
    const sessToken = 'uh_cli_sessionTokenMustNeverLeak123456';
    const freshToken = 'uh_cli_freshManualSession987654';
    const applyPayload = Buffer.from(JSON.stringify({ ui_hub_mcp: {
      token: freshToken,
      endpoint: ENDPOINT,
      editor: 'cursor',
      user_code: 'ABCD-EFGH',
    } })).toString('base64url');
    const origFetch = globalThis.fetch;
    let pasteCalls = 0;
    globalThis.fetch = (async (url: any, init: any) => {
      const raw = String(url);
      if (raw.includes('/api/cli/auth/device')) {
        return jsonRes(200, {
          device_code: 'dev-1',
          user_code: 'ABCD-EFGH',
          verification_uri: 'https://www.uihub.codes/cli/auth',
          verification_uri_complete: 'https://www.uihub.codes/api/cli/auth/setup?user_code=ABCD-EFGH',
          expires_in: 600,
          interval: 5,
        });
      }
      if (raw.includes('/api/mcp')) {
        return jsonRes(200, { jsonrpc: '2.0', id: 1, result: { tools: [{ name: 'search_components' }] } });
      }
      return origFetch(url, init);
    }) as typeof fetch;
    try {
      const fakeClient = { listTools: async () => ({ tools: [{ name: 'search_components' }] }) } as unknown as McpClient;
      const cap = await capture(() => mcp.run({
        ...ctxFor(sessToken, false, fakeClient),
        promptDeps: {
          log: () => undefined,
          askLine: async () => '2',
          readPaste: async () => { pasteCalls += 1; return `ui-hub mcp apply ${applyPayload}`; },
        },
      }, { pos: ['init'], flags: { paste: true, editor: 'cursor' } }));
      assert.equal(pasteCalls, 1);
      assert.ok(cap.stderr.includes('mode=manual&editor=cursor'));
      assert.ok(cap.stderr.includes('/api/cli/auth/setup?'));
      assert.ok(cap.stderr.includes('user_code=ABCD-EFGH'));
      assert.equal(cap.stdout.includes(sessToken), false);
      assert.equal(cap.stdout.includes(freshToken), false);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});
