import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { runBrowserDeviceFlow, toPublicLoginResult, type DeviceFlowOptions } from '../src/auth/deviceFlow.js';
import { CliError } from '../src/errors.js';

interface RecordedReq { path: string; body: any; method: string }

function jsonRes(status: number, body: unknown, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', ...headers },
  });
}

const TOKEN_OK = {
  access_token: 'uh_cli_sessionToken_abcdefghijklmnopqrstuvwx',
  token_type: 'Bearer',
  expires_in: 2592000,
  scope: 'components:read code:read',
  session_id: 'sess-123',
  expires_at: Date.now() + 1000000,
  mcp_endpoint: 'https://www.uihub.codes/api/mcp',
};

function makeDeviceBody(overrides: Record<string, unknown> = {}) {
  return {
    device_code: 'dev_secret_code_999',
    user_code: 'ABCD-EFGH',
    verification_uri: 'https://www.uihub.codes/cli/auth',
    verification_uri_complete: 'https://www.uihub.codes/cli/auth?user_code=ABCD-EFGH',
    expires_in: 600,
    interval: 5,
    request_id: 'req-1',
    ...overrides,
  };
}

function harness(tokenResponses: Array<() => Promise<Response> | Response>, deviceOverrides: Record<string, unknown> = {}) {
  const reqs: RecordedReq[] = [];
  const errs: string[] = [];
  const opened: string[] = [];
  const savedTokens: string[] = [];
  const savedConfigs: string[] = [];
  const sleeps: number[] = [];
  let fakeNow = 1_000_000;
  let tokenIdx = 0;

  const fetchImpl = (async (url: any, init: any = {}) => {
    const u = String(url);
    const path = new URL(u).pathname;
    const body = init.body ? JSON.parse(String(init.body)) : {};
    reqs.push({ path, body, method: String(init.method ?? 'GET') });
    if (path.endsWith('/device')) return jsonRes(201, makeDeviceBody(deviceOverrides));
    if (path.endsWith('/cancel')) return jsonRes(200, { ok: true });
    if (path.endsWith('/token')) {
      const fn = tokenResponses[Math.min(tokenIdx, tokenResponses.length - 1)];
      tokenIdx += 1;
      return fn();
    }
    throw new Error('Unexpected fetch URL: ' + u);
  }) as typeof fetch;

  const opts: DeviceFlowOptions = {
    endpoint: 'https://www.uihub.codes/api/mcp',
    cliVersion: '0.1.1',
    fetchImpl,
    openBrowserImpl: async (url: string) => { opened.push(url); return true; },
    sleepImpl: async (ms: number) => { sleeps.push(ms); fakeNow += ms; },
    now: () => fakeNow,
    errLog: (line: string) => errs.push(line),
    saveCredentialImpl: (tok: string) => { savedTokens.push(tok); return { backend: 'windows-dpapi' }; },
    saveUserConfigImpl: (ep: string) => { savedConfigs.push(ep); },
    fetchMeImpl: async () => ({ user: { uid: 'u1', email: 'u1@example.com', name: 'User' }, tier: 'PRO' }) as any,
  };
  return { opts, reqs, errs, opened, savedTokens, savedConfigs, sleeps, advanceNow: (ms: number) => { fakeNow += ms; } };
}
test('device flow polls through authorization_pending and exchanges once with PKCE S256', async () => {
  const sigBefore = process.listenerCount('SIGINT');
  const h = harness([
    () => jsonRes(400, { error: 'authorization_pending' }),
    () => jsonRes(400, { error: 'authorization_pending' }),
    () => jsonRes(200, TOKEN_OK),
  ]);
  const r = await runBrowserDeviceFlow(h.opts);
  assert.equal(r.token, TOKEN_OK.access_token);
  assert.equal(r.authType, 'cli_session');
  assert.equal(r.tier, 'PRO');
  assert.deepEqual(r.scopes, ['components:read', 'code:read']);

  assert.deepEqual(h.savedTokens, [TOKEN_OK.access_token]);
  assert.deepEqual(h.savedConfigs, ['https://www.uihub.codes/api/mcp']);
  assert.equal(h.sleeps.length, 2);
  assert.ok(h.sleeps.every((ms) => ms === 5000));

  assert.equal(h.opened.length, 1);
  assert.equal(h.opened[0], 'https://www.uihub.codes/cli/auth?user_code=ABCD-EFGH');
  const allErr = h.errs.join('\n');
  assert.ok(allErr.includes('https://www.uihub.codes/cli/auth'));
  assert.ok(allErr.includes('ABCD-EFGH'));

  const devBody = h.reqs.find((q) => q.path.endsWith('/device'))!.body;
  assert.equal(devBody.code_challenge_method, 'S256');
  const tokenCalls = h.reqs.filter((q) => q.path.endsWith('/token'));
  assert.equal(tokenCalls.length, 3);
  const verifier = tokenCalls[0].body.code_verifier;
  assert.equal(typeof verifier, 'string');
  assert.equal(verifier.length, 43);
  const expectedChallenge = createHash('sha256').update(verifier).digest('base64url');
  assert.equal(devBody.code_challenge, expectedChallenge);
  assert.equal(JSON.stringify(devBody).includes(verifier), false, 'verifier never sent to /device');

  for (const q of h.reqs) {
    if (!q.path.endsWith('/token')) {
      assert.equal(JSON.stringify(q.body).includes(verifier), false, `verifier never sent to ${q.path}`);
    }
  }
  assert.equal(allErr.includes(verifier), false);
  assert.equal(allErr.includes(TOKEN_OK.access_token), false);
  assert.equal(JSON.stringify(toPublicLoginResult(r)).includes(TOKEN_OK.access_token), false);
  assert.equal(process.listenerCount('SIGINT'), sigBefore, 'SIGINT listener cleaned up');
});

test('connectMode opens the one-button connect=1 URL without mode or editor params', async () => {
  const h = harness([() => jsonRes(200, TOKEN_OK)], { mode: 'automatic', editor: 'claude' });
  h.opts.connectMode = true;
  await runBrowserDeviceFlow(h.opts);
  assert.equal(h.opened.length, 1);
  assert.equal(h.opened[0], 'https://www.uihub.codes/cli/auth?user_code=ABCD-EFGH&connect=1');
  assert.equal(h.opened[0].includes('mode='), false);
  assert.equal(h.opened[0].includes('editor='), false);
});

test('--paste skips browser auto-open and still prints URL and code', async () => {
  const h = harness([() => jsonRes(200, TOKEN_OK)]);
  h.opts.pasteOnly = true;
  await runBrowserDeviceFlow(h.opts);
  assert.equal(h.opened.length, 0);
  const allErr = h.errs.join('\n');
  assert.match(allErr, /browser auto-open skipped/);
  assert.ok(allErr.includes('ABCD-EFGH'));
});
test('slow_down increases interval by >=5s and honors larger Retry-After', async () => {
  const h = harness([
    () => jsonRes(429, { error: 'slow_down' }, { 'retry-after': '15' }),
    () => jsonRes(400, { error: 'authorization_pending' }),
    () => jsonRes(200, TOKEN_OK),
  ]);
  await runBrowserDeviceFlow(h.opts);
  assert.ok(h.sleeps[0] === 15000, `first sleep 15000ms (got ${h.sleeps[0]})`);
  assert.ok(h.sleeps[1] >= 15000, `interval does not shrink after slow_down (got ${h.sleeps[1]})`);
});

test('slow_down without Retry-After adds 5s and HTTP 429 rate_limited backs off', async () => {
  const h = harness([
    () => jsonRes(429, { error: 'slow_down' }),
    () => jsonRes(429, { error: 'rate_limited' }, { 'retry-after': '20' }),
    () => jsonRes(200, TOKEN_OK),
  ]);
  await runBrowserDeviceFlow(h.opts);
  assert.equal(h.sleeps[0], 10000);
  assert.equal(h.sleeps[1], 20000);
});

test('transient network errors and HTTP 5xx during token polling retry until success', async () => {
  const h = harness([
    () => { throw new TypeError('socket hang up'); },
    () => jsonRes(503, { error: 'temporarily_unavailable' }),
    () => jsonRes(200, TOKEN_OK),
  ]);
  const r = await runBrowserDeviceFlow(h.opts);
  assert.equal(r.token, TOKEN_OK.access_token);
  assert.equal(h.sleeps.length, 2);
});

test('terminal OAuth errors stop immediately without /cancel or saving credentials', async () => {
  for (const code of ['access_denied', 'expired_token', 'invalid_grant']) {
    const h = harness([() => jsonRes(400, { error: code, error_description: code })]);
    await assert.rejects(
      () => runBrowserDeviceFlow(h.opts),
      (err: unknown) => err instanceof CliError && err.code === 'AUTH_ERROR' && err.exitCode === 3,
    );
    assert.equal(h.reqs.some((q) => q.path.endsWith('/cancel')), false, `no /cancel after ${code}`);
    assert.equal(h.savedTokens.length, 0);
  }
});
test('Ctrl+C SIGINT triggers best-effort /cancel, exit 130, and removes listener', async () => {
  const sigBefore = process.listenerCount('SIGINT');
  const h = harness([() => jsonRes(400, { error: 'authorization_pending' })]);
  const baseSleep = h.opts.sleepImpl!;
  h.opts.sleepImpl = async (ms: number) => {
    await baseSleep(ms);
    process.emit('SIGINT');
  };
  await assert.rejects(
    () => runBrowserDeviceFlow(h.opts),
    (err: unknown) => err instanceof CliError && err.code === 'CANCELLED' && err.exitCode === 130,
  );
  assert.equal(h.reqs.some((q) => q.path.endsWith('/cancel')), true, '/cancel sent on Ctrl+C');
  assert.equal(h.savedTokens.length, 0);
  assert.equal(process.listenerCount('SIGINT'), sigBefore);
});

test('external AbortSignal cancels flow with 130 and best-effort /cancel', async () => {
  const ac = new AbortController();
  const h = harness([() => jsonRes(400, { error: 'authorization_pending' })]);
  const baseSleep = h.opts.sleepImpl!;
  h.opts.signal = ac.signal;
  h.opts.sleepImpl = async (ms: number) => {
    ac.abort();
    await baseSleep(0);
  };
  await assert.rejects(
    () => runBrowserDeviceFlow(h.opts),
    (err: unknown) => err instanceof CliError && err.code === 'CANCELLED' && err.exitCode === 130,
  );
  assert.equal(h.reqs.some((q) => q.path.endsWith('/cancel')), true);
  assert.equal(h.savedTokens.length, 0);
});

test('expired device deadline fails with AUTH_ERROR exit 3 before polling further', async () => {
  const h = harness([() => jsonRes(400, { error: 'authorization_pending' })], { expires_in: 1, interval: 5 });
  await assert.rejects(
    () => runBrowserDeviceFlow(h.opts),
    (err: unknown) => err instanceof CliError && err.code === 'AUTH_ERROR' && err.exitCode === 3,
  );
  assert.equal(h.savedTokens.length, 0);
});