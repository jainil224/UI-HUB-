import { hostname as osHostname } from 'node:os';
import { CliError, EXIT } from '../errors.js';
import { saveUserConfig } from '../config.js';
import { saveCredential } from './storage.js';
import { isSecureOrLocalUrl, resolveAuthBase, resolveReturnedMcpEndpoint } from './resolve.js';
import { openBrowser } from './browser.js';
import { AuthApiError, cancelDeviceAuthorization, fetchMe, pollToken, startDeviceAuthorization, } from './api.js';
import { createPkcePair } from './pkce.js';
export function osDisplayName(platform = process.platform) {
    if (platform === 'win32')
        return 'windows';
    if (platform === 'darwin')
        return 'macos';
    if (platform === 'linux')
        return 'linux';
    return platform;
}
function defaultSleep(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}
async function abortableSleep(ms, signal, sleepImpl) {
    if (signal?.aborted || ms <= 0)
        return;
    if (!signal) {
        await sleepImpl(ms);
        return;
    }
    let onAbort;
    const abortPromise = new Promise((resolve) => {
        onAbort = () => resolve();
        signal.addEventListener('abort', onAbort, { once: true });
    });
    try {
        await Promise.race([sleepImpl(ms), abortPromise]);
    }
    finally {
        if (onAbort)
            signal.removeEventListener('abort', onAbort);
    }
}
function isTransientError(err) {
    return err.code === 'network_error' || err.status === 0 || err.status >= 500 || err.code === 'temporarily_unavailable';
}
function publicOsHostname(fallback) {
    const cleaned = fallback.replace(/[^A-Za-z0-9 ._-]/g, '').trim().slice(0, 60);
    return cleaned || 'Terminal';
}
export async function runBrowserDeviceFlow(options) {
    const authBase = resolveAuthBase(options.endpoint, options.authBase);
    const errLog = options.errLog ?? ((line) => console.error(line));
    const now = options.now ?? (() => Date.now());
    const sleepImpl = options.sleepImpl ?? defaultSleep;
    const pasteOnly = options.pasteOnly === true;
    const pair = createPkcePair();
    let verifier = pair.verifier;
    const controller = new AbortController();
    const outerSignal = options.signal;
    let cancelled = outerSignal?.aborted === true;
    const onOuterAbort = () => {
        cancelled = true;
        controller.abort();
    };
    const onSigint = () => {
        cancelled = true;
        controller.abort();
    };
    if (outerSignal) {
        if (outerSignal.aborted)
            controller.abort();
        else
            outerSignal.addEventListener('abort', onOuterAbort, { once: true });
    }
    else {
        process.on('SIGINT', onSigint);
    }
    const signal = controller.signal;
    let device = null;
    const abandonAndThrow = async () => {
        if (device?.device_code) {
            try {
                await cancelDeviceAuthorization(authBase, device.device_code, { timeoutMs: 3000, fetchImpl: options.fetchImpl });
            }
            catch {
                // best-effort abandon; local cancellation still succeeds
            }
        }
        throw new CliError('CANCELLED', 'Sign-in cancelled. Pending browser request abandoned.', EXIT.CANCELLED);
    };
    try {
        if (cancelled)
            await abandonAndThrow();
        try {
            device = await startDeviceAuthorization(authBase, {
                codeChallenge: pair.challenge,
                cliVersion: options.cliVersion,
                os: osDisplayName(options.platform ?? process.platform),
                platform: options.platform ?? process.platform,
                deviceName: publicOsHostname(options.hostname ?? osHostname()),
                ...(options.mode ? { mode: options.mode } : {}),
                ...(options.editor ? { editor: options.editor } : {}),
            }, { fetchImpl: options.fetchImpl, signal });
        }
        catch (err) {
            if (signal.aborted || cancelled)
                await abandonAndThrow();
            if (err instanceof AuthApiError) {
                if (err.code === 'rate_limited' || err.status === 429) {
                    throw new CliError('RATE_LIMITED', `${err.message} Wait a few minutes before retrying "ui-hub login".`, EXIT.TOOL);
                }
                if (err.code === 'network_error') {
                    throw new CliError('NETWORK_ERROR', `${err.message} No sign-in request was started.`, EXIT.TOOL);
                }
                if (err.status >= 500) {
                    throw new CliError('HTTP_ERROR', `The UI HUB auth service is unavailable right now (HTTP ${err.status}). Try again shortly.`, EXIT.TOOL);
                }
                throw new CliError('AUTH_ERROR', `Could not start browser sign-in: ${err.message}`, EXIT.AUTH);
            }
            throw err;
        }
        const fallbackVerifyUri = `${new URL(authBase).origin}/cli/auth`;
        const verificationUri = isSecureOrLocalUrl(device.verification_uri)
            ? device.verification_uri.replace(/\/+$/, '')
            : fallbackVerifyUri;
        const baseCompleteUrl = isSecureOrLocalUrl(device.verification_uri_complete)
            ? device.verification_uri_complete
            : `${verificationUri}?user_code=${encodeURIComponent(device.user_code)}`;
        const urlParams = new URLSearchParams();
        if (options.connectMode)
            urlParams.set('connect', '1');
        if (options.mode)
            urlParams.set('mode', options.mode);
        if (options.editor)
            urlParams.set('editor', options.editor);
        const extra = urlParams.toString();
        const completeUrl = extra
            ? `${baseCompleteUrl}${baseCompleteUrl.includes('?') ? '&' : '?'}${extra}`
            : baseCompleteUrl;
        errLog('UI HUB');
        errLog('');
        errLog(options.connectMode ? 'Connect UI HUB to your AI editor.' : 'Sign in to use your UI HUB account.');
        errLog('');
        let openedBrowser = false;
        if (!pasteOnly) {
            errLog('Opening your browser...');
            const openFn = options.openBrowserImpl ?? ((url) => openBrowser(url));
            openedBrowser = await openFn(completeUrl).catch(() => false);
        }
        if (pasteOnly) {
            errLog('Open this URL on any device (browser auto-open skipped):');
        }
        else if (openedBrowser) {
            errLog('If the browser does not open, visit:');
        }
        else {
            errLog('Browser could not be opened automatically. Open this URL manually:');
        }
        errLog('');
        errLog(`  ${completeUrl}`);
        errLog('');
        errLog(`  Verification code: ${device.user_code}`);
        errLog(`  Expires in: ${device.expires_in}s`);
        errLog('');
        errLog('Only approve this request if you started it in your own terminal.');
        errLog('');
        errLog('Waiting for approval... (Ctrl+C to cancel)');
        let intervalSec = Math.max(1, Number(device.interval) || 5);
        const deadline = now() + Math.max(1, Number(device.expires_in) || 600) * 1000;
        let firstPoll = true;
        let transientCount = 0;
        while (true) {
            if (signal.aborted || cancelled)
                await abandonAndThrow();
            if (now() >= deadline) {
                throw new CliError('AUTH_ERROR', 'Sign-in request expired before approval. Run "ui-hub login" to try again.', EXIT.AUTH);
            }
            if (!firstPoll) {
                await abortableSleep(intervalSec * 1000, signal, sleepImpl);
            }
            firstPoll = false;
            if (signal.aborted || cancelled)
                await abandonAndThrow();
            if (now() >= deadline) {
                throw new CliError('AUTH_ERROR', 'Sign-in request expired before approval. Run "ui-hub login" to try again.', EXIT.AUTH);
            }
            try {
                const tok = await pollToken(authBase, device.device_code, verifier, {
                    fetchImpl: options.fetchImpl,
                    signal,
                });
                verifier = null;
                if (!tok || typeof tok.access_token !== 'string' || !tok.access_token) {
                    throw new CliError('AUTH_ERROR', 'Token endpoint returned an invalid response. Run "ui-hub login" to retry.', EXIT.AUTH);
                }
                const mcpEndpoint = resolveReturnedMcpEndpoint(tok.mcp_endpoint, options.endpoint);
                const saved = options.saveCredentialImpl
                    ? options.saveCredentialImpl(tok.access_token)
                    : saveCredential(tok.access_token);
                if (options.saveUserConfigImpl) {
                    options.saveUserConfigImpl(mcpEndpoint);
                }
                else {
                    saveUserConfig({ endpoint: mcpEndpoint });
                }
                let me = null;
                try {
                    me = options.fetchMeImpl
                        ? await options.fetchMeImpl(authBase, tok.access_token)
                        : await fetchMe(authBase, tok.access_token, { fetchImpl: options.fetchImpl });
                }
                catch {
                    me = null;
                }
                const scopeList = Array.isArray(tok.scope)
                    ? tok.scope
                    : typeof tok.scope === 'string' && tok.scope
                        ? tok.scope.split(/\s+/)
                        : [];
                return {
                    token: tok.access_token,
                    authType: 'cli_session',
                    mcpEndpoint,
                    sessionId: tok.session_id || '',
                    scopes: scopeList,
                    storageBackend: saved.backend,
                    storagePath: saved.path,
                    warning: saved.warning,
                    user: me?.user ?? null,
                    tier: me?.tier ?? null,
                    expiresIn: tok.expires_in,
                    expiresAt: tok.expires_at,
                    userCode: device.user_code,
                    verificationUri,
                    openedBrowser,
                };
            }
            catch (err) {
                if (err instanceof CliError && err.code === 'CANCELLED')
                    await abandonAndThrow();
                if (signal.aborted || cancelled)
                    await abandonAndThrow();
                if (err instanceof CliError && err.exitCode !== EXIT.AUTH)
                    throw err;
                if (err instanceof AuthApiError) {
                    if (err.code === 'authorization_pending') {
                        transientCount = 0;
                        continue;
                    }
                    if (err.code === 'slow_down') {
                        intervalSec = Math.max(intervalSec + 5, err.retryAfterSeconds ?? 0);
                        errLog(`Server requested slower polling (slow_down). Checking every ${intervalSec}s.`);
                        continue;
                    }
                    if (err.code === 'rate_limited' && err.status === 429) {
                        intervalSec = Math.max(intervalSec, err.retryAfterSeconds ?? 15, 10);
                        errLog(`Rate limit reached while polling. Backing off to ${intervalSec}s between checks.`);
                        continue;
                    }
                    if (err.code === 'access_denied') {
                        throw new CliError('AUTH_ERROR', `Sign-in was denied or cancelled. Run "ui-hub login" to try again.`, EXIT.AUTH);
                    }
                    if (err.code === 'expired_token') {
                        throw new CliError('AUTH_ERROR', 'Sign-in request expired. Run "ui-hub login" to try again.', EXIT.AUTH);
                    }
                    if (err.code === 'invalid_grant') {
                        throw new CliError('AUTH_ERROR', `Sign-in proof rejected (${err.message}). Run "ui-hub login" to start a fresh request.`, EXIT.AUTH);
                    }
                    if (isTransientError(err)) {
                        transientCount += 1;
                        if (transientCount === 1 || transientCount % 6 === 0) {
                            errLog('Temporary connection issue while checking approval. Retrying...');
                        }
                        continue;
                    }
                    throw new CliError('AUTH_ERROR', `Sign-in failed: ${err.message}`, EXIT.AUTH);
                }
                throw err;
            }
        }
    }
    finally {
        verifier = null;
        if (outerSignal)
            outerSignal.removeEventListener('abort', onOuterAbort);
        else
            process.removeListener('SIGINT', onSigint);
    }
}
/** Starts a device request for Manual mode and opens the website MCP setup page; no token polling. */
export async function startBrowserManualRequest(options) {
    const authBase = resolveAuthBase(options.endpoint, options.authBase);
    const errLog = options.errLog ?? ((line) => console.error(line));
    const pair = createPkcePair();
    const device = await startDeviceAuthorization(authBase, {
        codeChallenge: pair.challenge,
        cliVersion: options.cliVersion,
        os: osDisplayName(options.platform ?? process.platform),
        platform: options.platform ?? process.platform,
        deviceName: publicOsHostname(options.hostname ?? osHostname()),
        ...(options.mode ? { mode: options.mode } : {}),
        ...(options.editor ? { editor: options.editor } : {}),
    }, { fetchImpl: options.fetchImpl });
    const fallbackVerifyUri = `${new URL(authBase).origin}/api/cli/auth/setup`;
    const verificationUri = isSecureOrLocalUrl(device.verification_uri)
        ? device.verification_uri.replace(/\/+$/, '')
        : fallbackVerifyUri;
    const baseCompleteUrl = isSecureOrLocalUrl(device.verification_uri_complete)
        ? device.verification_uri_complete
        : `${verificationUri}?user_code=${encodeURIComponent(device.user_code)}`;
    const urlParams = new URLSearchParams({ mode: 'manual' });
    if (options.editor)
        urlParams.set('editor', options.editor);
    const completeUrl = `${baseCompleteUrl}${baseCompleteUrl.includes('?') ? '&' : '?'}${urlParams.toString()}`;
    errLog('⚙️  Setting up UI HUB MCP Server configuration...');
    errLog(`   Opening the UI HUB MCP setup page (code ${device.user_code})...`);
    const pasteOnly = options.pasteOnly === true;
    let openedBrowser = false;
    if (!pasteOnly) {
        const openFn = options.openBrowserImpl ?? ((url) => openBrowser(url));
        openedBrowser = await openFn(completeUrl).catch(() => false);
    }
    if (!openedBrowser) {
        errLog('   If the browser does not open, visit:');
        errLog(`   ${completeUrl}`);
    }
    return {
        userCode: device.user_code,
        deviceCode: device.device_code,
        completeUrl,
        openedBrowser,
        cancel: async () => {
            await cancelDeviceAuthorization(authBase, device.device_code, { timeoutMs: 3000, fetchImpl: options.fetchImpl }).catch(() => undefined);
        },
    };
}
/** Safe serializable view that never contains tokens, device secrets, or PKCE material. */
export function toPublicLoginResult(r) {
    return {
        ok: true,
        authType: r.authType,
        endpoint: r.mcpEndpoint,
        account: r.user ? { email: r.user.email, name: r.user.name } : null,
        tier: r.tier,
        scopes: r.scopes,
        storageBackend: r.storageBackend,
        session: r.sessionId ? { id: r.sessionId, expiresAt: r.expiresAt, expiresIn: r.expiresIn } : null,
        warning: r.warning ?? null,
    };
}
