import { CliError, EXIT } from '../errors.js';
import { isSecureOrLocalUrl } from './resolve.js';

export class AuthApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly retryAfterSeconds?: number;
  readonly details?: Record<string, unknown>;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: Record<string, unknown>,
    retryAfterSeconds?: number,
  ) {
    super(message);
    this.name = 'AuthApiError';
    this.status = status;
    this.code = code;
    this.details = details;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export interface RequestOptions {
  method?: 'GET' | 'POST';
  body?: Record<string, unknown>;
  token?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  signal?: AbortSignal;
}

function parseRetryAfter(header: string | null): number | undefined {
  if (!header) return undefined;
  const n = Number(header);
  if (Number.isFinite(n) && n > 0) return n;
  const when = Date.parse(header);
  if (Number.isFinite(when)) return Math.max(1, Math.ceil((when - Date.now()) / 1000));
  return undefined;
}

export async function requestAuthJson<T = Record<string, any>>(
  authBase: string,
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const base = authBase.replace(/\/+$/, '');
  if (!isSecureOrLocalUrl(base)) {
    throw new CliError('USAGE_ERROR', `Auth API base must be HTTPS (or http://localhost). Got "${authBase}".`, EXIT.USAGE);
  }
  const url = `${base}${path.startsWith('/') ? path : `/${path}`}`;
  const controller = new AbortController();
  const outerSignal = options.signal;
  const onOuterAbort = () => controller.abort();
  if (outerSignal) {
    if (outerSignal.aborted) {
      throw new CliError('CANCELLED', 'Operation cancelled.', EXIT.CANCELLED);
    }
    outerSignal.addEventListener('abort', onOuterAbort, { once: true });
  }
  const timeoutMs = options.timeoutMs ?? 15000;
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  if (typeof (timer as any).unref === 'function') (timer as any).unref();

  try {
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (options.method === 'POST' || options.body !== undefined) headers['Content-Type'] = 'application/json';
    if (options.token) headers.Authorization = `Bearer ${options.token}`;

    let res: Response;
    try {
      res = await (options.fetchImpl ?? globalThis.fetch)(url, {
        method: options.method ?? 'GET',
        headers,
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
        signal: controller.signal,
      });
    } catch (err) {
      if (outerSignal?.aborted) {
        throw new CliError('CANCELLED', 'Operation cancelled.', EXIT.CANCELLED);
      }
      throw new AuthApiError(
        0,
        'network_error',
        `Could not reach the UI HUB auth service at ${base}. Check your internet connection.`,
      );
    }

    const retryAfterSeconds = parseRetryAfter(res.headers.get('retry-after'));
    let data: Record<string, any> | null = null;
    try {
      const text = await res.text();
      if (text) {
        const parsed = JSON.parse(text);
        if (parsed && typeof parsed === 'object') data = parsed as Record<string, any>;
      }
    } catch {
      data = null;
    }

    if (!res.ok) {
      const code =
        (typeof data?.error === 'string' && data.error) ||
        (res.status === 429 ? 'rate_limited' : `http_${res.status}`);
      const msg =
        (typeof data?.message === 'string' && data.message) ||
        (typeof data?.error_description === 'string' && data.error_description) ||
        `Auth request failed with HTTP ${res.status}.`;
      throw new AuthApiError(res.status, code, msg, data ?? undefined, retryAfterSeconds);
    }
    return (data ?? {}) as T;
  } finally {
    clearTimeout(timer);
    outerSignal?.removeEventListener('abort', onOuterAbort);
  }
}
export interface DeviceStartResponse {
  device_code: string;
  user_code: string;
  verification_uri: string;
  verification_uri_complete: string;
  expires_in: number;
  interval: number;
  request_id: string;
}

export interface TokenSuccessResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
  session_id: string;
  expires_at: number | string;
  mcp_endpoint?: string;
}

export interface MeResponse {
  user: { uid: string; email: string; name: string };
  tier: string;
  authType: 'cli_session' | 'api_key';
  scopes: string[] | null;
  session: { id: string; createdAt: number; lastUsedAt: number | null; expiresAt: number; deviceName: string; scopes: string[] } | null;
  key: { id: string; prefix: string; name: string } | null;
}

export interface UsageResponse {
  user: { uid: string; email: string; name: string };
  plan: { tier: string };
  limits: { dailyLimit: number | null; unlimited: boolean; window: string; resetAt: number; source: string };
  usage: { today: number; remaining: number | null; window: string; resetAt: number; source: string };
  permissions: { authType: 'cli_session' | 'api_key'; scopes: string[] | null };
}

export interface AuthHealthResponse {
  ok: boolean;
  status?: string;
  mongo?: string;
  service?: string;
  verification_uri?: string;
}

export function startDeviceAuthorization(
  authBase: string,
  params: { codeChallenge: string; cliVersion: string; os: string; platform: string; deviceName: string; clientName?: string; mode?: 'automatic' | 'manual'; editor?: string },
  options: RequestOptions = {},
): Promise<DeviceStartResponse> {
  return requestAuthJson<DeviceStartResponse>(authBase, '/device', {
    ...options,
    method: 'POST',
    body: {
      code_challenge: params.codeChallenge,
      code_challenge_method: 'S256',
      client_name: params.clientName ?? 'UI HUB CLI',
      cli_version: params.cliVersion,
      os: params.os,
      platform: params.platform,
      device_name: params.deviceName,
      ...(params.mode ? { mode: params.mode } : {}),
      ...(params.editor ? { editor: params.editor } : {}),
    },
  });
}

export function pollToken(
  authBase: string,
  deviceCode: string,
  codeVerifier: string,
  options: RequestOptions = {},
): Promise<TokenSuccessResponse> {
  return requestAuthJson<TokenSuccessResponse>(authBase, '/token', {
    ...options,
    method: 'POST',
    body: {
      device_code: deviceCode,
      code_verifier: codeVerifier,
      grant_type: 'urn:ietf:params:oauth:grant-type:device_code',
    },
  });
}

export function cancelDeviceAuthorization(
  authBase: string,
  deviceCode: string,
  options: RequestOptions = {},
): Promise<{ ok: boolean }> {
  return requestAuthJson(authBase, '/cancel', {
    ...options,
    method: 'POST',
    body: { device_code: deviceCode },
  });
}

export function revokeSessionToken(
  authBase: string,
  token: string,
  options: RequestOptions = {},
): Promise<{ ok: boolean; revoked: boolean }> {
  return requestAuthJson(authBase, '/revoke', {
    ...options,
    method: 'POST',
    token,
    body: {},
  });
}

export function fetchMe(authBase: string, token: string, options: RequestOptions = {}): Promise<MeResponse> {
  return requestAuthJson<MeResponse>(authBase, '/me', { ...options, method: 'GET', token });
}

export function fetchUsage(authBase: string, token: string, options: RequestOptions = {}): Promise<UsageResponse> {
  return requestAuthJson<UsageResponse>(authBase, '/usage', { ...options, method: 'GET', token });
}

export function fetchAuthHealth(authBase: string, options: RequestOptions = {}): Promise<AuthHealthResponse> {
  return requestAuthJson<AuthHealthResponse>(authBase, '/health', { ...options, method: 'GET' });
}