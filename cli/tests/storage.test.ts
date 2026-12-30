import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, existsSync, readFileSync, statSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  saveCredential, loadCredential, clearCredential, probeStorage,
  DPAPI_PROTECT_SCRIPT, DPAPI_UNPROTECT_SCRIPT,
  type CommandRunner, type RunResult,
} from '../src/auth/storage.js';

function makeTemp() {
  const dir = mkdtempSync(join(tmpdir(), 'uihub-store-test-'));
  const home = join(dir, 'home');
  const cwd = join(dir, 'work');
  const configDir = join(dir, 'cfg');
  mkdirSync(home, { recursive: true });
  mkdirSync(cwd, { recursive: true });
  return { dir, home, cwd, configDir, cleanup: () => rmSync(dir, { recursive: true, force: true }) };
}

function ok(stdout = ''): RunResult {
  return { ok: true, stdout };
}

function makeRunner(platform: NodeJS.Platform) {
  const secrets = new Map<string, string>();
  const calls: Array<{ file: string; args: string[]; input?: string }> = [];
  const runner: CommandRunner = (file, args, input) => {
    calls.push({ file, args, input });
    if (platform === 'win32' && file === 'powershell.exe') {
      const script = args[args.length - 1];
      if (script === DPAPI_PROTECT_SCRIPT) {
        return ok(Buffer.from(input ?? '', 'utf8').toString('base64'));
      }
      if (script === DPAPI_UNPROTECT_SCRIPT) {
        return ok(Buffer.from((input ?? '').trim(), 'base64').toString('utf8'));
      }
      return { ok: false, stdout: '' };
    }
    if (platform === 'darwin' && file === '/usr/bin/security') {
      if (args[0] === '-i') {
        const m = /-a "([^"]+)" -s "([^"]+)" -w "([^"]+)"/.exec(input ?? '');
        if (m) secrets.set(`${m[2]}|${m[1]}`, m[3]);
        return ok('');
      }
      const acctIdx = args.indexOf('-a');
      const svcIdx = args.indexOf('-s');
      const key = `${args[svcIdx + 1]}|${args[acctIdx + 1]}`;
      if (args[0] === 'find-generic-password') return secrets.has(key) ? ok(secrets.get(key)!) : { ok: false, stdout: '' };
      if (args[0] === 'delete-generic-password') { secrets.delete(key); return ok(''); }
    }
    if (platform === 'linux' && file === 'secret-tool') {
      if (args[0] === 'store') {
        secrets.set(args.join(' '), input ?? '');
        return ok('');
      }
      if (args[0] === 'lookup') {
        const key = args.map((a) => a.replace('lookup', 'store --label=UI HUB CLI')).join(' ');
        const found = secrets.get(key);
        return found !== undefined ? ok(found) : { ok: false, stdout: '' };
      }
      if (args[0] === 'clear') {
        const key = args.map((a) => a.replace('clear', 'store --label=UI HUB CLI')).join(' ');
        secrets.delete(key);
        return ok('');
      }
    }
    return { ok: false, stdout: '' };
  };
  return { runner, calls, secrets };
}
test('Windows DPAPI stores ciphertext file and passes token only via stdin, never args', () => {
  const t = makeTemp();
  try {
    const { runner, calls } = makeRunner('win32');
    const opts = { platform: 'win32' as const, env: {}, homeDir: t.home, cwd: t.cwd, configDir: t.configDir, runner };
    const token = 'uh_cli_winSecretToken_1234567890';
    const saved = saveCredential(token, opts);
    assert.equal(saved.backend, 'windows-dpapi');
    assert.ok(saved.path && existsSync(saved.path));
    assert.equal(readFileSync(saved.path!, 'utf8').includes(token), false, 'blob on disk is encrypted, not plaintext');

    const loaded = loadCredential(opts);
    assert.equal(loaded?.token, token);
    assert.equal(loaded?.kind, 'cli_session');
    assert.equal(loaded?.backend, 'windows-dpapi');
    for (const c of calls) {
      assert.equal(c.args.some((a) => a.includes(token)), false, 'token never in process argv');
    }

    const probe = probeStorage(opts);
    assert.equal(probe.ok, true);
    assert.equal(probe.backend, 'windows-dpapi');

    clearCredential(opts);
    assert.equal(existsSync(join(t.configDir, 'credentials.dpapi')), false);
  } finally {
    t.cleanup();
  }
});

test('macOS Keychain stores via security -i stdin and isolates doctor probe account', () => {
  const t = makeTemp();
  try {
    const { runner, calls, secrets } = makeRunner('darwin');
    const opts = { platform: 'darwin' as const, env: {}, homeDir: t.home, cwd: t.cwd, configDir: t.configDir, runner };
    const token = 'uh_cli_macKeychainSecret_987654';
    const saved = saveCredential(token, opts);
    assert.equal(saved.backend, 'macos-keychain');
    assert.equal(existsSync(join(t.configDir, 'credentials.json')), false);
    assert.equal(loadCredential(opts)?.token, token);
    assert.equal(loadCredential(opts)?.kind, 'cli_session');

    assert.equal(probeStorage(opts).ok, true);
    assert.equal(secrets.has('ui-hub-cli|ui-hub-doctor-probe'), false, 'probe credential deleted');
    assert.equal(loadCredential(opts)?.token, token, 'real credential untouched by probe');

    for (const c of calls) {
      if (c.args[0] !== '-i') assert.equal(c.args.some((a) => a.includes(token)), false, 'token not in argv');
    }
    clearCredential(opts);
    assert.equal(loadCredential(opts), undefined);
  } finally {
    t.cleanup();
  }
});

test('Linux Secret Service uses secret-tool stdin and falls back cleanly when keyring unavailable', () => {
  const t = makeTemp();
  try {
    const { runner, calls } = makeRunner('linux');
    const opts = { platform: 'linux' as const, env: {}, homeDir: t.home, cwd: t.cwd, configDir: t.configDir, runner };
    const token = 'uh_live_linuxSecretKey_abcdef';
    assert.equal(saveCredential(token, opts).backend, 'linux-secret-service');
    assert.equal(loadCredential(opts)?.token, token);
    assert.equal(loadCredential(opts)?.kind, 'api_key');
    assert.equal(probeStorage(opts).ok, true);
    for (const c of calls) {
      assert.equal(c.args.some((a) => a.includes(token)), false, 'token not in secret-tool argv');
    }
    clearCredential(opts);
    assert.equal(loadCredential(opts), undefined);
  } finally {
    t.cleanup();
  }
});
test('failing OS keystore falls back to 0600 file outside project with stderr warning', () => {
  const t = makeTemp();
  try {
    const warnings: string[] = [];
    const failRunner: CommandRunner = () => ({ ok: false, stdout: '', error: 'no keyring' });
    const opts = {
      platform: 'linux' as const, env: {}, homeDir: t.home, cwd: t.cwd, configDir: t.configDir,
      runner: failRunner, warn: (m: string) => warnings.push(m),
    };
    const token = 'uh_cli_fallbackToken_555566667777';
    const saved = saveCredential(token, opts);
    assert.equal(saved.backend, 'file-0600');
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /0600/);
    assert.ok(saved.path && existsSync(saved.path));
    assert.equal(loadCredential(opts)?.token, token);
    assert.equal(loadCredential(opts)?.backend, 'file-0600');
    if (process.platform !== 'win32') {
      assert.equal(statSync(saved.path!).mode & 0o777, 0o600);
    }

    const envForced = { ...opts, env: { UI_HUB_DISABLE_OS_KEYSTORE: '1' } };
    assert.equal(saveCredential(token, envForced).backend, 'file-0600');
  } finally {
    t.cleanup();
  }
});

test('refuses to write fallback credential file inside an enclosing git project', () => {
  const t = makeTemp();
  try {
    const proj = join(t.dir, 'repo');
    mkdirSync(join(proj, '.git'), { recursive: true });
    const insideCfg = join(proj, '.secrets');
    assert.throws(
      () => saveCredential('uh_cli_projectGuardTest123', {
        platform: 'linux', forceFileFallback: true, homeDir: t.home, cwd: join(proj, 'src'), configDir: insideCfg, env: {},
      }),
      /Refusing to store credentials inside project directory/,
    );
    assert.equal(existsSync(insideCfg), false);
  } finally {
    t.cleanup();
  }
});