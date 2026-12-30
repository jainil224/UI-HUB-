import { CliError, EXIT } from '../errors.js';
import { clearLegacyApiKey, readUserConfigSafe } from '../config.js';
import { AuthApiError, revokeSessionToken } from './api.js';
import { resolveAuthBase } from './resolve.js';
import { clearCredential, loadCredential } from './storage.js';

export function mapAuthApiError(err: unknown, action: string): CliError {
  if (err instanceof CliError) return err;
  if (err instanceof AuthApiError) {
    const detail = err.message || 'Request failed.';
    const codeLower = err.code.toLowerCase();
    if (
      err.status === 401 ||
      codeLower === 'invalid_token' ||
      codeLower === 'session_revoked' ||
      codeLower === 'session_expired' ||
      codeLower === 'invalid_api_key' ||
      codeLower === 'missing_token'
    ) {
      return new CliError('AUTH_ERROR', `${action}: ${detail} Run "ui-hub login" to sign in again.`, EXIT.AUTH);
    }
    if (err.status === 403 && err.code === 'SCOPE_INSUFFICIENT') {
      return new CliError('SCOPE_INSUFFICIENT', `${action}: ${detail}`, EXIT.TOOL);
    }
    if (err.status === 403 && codeLower === 'account_suspended') {
      return new CliError('ACCOUNT_SUSPENDED', `${action}: ${detail}`, EXIT.TOOL);
    }
    if (codeLower === 'network_error' || err.status === 0) {
      return new CliError('NETWORK_ERROR', `${action}: ${detail}`, EXIT.TOOL);
    }
    if (err.status === 429 || codeLower === 'rate_limited' || codeLower === 'slow_down') {
      return new CliError('RATE_LIMITED', `${action}: ${detail}`, EXIT.TOOL);
    }
    if (err.status >= 500 || codeLower === 'temporarily_unavailable' || codeLower === 'account_status_unavailable') {
      return new CliError('AUTH_SERVICE_UNAVAILABLE', `${action}: ${detail}`, EXIT.TOOL);
    }
    return new CliError('REQUEST_ERROR', `${action}: ${detail}`, EXIT.TOOL);
  }
  return new CliError('ERROR', err instanceof Error ? err.message : String(err), EXIT.TOOL);
}

export interface LogoutResult {
  ok: true;
  revokedSessions: number;
  serverRevokeFailed: boolean;
  hadLocalCredential: boolean;
  apiKeyLocalOnly: boolean;
  warnings: string[];
  message: string;
}

export interface LogoutOptions {
  endpoint: string;
  authBase?: string;
  fetchImpl?: typeof fetch;
  warn?: (line: string) => void;
}

export async function performLogout(options: LogoutOptions): Promise<LogoutResult> {
  const warn = options.warn ?? ((line: string) => console.error(line));
  const stored = loadCredential();
  const legacyRaw = readUserConfigSafe().data.apiKey;
  const legacy = typeof legacyRaw === 'string' ? legacyRaw : undefined;

  const tokensToRevoke = new Set<string>();
  if (stored?.token && stored.token.startsWith('uh_cli_')) tokensToRevoke.add(stored.token);
  if (legacy && legacy.startsWith('uh_cli_')) tokensToRevoke.add(legacy);

  const hadLocal = Boolean(stored?.token || legacy);
  const hadLiveKey = Boolean(stored?.token?.startsWith('uh_live_') || legacy?.startsWith('uh_live_'));

  clearCredential();
  clearLegacyApiKey();

  let revokedSessions = 0;
  const warnings: string[] = [];
  if (tokensToRevoke.size > 0) {
    let authBase: string | null = null;
    try {
      authBase = options.authBase || resolveAuthBase(options.endpoint);
    } catch {
      authBase = null;
    }
    if (authBase) {
      for (const t of tokensToRevoke) {
        try {
          const r = await revokeSessionToken(authBase, t, { timeoutMs: 10000, fetchImpl: options.fetchImpl });
          if (r.revoked) revokedSessions += 1;
        } catch (err) {
          warnings.push(
            `Could not revoke session on server (${err instanceof Error ? err.message : String(err)}). ` +
              'Local credentials were still removed. You can revoke sessions at https://www.uihub.codes/dashboard/mcp.',
          );
        }
      }
    }
  }
  for (const w of warnings) warn(w);

  const apiKeyLocalOnly = hadLiveKey && tokensToRevoke.size === 0;
  let message = hadLocal
    ? 'Signed out. Local CLI credentials removed. Your UI HUB account was not deleted.'
    : 'Signed out. No local CLI credentials were stored.';
  if (revokedSessions > 0) {
    message = `Signed out. Revoked ${revokedSessions} CLI session(s) on the server and removed local credentials.`;
  }
  if (apiKeyLocalOnly) {
    message +=
      ' Your uh_live_ API key was removed locally only and stays active until revoked at https://www.uihub.codes/dashboard/mcp.';
  }

  return {
    ok: true,
    revokedSessions,
    serverRevokeFailed: warnings.length > 0,
    hadLocalCredential: hadLocal,
    apiKeyLocalOnly,
    warnings,
    message,
  };
}