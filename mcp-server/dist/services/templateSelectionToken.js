import crypto from 'node:crypto';
import config from '../config/env.js';
function b64url(input) {
    const buf = Buffer.isBuffer(input) ? input : Buffer.from(input, 'utf8');
    return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}
function unb64url(input) {
    const pad = input.length % 4 === 0 ? '' : '='.repeat(4 - (input.length % 4));
    const base64 = input.replace(/-/g, '+').replace(/_/g, '/') + pad;
    return Buffer.from(base64, 'base64');
}
function secret() {
    return config.templateSelectionSecret || 'uihub-template-selection-v1';
}
export function signTemplateSelection(payload, ttlMs = 15 * 60 * 1000) {
    const now = Date.now();
    const full = { v: 1, iat: now, exp: now + ttlMs, ...payload };
    const body = b64url(JSON.stringify(full));
    const sig = crypto.createHmac('sha256', secret()).update(body).digest();
    return `${body}.${b64url(sig)}`;
}
export function verifyTemplateSelection(token) {
    try {
        if (!token || typeof token !== 'string' || !token.includes('.')) {
            return { ok: false, error: 'TOKEN_INVALID', message: 'Selection token is missing or malformed.' };
        }
        const [body, sigPart] = token.split('.', 2);
        if (!body || !sigPart)
            return { ok: false, error: 'TOKEN_INVALID', message: 'Selection token is missing or malformed.' };
        const expected = crypto.createHmac('sha256', secret()).update(body).digest();
        const actual = unb64url(sigPart);
        if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
            return { ok: false, error: 'TOKEN_INVALID', message: 'Selection token signature is invalid.' };
        }
        const payload = JSON.parse(unb64url(body).toString('utf8'));
        if (!payload || payload.v !== 1 || !Array.isArray(payload.candidateIds) || !payload.section) {
            return { ok: false, error: 'TOKEN_INVALID', message: 'Selection token payload is invalid.' };
        }
        if (typeof payload.exp !== 'number' || Date.now() > payload.exp) {
            return { ok: false, error: 'TOKEN_EXPIRED', message: 'Selection token expired. Call browse_template_options again to get fresh options.' };
        }
        return { ok: true, payload };
    }
    catch {
        return { ok: false, error: 'TOKEN_INVALID', message: 'Selection token could not be verified.' };
    }
}
export function candidateKey(section, id) {
    return `${section}:${id}`;
}
export function isCandidateAllowed(payload, section, id) {
    if (payload.section === 'all' || payload.section === 'uihub') {
        return payload.candidateIds.includes(candidateKey(section, id)) || payload.candidateIds.includes(id);
    }
    if (payload.section !== section)
        return false;
    return payload.candidateIds.includes(id) || payload.candidateIds.includes(candidateKey(section, id));
}
//# sourceMappingURL=templateSelectionToken.js.map