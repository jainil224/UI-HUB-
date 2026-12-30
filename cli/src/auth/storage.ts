import { chmodSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { homedir } from 'node:os';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';

export type StorageBackend = 'windows-dpapi' | 'macos-keychain' | 'linux-secret-service' | 'file-0600';

export interface RunResult {
  ok: boolean;
  stdout: string;
  stderr?: string;
  error?: string;
}

export type CommandRunner = (
  file: string,
  args: string[],
  input?: string,
  timeoutMs?: number,
) => RunResult;

export interface StorageOptions {
  platform?: NodeJS.Platform;
  env?: NodeJS.ProcessEnv;
  homeDir?: string;
  cwd?: string;
  runner?: CommandRunner;
  warn?: (message: string) => void;
  forceFileFallback?: boolean;
  account?: string;
  now?: () => number;
  configDir?: string;
}

export interface SaveCredentialResult {
  backend: StorageBackend;
  path?: string;
  warning?: string;
}

export interface LoadedCredential {
  token: string;
  kind: 'cli_session' | 'api_key';
  backend: StorageBackend;
  path?: string;
}

const SERVICE_NAME = 'ui-hub-cli';
const KEYCHAIN_ACCOUNT = 'default';

export const DPAPI_PROTECT_SCRIPT = [
  '$ErrorActionPreference="Stop"',
  'Add-Type -AssemblyName System.Security',
  '$in=[Console]::In.ReadToEnd()',
  '$bytes=[System.Text.Encoding]::UTF8.GetBytes($in)',
  '$prot=[System.Security.Cryptography.ProtectedData]::Protect($bytes,$null,[System.Security.Cryptography.DataProtectionScope]::CurrentUser)',
  '[Console]::Out.Write([Convert]::ToBase64String($prot))',
].join('; ');

export const DPAPI_UNPROTECT_SCRIPT = [
  '$ErrorActionPreference="Stop"',
  'Add-Type -AssemblyName System.Security',
  '$b64=[Console]::In.ReadToEnd().Trim()',
  '$bytes=[Convert]::FromBase64String($b64)',
  '$plain=[System.Security.Cryptography.ProtectedData]::Unprotect($bytes,$null,[System.Security.Cryptography.DataProtectionScope]::CurrentUser)',
  '[Console]::Out.Write([System.Text.Encoding]::UTF8.GetString($plain))',
].join('; ');

function defaultRunner(file: string, args: string[], input?: string, timeoutMs = 15000): RunResult {
  try {
    const res = spawnSync(file, args, {
      input: input ?? '',
      encoding: 'utf8',
      timeout: timeoutMs,
      windowsHide: true,
      maxBuffer: 4 * 1024 * 1024,
    });
    return {
      ok: res.status === 0 && !res.error,
      stdout: typeof res.stdout === 'string' ? res.stdout : '',
      stderr: typeof res.stderr === 'string' ? res.stderr : '',
      error: res.error?.message,
    };
  } catch (err) {
    return { ok: false, stdout: '', error: err instanceof Error ? err.message : String(err) };
  }
}
interface CtxPaths {
  platform: NodeJS.Platform;
  env: NodeJS.ProcessEnv;
  home: string;
  cwd: string;
  configDir: string;
  dpapiFile: string;
  fallbackFile: string;
  runner: CommandRunner;
  warn: (msg: string) => void;
  account: string;
  now: () => number;
}

function resolvePaths(options: StorageOptions = {}): CtxPaths {
  const platform = options.platform ?? process.platform;
  const env = options.env ?? process.env;
  const home = options.homeDir ?? homedir();
  const cwd = options.cwd ?? process.cwd();
  const base =
    platform === 'win32'
      ? (env.APPDATA || join(home, 'AppData', 'Roaming'))
      : (env.XDG_CONFIG_HOME || join(home, '.config'));
  const configDir = options.configDir ?? (env.UI_HUB_CONFIG_DIR ? resolve(env.UI_HUB_CONFIG_DIR) : join(base, 'ui-hub'));
  return {
    platform,
    env,
    home,
    cwd,
    configDir,
    dpapiFile: join(configDir, 'credentials.dpapi'),
    fallbackFile: join(configDir, 'credentials.json'),
    runner: options.runner ?? defaultRunner,
    warn: options.warn ?? ((msg: string) => console.error(`[ui-hub] ${msg}`)),
    account: options.account ?? KEYCHAIN_ACCOUNT,
    now: options.now ?? (() => Date.now()),
  };
}

function findEnclosingProjectRoot(cwd: string, home: string): string | null {
  let dir = resolve(cwd);
  const homeAbs = resolve(home);
  for (let i = 0; i < 30; i++) {
    if (dir === homeAbs) return null;
    if (existsSync(join(dir, '.git'))) return dir;
    const parent = dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
  return null;
}

export function assertOutsideProjectDir(filePath: string, p: CtxPaths): void {
  const root = findEnclosingProjectRoot(p.cwd, p.home);
  if (!root) return;
  const rel = relative(root, resolve(filePath));
  if (rel === '' || (!rel.startsWith('..') && !isAbsolute(rel))) {
    throw new Error(`Refusing to store credentials inside project directory (${root}).`);
  }
}

function preferredBackend(platform: NodeJS.Platform, env: NodeJS.ProcessEnv = process.env): StorageBackend {
  if (env.UI_HUB_DISABLE_OS_KEYSTORE === '1') return 'file-0600';
  if (platform === 'win32') return 'windows-dpapi';
  if (platform === 'darwin') return 'macos-keychain';
  if (platform === 'linux') return 'linux-secret-service';
  return 'file-0600';
}

function safeQuoted(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/[\r\n]/g, '');
}

function osStore(token: string, backend: StorageBackend, p: CtxPaths): boolean {
  if (backend === 'windows-dpapi') {
    const r = p.runner(
      'powershell.exe',
      ['-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', DPAPI_PROTECT_SCRIPT],
      token,
      20000,
    );
    if (!r.ok || !r.stdout.trim()) return false;
    mkdirSync(dirname(p.dpapiFile), { recursive: true, mode: 0o700 });
    writeFileSync(p.dpapiFile, r.stdout.trim(), { encoding: 'utf8', mode: 0o600 });
    try { chmodSync(p.dpapiFile, 0o600); } catch { /* best effort */ }
    return true;
  }
  if (backend === 'macos-keychain') {
    const line = `add-generic-password -U -a "${safeQuoted(p.account)}" -s "${SERVICE_NAME}" -w "${safeQuoted(token)}"\n`;
    const r = p.runner('/usr/bin/security', ['-i'], line, 15000);
    return r.ok;
  }
  if (backend === 'linux-secret-service') {
    const r = p.runner(
      'secret-tool',
      ['store', '--label=UI HUB CLI', 'service', 'ui-hub', 'account', p.account],
      token,
      15000,
    );
    return r.ok;
  }
  return false;
}
function osLoad(backend: StorageBackend, p: CtxPaths): string | null {
  try {
    if (backend === 'windows-dpapi') {
      if (!existsSync(p.dpapiFile)) return null;
      const b64 = readFileSync(p.dpapiFile, 'utf8').trim();
      if (!b64) return null;
      const r = p.runner(
        'powershell.exe',
        ['-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', DPAPI_UNPROTECT_SCRIPT],
        b64,
        20000,
      );
      return r.ok && r.stdout.trim() ? r.stdout.trim() : null;
    }
    if (backend === 'macos-keychain') {
      const r = p.runner('/usr/bin/security', ['find-generic-password', '-a', p.account, '-s', SERVICE_NAME, '-w'], undefined, 10000);
      const v = r.ok ? r.stdout.trim() : '';
      return v || null;
    }
    if (backend === 'linux-secret-service') {
      const r = p.runner('secret-tool', ['lookup', 'service', 'ui-hub', 'account', p.account], undefined, 10000);
      const v = r.ok ? r.stdout.trim() : '';
      return v || null;
    }
  } catch {
    return null;
  }
  return null;
}

function osDelete(backend: StorageBackend, p: CtxPaths): void {
  try {
    if (backend === 'windows-dpapi') {
      if (existsSync(p.dpapiFile)) rmSync(p.dpapiFile, { force: true });
    } else if (backend === 'macos-keychain') {
      p.runner('/usr/bin/security', ['delete-generic-password', '-a', p.account, '-s', SERVICE_NAME], undefined, 10000);
    } else if (backend === 'linux-secret-service') {
      p.runner('secret-tool', ['clear', 'service', 'ui-hub', 'account', p.account], undefined, 10000);
    }
  } catch {
    // best effort cleanup
  }
}

function writeFallbackFile(token: string, p: CtxPaths): void {
  assertOutsideProjectDir(p.fallbackFile, p);
  mkdirSync(p.configDir, { recursive: true, mode: 0o700 });
  try { chmodSync(p.configDir, 0o700); } catch { /* best effort */ }
  const target = p.fallbackFile;
  const tmp = join(p.configDir, `.credentials.${process.pid}.${randomBytes(6).toString('hex')}.tmp`);
  const body = JSON.stringify({ version: 1, token, savedAt: p.now() }) + '\n';
  try {
    writeFileSync(tmp, body, { encoding: 'utf8', mode: 0o600 });
    try { chmodSync(tmp, 0o600); } catch { /* best effort */ }
    renameSync(tmp, target);
    try { chmodSync(target, 0o600); } catch { /* best effort */ }
  } catch (err) {
    try { rmSync(tmp, { force: true }); } catch { /* ignore */ }
    throw err;
  }
}

function readFallbackFile(p: CtxPaths): string | null {
  try {
    if (!existsSync(p.fallbackFile)) return null;
    const raw = readFileSync(p.fallbackFile, 'utf8').trim();
    if (!raw) return null;
    if (raw.startsWith('{')) {
      const parsed = JSON.parse(raw) as { token?: unknown };
      return typeof parsed.token === 'string' && parsed.token ? parsed.token : null;
    }
    return raw;
  } catch {
    return null;
  }
}

function toLoaded(token: string, backend: StorageBackend, path?: string): LoadedCredential {
  return {
    token,
    kind: token.startsWith('uh_cli_') ? 'cli_session' : 'api_key',
    backend,
    path,
  };
}
export function saveCredential(token: string, options: StorageOptions = {}): SaveCredentialResult {
  if (typeof token !== 'string' || token.trim().length < 8 || token.length > 8192 || /\s/.test(token.trim())) {
    throw new Error('Refusing to save an empty or malformed credential.');
  }
  const clean = token.trim();
  const p = resolvePaths(options);
  const backend = options.forceFileFallback ? 'file-0600' : preferredBackend(p.platform, p.env);

  if (backend !== 'file-0600' && osStore(clean, backend, p)) {
    try { if (existsSync(p.fallbackFile)) rmSync(p.fallbackFile, { force: true }); } catch { /* ignore */ }
    return {
      backend,
      path: backend === 'windows-dpapi' ? p.dpapiFile : undefined,
    };
  }

  const osLabel =
    p.platform === 'win32' ? 'Windows DPAPI' : p.platform === 'darwin' ? 'macOS Keychain' : 'Linux Secret Service';
  const warning =
    `Could not use ${osLabel}. Stored credential in fallback file ${p.fallbackFile} with user-only permissions (0600). ` +
    'Files are less protected than an OS keychain - restrict access to your user account.';
  p.warn(warning);
  writeFallbackFile(clean, p);
  return { backend: 'file-0600', path: p.fallbackFile, warning };
}

export function loadCredential(options: StorageOptions = {}): LoadedCredential | undefined {
  const p = resolvePaths(options);
  const backend = options.forceFileFallback ? 'file-0600' : preferredBackend(p.platform, p.env);
  if (backend !== 'file-0600') {
    const fromOs = osLoad(backend, p);
    if (fromOs) return toLoaded(fromOs, backend, backend === 'windows-dpapi' ? p.dpapiFile : undefined);
  }
  const fromFile = readFallbackFile(p);
  if (fromFile) return toLoaded(fromFile, 'file-0600', p.fallbackFile);
  return undefined;
}

export function clearCredential(options: StorageOptions = {}): { removed: boolean; path?: string } {
  const p = resolvePaths(options);
  osDelete(preferredBackend(p.platform, p.env), p);
  const hadFallback = existsSync(p.fallbackFile) || existsSync(p.dpapiFile);
  try { if (existsSync(p.fallbackFile)) rmSync(p.fallbackFile, { force: true }); } catch { /* ignore */ }
  return { removed: hadFallback, path: p.fallbackFile };
}

export interface StorageProbeResult {
  ok: boolean;
  backend: StorageBackend;
  detail: string;
  path?: string;
}

/** Non-destructive check: uses a temporary probe credential and removes it in finally. */
export function probeStorage(options: StorageOptions = {}): StorageProbeResult {
  const probeOpts: StorageOptions = { ...options, account: 'ui-hub-doctor-probe' };
  const p = resolvePaths(probeOpts);
  const backend = options.forceFileFallback ? 'file-0600' : preferredBackend(p.platform, p.env);
  if (backend === 'file-0600') {
    return {
      ok: true,
      backend,
      path: p.fallbackFile,
      detail: `OS keychain not available on ${p.platform}; 0600 file fallback at ${p.fallbackFile}`,
    };
  }

  if (backend === 'windows-dpapi') {
    const sample = 'uh_probe_' + randomBytes(8).toString('hex');
    const enc = p.runner('powershell.exe', ['-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', DPAPI_PROTECT_SCRIPT], sample, 20000);
    if (enc.ok && enc.stdout.trim()) {
      const dec = p.runner('powershell.exe', ['-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', DPAPI_UNPROTECT_SCRIPT], enc.stdout.trim(), 20000);
      if (dec.ok && dec.stdout.trim() === sample) {
        return { ok: true, backend, detail: 'Windows DPAPI (CurrentUser) encrypt/decrypt round-trip OK' };
      }
    }
    return { ok: false, backend, detail: 'Windows DPAPI PowerShell round-trip failed; fallback 0600 file will be used' };
  }

  const sample = 'uh_probe_' + randomBytes(12).toString('base64url');
  const stored = osStore(sample, backend, p);
  try {
    const loaded = stored ? osLoad(backend, p) : null;
    if (stored && loaded === sample) {
      return {
        ok: true,
        backend,
        detail: backend === 'macos-keychain' ? 'macOS Keychain read/write OK' : 'Linux Secret Service (secret-tool) read/write OK',
      };
    }
    return {
      ok: false,
      backend,
      detail:
        backend === 'linux-secret-service'
          ? 'secret-tool could not store a probe secret (no unlocked keyring or D-Bus session?). Fallback 0600 file will be used.'
          : 'macOS security tool could not store a probe secret. Fallback 0600 file will be used.',
    };
  } finally {
    osDelete(backend, p);
  }
}