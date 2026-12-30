import { randomUUID } from 'node:crypto';
import { getCollection } from './mongo.js';
import { redactText } from './redaction.js';
export const CLI_AUTH_EVENTS_COLLECTION = 'cli_auth_events';
export const CLI_AUTH_EVENT_TYPES = [
    'login_started',
    'approved',
    'denied',
    'cancelled',
    'expired',
    'exchange_success',
    'exchange_failed',
    'logout',
    'revoked',
    'slow_down',
];
function cleanShort(value, max = 80) {
    if (typeof value !== 'string' || !value)
        return null;
    const safe = redactText(value).replace(/[^A-Za-z0-9@._:+-]/g, '').slice(0, max);
    return safe || null;
}
function cleanReason(value) {
    if (typeof value !== 'string' || !value)
        return null;
    return value.replace(/[^a-z0-9_]/gi, '').slice(0, 48) || null;
}
/**
 * Appends a safe, allowlisted security event. Never persists tokens, device
 * codes, verifiers, passwords, raw IPs, or command arguments. Never throws.
 */
export async function recordCliAuthEvent(input) {
    try {
        const now = Date.now();
        const retentionDays = clampInt(process.env.CLI_AUTH_EVENT_RETENTION_DAYS, 90, 1, 365);
        const id = randomUUID();
        const doc = {
            _id: id,
            event_id: id,
            type: input.type,
            result: input.result,
            reason: cleanReason(input.reason),
            request_id: cleanShort(input.requestId, 64),
            correlation_id: cleanShort(input.correlationId, 64),
            session_id: cleanShort(input.sessionId, 64),
            user_id: cleanShort(input.userId, 128),
            cli_version: cleanShort(input.cliVersion, 24),
            os: cleanShort(input.os, 32),
            platform: cleanShort(input.platform, 32),
            action_category: cleanShort(input.actionCategory || 'cli_auth', 32) || 'cli_auth',
            timestamp: now,
            created_at: new Date(now),
            expires_at: new Date(now + retentionDays * 24 * 60 * 60 * 1000),
        };
        const col = await getCollection(CLI_AUTH_EVENTS_COLLECTION);
        await col.insertOne(doc);
    }
    catch (err) {
        console.warn('[CliAuthEvents] event write skipped:', redactText(err?.message || 'error'));
    }
}
function clampInt(raw, fallback, min, max) {
    const n = Number.parseInt(raw || '', 10);
    if (!Number.isFinite(n))
        return fallback;
    return Math.min(max, Math.max(min, n));
}
//# sourceMappingURL=cliAuthEvents.js.map