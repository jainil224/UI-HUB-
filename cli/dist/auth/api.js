import { CliError, EXIT } from '../errors.js';
import { isSecureOrLocalUrl } from './resolve.js';
export class AuthApiError extends Error {
    status;
    code;
    retryAfterSeconds;
    details;
    constructor(status, code, message, details, retryAfterSeconds) {
        super(message);
        this.name = 'AuthApiError';
        this.status = status;
        this.code = code;
        this.details = details;
        this.retryAfterSeconds = retryAfterSeconds;
    }
}
function parseRetryAfter(header) {
    if (!header)
        return undefined;
    const n = Number(header);
    if (Number.isFinite(n) && n > 0)
        return n;
    const when = Date.parse(header);
    if (Number.isFinite(when))
        return Math.max(1, Math.ceil((when - Date.now()) / 1000));
    return undefined;
}
export async function requestAuthJson(authBase, path, options = {}) {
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
    if (typeof timer.unref === 'function')
        timer.unref();
    try {
        const headers = { Accept: 'application/json' };
        if (options.method === 'POST' || options.body !== undefined)
            headers['Content-Type'] = 'application/json';
        if (options.token)
            headers.Authorization = `Bearer ${options.token}`;
        let res;
        try {
            res = await (options.fetchImpl ?? globalThis.fetch)(url, {
                method: options.method ?? 'GET',
                headers,
                body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
                signal: controller.signal,
            });
        }
        catch (err) {
            if (outerSignal?.aborted) {
                throw new CliError('CANCELLED', 'Operation cancelled.', EXIT.CANCELLED);
            }
            throw new AuthApiError(0, 'network_error', `Could not reach the UI HUB auth service at ${base}. Check your internet connection.`);
        }
        const retryAfterSeconds = parseRetryAfter(res.headers.get('retry-after'));
        let data = null;
        try {
            const text = await res.text();
            if (text) {
                const parsed = JSON.parse(text);
                if (parsed && typeof parsed === 'object')
                    data = parsed;
            }
        }
        catch {
            data = null;
        }
        if (!res.ok) {
            const code = (typeof data?.error === 'string' && data.error) ||
                (res.status === 429 ? 'rate_limited' : `http_${res.status}`);
            const msg = (typeof data?.message === 'string' && data.message) ||
                (typeof data?.error_description === 'string' && data.error_description) ||
                `Auth request failed with HTTP ${res.status}.`;
            throw new AuthApiError(res.status, code, msg, data ?? undefined, retryAfterSeconds);
        }
        return (data ?? {});
    }
    finally {
        clearTimeout(timer);
        outerSignal?.removeEventListener('abort', onOuterAbort);
    }
}
export function startDeviceAuthorization(authBase, params, options = {}) {
    return requestAuthJson(authBase, '/device', {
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
export function pollToken(authBase, deviceCode, codeVerifier, options = {}) {
    return requestAuthJson(authBase, '/token', {
        ...options,
        method: 'POST',
        body: {
            device_code: deviceCode,
            code_verifier: codeVerifier,
            grant_type: 'urn:ietf:params:oauth:grant-type:device_code',
        },
    });
}
export function cancelDeviceAuthorization(authBase, deviceCode, options = {}) {
    return requestAuthJson(authBase, '/cancel', {
        ...options,
        method: 'POST',
        body: { device_code: deviceCode },
    });
}
export function revokeSessionToken(authBase, token, options = {}) {
    return requestAuthJson(authBase, '/revoke', {
        ...options,
        method: 'POST',
        token,
        body: {},
    });
}
export function fetchMe(authBase, token, options = {}) {
    return requestAuthJson(authBase, '/me', { ...options, method: 'GET', token });
}
export function fetchUsage(authBase, token, options = {}) {
    return requestAuthJson(authBase, '/usage', { ...options, method: 'GET', token });
}
export function fetchAuthHealth(authBase, options = {}) {
    return requestAuthJson(authBase, '/health', { ...options, method: 'GET' });
}
