import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCodeVerifier, computeChallengeS256, createPkcePair } from '../src/auth/pkce.js';
import { assertSafeBrowserUrl, browserCommandFor, openBrowser } from '../src/auth/browser.js';
import { isLocalHostname, isSecureOrLocalUrl, resolveAuthBase, resolveReturnedMcpEndpoint } from '../src/auth/resolve.js';
import { parseArgs } from '../src/args.js';
import { keyLabel } from '../src/config.js';

test('PKCE S256 matches RFC 7636 appendix B vector and generates 43-char verifiers', () => {
  const rfcVerifier = 'dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk';
  const rfcChallenge = 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM';
  assert.equal(computeChallengeS256(rfcVerifier), rfcChallenge);

  const seen = new Set<string>();
  for (let i = 0; i < 50; i++) {
    const v = createCodeVerifier();
    assert.equal(v.length, 43);
    assert.match(v, /^[A-Za-z0-9_-]{43}$/);
    seen.add(v);
    const pair = createPkcePair();
    assert.equal(pair.verifier.length, 43);
    assert.equal(pair.challenge, computeChallengeS256(pair.verifier));
    assert.notEqual(pair.verifier, pair.challenge);
  }
  assert.equal(seen.size, 50);
});

test('keyLabel matches exact legacy contract (U+2026 ellipsis, never full token)', () => {
  assert.equal(keyLabel(undefined), 'not set');
  assert.equal(keyLabel(''), 'not set');
  assert.equal(keyLabel('uh_live_abcdefghijklmnopqrstuvwxyz'), 'uh_live_\u2026');
  assert.equal(keyLabel('uh_cli_abcdef1234567890wxyz'), '\u2026wxyz');
});
test('browser URL validation and browserCommandFor per OS', () => {
  assert.equal(isSecureOrLocalUrl('https://www.uihub.codes/cli/auth'), true);
  assert.equal(isSecureOrLocalUrl('http://localhost:5173/cli/auth'), true);
  assert.equal(isSecureOrLocalUrl('http://127.0.0.1:8080/cli/auth'), true);
  assert.equal(isSecureOrLocalUrl('http://evil.example/cli/auth'), false);
  assert.equal(isSecureOrLocalUrl('javascript:alert(1)'), false);
  assert.equal(isSecureOrLocalUrl('https://user:pass@www.uihub.codes/cli/auth'), false);
  assert.equal(isLocalHostname('LOCALHOST'), true);

  assert.throws(() => assertSafeBrowserUrl('http://evil.example'), /Refusing to open unsafe browser URL/);
  assert.throws(() => assertSafeBrowserUrl('javascript:alert(1)'), /Refusing to open unsafe browser URL/);
  assert.equal(assertSafeBrowserUrl('https://www.uihub.codes/cli/auth#tok=1').includes('#'), false);

  const url = 'https://www.uihub.codes/cli/auth?user_code=ABCD-EFGH';
  assert.deepEqual(browserCommandFor(url, 'win32'), { file: 'rundll32.exe', args: ['url.dll,FileProtocolHandler', url] });
  assert.deepEqual(browserCommandFor(url, 'darwin'), { file: 'open', args: [url] });
  assert.deepEqual(browserCommandFor(url, 'linux'), { file: 'xdg-open', args: [url] });
});

test('openBrowser invokes execFile with array args and handles failure gracefully', async () => {
  const url = 'https://www.uihub.codes/cli/auth?user_code=ABCD-EFGH';
  const calls: Array<{ file: string; args: readonly string[] }> = [];
  const fakeExec = ((file: string, args: readonly string[], _opts: unknown, cb: (e: Error | null) => void) => {
    calls.push({ file, args });
    cb(null);
  }) as any;
  assert.equal(await openBrowser(url, { platform: 'linux', execFileImpl: fakeExec }), true);
  assert.deepEqual(calls, [{ file: 'xdg-open', args: [url] }]);

  const failExec = ((_f: string, _a: readonly string[], _o: unknown, cb: (e: Error | null) => void) => {
    cb(new Error('xdg-open missing'));
  }) as any;
  assert.equal(await openBrowser(url, { platform: 'linux', execFileImpl: failExec }), false);
});
test('resolveAuthBase derives /api/cli/auth and honors HTTPS overrides', () => {
  assert.equal(resolveAuthBase('https://www.uihub.codes/api/mcp', undefined, {}), 'https://www.uihub.codes/api/cli/auth');
  assert.equal(resolveAuthBase('http://localhost:3001/mcp', undefined, {}), 'http://localhost:3001/api/cli/auth');
  assert.equal(resolveAuthBase('https://www.uihub.codes/api/mcp', 'https://auth.example.com/custom/', {}), 'https://auth.example.com/custom');
  assert.equal(resolveAuthBase('https://www.uihub.codes/api/mcp', undefined, { UI_HUB_AUTH_URL: 'https://env.example.com/auth' }), 'https://env.example.com/auth');
  assert.throws(() => resolveAuthBase('https://www.uihub.codes/api/mcp', 'http://evil.example', {}), /non-HTTPS auth URL/);
  assert.throws(() => resolveAuthBase('http://evil.example/mcp', undefined, {}), /non-HTTPS endpoint/);
  assert.equal(resolveReturnedMcpEndpoint('http://evil.example/mcp', 'https://fallback/mcp'), 'https://fallback/mcp');
  assert.equal(resolveReturnedMcpEndpoint('https://mcp.example.com/mcp', 'https://fallback/mcp'), 'https://mcp.example.com/mcp');
});

test('parseArgs consumes --api-key and --key values and treats auth flags as boolean', () => {
  const a = parseArgs(['login', '--api-key', 'uh_live_test123', '--json']);
  assert.deepEqual(a.pos, ['login']);
  assert.equal(a.flags['api-key'], 'uh_live_test123');
  assert.equal(a.flags.json, true);
  assert.equal(parseArgs(['login', '--key=uh_live_eq123']).flags.key, 'uh_live_eq123');
  const c = parseArgs(['login', '--paste', '--manual', '--no-browser']);
  assert.equal(c.flags.paste, true);
  assert.equal(c.flags.manual, true);
  assert.equal(c.flags['no-browser'], true);
  assert.throws(() => parseArgs(['login', '--key']), /requires a value/);
});