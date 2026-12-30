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
] as const;
export type CliAuthEventType = (typeof CLI_AUTH_EVENT_TYPES)[number];
export type CliAuthEventResult = 'success' | 'failure' | 'pending' | 'blocked';

export interface CliAuthEventInput {
  type: CliAuthEventType;
  result: CliAuthEventResult;
  reason?: string;
  requestId?: string | null;
  correlationId?: string | null;
  sessionId?: string | null;
  userId?: string | null;
  cliVersion?: string | null;
  os?: string | null;
  platform?: string | null;
  actionCategory?: string;
}

export interface CliAuthEventDoc {
  _id: string;
  event_id: string;
  type: CliAuthEventType;
  result: CliAuthEventResult;
  reason: string | null;
  request_id: string | null;
  correlation_id: string | null;
  session_id: string | null;
  user_id: string | null;
  cli_version: string | null;
  os: string | null;
  platform: string | null;
  action_category: string;
  timestamp: number;
  created_at: Date;
  expires_at: Date;
}

function cleanShort(value: unknown, max = 80): string | null {
  if (typeof value !== 'string' || !value) return null;
  const safe = redactText(value).replace(/[^A-Za-z0-9@._:+-]/g, '').slice(0, max);
  return safe || null;
}

function cleanReason(value: unknown): string | null {
  if (typeof value !== 'string' || !value) return null;
  return value.replace(/[^a-z0-9_]/gi, '').slice(0, 48) || null;
}

/**
 * Appends a safe, allowlisted security event. Never persists tokens, device
 * codes, verifiers, passwords, raw IPs, or command arguments. Never throws.
 */
export async function recordCliAuthEvent(input: CliAuthEventInput): Promise<void> {
  try {
    const now = Date.now();
    const retentionDays = clampInt(process.env.CLI_AUTH_EVENT_RETENTION_DAYS, 90, 1, 365);
    const id = randomUUID();
    const doc: CliAuthEventDoc = {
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
    await col.insertOne(doc as any);
  } catch (err: any) {
    console.warn('[CliAuthEvents] event write skipped:', redactText(err?.message || 'error'));
  }
}

function clampInt(raw: string | undefined, fallback: number, min: number, max: number): number {
  const n = Number.parseInt(raw || '', 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}
