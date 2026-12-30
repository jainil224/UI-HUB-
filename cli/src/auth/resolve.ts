import { CliError, EXIT } from '../errors.js';

export function isLocalHostname(hostname: string): boolean {
  const h = hostname.toLowerCase();
  return h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '[::1]';
}

export function isSecureOrLocalUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.username || u.password) return false;
    return u.protocol === 'https:' || (u.protocol === 'http:' && isLocalHostname(u.hostname));
  } catch {
    return false;
  }
}

/** Auth API base: explicit flag/env override, else origin of MCP endpoint + /api/cli/auth. */
export function resolveAuthBase(
  endpoint: string,
  explicitAuthUrl?: string,
  env: NodeJS.ProcessEnv = process.env,
): string {
  const override = explicitAuthUrl || env.UI_HUB_AUTH_URL;
  if (override) {
    const cleaned = override.trim().replace(/\/+$/, '');
    if (!isSecureOrLocalUrl(cleaned)) {
      throw new CliError(
        'USAGE_ERROR',
        `Refusing non-HTTPS auth URL "${override}". Use https:// or an http://localhost URL.`,
        EXIT.USAGE,
      );
    }
    return cleaned;
  }
  let u: URL;
  try {
    u = new URL(endpoint);
  } catch {
    throw new CliError('USAGE_ERROR', `Invalid MCP endpoint URL "${endpoint}".`, EXIT.USAGE);
  }
  if (!isSecureOrLocalUrl(endpoint)) {
    throw new CliError(
      'USAGE_ERROR',
      `Refusing non-HTTPS endpoint "${endpoint}". Use https:// or an http://localhost endpoint.`,
      EXIT.USAGE,
    );
  }
  return `${u.origin}/api/cli/auth`;
}

export function resolveReturnedMcpEndpoint(value: unknown, fallback: string): string {
  if (typeof value === 'string' && isSecureOrLocalUrl(value)) return value;
  return fallback;
}