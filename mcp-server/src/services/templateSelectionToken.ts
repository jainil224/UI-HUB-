import crypto from 'node:crypto';
import config from '../config/env.js';

export type TemplateSection = 'templates' | 'build-with-uihub' | 'components' | 'all' | 'uihub';

export interface TemplateSelectionPayload {
  v: 1;
  section: TemplateSection;
  candidateIds: string[]; // encoded as "templates:<id>" / "build-with-uihub:<id>" / "components:<id>" when mixed; plain ids when single section
  tier: string;
  uid: string;
  query?: string;
  iat: number;
  exp: number;
}

function b64url(input: string | Buffer): string {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input, 'utf8');
  return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function unb64url(input: string): Buffer {
  const pad = input.length % 4 === 0 ? '' : '='.repeat(4 - (input.length % 4));
  const base64 = input.replace(/-/g, '+').replace(/_/g, '/') + pad;
  return Buffer.from(base64, 'base64');
}

function secret(): string {
  return config.templateSelectionSecret || 'uihub-template-selection-v1';
}

export function signTemplateSelection(payload: Omit<TemplateSelectionPayload, 'v' | 'iat' | 'exp'>, ttlMs = 15 * 60 * 1000): string {
  const now = Date.now();
  const full: TemplateSelectionPayload = { v: 1, iat: now, exp: now + ttlMs, ...payload };
  const body = b64url(JSON.stringify(full));
  const sig = crypto.createHmac('sha256', secret()).update(body).digest();
  return `${body}.${b64url(sig)}`;
}

export type VerifyResult =
  | { ok: true; payload: TemplateSelectionPayload }
  | { ok: false; error: 'TOKEN_INVALID' | 'TOKEN_EXPIRED'; message: string };

export function verifyTemplateSelection(token: string): VerifyResult {
  try {
    if (!token || typeof token !== 'string' || !token.includes('.')) {
      return { ok: false, error: 'TOKEN_INVALID', message: 'Selection token is missing or malformed.' };
    }
    const [body, sigPart] = token.split('.', 2);
    if (!body || !sigPart) return { ok: false, error: 'TOKEN_INVALID', message: 'Selection token is missing or malformed.' };
    const expected = crypto.createHmac('sha256', secret()).update(body).digest();
    const actual = unb64url(sigPart);
    if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
      return { ok: false, error: 'TOKEN_INVALID', message: 'Selection token signature is invalid.' };
    }
    const payload = JSON.parse(unb64url(body).toString('utf8')) as TemplateSelectionPayload;
    if (!payload || payload.v !== 1 || !Array.isArray(payload.candidateIds) || !payload.section) {
      return { ok: false, error: 'TOKEN_INVALID', message: 'Selection token payload is invalid.' };
    }
    if (typeof payload.exp !== 'number' || Date.now() > payload.exp) {
      return { ok: false, error: 'TOKEN_EXPIRED', message: 'Selection token expired. Call browse_template_options again to get fresh options.' };
    }
    return { ok: true, payload };
  } catch {
    return { ok: false, error: 'TOKEN_INVALID', message: 'Selection token could not be verified.' };
  }
}

export function candidateKey(section: 'templates' | 'build-with-uihub' | 'components', id: string): string {
  return `${section}:${id}`;
}

export function isCandidateAllowed(payload: TemplateSelectionPayload, section: 'templates' | 'build-with-uihub' | 'components', id: string): boolean {
  if (payload.section === 'all' || payload.section === 'uihub') {
    return payload.candidateIds.includes(candidateKey(section, id)) || payload.candidateIds.includes(id);
  }
  if (payload.section !== section) return false;
  return payload.candidateIds.includes(id) || payload.candidateIds.includes(candidateKey(section, id));
}
