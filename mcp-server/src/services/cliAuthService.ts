import { createHash, randomBytes, randomUUID as cryptoRandomUuid, timingSafeEqual } from 'node:crypto';
import { getCollection } from './mongo.js';
import { CLI_SCOPES, isCliScope, sanitizeScopes, scopeCatalogFor, type CliScope } from './cliScopes.js';
import {
  createCliSession,
  ensureCliSessionIndexes,
  revokeCliSessionById,
  toMs,
  sessionTtlMs,
} from './cliSessionService.js';
import { assertAccountActive, type StrictFirebaseIdentity } from './strictFirebaseAuth.js';
import { recordCliAuthEvent } from './cliAuthEvents.js';
import { recordAudit } from './auditService.js';

export const CLI_AUTH_REQUESTS_COLLECTION = 'cli_auth_requests';
export type DeviceStatus = 'pending' | 'approved' | 'denied' | 'cancelled' | 'exchanged' | 'expired';

export interface DeviceRequestDoc {
  _id: string;
  request_id: string;
  device_code_hash: string;
  user_code_hash: string;
  code_challenge: string;
  code_challenge_method: 'S256';
  status: DeviceStatus;
  client_name: string;
  device_name: string;
  scopes: string[];
  approved_scopes: string[] | null;
  cli_version: string | null;
  os: string | null;
  platform: string | null;
  interval: number;
  last_polled_at: number;
  poll_count: number;
  slow_down_count: number;
  pkce_fail_count: number;
  created_at: number;
  expires_at: Date;
  decided_at: number | null;
  exchanged_at: number | null;
  user_id: string | null;
  email: string | null;
  name: string | null;
  denied_by?: string | null;
  session_id: string | null;
  correlation_id: string;
}

export interface ServiceResponse {
  httpStatus: number;
  body: Record<string, any>;
  headers?: Record<string, string>;
}

export class CliAuthError extends Error {
  readonly code: string;
  readonly httpStatus: number;
  constructor(code: string, httpStatus: number, message: string) {
    super(message);
    this.name = 'CliAuthError';
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

const USER_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const PKCE_VERIFIER_RE = /^[A-Za-z0-9\-._~]{43,128}$/;
const CODE_CHALLENGE_RE = /^[A-Za-z0-9_-]{43}$/;

function clampInt(raw: string | undefined, fallback: number, min: number, max: number): number {
  const n = Number.parseInt(raw || '', 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function codeTtlSeconds(): number {
  return clampInt(process.env.CLI_AUTH_CODE_TTL_SECONDS, 600, 120, 900);
}

export function pollIntervalSeconds(): number {
  return clampInt(process.env.CLI_AUTH_POLL_INTERVAL_SECONDS, 5, 1, 30);
}

export function slowDownIncrementSeconds(): number {
  return clampInt(process.env.CLI_AUTH_SLOW_DOWN_INCREMENT, 5, 1, 30);
}

function isLocalhostHost(host: string): boolean {
  return host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host === '::1';
}

export function getVerificationUri(): string {
  const fallback = 'https://www.uihub.codes/cli/auth';
  const raw = (process.env.CLI_VERIFICATION_URI || fallback).trim();
  try {
    const u = new URL(raw);
    if (u.username || u.password || u.search || u.hash) return fallback;
    if (u.protocol === 'https:' || (u.protocol === 'http:' && isLocalhostHost(u.hostname))) {
      return u.origin + u.pathname.replace(/\/+$/, '');
    }
  } catch {
    // fall through to safe default
  }
  return fallback;
}

/** Dedicated MCP browser route (separate from CLI login at /cli/auth). */
export function getMcpAuthUri(): string {
  const base = getVerificationUri();
  try {
    return new URL(base).origin + '/mcp/auth';
  } catch {
    return 'https://www.uihub.codes/mcp/auth';
  }
}

export function getSetupUri(): string {
  const base = getVerificationUri();
  try {
    return new URL(base).origin + '/api/cli/auth/setup';
  } catch {
    return 'https://www.uihub.codes/api/cli/auth/setup';
  }
}
export function getDefaultMcpEndpoint(): string {
  const raw = (process.env.CLI_MCP_ENDPOINT || '').trim();
  if (raw) {
    try {
      const u = new URL(raw);
      if (!u.username && !u.password && (u.protocol === 'https:' || (u.protocol === 'http:' && isLocalhostHost(u.hostname)))) {
        return u.toString().replace(/\/+$/, '');
      }
    } catch {
      // ignore invalid override
    }
  }
  return new URL(getVerificationUri()).origin + '/api/mcp';
}

export function sha256Hex(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

export function pkceChallengeS256(verifier: string): string {
  return createHash('sha256').update(verifier).digest('base64url');
}

export function verifyPkceS256(verifier: unknown, expectedChallenge: unknown): boolean {
  if (typeof verifier !== 'string' || !PKCE_VERIFIER_RE.test(verifier)) return false;
  if (typeof expectedChallenge !== 'string' || !CODE_CHALLENGE_RE.test(expectedChallenge)) return false;
  const actual = Buffer.from(pkceChallengeS256(verifier), 'utf8');
  const expected = Buffer.from(expectedChallenge, 'utf8');
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function generateUserCode(): string {
  const bytes = randomBytes(8);
  let raw = '';
  for (let i = 0; i < 8; i++) raw += USER_CODE_ALPHABET[bytes[i] % USER_CODE_ALPHABET.length];
  return `${raw.slice(0, 4)}-${raw.slice(4)}`;
}

/** Normalizes user input (case, spaces, missing hyphen) to canonical XXXX-XXXX. */
export function normalizeUserCode(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const compact = input.trim().toUpperCase().replace(/[\s-]/g, '');
  if (compact.length !== 8) return null;
  for (const ch of compact) {
    if (!USER_CODE_ALPHABET.includes(ch)) return null;
  }
  return `${compact.slice(0, 4)}-${compact.slice(4)}`;
}

export function hashUserCode(normalizedUserCode: string): string {
  return sha256Hex(normalizedUserCode.replace('-', ''));
}

export function hashDeviceCode(deviceCode: string): string {
  return sha256Hex(deviceCode);
}

export function requestEffectiveStatus(doc: DeviceRequestDoc, now = Date.now()): DeviceStatus {
  if (doc.status === 'pending' && toMs(doc.expires_at) <= now) return 'expired';
  return doc.status;
}

function cleanLabel(value: unknown, fallback: string, max = 60): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/[^A-Za-z0-9 ._-]/g, '').trim().slice(0, max);
  return cleaned || fallback;
}

function isDuplicateKey(err: any): boolean {
  return err?.code === 11000 || (Array.isArray(err?.writeErrors) && err.writeErrors.some((w: any) => w?.code === 11000));
}

let indexPromise: Promise<void> | null = null;

/** Idempotent createIndex calls only; never drops or alters existing indexes. */
export function ensureCliAuthIndexes(): Promise<void> {
  if (indexPromise) return indexPromise;
  indexPromise = (async () => {
    const col = await getCollection(CLI_AUTH_REQUESTS_COLLECTION);
    await col.createIndex({ device_code_hash: 1 }, { unique: true });
    await col.createIndex({ user_code_hash: 1 }, { unique: true });
    await col.createIndex({ expires_at: 1 }, { expireAfterSeconds: 0 });
    await col.createIndex({ status: 1, created_at: -1 });
    const events = await getCollection('cli_auth_events');
    await events.createIndex({ expires_at: 1 }, { expireAfterSeconds: 0 });
    await events.createIndex({ type: 1, timestamp: -1 });
    await events.createIndex({ timestamp: -1 });
    await ensureCliSessionIndexes();
  })().catch((err) => {
    indexPromise = null;
    console.warn('[CliAuth] index ensure warning:', err?.message || err);
  });
  return indexPromise;
}

export interface CreateDeviceInput {
  codeChallenge: string;
  codeChallengeMethod: string;
  clientName?: string;
  cliVersion?: string;
  os?: string;
  platform?: string;
  deviceName?: string;
  mode?: 'automatic' | 'manual';
  editor?: string;
}

export async function createDeviceAuthorization(input: CreateDeviceInput): Promise<Record<string, any>> {
  if (input.codeChallengeMethod !== 'S256' || !CODE_CHALLENGE_RE.test(input.codeChallenge)) {
    throw new CliAuthError('invalid_request', 400, 'PKCE code_challenge (S256) is required.');
  }
  await ensureCliAuthIndexes();
  const col = await getCollection(CLI_AUTH_REQUESTS_COLLECTION);
  const ttl = codeTtlSeconds();
  const interval = pollIntervalSeconds();
  const verificationUri = input.mode ? getMcpAuthUri() : getVerificationUri();

  for (let attempt = 0; attempt < 6; attempt++) {
    const now = Date.now();
    const requestId = cryptoRandomUuid();
    const deviceCode = randomBytes(32).toString('base64url');
    const userCode = generateUserCode();
    const os = input.os ? cleanLabel(input.os, 'unknown', 32) : null;
    const doc: DeviceRequestDoc = {
      _id: requestId,
      request_id: requestId,
      device_code_hash: hashDeviceCode(deviceCode),
      user_code_hash: hashUserCode(userCode),
      code_challenge: input.codeChallenge,
      code_challenge_method: 'S256',
      status: 'pending',
      client_name: cleanLabel(input.clientName, 'UI HUB CLI', 60),
      device_name: cleanLabel(input.deviceName, os ? `${os} terminal` : 'Terminal device', 80),
      scopes: [...CLI_SCOPES],
      approved_scopes: null,
      cli_version: input.cliVersion ? cleanLabel(input.cliVersion, '0.0.0', 24) : null,
      os,
      platform: input.platform ? cleanLabel(input.platform, 'unknown', 32) : null,
      interval,
      last_polled_at: 0,
      poll_count: 0,
      slow_down_count: 0,
      pkce_fail_count: 0,
      created_at: now,
      expires_at: new Date(now + ttl * 1000),
      decided_at: null,
      exchanged_at: null,
      user_id: null,
      email: null,
      name: null,
      session_id: null,
      correlation_id: cryptoRandomUuid(),
    };
    try {
      await col.insertOne(doc as any);
      await recordCliAuthEvent({
        type: 'login_started',
        result: 'pending',
        reason: 'device_created',
        requestId,
        correlationId: doc.correlation_id,
        cliVersion: doc.cli_version,
        os: doc.os,
        platform: doc.platform,
      });
      return {
        device_code: deviceCode,
        user_code: userCode,
        verification_uri: verificationUri,
        verification_uri_complete: input.mode === 'manual' && input.editor
          ? `${getSetupUri()}/${input.editor}?${new URLSearchParams({ user_code: userCode, mode: 'manual', editor: input.editor }).toString()}`
          : input.mode === 'manual'
            ? `${getSetupUri()}?${new URLSearchParams({ user_code: userCode, mode: 'manual', ...(input.editor ? { editor: input.editor } : {}) }).toString()}`
            : `${verificationUri}?user_code=${userCode}`,
        expires_in: ttl,
        interval,
        request_id: requestId,
      };
    } catch (err: any) {
      if (!isDuplicateKey(err) || attempt === 5) {
        if (!isDuplicateKey(err)) throw err;
      }
    }
  }
  throw new CliAuthError('temporarily_unavailable', 503, 'Could not allocate a sign-in code. Try again.');
}


function toLookupBody(doc: DeviceRequestDoc): Record<string, any> {
  const now = Date.now();
  return {
    request_id: doc.request_id,
    status: requestEffectiveStatus(doc, now),
    client_name: doc.client_name || 'UI HUB CLI',
    device_name: doc.device_name || 'Terminal',
    os: doc.os || null,
    platform: doc.platform || null,
    cli_version: doc.cli_version || null,
    scopes: scopeCatalogFor(Array.isArray(doc.scopes) && doc.scopes.length ? doc.scopes : [...CLI_SCOPES]),
    scope_ids: Array.isArray(doc.scopes) ? doc.scopes : [...CLI_SCOPES],
    created_at: doc.created_at,
    expires_at: toMs(doc.expires_at),
    expires_in_seconds: Math.max(0, Math.floor((toMs(doc.expires_at) - now) / 1000)),
  };
}

const userCodeFailures = new Map<string, { count: number; resetAt: number }>();
const USER_CODE_FAIL_WINDOW_MS = 10 * 60 * 1000;
const USER_CODE_FAIL_MAX = 25;

function checkUserCodeThrottle(bucketKey: string): number {
  const now = Date.now();
  const entry = userCodeFailures.get(bucketKey);
  if (!entry || entry.resetAt <= now) return 0;
  if (entry.count >= USER_CODE_FAIL_MAX) return Math.ceil((entry.resetAt - now) / 1000);
  return 0;
}

function noteUserCodeFailure(bucketKey: string): void {
  const now = Date.now();
  const entry = userCodeFailures.get(bucketKey);
  if (!entry || entry.resetAt <= now) {
    userCodeFailures.set(bucketKey, { count: 1, resetAt: now + USER_CODE_FAIL_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearUserCodeFailures(bucketKey: string): void {
  userCodeFailures.delete(bucketKey);
}

export async function lookupUserCode(rawUserCode: unknown, bucketKey = 'global'): Promise<ServiceResponse> {
  const retryAfter = checkUserCodeThrottle(bucketKey);
  if (retryAfter > 0) {
    return {
      httpStatus: 429,
      body: { error: 'rate_limited', message: 'Too many code attempts. Try again later.' },
      headers: { 'Retry-After': String(retryAfter) },
    };
  }
  const normalized = normalizeUserCode(rawUserCode);
  const col = await getCollection(CLI_AUTH_REQUESTS_COLLECTION);
  const raw = normalized ? await col.findOne({ user_code_hash: hashUserCode(normalized) } as any) : null;
  if (!raw) {
    noteUserCodeFailure(bucketKey);
    return { httpStatus: 404, body: { error: 'invalid_user_code', message: 'Code not found. Check the code in your terminal.' } };
  }
  clearUserCodeFailures(bucketKey);
  const doc = raw as unknown as DeviceRequestDoc;
  if (requestEffectiveStatus(doc) === 'expired' && doc.status === 'pending') {
    await col.updateOne({ _id: doc._id, status: 'pending' } as any, { $set: { status: 'expired' } } as any);
    await recordCliAuthEvent({ type: 'expired', result: 'failure', reason: 'lookup_expired', requestId: doc.request_id, correlationId: doc.correlation_id });
    doc.status = 'expired';
  }
  return { httpStatus: 200, body: toLookupBody(doc) };
}

export interface BrowserDecisionInput {
  userCode: string;
  scopes?: string[];
  identity: StrictFirebaseIdentity;
  ipKey?: string;
}

export async function approveDeviceRequest(input: BrowserDecisionInput): Promise<ServiceResponse> {
  await assertAccountActive(input.identity);
  const normalized = normalizeUserCode(input.userCode);
  if (!normalized) {
    return { httpStatus: 404, body: { error: 'invalid_user_code', message: 'Code not found.' } };
  }
  await ensureCliAuthIndexes();
  const col = await getCollection(CLI_AUTH_REQUESTS_COLLECTION);
  const raw = await col.findOne({ user_code_hash: hashUserCode(normalized) } as any);
  if (!raw) return { httpStatus: 404, body: { error: 'invalid_user_code', message: 'Code not found.' } };
  const doc = raw as unknown as DeviceRequestDoc;

  if (requestEffectiveStatus(doc) === 'expired') {
    await col.updateOne({ _id: doc._id } as any, { $set: { status: 'expired' } } as any);
    await recordCliAuthEvent({ type: 'expired', result: 'failure', reason: 'approve_expired', requestId: doc.request_id, userId: input.identity.uid });
    return { httpStatus: 410, body: { error: 'expired_token', status: 'expired', message: 'This code has expired. Run ui-hub login again.' } };
  }

  if (doc.status !== 'pending') {
    if (doc.status === 'approved' && doc.user_id === input.identity.uid) {
      return { httpStatus: 200, body: { ok: true, status: 'approved', request_id: doc.request_id } };
    }
    return { httpStatus: 409, body: { error: 'already_decided', status: doc.status, message: 'This sign-in request has already been handled.' } };
  }

  const allowedFromRequest = (doc.scopes || []).filter(isCliScope) as CliScope[];
  const requested = sanitizeScopes(input.scopes, [...CLI_SCOPES]);
  const approvedScopes = requested.filter((s) => allowedFromRequest.includes(s));
  if (approvedScopes.length === 0) {
    return { httpStatus: 400, body: { error: 'invalid_scope', message: 'Select at least one permission.' } };
  }

  const now = Date.now();
  const res: any = await col.findOneAndUpdate(
    { _id: doc._id, status: 'pending', expires_at: { $gt: new Date(now) } } as any,
    { $set: { status: 'approved', user_id: input.identity.uid, email: input.identity.email, name: input.identity.name, approved_scopes: approvedScopes, decided_at: now } } as any,
    { returnDocument: 'after' },
  );
  const updated = (res?.value ?? res) as DeviceRequestDoc | null;
  if (!updated || !updated.request_id) {
    const current: any = await col.findOne({ _id: doc._id } as any);
    if (current && current.status === 'approved' && current.user_id === input.identity.uid) {
      return { httpStatus: 200, body: { ok: true, status: 'approved', request_id: doc.request_id } };
    }
    if (current && toMs(current.expires_at) <= now) {
      return { httpStatus: 410, body: { error: 'expired_token', status: 'expired', message: 'This code has expired.' } };
    }
    return { httpStatus: 409, body: { error: 'already_decided', status: current?.status || 'denied', message: 'This sign-in request was already handled.' } };
  }

  await recordCliAuthEvent({
    type: 'approved',
    result: 'success',
    reason: 'user_approved',
    requestId: doc.request_id,
    correlationId: doc.correlation_id,
    userId: input.identity.uid,
    cliVersion: doc.cli_version,
    os: doc.os,
    platform: doc.platform,
  });
  await recordAudit({
    adminEmail: input.identity.email || input.identity.uid,
    action: 'cli_auth.approve',
    targetType: 'cli_session_request',
    targetId: doc.request_id,
    meta: { actorType: 'user', scopes: approvedScopes, deviceName: doc.device_name },
  });
  return { httpStatus: 200, body: { ok: true, status: 'approved', request_id: doc.request_id } };
}

export async function denyDeviceRequest(input: BrowserDecisionInput): Promise<ServiceResponse> {
  await assertAccountActive(input.identity);
  const normalized = normalizeUserCode(input.userCode);
  if (!normalized) return { httpStatus: 404, body: { error: 'invalid_user_code', message: 'Code not found.' } };
  const col = await getCollection(CLI_AUTH_REQUESTS_COLLECTION);
  const existing: any = await col.findOne({ user_code_hash: hashUserCode(normalized) } as any);
  if (!existing) return { httpStatus: 404, body: { error: 'invalid_user_code', message: 'Code not found.' } };
  if (requestEffectiveStatus(existing as DeviceRequestDoc) === 'expired') {
    return { httpStatus: 410, body: { error: 'expired_token', status: 'expired', message: 'This code has expired.' } };
  }
  if (existing.status !== 'pending') {
    if (existing.status === 'denied' && (existing.user_id === input.identity.uid || (existing as any).denied_by === input.identity.uid)) {
      return { httpStatus: 200, body: { ok: true, status: 'denied', request_id: existing.request_id } };
    }
    return { httpStatus: 409, body: { error: 'already_decided', status: existing.status, message: 'This sign-in request was already handled.' } };
  }

  const now = Date.now();
  const res: any = await col.findOneAndUpdate(
    { _id: existing._id, status: 'pending', expires_at: { $gt: new Date(now) } } as any,
    { $set: { status: 'denied', decided_at: now, denied_by: input.identity.uid } } as any,
    { returnDocument: 'after' },
  );
  const updated = (res?.value ?? res) as DeviceRequestDoc | null;
  if (!updated || !updated.request_id) {
    return { httpStatus: 409, body: { error: 'already_decided', message: 'This sign-in request was already handled.' } };
  }
  await col.updateOne({ _id: existing._id } as any, { $set: { user_id: input.identity.uid } } as any);
  await recordCliAuthEvent({
    type: 'denied',
    result: 'blocked',
    reason: 'user_denied',
    cliVersion: existing.cli_version,
    os: existing.os,
    platform: existing.platform,
    requestId: existing.request_id,
    correlationId: existing.correlation_id,
    userId: input.identity.uid,
  });
  await recordAudit({
    adminEmail: input.identity.email || input.identity.uid,
    action: 'cli_auth.deny',
    targetType: 'cli_session_request',
    targetId: existing.request_id,
    meta: { actorType: 'user' },
  });
  return { httpStatus: 200, body: { ok: true, status: 'denied', request_id: existing.request_id } };
}

/** CLI-initiated cancel (Ctrl+C). Authenticated by possession of high-entropy device_code. */
export async function cancelDeviceRequest(deviceCode: unknown): Promise<ServiceResponse> {
  if (typeof deviceCode !== 'string' || deviceCode.length < 16 || deviceCode.length > 200) {
    return { httpStatus: 200, body: { ok: true } };
  }
  const col = await getCollection(CLI_AUTH_REQUESTS_COLLECTION);
  const hash = hashDeviceCode(deviceCode);
  const res: any = await col.findOneAndUpdate(
    { device_code_hash: hash, status: 'pending' } as any,
    { $set: { status: 'cancelled', decided_at: Date.now() } } as any,
    { returnDocument: 'after' },
  );
  const doc = (res?.value ?? res) as DeviceRequestDoc | null;
  if (doc && doc.request_id) {
    await recordCliAuthEvent({
      type: 'cancelled',
      result: 'blocked',
      reason: 'cli_cancelled',
      requestId: doc.request_id,
      correlationId: doc.correlation_id,
      cliVersion: doc.cli_version,
      os: doc.os,
      platform: doc.platform,
    });
  }
  return { httpStatus: 200, body: { ok: true } };
}

function oauthError(error: string, description: string, httpStatus = 400): ServiceResponse {
  return { httpStatus, body: { error, error_description: description } };
}

export async function pollOrExchangeToken(input: { deviceCode: unknown; codeVerifier: unknown }): Promise<ServiceResponse> {
  const { deviceCode, codeVerifier } = input;
  if (typeof deviceCode !== 'string' || deviceCode.length < 16 || deviceCode.length > 200) {
    return oauthError('invalid_grant', 'Unknown device code.');
  }
  await ensureCliAuthIndexes();
  const col = await getCollection(CLI_AUTH_REQUESTS_COLLECTION);
  const raw: any = await col.findOne({ device_code_hash: hashDeviceCode(deviceCode) } as any);
  if (!raw) return oauthError('invalid_grant', 'Unknown device code.');
  const doc = raw as DeviceRequestDoc;
  const now = Date.now();

  if (toMs(doc.expires_at) <= now) {
    if (doc.status === 'pending' || doc.status === 'approved') {
      await col.updateOne({ _id: doc._id, status: doc.status } as any, { $set: { status: 'expired' } } as any);
      await recordCliAuthEvent({ type: 'expired', result: 'failure', reason: 'poll_expired', requestId: doc.request_id, correlationId: doc.correlation_id });
    }
    return oauthError('expired_token', 'The device code has expired. Run ui-hub login again.');
  }

  if (doc.status === 'pending') {
    const intervalMs = Math.max(1, doc.interval || pollIntervalSeconds()) * 1000;
    const elapsed = now - (doc.last_polled_at || 0);
    if (doc.last_polled_at && elapsed < intervalMs) {
      const inc = slowDownIncrementSeconds();
      await col.updateOne(
        { _id: doc._id, status: 'pending' } as any,
        { $inc: { interval: inc, slow_down_count: 1, poll_count: 1 }, $set: { last_polled_at: now } } as any,
      );
      await recordCliAuthEvent({ type: 'slow_down', result: 'blocked', reason: 'poll_too_fast', requestId: doc.request_id, correlationId: doc.correlation_id });
      const res = oauthError('slow_down', `Polling too quickly. Increase interval by ${inc}s.`, 429);
      res.headers = { 'Retry-After': String(Math.ceil((doc.interval + inc))) };
      return res;
    }
    await col.updateOne({ _id: doc._id, status: 'pending' } as any, { $inc: { poll_count: 1 }, $set: { last_polled_at: now } } as any);
    return oauthError('authorization_pending', 'Authorization is still pending.');
  }

  if (doc.status === 'denied' || doc.status === 'cancelled') {
    return oauthError('access_denied', doc.status === 'cancelled' ? 'Sign-in was cancelled in the terminal.' : 'The user denied the request.');
  }
  if (doc.status === 'expired') return oauthError('expired_token', 'The device code has expired.');
  if (doc.status === 'exchanged') {
    await recordCliAuthEvent({ type: 'exchange_failed', result: 'failure', reason: 'code_replay', requestId: doc.request_id, correlationId: doc.correlation_id });
    return oauthError('invalid_grant', 'Device code was already exchanged.');
  }

  if (!verifyPkceS256(codeVerifier, doc.code_challenge)) {
    await col.updateOne({ _id: doc._id } as any, { $inc: { pkce_fail_count: 1 } } as any);
    await recordCliAuthEvent({ type: 'exchange_failed', result: 'failure', reason: 'pkce_mismatch', requestId: doc.request_id, correlationId: doc.correlation_id });
    if ((doc.pkce_fail_count || 0) + 1 >= 10) {
      await col.updateOne({ _id: doc._id, status: 'approved' } as any, { $set: { status: 'denied', decided_at: now } } as any);
    }
    return oauthError('invalid_grant', 'PKCE verification failed.');
  }

  const casRes: any = await col.findOneAndUpdate(
    { _id: doc._id, status: 'approved', expires_at: { $gt: new Date(now) } } as any,
    { $set: { status: 'exchanged', exchanged_at: now } } as any,
    { returnDocument: 'after' },
  );
  const claimed = (casRes?.value ?? casRes) as DeviceRequestDoc | null;
  if (!claimed || !claimed.request_id) {
    return oauthError('invalid_grant', 'Device code could not be exchanged (already used or changed).');
  }

  try {
    const approvedScopes = Array.isArray(doc.approved_scopes) && doc.approved_scopes.length ? doc.approved_scopes : doc.scopes;
    const { token, doc: session } = await createCliSession({
      userId: doc.user_id || '',
      email: doc.email,
      name: doc.name,
      scopes: approvedScopes,
      cliVersion: doc.cli_version,
      os: doc.os,
      platform: doc.platform,
      deviceName: doc.device_name,
      requestId: doc.request_id,
      correlationId: doc.correlation_id,
    });
    if (!session.user_id) throw new Error('missing user binding');

    await col.updateOne({ _id: doc._id } as any, { $set: { session_id: session._id } } as any).catch(() => undefined);
    await recordCliAuthEvent({
      type: 'exchange_success',
      result: 'success',
      reason: 'token_issued',
      requestId: doc.request_id,
      correlationId: doc.correlation_id,
      sessionId: session._id,
      userId: session.user_id,
      cliVersion: doc.cli_version,
      os: doc.os,
      platform: doc.platform,
    });
    const expiresMs = toMs(session.expires_at);
    return {
      httpStatus: 200,
      body: {
        access_token: token,
        token_type: 'Bearer',
        expires_in: Math.max(1, Math.floor((expiresMs - Date.now()) / 1000)),
        scope: approvedScopes.join(' '),
        session_id: session._id,
        expires_at: expiresMs,
        mcp_endpoint: getDefaultMcpEndpoint(),
      },
      headers: { Pragma: 'no-cache' },
    };
  } catch (err: any) {
    await col.updateOne({ _id: doc._id, status: 'exchanged' } as any, { $set: { status: 'approved', exchanged_at: null } } as any).catch(() => undefined);
    await recordCliAuthEvent({ type: 'exchange_failed', result: 'failure', reason: 'session_create_failed', requestId: doc.request_id, correlationId: doc.correlation_id });
    return { httpStatus: 503, body: { error: 'temporarily_unavailable', error_description: 'Could not create session. Retry shortly.' } };
  }
}
