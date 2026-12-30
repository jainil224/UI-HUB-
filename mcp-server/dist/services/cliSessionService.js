import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { getCollection } from './mongo.js';
export const CLI_SESSIONS_COLLECTION = 'cli_sessions';
export const CLI_TOKEN_PREFIX = 'uh_cli_';
export function hashSecret(value) {
    return createHash('sha256').update(value).digest('hex');
}
export function toMs(value) {
    if (value instanceof Date)
        return value.getTime();
    if (typeof value === 'number')
        return value;
    if (typeof value === 'string') {
        const n = Date.parse(value);
        return Number.isFinite(n) ? n : 0;
    }
    return 0;
}
export function sessionTtlMs() {
    const raw = Number.parseInt(process.env.CLI_AUTH_SESSION_TTL_DAYS || '', 10);
    const days = Number.isFinite(raw) ? Math.min(90, Math.max(1, raw)) : 30;
    return days * 24 * 60 * 60 * 1000;
}
export function effectiveSessionStatus(doc, now = Date.now()) {
    if (doc.status === 'active' && toMs(doc.expires_at) <= now)
        return 'expired';
    return doc.status;
}
export function toPublicSession(doc) {
    return {
        id: doc._id,
        session_id: doc._id,
        user_id: doc.user_id,
        email: doc.email || '',
        name: doc.name || '',
        device_name: doc.device_name || 'UI HUB CLI',
        scopes: Array.isArray(doc.scopes) ? doc.scopes : [],
        status: effectiveSessionStatus(doc),
        cli_version: doc.cli_version || null,
        os: doc.os || null,
        platform: doc.platform || null,
        created_at: doc.created_at,
        last_used_at: doc.last_used_at ?? null,
        expires_at: toMs(doc.expires_at),
        revoked_at: doc.revoked_at ?? null,
        revoke_reason: doc.revoke_reason || null,
    };
}
let indexPromise = null;
/** Idempotent index creation only. Runs lazily, never at import time. */
export function ensureCliSessionIndexes() {
    if (indexPromise)
        return indexPromise;
    indexPromise = (async () => {
        const col = await getCollection(CLI_SESSIONS_COLLECTION);
        await col.createIndex({ token_hash: 1 }, { unique: true });
        await col.createIndex({ user_id: 1, status: 1 });
        await col.createIndex({ expires_at: 1 }, { expireAfterSeconds: 0 });
    })().catch((err) => {
        indexPromise = null;
        console.warn('[CliSession] index ensure warning:', err?.message || err);
    });
    return indexPromise;
}
export function mintSessionToken() {
    return CLI_TOKEN_PREFIX + randomBytes(32).toString('base64url');
}
export async function createCliSession(input) {
    await ensureCliSessionIndexes();
    const now = Date.now();
    const ttl = input.ttlMs && input.ttlMs > 0 ? input.ttlMs : sessionTtlMs();
    const token = mintSessionToken();
    const id = randomUUID();
    const doc = {
        _id: id,
        token_hash: hashSecret(token),
        token_prefix: CLI_TOKEN_PREFIX,
        user_id: input.userId,
        email: input.email || '',
        name: input.name || '',
        scopes: [...input.scopes],
        cli_version: input.cliVersion || null,
        os: input.os || null,
        platform: input.platform || null,
        device_name: input.deviceName || 'UI HUB CLI',
        status: 'active',
        created_at: now,
        last_used_at: null,
        expires_at: new Date(now + ttl),
        revoked_at: null,
        revoke_reason: null,
        request_id: input.requestId || null,
        correlation_id: input.correlationId || null,
    };
    const col = await getCollection(CLI_SESSIONS_COLLECTION);
    await col.insertOne(doc);
    return { token, doc };
}
export async function validateCliSession(token) {
    if (!token || typeof token !== 'string' || !token.startsWith(CLI_TOKEN_PREFIX) || token.length > 200) {
        return { session: null, reason: 'INVALID_PREFIX' };
    }
    try {
        const col = await getCollection(CLI_SESSIONS_COLLECTION);
        const raw = await col.findOne({ token_hash: hashSecret(token) });
        if (!raw)
            return { session: null, reason: 'NOT_FOUND' };
        const doc = raw;
        if (doc.status === 'revoked' || doc.revoked_at)
            return { session: null, reason: 'REVOKED' };
        if (doc.status !== 'active' || toMs(doc.expires_at) <= Date.now()) {
            await col.updateOne({ _id: doc._id, status: 'active' }, { $set: { status: 'expired' } });
            return { session: null, reason: 'EXPIRED' };
        }
        return { session: doc };
    }
    catch {
        return { session: null, reason: 'DB_ERROR' };
    }
}
export async function touchCliSession(sessionId) {
    try {
        const col = await getCollection(CLI_SESSIONS_COLLECTION);
        await col.updateOne({ _id: sessionId }, { $set: { last_used_at: Date.now() } });
    }
    catch {
        // best effort; never blocks MCP requests
    }
}
export async function revokeCliSessionByToken(token, reason = 'logout') {
    if (!token || !token.startsWith(CLI_TOKEN_PREFIX) || token.length > 200)
        return { revoked: false, doc: null };
    try {
        const col = await getCollection(CLI_SESSIONS_COLLECTION);
        const res = await col.findOneAndUpdate({ token_hash: hashSecret(token), status: 'active' }, { $set: { status: 'revoked', revoked_at: Date.now(), revoke_reason: reason } }, { returnDocument: 'after' });
        const doc = (res?.value ?? res);
        return doc && doc.token_hash ? { revoked: true, doc } : { revoked: false, doc: null };
    }
    catch {
        return { revoked: false, doc: null };
    }
}
/** Revoke by session id. Pass userId to enforce per-user ownership. */
export async function revokeCliSessionById(sessionId, options = {}) {
    if (!sessionId || typeof sessionId !== 'string' || sessionId.length > 64)
        return { revoked: false, doc: null };
    try {
        const col = await getCollection(CLI_SESSIONS_COLLECTION);
        const filter = { _id: sessionId, status: 'active' };
        if (options.userId)
            filter.user_id = options.userId;
        const res = await col.findOneAndUpdate(filter, { $set: { status: 'revoked', revoked_at: Date.now(), revoke_reason: options.reason || 'manual_revoke' } }, { returnDocument: 'after' });
        const doc = (res?.value ?? res);
        if (doc && doc.token_hash)
            return { revoked: true, doc };
        const existingFilter = { _id: sessionId };
        if (options.userId)
            existingFilter.user_id = options.userId;
        const existing = (await col.findOne(existingFilter));
        if (!existing)
            return { revoked: false, doc: null };
        return { revoked: false, doc: existing, alreadyRevoked: true };
    }
    catch {
        return { revoked: false, doc: null };
    }
}
export async function listUserCliSessions(userId) {
    const col = await getCollection(CLI_SESSIONS_COLLECTION);
    const docs = await col.find({ user_id: userId }).sort({ created_at: -1 }).limit(50).toArray();
    return docs.map(toPublicSession);
}
export async function listAllCliSessions(options = {}) {
    const col = await getCollection(CLI_SESSIONS_COLLECTION);
    const filter = {};
    if (options.status === 'active' || options.status === 'revoked' || options.status === 'expired') {
        filter.status = options.status;
    }
    const limit = Math.min(200, Math.max(1, options.limit || 50));
    const docs = await col.find(filter).sort({ created_at: -1 }).limit(limit).toArray();
    return docs.map(toPublicSession);
}
//# sourceMappingURL=cliSessionService.js.map