import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runCli, isAutoLoginInteractive } from '../src/cli.js';
import { CliError, EXIT } from '../src/errors.js';
import type { Command } from '../src/commands/index.js';
import type { McpClient } from '../src/mcp.js';

async function withIsolatedEnv<T>(fn: () => Promise<T>): Promise<T> {
  const prevCfg = process.env.UI_HUB_CONFIG_DIR;
  const prevStore = process.env.UI_HUB_DISABLE_OS_KEYSTORE;
  const prevKey = process.env.UI_HUB_API_KEY;
  const tmp = mkdtempSync(join(tmpdir(), 'uihub-autologin-'));
  process.env.UI_HUB_CONFIG_DIR = tmp;
  process.env.UI_HUB_DISABLE_OS_KEYSTORE = '1';
  delete process.env.UI_HUB_API_KEY;
  try {
    return await fn();
  } finally {
    if (prevCfg === undefined) delete process.env.UI_HUB_CONFIG_DIR; else process.env.UI_HUB_CONFIG_DIR = prevCfg;
    if (prevStore === undefined) delete process.env.UI_HUB_DISABLE_OS_KEYSTORE; else process.env.UI_HUB_DISABLE_OS_KEYSTORE = prevStore;
    if (prevKey === undefined) delete process.env.UI_HUB_API_KEY;
    else process.env.UI_HUB_API_KEY = prevKey;
    rmSync(tmp, { recursive: true, force: true });
  }
}

async function captureStdout<T>(fn: () => Promise<T>): Promise<{ value: T; stdout: string; stderr: string }> {
  const origOut = process.stdout.write;
  const origErr = process.stderr.write;
  let stdout = '';
  let stderr = '';
  (process.stdout as any).write = (chunk: any, ...rest: any[]) => {
    stdout += String(chunk);
    return true;
  };
  (process.stderr as any).write = (chunk: any, ...rest: any[]) => {
    stderr += String(chunk);
    return true;
  };
  try {
    const value = await fn();
    return { value, stdout, stderr };
  } finally {
    (process.stdout as any).write = origOut;
    (process.stderr as any).write = origErr;
  }
}

interface HarnessCfg {
  argv: string[];
  cred?: { apiKey?: string; source: any; storeBackend?: string };
  env?: NodeJS.ProcessEnv;
  isInteractive?: () => boolean;
  failFirstWith?: { code: string; exitCode?: number };
}

function makeAutoHarness(cfg: HarnessCfg) {
  const calls: Array<{ cmd: string; pos: string[]; apiKey?: string }> = [];
  const logins: Array<{ endpoint: string }> = [];
  const clients: Array<{ endpoint: string; key?: string }> = [];
  let attempt = 0;

  const mkCmd = (name: string): Command => ({
    help: `${name} help`,
    usage: `ui-hub ${name}`,
    async run(ctx, args) {
      calls.push({ cmd: name, pos: args.pos, apiKey: ctx.apiKey });
      attempt += 1;
      if (cfg.failFirstWith && attempt === 1) {
        throw new CliError(cfg.failFirstWith.code, `simulated ${cfg.failFirstWith.code}`, cfg.failFirstWith.exitCode ?? EXIT.AUTH);
      }
    },
  });

  const commands: Record<string, Command> = {
    search: mkCmd('search'),
    whoami: mkCmd('whoami'),
    show: mkCmd('show'),
    use: mkCmd('use'),
    code: mkCmd('code'),
    template: mkCmd('template'),
    login: mkCmd('login'),
  };

  return {
    calls,
    logins,
    clients,
    run: () => runCli(cfg.argv, {
      env: cfg.env ?? {},
      commands,
      credential: cfg.cred ?? { apiKey: undefined, source: 'none' },
      ...(cfg.isInteractive !== undefined ? { isInteractive: cfg.isInteractive } : {}),
      runLoginFlow: async (opts) => {
        logins.push(opts);
        return { token: 'uh_cli_freshTokenAfterLogin123456', mcpEndpoint: opts.endpoint };
      },
      clientFactory: (endpoint, key) => {
        clients.push({ endpoint, key });
        return { endpoint, apiKey: key } as unknown as McpClient;
      },
    }),
  };
}
test('signed-out interactive TTY auto-logs in once and runs original command once', async () => {
  await withIsolatedEnv(async () => {
    const h = makeAutoHarness({ argv: ['search', 'button', '--json'], isInteractive: () => true });
    const res = await captureStdout(() => h.run());
    assert.equal(res.value, 0);
    assert.equal(h.logins.length, 1);
    assert.equal(h.calls.length, 1);
    assert.equal(h.calls[0].cmd, 'search');
    assert.deepEqual(h.calls[0].pos, ['button']);
    assert.equal(h.calls[0].apiKey, 'uh_cli_freshTokenAfterLogin123456');
    assert.equal(h.clients.at(-1)?.key, 'uh_cli_freshTokenAfterLogin123456');
  });
});

test('signed-out non-TTY fails with exit 3 AUTH_ERROR and never starts browser or command', async () => {
  await withIsolatedEnv(async () => {
    const h = makeAutoHarness({ argv: ['search', 'button', '--json'], isInteractive: () => false });
    const res = await captureStdout(() => h.run());
    assert.equal(res.value, 3);
    assert.equal(h.logins.length, 0);
    assert.equal(h.calls.length, 0);
    const parsed = JSON.parse(res.stdout);
    assert.equal(parsed.error, 'AUTH_ERROR');
    assert.equal(typeof parsed.message, 'string');
  });
});

test('CI=1, UI_HUB_NO_AUTO_LOGIN=1, and non-TTY block auto-login even when isTTY is true', async () => {
  const origStdinDesc = Object.getOwnPropertyDescriptor(process.stdin, 'isTTY');
  const origStderrDesc = Object.getOwnPropertyDescriptor(process.stderr, 'isTTY');
  try {
    Object.defineProperty(process.stdin, 'isTTY', { value: true, configurable: true });
    Object.defineProperty(process.stderr, 'isTTY', { value: true, configurable: true });

    await withIsolatedEnv(async () => {
      for (const env of [{ CI: '1' }, { CI: 'true' }, { UI_HUB_NO_AUTO_LOGIN: '1' }]) {
        assert.equal(isAutoLoginInteractive(env), false);
        const h = makeAutoHarness({ argv: ['search', 'button', '--json'], env });
        const res = await captureStdout(() => h.run());
        assert.equal(res.value, 3);
        assert.equal(h.logins.length, 0);
      }

      assert.equal(isAutoLoginInteractive({}), true);
      const okH = makeAutoHarness({ argv: ['search', 'button'], env: {} });
      const okRes = await captureStdout(() => okH.run());
      assert.equal(okRes.value, 0);
      assert.equal(okH.logins.length, 1);

      Object.defineProperty(process.stdin, 'isTTY', { value: false, configurable: true });
      assert.equal(isAutoLoginInteractive({}), false);
    });
  } finally {
    if (origStdinDesc) Object.defineProperty(process.stdin, 'isTTY', origStdinDesc);
    else delete (process.stdin as any).isTTY;
    if (origStderrDesc) Object.defineProperty(process.stderr, 'isTTY', origStderrDesc);
    else delete (process.stderr as any).isTTY;
  }
});
test('stored uh_cli_ AUTH_ERROR re-authenticates at most once for pure reads only', async () => {
  await withIsolatedEnv(async () => {
    for (const argv of [['search', 'card'], ['whoami'], ['code', 'comp-1']]) {
      const h = makeAutoHarness({
        argv,
        cred: { apiKey: 'uh_cli_expiredSessionToken999', source: 'store' },
        isInteractive: () => true,
        failFirstWith: { code: 'AUTH_ERROR', exitCode: 3 },
      });
      const res = await captureStdout(() => h.run());
      assert.equal(res.value, 0, `reauth succeeds for ${argv.join(' ')}`);
      assert.equal(h.logins.length, 1);
      assert.equal(h.calls.length, 2);
      assert.equal(h.calls[1].apiKey, 'uh_cli_freshTokenAfterLogin123456');
    }

    // Never retry writes / file mutations / template source writes
    for (const argv of [
      ['use', 'comp-1', './out'],
      ['code', 'comp-1', '-o', './out.tsx'],
      ['code', 'comp-1', '--output', './out.tsx'],
      ['template', 'source', 'tpl-1', '-o', './out.tsx'],
    ]) {
      const h = makeAutoHarness({
        argv,
        cred: { apiKey: 'uh_cli_expiredSessionToken999', source: 'store' },
        isInteractive: () => true,
        failFirstWith: { code: 'AUTH_ERROR', exitCode: 3 },
      });
      const res = await captureStdout(() => h.run());
      assert.equal(res.value, 3, `no reauth for write ${argv.join(' ')}`);
      assert.equal(h.logins.length, 0);
      assert.equal(h.calls.length, 1);
    }
  });
});

test('never re-authenticates explicit --key / --api-key / UI_HUB_API_KEY or legacy userConfig credential', async () => {
  await withIsolatedEnv(async () => {
    const cases: Array<Partial<HarnessCfg>> = [
      { argv: ['search', 'x', '--key', 'uh_cli_explicitKey123456'], cred: { apiKey: 'uh_cli_explicitKey123456', source: 'flag' } },
      { argv: ['search', 'x', '--api-key', 'uh_cli_explicitKey123456'], cred: { apiKey: 'uh_cli_explicitKey123456', source: 'flag' } },
      { argv: ['search', 'x'], env: { UI_HUB_API_KEY: 'uh_cli_envKey123456' }, cred: { apiKey: 'uh_cli_envKey123456', source: 'env' } },
      { argv: ['search', 'x'], cred: { apiKey: 'uh_cli_legacyKey123456', source: 'userConfig' } },
    ];
    for (const c of cases) {
      const h = makeAutoHarness({
        argv: c.argv!,
        cred: c.cred,
        env: c.env ?? {},
        isInteractive: () => true,
        failFirstWith: { code: 'AUTH_ERROR', exitCode: 3 },
      });
      const res = await captureStdout(() => h.run());
      assert.equal(res.value, 3);
      assert.equal(h.logins.length, 0);
      assert.equal(h.calls.length, 1);
    }
  });
});
test('never auto-logs in on network, 5xx, -32003 DB, 429 rate limit, scope, or tool errors', async () => {
  await withIsolatedEnv(async () => {
    const nonAuthErrors = [
      { code: 'NETWORK_ERROR', exitCode: 1 },
      { code: 'HTTP_ERROR', exitCode: 1 },
      { code: 'AUTH_SERVICE_UNAVAILABLE', exitCode: 1 },
      { code: 'RATE_LIMITED', exitCode: 1 },
      { code: 'SCOPE_INSUFFICIENT', exitCode: 1 },
      { code: 'TOOL_ERROR', exitCode: 1 },
    ];
    for (const e of nonAuthErrors) {
      const h = makeAutoHarness({
        argv: ['search', 'x'],
        cred: { apiKey: 'uh_cli_validSessionToken123456', source: 'store' },
        isInteractive: () => true,
        failFirstWith: e,
      });
      const res = await captureStdout(() => h.run());
      assert.equal(res.value, 1, `exit 1 preserved for ${e.code}`);
      assert.equal(h.logins.length, 0, `no login for ${e.code}`);
      assert.equal(h.calls.length, 1, `no command retry for ${e.code}`);
    }
  });
});

test('help, help --all, help <cmd>, --help, version return 0 and write ASCII-only output', async () => {
  const outputs: string[] = [];
  for (const argv of [['help'], ['help', '--all'], ['help', 'login'], ['login', '--help'], ['version', '--json']]) {
    const res = await captureStdout(() => runCli(argv));
    assert.equal(res.value, 0, `exit 0 for ${argv.join(' ')}`);
    assert.ok(res.stdout.length > 0);
    assert.match(res.stdout, /^[\x00-\x7F]*$/, `ASCII-only for ${argv.join(' ')}`);
    assert.equal(res.stderr, '');
    outputs.push(res.stdout);
  }
  assert.match(outputs[0], /login/);
  assert.match(outputs[0], /logout/);
  assert.match(outputs[0], /whoami/);
  assert.match(outputs[0], /doctor/);
  assert.match(outputs[1], /Environment variables:/);
  assert.match(outputs[2], /Usage: ui-hub login/);
});