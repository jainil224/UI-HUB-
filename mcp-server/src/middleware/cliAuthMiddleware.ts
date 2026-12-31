import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import type { NextFunction, Request, Response, RequestHandler } from 'express';
import { rateLimit, ipKeyGenerator } from 'express-rate-limit';
import type { ZodTypeAny } from 'zod';
import { z } from 'zod';
import config from '../config/env.js';
import { DEFAULT_ALLOWED_ORIGINS, parseOriginList } from '../config/corsPolicy.js';
import { StrictAuthError, assertAccountActive, verifyStrictIdToken, type StrictFirebaseIdentity } from '../services/strictFirebaseAuth.js';
import { getVerificationUri } from '../services/cliAuthService.js';
import { MANUAL_EDITORS } from '../services/manualMcpConfig.js';

export const CSRF_COOKIE_NAME = 'uihub_cli_csrf';
export const CSRF_HEADER_NAME = 'x-csrf-token';
const CSRF_COOKIE_PATH = '/api/cli/auth';

export interface CliAuthenticatedRequest extends Request {
  cliIdentity?: StrictFirebaseIdentity;
}

export function noStore(_req: Request, res: Response, next: NextFunction): void {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
}

function isLocalhostName(host: string): boolean {
  const clean = host.split(':')[0].replace(/^\[|\]$/g, '').toLowerCase();
  return clean === 'localhost' || clean === '127.0.0.1' || clean === '::1';
}

export function isSecureRequest(req: Request): boolean {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  return req.secure === true || proto === 'https';
}

export function requireHttpsOutsideLocal(req: Request, res: Response, next: NextFunction): void {
  const host = String(req.headers.host || '');
  if (isLocalhostName(host)) return next();
  if (isSecureRequest(req)) return next();
  res.status(426).json({ error: 'https_required', message: 'CLI authorization endpoints require HTTPS outside localhost.' });
}

export function allowedBrowserOrigins(): string[] {
  const list = new Set<string>([
    'https://www.uihub.codes',
    'https://uihub.codes',
    ...DEFAULT_ALLOWED_ORIGINS,
    'http://127.0.0.1:5173',
    ...config.allowedOrigins,
    ...parseOriginList(process.env.CLI_ALLOWED_ORIGINS),
    ...parseOriginList(process.env.MCP_ALLOWED_ORIGINS),
    getVerificationUri().replace(/\/cli\/auth.*$/, ''),
  ]);
  list.add('https://www.uihub.codes');
  list.add('https://uihub.codes');
  return Array.from(list).filter(Boolean);
}

function requestOrigin(req: Request): string | null {
  const origin = req.headers.origin;
  if (typeof origin === 'string' && origin.trim()) return origin.trim();
  const referer = req.headers.referer;
  if (typeof referer === 'string' && referer.trim()) {
    try {
      return new URL(referer).origin;
    } catch {
      return null;
    }
  }
  return null;
}

export function rejectDisallowedBrowserOrigin(req: Request, res: Response, next: NextFunction): void {
  const origin = requestOrigin(req);
  if (origin === null) return next(); // non-browser clients (CLI) send no Origin
  if (allowedBrowserOrigins().includes(origin)) return next();
  res.status(403).json({ error: 'origin_rejected', message: 'Origin is not allowed for CLI authorization.' });
}

export function readCookie(req: Request, name: string): string | null {
  const raw = req.headers.cookie;
  if (typeof raw !== 'string' || !raw) return null;
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) {
      try {
        return decodeURIComponent(part.slice(idx + 1).trim());
      } catch {
        return part.slice(idx + 1).trim();
      }
    }
  }
  return null;
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a, 'utf8');
  const bb = Buffer.from(b, 'utf8');
  return ba.length === bb.length && ba.length > 0 && timingSafeEqual(ba, bb);
}

export const issueCsrf: RequestHandler = (req: Request, res: Response) => {
  const token = randomBytes(32).toString('base64url');
  const secure = isSecureRequest(req) || (process.env.NODE_ENV === 'production' && !isLocalhostName(String(req.headers.host || '')));
  const cookie = `${CSRF_COOKIE_NAME}=${encodeURIComponent(token)}; Path=${CSRF_COOKIE_PATH}; HttpOnly; SameSite=Lax${secure ? '; Secure' : ''}; Max-Age=3600`;
  res.setHeader('Set-Cookie', cookie);
  res.json({ csrfToken: token });
};

export const requireBrowserPost: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
  const contentType = String(req.headers['content-type'] || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    res.status(415).json({ error: 'invalid_content_type', message: 'Content-Type must be application/json.' });
    return;
  }
  const origin = requestOrigin(req);
  if (!origin || !allowedBrowserOrigins().includes(origin)) {
    res.status(403).json({ error: 'origin_rejected', message: 'Origin is not allowed for CLI authorization.' });
    return;
  }
  const cookieToken = readCookie(req, CSRF_COOKIE_NAME);
  const headerVal = req.headers[CSRF_HEADER_NAME];
  const headerToken = Array.isArray(headerVal) ? headerVal[0] : headerVal;
  if (!cookieToken || typeof headerToken !== 'string' || !safeEqual(cookieToken, headerToken)) {
    res.status(403).json({ error: 'csrf_rejected', message: 'Invalid or missing CSRF token. Refresh the page and try again.' });
    return;
  }
  next();
};

export const requireStrictFirebase: RequestHandler = async (req: CliAuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) {
      res.status(401).json({ error: 'missing_token', message: 'Sign in to your UI HUB account to continue.' });
      return;
    }
    const token = auth.slice(7).trim();
    const identity = await verifyStrictIdToken(token);
    await assertAccountActive(identity);
    req.cliIdentity = identity;
    next();
  } catch (err: any) {
    if (err instanceof StrictAuthError) {
      res.status(err.status).json({ error: err.code.toLowerCase(), message: err.message });
      return;
    }
    res.status(401).json({ error: 'invalid_token', message: 'Authentication failed.' });
  }
};

export function validateBody(schema: ZodTypeAny): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'invalid_request',
        message: 'Invalid request body.',
        issues: parsed.error.issues.slice(0, 8).map((i) => ({ path: i.path.join('.'), code: i.code })),
      });
      return;
    }
    req.body = parsed.data;
    next();
  };
}

export const deviceBodySchema = z.object({
  code_challenge: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  code_challenge_method: z.literal('S256'),
  client_name: z.string().max(80).optional(),
  cli_version: z.string().max(24).optional(),
  os: z.string().max(32).optional(),
  platform: z.string().max(32).optional(),
  device_name: z.string().max(100).optional(),
  mode: z.enum(['automatic', 'manual']).optional(),
  editor: z.enum(MANUAL_EDITORS).optional(),
}).strict();

export const lookupBodySchema = z.object({
  user_code: z.string().min(4).max(32),
}).strict();

const scopeEnum = z.enum(['components:read', 'code:read', 'prompts:read', 'usage:read']);

export const approveBodySchema = z.object({
  user_code: z.string().min(4).max(32),
  scopes: z.array(scopeEnum).min(1).max(4).optional(),
}).strict();

export const manualConfigBodySchema = z.object({
  user_code: z.string().min(4).max(32),
  editor: z.enum(MANUAL_EDITORS),
  scopes: z.array(scopeEnum).min(1).max(4).optional(),
}).strict();
export const denyBodySchema = z.object({
  user_code: z.string().min(4).max(32),
}).strict();

export const tokenBodySchema = z.object({
  device_code: z.string().min(16).max(200),
  code_verifier: z.string().min(43).max(128),
  grant_type: z.literal('urn:ietf:params:oauth:grant-type:device_code').optional(),
}).strict();

export const cancelBodySchema = z.object({
  device_code: z.string().min(16).max(200),
}).strict();

export const revokeBodySchema = z.object({
  session_id: z.string().min(1).max(64).optional(),
}).strict();

function makeLimiter(windowMs: number, limit: number, message: string, keyFn?: (req: Request) => string) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => (keyFn ? keyFn(req) : ipKeyGenerator(req.ip || '')),
    handler: (_req, res) => {
      res.setHeader('Cache-Control', 'no-store');
      res.status(429).json({ error: 'rate_limited', message });
    },
  });
}

const MIN = 60 * 1000;

export const limiters = {
  device: makeLimiter(10 * MIN, 10, 'Too many sign-in requests from this network. Try again shortly.'),
  lookup: makeLimiter(10 * MIN, 30, 'Too many code lookups. Wait a few minutes and try again.'),
  decision: makeLimiter(10 * MIN, 30, 'Too many approve/deny actions. Try again shortly.'),
  decisionUser: makeLimiter(10 * MIN, 40, 'Too many decisions for this account. Try again shortly.', (req) => {
    const id = (req as CliAuthenticatedRequest).cliIdentity?.uid;
    return id ? `uid:${id}` : ipKeyGenerator(req.ip || '');
  }),
  token: makeLimiter(5 * MIN, 90, 'Too many token polls from this network. Back off and retry.'),
  csrf: makeLimiter(10 * MIN, 60, 'Too many CSRF token requests. Try again shortly.'),
  revoke: makeLimiter(10 * MIN, 30, 'Too many revocation requests. Try again shortly.'),
  meUsage: makeLimiter(MIN, 60, 'Too many status requests. Try again in a minute.', (req) => {
    const auth = req.headers.authorization;
    if (auth && auth.startsWith('Bearer ')) return 'tok:' + createHash('sha256').update(auth).digest('hex').slice(0, 24);
    return ipKeyGenerator(req.ip || '');
  }),
};
