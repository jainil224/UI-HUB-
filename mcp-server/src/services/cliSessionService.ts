import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { getCollection } from './mongo.js';
import type { PlanTier } from '../types/index.js';

export const CLI_SESSIONS_COLLECTION = 'cli_sessions';
export const CLI_TOKEN_PREFIX = 'uh_cli_';

export type CliSessionReason = 'INVALID_PREFIX' | 'NOT_FOUND' | 'REVOKED' | 'EXPIRED' | 'DB_ERROR';

export interface CliSessionDoc {
  _id: string;
  token_hash: string;
  token_prefix: string;
  user_id: string;
  email: string;
  name: string;
  scopes: string[];
  cli_version: string | null;
  os: string | null;
  platform: string | null;
  device_name: string;
  status: 'active' | 'revoked' | 'expired';
  created_at: number;
  last_used_at: number | null;
  expires_at: Date;
  revoked_at: number | null;
  revoke_reason: string | null;
  request_id: string | null;
  correlation_id: string | null;
}

export interface CreateCliSessionInput {
  userId: string;
  email?: string | null;
  name?: string | null;
  scopes: string[];
  cliVersion?: string | null;
  os?: string | null;
  platform?: string | null;
  deviceName?: string | null;
  requestId?: string | null;
  correlationId?: string | null;
  ttlMs?: number;
}

export interface PublicCliSession {
  id: string;
  session_id: string;
  user_id: string;
  email: string;
  name: string;
  device_name: string;
  scopes: string[];
  status: 'active' | 'revoked' | 'expired';
  cli_version: string | null;
  os: string | null;
  platform: string | null;
  created_at: number;
  last_used_at: number | null;
  expires_at: number;
  revoked_at: number | null;
  revoke_reason: string | null;
}

export function hashSecret(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

export function toMs(value: unknown): number {
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const n = Date.parse(value);
    return Number.isFinite(n) ? n : 0;
  }
  return 0;
}

export function sessionTtlMs(): number {
  const raw = Number.parseInt(process.env.CLI_AUTH_SESSION_TTL_DAYS || '', 10);
  const days = Number.isFinite(raw) ? Math.min(90, Math.max(1, raw)) : 30;
  return days * 24 * 60 * 60 * 1000;
}

export function effectiveSessionStatus(doc: CliSessionDoc, now = Date.now()): CliSessionDoc['status'] {
  if (doc.status === 'active' && toMs(doc.expires_at) <= now) return 'expired';
  return doc.status;
}

export function toPublicSession(doc: CliSessionDoc): PublicCliSession {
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

let indexPromise: Promise<void> | null = null;

/** Idempotent index creation only. Runs lazily, never at import time. */
export function ensureCliSessionIndexes(): Promise<void> {
  if (indexPromise) return indexPromise;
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

export function mintSessionToken(): string {
  return CLI_TOKEN_PREFIX + randomBytes(32).toString('base64url');
}

export async function createCliSession(input: CreateCliSessionInput): Promise<{ token: string; doc: CliSessionDoc }> {
  await ensureCliSessionIndexes();
  const now = Date.now();
  const ttl = input.ttlMs && input.ttlMs > 0 ? input.ttlMs : sessionTtlMs();
  const token = mintSessionToken();
  const id = randomUUID();
  const doc: CliSessionDoc = {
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
  await col.insertOne(doc as any);
  return { token, doc };
}

export async function validateCliSession(token: string): Promise<{ session: CliSessionDoc | null; reason?: CliSessionReason }> {
  if (!token || typeof token !== 'string' || !token.startsWith(CLI_TOKEN_PREFIX) || token.length > 200) {
    return { session: null, reason: 'INVALID_PREFIX' };
  }
  try {
    const col = await getCollection(CLI_SESSIONS_COLLECTION);
    const raw = await col.findOne({ token_hash: hashSecret(token) });
    if (!raw) return { session: null, reason: 'NOT_FOUND' };
    const doc = raw as unknown as CliSessionDoc;
    if (doc.status === 'revoked' || doc.revoked_at) return { session: null, reason: 'REVOKED' };
    if (doc.status !== 'active' || toMs(doc.expires_at) <= Date.now()) {
      await col.updateOne(
        { _id: doc._id, status: 'active' } as any,
        { $set: { status: 'expired' } } as any,
      );
      return { session: null, reason: 'EXPIRED' };
    }
    return { session: doc };
  } catch {
    return { session: null, reason: 'DB_ERROR' };
  }
}

export async function touchCliSession(sessionId: string): Promise<void> {
  try {
    const col = await getCollection(CLI_SESSIONS_COLLECTION);
    await col.updateOne({ _id: sessionId } as any, { $set: { last_used_at: Date.now() } } as any);
  } catch {
    // best effort; never blocks MCP requests
  }
}

export async function revokeCliSessionByToken(token: string, reason = 'logout'): Promise<{ revoked: boolean; doc: CliSessionDoc | null }> {
  if (!token || !token.startsWith(CLI_TOKEN_PREFIX) || token.length > 200) return { revoked: false, doc: null };
  try {
    const col = await getCollection(CLI_SESSIONS_COLLECTION);
    const res: any = await col.findOneAndUpdate(
      { token_hash: hashSecret(token), status: 'active' } as any,
      { $set: { status: 'revoked', revoked_at: Date.now(), revoke_reason: reason } } as any,
      { returnDocument: 'after' },
    );
    const doc = (res?.value ?? res) as CliSessionDoc | null;
    return doc && doc.token_hash ? { revoked: true, doc } : { revoked: false, doc: null };
  } catch {
    return { revoked: false, doc: null };
  }
}

/** Revoke by session id. Pass userId to enforce per-user ownership. */
export async function revokeCliSessionById(
  sessionId: string,
  options: { userId?: string; reason?: string } = {},
): Promise<{ revoked: boolean; doc: CliSessionDoc | null; alreadyRevoked?: boolean }> {
  if (!sessionId || typeof sessionId !== 'string' || sessionId.length > 64) return { revoked: false, doc: null };
  try {
    const col = await getCollection(CLI_SESSIONS_COLLECTION);
    const filter: Record<string, any> = { _id: sessionId, status: 'active' };
    if (options.userId) filter.user_id = options.userId;
    const res: any = await col.findOneAndUpdate(
      filter as any,
      { $set: { status: 'revoked', revoked_at: Date.now(), revoke_reason: options.reason || 'manual_revoke' } } as any,
      { returnDocument: 'after' },
    );
    const doc = (res?.value ?? res) as CliSessionDoc | null;
    if (doc && doc.token_hash) return { revoked: true, doc };

    const existingFilter: Record<string, any> = { _id: sessionId };
    if (options.userId) existingFilter.user_id = options.userId;
    const existing = (await col.findOne(existingFilter as any)) as unknown as CliSessionDoc | null;
    if (!existing) return { revoked: false, doc: null };
    return { revoked: false, doc: existing, alreadyRevoked: true };
  } catch {
    return { revoked: false, doc: null };
  }
}

export async function listUserCliSessions(userId: string): Promise<PublicCliSession[]> {
  const col = await getCollection(CLI_SESSIONS_COLLECTION);
  const docs = await col.find({ user_id: userId } as any).sort({ created_at: -1 }).limit(50).toArray();
  return (docs as unknown as CliSessionDoc[]).map(toPublicSession);
}

export async function listAllCliSessions(options: { limit?: number; status?: string } = {}): Promise<PublicCliSession[]> {
  const col = await getCollection(CLI_SESSIONS_COLLECTION);
  const filter: Record<string, any> = {};
  if (options.status === 'active' || options.status === 'revoked' || options.status === 'expired') {
    filter.status = options.status;
  }
  const limit = Math.min(200, Math.max(1, options.limit || 50));
  const docs = await col.find(filter as any).sort({ created_at: -1 }).limit(limit).toArray();
  return (docs as unknown as CliSessionDoc[]).map(toPublicSession);
}

export type { PlanTier };
