import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { loadCredential } from './auth/storage.js';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

export const DEFAULT_ENDPOINT = 'https://www.uihub.codes/api/mcp';

export interface CliConfig {
  endpoint: string;
  apiKey?: string;
}

const CONFIG_DIR = () => process.env.UI_HUB_CONFIG_DIR ? resolve(process.env.UI_HUB_CONFIG_DIR) : join(homedir(), '.config', 'ui-hub');
export const userConfigPath = () => join(CONFIG_DIR(), 'config.json');
const projectConfigPath = () => join(process.cwd(), '.ui-hubrc.json');

function readJson(file: string): Record<string, unknown> {
  try {
    if (!existsSync(file)) return {};
    const parsed = JSON.parse(readFileSync(file, 'utf8'));
    return typeof parsed === 'object' && parsed !== null ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

/**
 * Pure config resolution with explicit precedence.
 * API keys intentionally never come from project config (avoids accidental commits).
 */
export function resolveConfig(input: {
  flag?: Partial<CliConfig>;
  env?: Partial<CliConfig>;
  project?: Partial<CliConfig>;
  user?: Partial<CliConfig>;
}): CliConfig {
  const { flag = {}, env = {}, project = {}, user = {} } = input;
  const endpoint =
    flag.endpoint ??
    env.endpoint ??
    project.endpoint ??
    user.endpoint ??
    DEFAULT_ENDPOINT;
  const apiKey = flag.apiKey ?? env.apiKey ?? user.apiKey;
  return { endpoint, apiKey };
}

export type CredentialSource = 'flag' | 'env' | 'store' | 'userConfig' | 'none';

export function readUserConfigSafe(): { exists: boolean; valid: boolean; data: Record<string, unknown>; error?: string } {
  const file = userConfigPath();
  if (!existsSync(file)) return { exists: false, valid: true, data: {} };
  try {
    const parsed = JSON.parse(readFileSync(file, 'utf8'));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { exists: true, valid: false, data: {}, error: 'config.json must contain a JSON object' };
    }
    return { exists: true, valid: true, data: parsed as Record<string, unknown> };
  } catch (err) {
    return { exists: true, valid: false, data: {}, error: err instanceof Error ? err.message : String(err) };
  }
}

function readLegacyUserPartial(): Partial<CliConfig> {
  const raw = readUserConfigSafe().data;
  const partial: Partial<CliConfig> = {};
  if (typeof raw.endpoint === 'string' && raw.endpoint) partial.endpoint = raw.endpoint;
  if (typeof raw.apiKey === 'string' && raw.apiKey) partial.apiKey = raw.apiKey;
  return partial;
}

export function resolveCredential(
  flagKey?: string,
  env: NodeJS.ProcessEnv = process.env,
): { apiKey?: string; source: CredentialSource; storeBackend?: string } {
  if (flagKey) return { apiKey: flagKey, source: 'flag' };
  if (env.UI_HUB_API_KEY) return { apiKey: env.UI_HUB_API_KEY, source: 'env' };
  const stored = loadCredential({ env });
  if (stored?.token) return { apiKey: stored.token, source: 'store', storeBackend: stored.backend };
  const legacy = readLegacyUserPartial().apiKey;
  if (legacy) return { apiKey: legacy, source: 'userConfig' };
  return { apiKey: undefined, source: 'none' };
}

/**
 * Effective credential order: --key flag > UI_HUB_API_KEY env > OS secure store > legacy config.json key.
 * Endpoint order stays flag > UI_HUB_ENDPOINT > project .ui-hubrc.json > user config.json > DEFAULT_ENDPOINT.
 */
export function effectiveConfig(flag: Partial<CliConfig> = {}, env: NodeJS.ProcessEnv = process.env): CliConfig {
  const envCfg: Partial<CliConfig> = {
    endpoint: env.UI_HUB_ENDPOINT,
    apiKey: env.UI_HUB_API_KEY,
  };
  const userCfg = readLegacyUserPartial();
  if (!flag.apiKey && !env.UI_HUB_API_KEY) {
    const stored = loadCredential()?.token;
    if (stored) userCfg.apiKey = stored;
  }
  return resolveConfig({
    flag,
    env: envCfg,
    project: readJson(projectConfigPath()),
    user: userCfg,
  });
}

export function saveUserConfig(cfg: Partial<CliConfig> & { endpoint: string }): void {
  mkdirSync(CONFIG_DIR(), { recursive: true, mode: 0o700 });
  const clean: CliConfig = { endpoint: cfg.endpoint };
  if (typeof cfg.apiKey === 'string' && cfg.apiKey.length > 0) clean.apiKey = cfg.apiKey;
  writeFileSync(userConfigPath(), JSON.stringify(clean, null, 2) + '\n', { encoding: 'utf8', mode: 0o600 });
  try {
    chmodSync(userConfigPath(), 0o600);
  } catch {
    // best effort (e.g. Windows)
  }
}

export function clearLegacyApiKey(): void {
  const file = userConfigPath();
  if (!existsSync(file)) return;
  const safe = readUserConfigSafe();
  if (safe.data.apiKey === undefined) return;
  const existing = readLegacyUserPartial();
  saveUserConfig({ endpoint: existing.endpoint ?? DEFAULT_ENDPOINT });
}

export function keyLabel(key: string | undefined): string {
  if (!key) return 'not set';
  return key.startsWith('uh_live_') ? 'uh_live_…' : `…${key.slice(-4)}`;
}