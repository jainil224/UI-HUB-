import { Router, Request, Response, NextFunction } from 'express';
import express from 'express';
import {
  noStore,
  requireHttpsOutsideLocal,
  rejectDisallowedBrowserOrigin,
  issueCsrf,
  requireBrowserPost,
  requireStrictFirebase,
  validateBody,
  limiters,
  approveBodySchema,
  manualConfigBodySchema,
  cancelBodySchema,
  denyBodySchema,
  deviceBodySchema,
  lookupBodySchema,
  tokenBodySchema,
  revokeBodySchema,
  type CliAuthenticatedRequest,
} from '../middleware/cliAuthMiddleware.js';
import {
  approveDeviceRequest,
  cancelDeviceRequest,
  createDeviceAuthorization,
  denyDeviceRequest,
  getDefaultMcpEndpoint,
  getVerificationUri,
  lookupUserCode,
  pollOrExchangeToken,
  CliAuthError,
  type ServiceResponse,
} from '../services/cliAuthService.js';
import { sessionHasScope } from '../services/cliScopes.js';
import { recordCliAuthEvent } from '../services/cliAuthEvents.js';
import { recordAudit } from '../services/auditService.js';
import { revokeCliSessionByToken } from '../services/cliSessionService.js';
import { resolveBearerIdentity, publicSessionSummary } from '../services/bearerIdentity.js';
import { generateManualMcpConfig } from '../services/manualMcpConfig.js';
import { configService } from '../config/configService.js';
import { peekDailyUsage } from '../middleware/rateLimiter.js';
import { redactText } from '../services/redaction.js';
import { getDb } from '../services/mongo.js';
import { StrictAuthError } from '../services/strictFirebaseAuth.js';
import { SETUP_EDITORS, parseSetupQuery, setupEditorById } from '../services/mcpSetupCatalog.js';
import { SETUP_PAGE_CSP, SETUP_PAGE_CSS, SETUP_PAGE_JS, renderSetupHtml } from '../services/mcpSetupPage.js';

export const cliAuthRouter = Router();

cliAuthRouter.use(noStore);
cliAuthRouter.use(express.json({ limit: '32kb' }));
cliAuthRouter.use(requireHttpsOutsideLocal);

type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<any>;

function wrap(handler: AsyncHandler) {
  return (req: Request, res: Response, next: NextFunction) => {
    handler(req, res, next).catch((err) => {
      console.error('[CliAuth] route error:', redactText(err?.message || err));
      if (!res.headersSent) {
        if (err instanceof StrictAuthError) {
          res.status(err.status).json({ error: err.code.toLowerCase(), message: err.message });
          return;
        }
        if (err instanceof CliAuthError) {
          res.status(err.httpStatus).json({ error: err.code, message: err.message });
          return;
        }
        res.status(500).json({ error: 'server_error', message: 'Request could not be completed right now.' });
      }
    });
  };
}

function sendServiceResult(res: Response, result: ServiceResponse) {
  if (result.headers) {
    for (const [k, v] of Object.entries(result.headers)) res.setHeader(k, v);
  }
  return res.status(result.httpStatus).json(result.body);
}

function requestIp(req: Request): string {
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

cliAuthRouter.get('/health', async (_req: Request, res: Response) => {
  let mongoOk = false;
  try {
    const db = await Promise.race([
      getDb(),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 3500)),
    ]);
    if (db) {
      await Promise.race([
        db.command({ ping: 1 }),
        new Promise((_, reject) => setTimeout(() => reject(new Error('ping timeout')), 2500)),
      ]);
      mongoOk = true;
    }
  } catch {
    mongoOk = false;
  }
  res.status(mongoOk ? 200 : 503).json({
    ok: mongoOk,
    status: mongoOk ? 'ok' : 'degraded',
    service: 'cli-auth',
    mongo: mongoOk ? 'connected' : 'disconnected',
    verification_uri: getVerificationUri(),
    timestamp: Date.now(),
  });
});

cliAuthRouter.get(
  '/setup/meta',
  limiters.lookup,
  wrap(async (req, res) => {
    const query = parseSetupQuery(req.query as Record<string, unknown>);
    const status = query.userCode
      ? await (async () => {
          const result = await lookupUserCode(query.userCode, `ip:${requestIp(req)}`);
          if (result.httpStatus === 200) return (result.body as { status?: string }).status || null;
          return (result.body as { error?: string }).error === 'invalid_user_code' ? 'invalid' : null;
        })()
      : null;
    return res.json({
      user_code: query.userCode,
      mode: query.mode,
      editor: query.editor ? setupEditorById(query.editor) : null,
      status,
      editors: SETUP_EDITORS,
      firebase: getSetupFirebaseClientConfig(),
      mcp_endpoint: getDefaultMcpEndpoint(),
      dashboard_url: 'https://www.uihub.codes/dashboard/mcp',
    });
  }),
);

function getSetupFirebaseClientConfig(): { apiKey: string; authDomain: string; projectId: string } | null {
  const projectId = (process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID || '').trim();
  const apiKey = (process.env.VITE_FIREBASE_API_KEY || process.env.FIREBASE_API_KEY || '').trim();
  const authDomain = (
    process.env.VITE_FIREBASE_AUTH_DOMAIN ||
    process.env.FIREBASE_AUTH_DOMAIN ||
    (projectId ? `${projectId}.firebaseapp.com` : '')
  ).trim();
  if (!apiKey || !authDomain || !projectId) return null;
  return { apiKey, authDomain, projectId };
}

function sendSetupAsset(res: Response, contentType: string, body: string) {
  res.setHeader('Content-Type', contentType);
  res.setHeader('Content-Security-Policy', SETUP_PAGE_CSP);
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.status(200).send(body);
}

cliAuthRouter.get('/setup.js', (_req, res) => sendSetupAsset(res, 'application/javascript; charset=utf-8', SETUP_PAGE_JS));
cliAuthRouter.get('/setup.css', (_req, res) => sendSetupAsset(res, 'text/css; charset=utf-8', SETUP_PAGE_CSS));

function sendSetupPage(res: Response, query: { userCode: string | null; mode: 'automatic' | 'manual' | null; editor: string | null }) {
  const editor = query.editor ? setupEditorById(query.editor) : undefined;
  res.setHeader('Content-Security-Policy', SETUP_PAGE_CSP);
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Cache-Control', 'no-store');
  res.type('html').status(200).send(renderSetupHtml({
    userCode: query.userCode,
    mode: query.mode,
    editor: editor?.id ?? null,
    editorLabel: editor?.label ?? null,
    firebase: getSetupFirebaseClientConfig(),
  }));
}

cliAuthRouter.get('/setup', (req, res) => {
  sendSetupPage(res, parseSetupQuery(req.query as Record<string, unknown>));
});

/** Dedicated AI-specific MCP setup pages (e.g. /api/cli/auth/setup/cursor). */
cliAuthRouter.get('/setup/:editor', (req, res) => {
  const query = parseSetupQuery(req.query as Record<string, unknown>);
  const editor = setupEditorById(req.params.editor);
  sendSetupPage(res, {
    userCode: query.userCode,
    mode: query.mode ?? 'manual',
    editor: editor?.id ?? query.editor,
  });
});
cliAuthRouter.get('/csrf', limiters.csrf, issueCsrf);

cliAuthRouter.post(
  '/device',
  limiters.device,
  rejectDisallowedBrowserOrigin,
  validateBody(deviceBodySchema),
  wrap(async (req, res) => {
    const body = req.body;
    const result = await createDeviceAuthorization({
      codeChallenge: body.code_challenge,
      codeChallengeMethod: body.code_challenge_method,
      clientName: body.client_name,
      cliVersion: body.cli_version,
      os: body.os,
      platform: body.platform,
      deviceName: body.device_name,
      mode: body.mode,
      editor: body.editor,
    });
    return res.status(201).json(result);
  }),
);

cliAuthRouter.post(
  '/lookup',
  limiters.lookup,
  requireBrowserPost,
  validateBody(lookupBodySchema),
  wrap(async (req, res) => {
    const result = await lookupUserCode(req.body.user_code, `ip:${requestIp(req)}`);
    return sendServiceResult(res, result);
  }),
);

cliAuthRouter.post(
  '/approve',
  limiters.decision,
  requireBrowserPost,
  requireStrictFirebase,
  limiters.decisionUser,
  validateBody(approveBodySchema),
  wrap(async (req: CliAuthenticatedRequest, res) => {
    const result = await approveDeviceRequest({
      userCode: req.body.user_code,
      scopes: req.body.scopes,
      identity: req.cliIdentity!,
      ipKey: requestIp(req),
    });
    return sendServiceResult(res, result);
  }),
);

cliAuthRouter.post(
  '/manual-config',
  limiters.decision,
  requireBrowserPost,
  requireStrictFirebase,
  limiters.decisionUser,
  validateBody(manualConfigBodySchema),
  wrap(async (req: CliAuthenticatedRequest, res) => {
    const result = await generateManualMcpConfig({
      userCode: req.body.user_code,
      editor: req.body.editor,
      scopes: req.body.scopes,
      identity: req.cliIdentity!,
    });
    return sendServiceResult(res, result);
  }),
);
cliAuthRouter.post(
  '/deny',
  limiters.decision,
  requireBrowserPost,
  requireStrictFirebase,
  limiters.decisionUser,
  validateBody(denyBodySchema),
  wrap(async (req: CliAuthenticatedRequest, res) => {
    const result = await denyDeviceRequest({
      userCode: req.body.user_code,
      identity: req.cliIdentity!,
      ipKey: requestIp(req),
    });
    return sendServiceResult(res, result);
  }),
);

cliAuthRouter.post(
  '/token',
  limiters.token,
  validateBody(tokenBodySchema),
  wrap(async (req, res) => {
    const result = await pollOrExchangeToken({
      deviceCode: req.body.device_code,
      codeVerifier: req.body.code_verifier,
    });
    return sendServiceResult(res, result);
  }),
);

cliAuthRouter.post(
  '/cancel',
  limiters.device,
  validateBody(cancelBodySchema),
  wrap(async (req, res) => {
    const result = await cancelDeviceRequest(req.body.device_code);
    return sendServiceResult(res, result);
  }),
);

cliAuthRouter.post(
  '/revoke',
  limiters.revoke,
  validateBody(revokeBodySchema),
  wrap(async (req, res) => {
    const header = String(req.headers.authorization || '');
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    if (token.startsWith('uh_live_')) {
      return res.status(200).json({ ok: true, revoked: false, note: 'API keys are only cleared locally by logout; manage keys in the dashboard.' });
    }
    const { revoked, doc } = await revokeCliSessionByToken(token, 'logout');
    if (revoked && doc) {
      await recordCliAuthEvent({
        type: 'logout',
        result: 'success',
        reason: 'user_logout',
        sessionId: doc._id,
        userId: doc.user_id,
        requestId: doc.request_id,
        correlationId: doc.correlation_id,
      });
      await recordAudit({
        adminEmail: doc.email || doc.user_id,
        action: 'cli_session.revoke',
        targetType: 'cli_session',
        targetId: doc._id,
        meta: { actorType: 'user', reason: 'logout' },
      });
    }
    return res.status(200).json({ ok: true, revoked });
  }),
);

cliAuthRouter.get(
  '/me',
  limiters.meUsage,
  wrap(async (req, res) => {
    const identity = await resolveBearerIdentity(req);
    if (!identity.ok) return res.status(identity.status).json(identity.body);
    return res.json({
      user: { uid: identity.userId, email: identity.email, name: identity.name },
      tier: identity.tier,
      authType: identity.tokenKind === 'cli_session' ? 'cli_session' : 'api_key',
      scopes: identity.scopes,
      session: identity.session ? publicSessionSummary(identity.session) : null,
      key: identity.apiKey ? { id: identity.apiKey.id, prefix: identity.apiKey.prefix, name: identity.apiKey.name } : null,
    });
  }),
);

cliAuthRouter.get(
  '/usage',
  limiters.meUsage,
  wrap(async (req, res) => {
    const identity = await resolveBearerIdentity(req);
    if (!identity.ok) return res.status(identity.status).json(identity.body);
    if (identity.tokenKind === 'cli_session' && !sessionHasScope(identity.scopes || undefined, 'usage:read')) {
      return res.status(403).json({ error: 'SCOPE_INSUFFICIENT', message: 'This session does not include the usage:read scope.' });
    }
    const [cfg, usage] = await Promise.all([configService.get(), peekDailyUsage(identity.keyId)]);
    const unlimited = identity.tier === 'ELITE' || identity.tier === 'ADMIN';
    const dailyLimit = unlimited ? null : identity.tier === 'PRO' ? cfg.rateLimitPro : cfg.rateLimitFree;
    const today = usage.today;
    const remaining = dailyLimit === null ? null : Math.max(0, dailyLimit - today);
    return res.json({
      user: { uid: identity.userId, email: identity.email, name: identity.name },
      plan: { tier: identity.tier },
      limits: {
        dailyLimit,
        unlimited,
        window: 'utc_day',
        resetAt: usage.resetAt,
        source: 'mcp_config',
      },
      usage: {
        today,
        remaining,
        window: 'utc_day',
        resetAt: usage.resetAt,
        source: usage.source,
      },
      permissions: {
        authType: identity.tokenKind === 'cli_session' ? 'cli_session' : 'api_key',
        scopes: identity.scopes,
      },
    });
  }),
);
