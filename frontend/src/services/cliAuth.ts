/**
 * Client for the CLI browser-authorization API (`/api/cli/auth`).
 *
 * Security contract:
 * - Never handles, receives, stores, or renders tokens (`uh_cli_` or otherwise).
 * - Holds the CSRF token only in module memory (never localStorage/cookies JS-readable value).
 * - Only reads `user_code` from the page query string; redirect/next/returnTo params are ignored.
 */

export const USER_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const USER_CODE_RE = /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{4}-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{4}$/;

export function normalizeUserCodeInput(raw: string): string {
  const compact = String(raw || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 8);
  if (compact.length <= 4) return compact;
  return `${compact.slice(0, 4)}-${compact.slice(4)}`;
}

export function isValidUserCode(value: string | null | undefined): boolean {
  if (typeof value !== 'string' || !value.trim()) return false;
  return USER_CODE_RE.test(normalizeUserCodeInput(value));
}

/** Only `user_code` is read from query parameters. All redirect params are ignored. */
export function extractUserCodeFromSearch(search: string): string | null {
  try {
    const params = new URLSearchParams(search || '');
    const raw = params.get('user_code');
    if (!raw || !isValidUserCode(raw)) return null;
    return normalizeUserCodeInput(raw);
  } catch {
    return null;
  }
}

/** Direct-connect mode is signaled only by the exact `connect=1` flag from the CLI. */
export function isDirectConnectMode(search: string): boolean {
  try {
    return new URLSearchParams(search || '').get('connect') === '1';
  } catch {
    return false;
  }
}

export function hasUserCodeParam(search: string): boolean {
  try {
    return new URLSearchParams(search || '').has('user_code');
  } catch {
    return false;
  }
}

export interface CliAuthBaseEnv {
  VITE_CLI_AUTH_API_BASE?: string;
  DEV?: boolean;
}

export function resolveCliAuthApiBase(env: CliAuthBaseEnv): string {
  const configured = (env.VITE_CLI_AUTH_API_BASE || '').trim();
  if (configured) {
    try {
      const u = new URL(configured);
      if (u.protocol === 'http:' || u.protocol === 'https:') {
        return configured.replace(/\/+$/, '');
      }
    } catch {
      // fall through to defaults
    }
  }
  if (env.DEV) return 'http://localhost:3001/api/cli/auth';
  return '/api/cli/auth';
}

export const CLI_AUTH_API_BASE = resolveCliAuthApiBase({
  VITE_CLI_AUTH_API_BASE: import.meta.env.VITE_CLI_AUTH_API_BASE,
  DEV: import.meta.env.DEV,
});

export class CliAuthApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: Record<string, unknown>;

  constructor(code: string, message: string, status: number, details: Record<string, unknown> = {}) {
    super(message);
    this.name = 'CliAuthApiError';
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

export interface ScopeOption {
  id: string;
  label: string;
  description: string;
}

export interface LookupResponse {
  request_id: string;
  status: string;
  client_name: string;
  device_name: string;
  os: string | null;
  platform: string | null;
  cli_version: string | null;
  scopes: ScopeOption[];
  scope_ids: string[];
  created_at: number;
  expires_at: number;
  expires_in_seconds: number;
}

export interface DecisionResponse {
  ok: boolean;
  status: string;
  request_id: string;
}

export type TerminalKind = 'approved' | 'denied' | 'expired' | 'invalid' | 'exchanged' | 'cancelled';

export function terminalKindFromStatus(status: string | null | undefined): TerminalKind | null {
  switch (status) {
    case 'approved': return 'approved';
    case 'denied': return 'denied';
    case 'expired': return 'expired';
    case 'cancelled': return 'cancelled';
    case 'exchanged': return 'exchanged';
    case 'invalid': return 'invalid';
    default: return null;
  }
}

export function terminalKindFromError(err: unknown): TerminalKind | null {
  if (!(err instanceof CliAuthApiError)) return null;
  if (err.code === 'expired_token' || err.status === 410) return 'expired';
  if (err.code === 'invalid_user_code' || err.status === 404) return 'invalid';
  if (err.code === 'access_denied') return 'denied';
  if (err.code === 'already_decided') {
    const inner = terminalKindFromStatus(typeof err.details.status === 'string' ? err.details.status : null);
    // `already_decided` with status `approved` means a decision already happened (not this click).
    if (inner === 'denied' || inner === 'expired' || inner === 'cancelled') return inner;
    return 'exchanged';
  }
  return null;
}

let csrfTokenMemory: string | null = null;

/** Test-only reset so isolated tests never share CSRF memory. */
export function resetCliAuthClientState(): void {
  csrfTokenMemory = null;
}

async function requestJson<T>(path: string, init: RequestInit, timeoutMs = 15000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let res: Response;
  try {
    res = await fetch(`${CLI_AUTH_API_BASE}${path}`, {
      ...init,
      credentials: 'include',
      signal: controller.signal,
    });
  } catch (err: any) {
    if (err?.name === 'AbortError') {
      throw new CliAuthApiError('request_timeout', 'Request timed out. Check your connection and try again.', 0);
    }
    throw new CliAuthApiError('network_error', 'Could not reach the authorization service. Check your connection and try again.', 0);
  } finally {
    clearTimeout(timer);
  }

  const text = await res.text();
  let body: Record<string, unknown> = {};
  if (text) {
    try {
      body = JSON.parse(text) as Record<string, unknown>;
    } catch {
      body = {};
    }
  }
  if (!res.ok) {
    const code = typeof body.error === 'string' ? body.error : `http_${res.status}`;
    const message =
      (typeof body.message === 'string' && body.message) ||
      (typeof body.error_description === 'string' && body.error_description) ||
      (typeof body.error === 'string' && !code.startsWith('http_') ? body.message as string || friendlyDefaultMessage(code) : '') ||
      friendlyDefaultMessage(code, res.status);
    throw new CliAuthApiError(code, message, res.status, body);
  }
  return body as T;
}

function friendlyDefaultMessage(code: string, status = 0): string {
  switch (code) {
    case 'rate_limited': return 'Too many attempts. Please wait a few minutes and try again.';
    case 'account_suspended': return 'This account is suspended and cannot authorize CLI access.';
    case 'account_status_unavailable': return 'Could not verify account standing right now. Please try again shortly.';
    case 'https_required': return 'Authorization requires a secure HTTPS connection.';
    case 'origin_rejected':
    case 'csrf_rejected': return 'Security check failed. Refresh the page and try again.';
    case 'invalid_token':
    case 'missing_token': return 'Please sign in again to continue.';
    default:
      return status >= 500
        ? 'The authorization service is temporarily unavailable. Please try again shortly.'
        : 'The request could not be completed. Please try again.';
  }
}

export async function ensureCsrf(force = false): Promise<string> {
  if (csrfTokenMemory && !force) return csrfTokenMemory;
  const res = await requestJson<{ csrfToken?: string }>('/csrf', { method: 'GET' });
  if (!res.csrfToken || typeof res.csrfToken !== 'string') {
    throw new CliAuthApiError('csrf_unavailable', 'Could not initialize security token. Refresh and try again.', 0);
  }
  csrfTokenMemory = res.csrfToken;
  return csrfTokenMemory;
}

async function postWithCsrf<T>(path: string, payload: Record<string, unknown>, idToken?: string | null, allowRetry = true): Promise<T> {
  const token = await ensureCsrf();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-csrf-token': token,
  };
  if (idToken) headers.Authorization = `Bearer ${idToken}`;

  try {
    return await requestJson<T>(path, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });
  } catch (err) {
    if (allowRetry && err instanceof CliAuthApiError && err.code === 'csrf_rejected') {
      await ensureCsrf(true);
      return postWithCsrf<T>(path, payload, idToken, false);
    }
    throw err;
  }
}

export function lookupUserCodeRequest(userCode: string): Promise<LookupResponse> {
  return postWithCsrf<LookupResponse>('/lookup', { user_code: userCode });
}

export function approveCliRequest(userCode: string, scopes: string[], idToken: string): Promise<DecisionResponse> {
  return postWithCsrf<DecisionResponse>('/approve', { user_code: userCode, scopes }, idToken);
}

export function denyCliRequest(userCode: string, idToken: string): Promise<DecisionResponse> {
  return postWithCsrf<DecisionResponse>('/deny', { user_code: userCode }, idToken);
}