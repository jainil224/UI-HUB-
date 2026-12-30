import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CliAuthApiError,
  USER_CODE_RE,
  approveCliRequest,
  denyCliRequest,
  ensureCsrf,
  extractUserCodeFromSearch,
  hasUserCodeParam,
  isDirectConnectMode,
  isValidUserCode,
  lookupUserCodeRequest,
  normalizeUserCodeInput,
  resetCliAuthClientState,
  resolveCliAuthApiBase,
  terminalKindFromError,
  terminalKindFromStatus,
} from './cliAuth';

function jsonResponse(status: number, body: unknown, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

const pendingLookup = {
  request_id: 'req-1',
  status: 'pending',
  client_name: 'UI HUB CLI',
  device_name: 'DEV-PC',
  os: 'win32',
  platform: 'x64',
  cli_version: '0.1.1',
  scopes: [{ id: 'components:read', label: 'Search', description: 'Search catalog' }],
  scope_ids: ['components:read'],
  created_at: 1,
  expires_at: Date.now() + 300000,
  expires_in_seconds: 300,
};

describe('cliAuth pure helpers', () => {
  it('normalizes user codes to XXXX-XXXX from the unambiguous alphabet', () => {
    expect(normalizeUserCodeInput('abcd-efgh')).toBe('ABCD-EFGH');
    expect(normalizeUserCodeInput('  abcd efgh  ')).toBe('ABCD-EFGH');
    expect(normalizeUserCodeInput('ab')).toBe('AB');
    expect(normalizeUserCodeInput('abcdefghijkl')).toBe('ABCD-EFGH');
  });

  it('validates only 4-4 codes in the exact alphabet (no O, I, 0, 1)', () => {
    expect(isValidUserCode('ABCD-EFGH')).toBe(true);
    expect(isValidUserCode('abcd-efgh')).toBe(true);
    expect(isValidUserCode('ABCD-EFGI')).toBe(false); // contains I
    expect(isValidUserCode('ABCD-EFG0')).toBe(false); // contains 0
    expect(isValidUserCode('ABCD-EFG1')).toBe(false); // contains 1
    expect(isValidUserCode('ABCDEFGH')).toBe(true); // normalized to ABCD-EFGH
    expect(normalizeUserCodeInput('ABC-DEFGH')).toBe('ABCD-EFGH');
    expect(isValidUserCode('ABC-DEF')).toBe(false);
    expect(isValidUserCode('')).toBe(false);
    expect(USER_CODE_RE.test('2345-6789')).toBe(true);
  });

  it('reads only user_code from query params and ignores open-redirect params', () => {
    expect(extractUserCodeFromSearch('?user_code=abcd-efgh')).toBe('ABCD-EFGH');
    expect(
      extractUserCodeFromSearch('?redirect=https://evil.example&next=//evil.example&returnTo=https://evil.example&redirect_uri=https://evil.example&user_code=abcd-efgh'),
    ).toBe('ABCD-EFGH');
    expect(extractUserCodeFromSearch('?redirect=https://evil.example')).toBeNull();
    expect(extractUserCodeFromSearch('?user_code=not-valid!')).toBeNull();
    expect(extractUserCodeFromSearch('?user_code=')).toBeNull();
    expect(hasUserCodeParam('?user_code=bad')).toBe(true);
    expect(hasUserCodeParam('?next=/dashboard')).toBe(false);
  });

  it('detects direct-connect mode only from exact connect=1 flag', () => {
    expect(isDirectConnectMode('?user_code=ABCD-EFGH&connect=1')).toBe(true);
    expect(isDirectConnectMode('?connect=1&user_code=ABCD-EFGH')).toBe(true);
    expect(isDirectConnectMode('?user_code=ABCD-EFGH')).toBe(false);
    expect(isDirectConnectMode('?connect=true')).toBe(false);
    expect(isDirectConnectMode('?connect=2')).toBe(false);
    expect(isDirectConnectMode('')).toBe(false);
  });
  it('resolves API base from env override, dev default, or same-origin prod', () => {
    expect(resolveCliAuthApiBase({ VITE_CLI_AUTH_API_BASE: 'https://api.example.com/api/cli/auth/', DEV: false })).toBe('https://api.example.com/api/cli/auth');
    expect(resolveCliAuthApiBase({ VITE_CLI_AUTH_API_BASE: 'not a url', DEV: true })).toBe('http://localhost:3001/api/cli/auth');
    expect(resolveCliAuthApiBase({ DEV: true })).toBe('http://localhost:3001/api/cli/auth');
    expect(resolveCliAuthApiBase({ DEV: false })).toBe('/api/cli/auth');
    expect(resolveCliAuthApiBase({ VITE_CLI_AUTH_API_BASE: 'javascript:alert(1)', DEV: false })).toBe('/api/cli/auth');
  });

  it('maps statuses and API errors to terminal states', () => {
    expect(terminalKindFromStatus('approved')).toBe('approved');
    expect(terminalKindFromStatus('denied')).toBe('denied');
    expect(terminalKindFromStatus('expired')).toBe('expired');
    expect(terminalKindFromStatus('cancelled')).toBe('cancelled');
    expect(terminalKindFromStatus('exchanged')).toBe('exchanged');
    expect(terminalKindFromStatus('pending')).toBeNull();

    expect(terminalKindFromError(new CliAuthApiError('expired_token', 'x', 410))).toBe('expired');
    expect(terminalKindFromError(new CliAuthApiError('invalid_user_code', 'x', 404))).toBe('invalid');
    expect(terminalKindFromError(new CliAuthApiError('access_denied', 'x', 400))).toBe('denied');
    expect(terminalKindFromError(new CliAuthApiError('already_decided', 'x', 409, { status: 'denied' }))).toBe('denied');
    expect(terminalKindFromError(new CliAuthApiError('already_decided', 'x', 409, { status: 'approved' }))).toBe('exchanged');
    expect(terminalKindFromError(new CliAuthApiError('account_suspended', 'x', 403))).toBeNull();
    expect(terminalKindFromError(new Error('boom'))).toBeNull();
  });
});

describe('cliAuth API client', () => {
  beforeEach(() => {
    resetCliAuthClientState();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('fetches CSRF once and echoes x-csrf-token on lookup with credentials include', async () => {
    const calls: Array<{ url: string; init: RequestInit }> = [];
    const fetchMock = vi.fn(async (url: string, init: RequestInit = {}) => {
      calls.push({ url: String(url), init });
      if (String(url).endsWith('/csrf')) return jsonResponse(200, { csrfToken: 'csrf-token-1' });
      return jsonResponse(200, pendingLookup);
    });
    vi.stubGlobal('fetch', fetchMock);

    await lookupUserCodeRequest('ABCD-EFGH');
    await lookupUserCodeRequest('ABCD-EFGH');

    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(calls[0].url.endsWith('/csrf')).toBe(true);
    expect(calls[1].url.endsWith('/lookup')).toBe(true);
    const headers = calls[1].init.headers as Record<string, string>;
    expect(headers['x-csrf-token']).toBe('csrf-token-1');
    expect(calls[1].init.credentials).toBe('include');
  });

  it('retries exactly once after csrf_rejected by refreshing CSRF token', async () => {
    let csrfCalls = 0;
    let lookupCalls = 0;
    const fetchMock = vi.fn(async (url: string) => {
      if (String(url).endsWith('/csrf')) {
        csrfCalls += 1;
        return jsonResponse(200, { csrfToken: `csrf-${csrfCalls}` });
      }
      lookupCalls += 1;
      if (lookupCalls === 1) return jsonResponse(403, { error: 'csrf_rejected', message: 'bad csrf' });
      return jsonResponse(200, pendingLookup);
    });
    vi.stubGlobal('fetch', fetchMock);

    const res = await lookupUserCodeRequest('ABCD-EFGH');
    expect(res.request_id).toBe('req-1');
    expect(csrfCalls).toBe(2);
    expect(lookupCalls).toBe(2);
  });

  it('sends Bearer Firebase ID token on approve and deny', async () => {
    const seenAuth: string[] = [];
    const fetchMock = vi.fn(async (url: string, init: RequestInit = {}) => {
      if (String(url).endsWith('/csrf')) return jsonResponse(200, { csrfToken: 'tok' });
      seenAuth.push(String((init.headers as Record<string, string>).Authorization || ''));
      return jsonResponse(200, { ok: true, status: String(url).endsWith('/deny') ? 'denied' : 'approved', request_id: 'req-1' });
    });
    vi.stubGlobal('fetch', fetchMock);

    await approveCliRequest('ABCD-EFGH', ['components:read'], 'firebase-id-token');
    await denyCliRequest('ABCD-EFGH', 'firebase-id-token');
    expect(seenAuth).toEqual(['Bearer firebase-id-token', 'Bearer firebase-id-token']);
  });

  it('maps network failures to CliAuthApiError without leaking payloads', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('Failed to fetch'); }));
    await expect(ensureCsrf()).rejects.toMatchObject({ code: 'network_error' });
  });
});