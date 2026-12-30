import type { Request } from 'express';
import { validateCliSession, toMs, type CliSessionDoc } from './cliSessionService.js';
import { apiKeyService } from './apiKeyService.js';
import { firebaseService } from './firebase.js';
import type { PlanTier } from '../types/index.js';

export interface ResolvedBearerIdentity {
  ok: true;
  tokenKind: 'cli_session' | 'api_key';
  userId: string;
  email: string;
  name: string;
  tier: PlanTier;
  scopes: string[] | null;
  keyId: string;
  keyPrefix: string;
  session: CliSessionDoc | null;
  apiKey: { id: string; prefix: string; name: string } | null;
}

export interface RejectedBearerIdentity {
  ok: false;
  status: number;
  body: Record<string, any>;
}

export function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (typeof header === 'string' && header.startsWith('Bearer ')) {
    const t = header.slice(7).trim();
    return t || null;
  }
  const apiKeyHeader = req.headers['x-api-key'];
  if (typeof apiKeyHeader === 'string' && apiKeyHeader.trim()) return apiKeyHeader.trim();
  return null;
}

async function tierWithTimeout(userId: string, email?: string | null): Promise<PlanTier> {
  try {
    return await Promise.race([
      firebaseService.getUserTier(userId, email),
      new Promise<PlanTier>((resolve) => setTimeout(() => resolve('FREE'), 5000)),
    ]);
  } catch {
    return 'FREE';
  }
}

const SESSION_REASON_MESSAGES: Record<string, { code: string; message: string }> = {
  INVALID_PREFIX: { code: 'invalid_token', message: 'Token format is invalid.' },
  NOT_FOUND: { code: 'invalid_token', message: 'This CLI session is no longer valid. Run ui-hub login.' },
  REVOKED: { code: 'session_revoked', message: 'This CLI session was revoked. Run ui-hub login to sign in again.' },
  EXPIRED: { code: 'session_expired', message: 'This CLI session has expired. Run ui-hub login to sign in again.' },
  DB_ERROR: { code: 'temporarily_unavailable', message: 'Could not verify session right now. Retry in a moment.' },
};

export async function resolveBearerIdentity(req: Request): Promise<ResolvedBearerIdentity | RejectedBearerIdentity> {
  const token = extractBearerToken(req);
  if (!token) {
    return {
      ok: false,
      status: 401,
      body: { error: 'invalid_token', reason: 'missing_token', message: 'Provide Authorization: Bearer <cli token or API key>.' },
    };
  }

  if (token.startsWith('uh_cli_')) {
    const { session, reason } = await validateCliSession(token);
    if (!session) {
      const mapped = SESSION_REASON_MESSAGES[reason || 'NOT_FOUND'] || SESSION_REASON_MESSAGES.NOT_FOUND;
      return {
        ok: false,
        status: reason === 'DB_ERROR' ? 503 : 401,
        body: { error: mapped.code, reason: reason || 'NOT_FOUND', message: mapped.message },
      };
    }
    const tier = await tierWithTimeout(session.user_id, session.email);
    return {
      ok: true,
      tokenKind: 'cli_session',
      userId: session.user_id,
      email: session.email || '',
      name: session.name || '',
      tier,
      scopes: Array.isArray(session.scopes) ? session.scopes : [],
      keyId: session._id,
      keyPrefix: 'uh_cli_',
      session,
      apiKey: null,
    };
  }

  if (token.startsWith('uh_live_')) {
    try {
      const result = await apiKeyService.validateApiKey(token);
      if (!result.record) {
        const r = result.reason || 'NOT_FOUND';
        const msg =
          r === 'REVOKED' ? 'This API key has been revoked.' :
          r === 'EXPIRED' ? 'This API key has expired.' :
          r === 'DB_ERROR' ? 'Could not verify API key right now. Retry in a moment.' :
          'This API key is not recognized.';
        return { ok: false, status: r === 'DB_ERROR' ? 503 : 401, body: { error: 'invalid_api_key', reason: r, message: msg } };
      }
      const record = result.record;
      const tier = await tierWithTimeout(record.user_id, undefined);
      return {
        ok: true,
        tokenKind: 'api_key',
        userId: record.user_id,
        email: '',
        name: record.name || '',
        tier,
        scopes: null,
        keyId: record.id,
        keyPrefix: record.key_prefix || 'uh_live_',
        session: null,
        apiKey: { id: record.id, prefix: record.key_prefix, name: record.name },
      };
    } catch {
      return { ok: false, status: 503, body: { error: 'temporarily_unavailable', message: 'Could not verify API key right now.' } };
    }
  }

  return {
    ok: false,
    status: 401,
    body: { error: 'invalid_token', reason: 'unsupported_token_type', message: 'Expected a uh_cli_ session token or uh_live_ API key.' },
  };
}

export function publicSessionSummary(doc: CliSessionDoc) {
  return {
    id: doc._id,
    createdAt: doc.created_at,
    lastUsedAt: doc.last_used_at ?? null,
    expiresAt: toMs(doc.expires_at),
    deviceName: doc.device_name,
    scopes: Array.isArray(doc.scopes) ? doc.scopes : [],
  };
}