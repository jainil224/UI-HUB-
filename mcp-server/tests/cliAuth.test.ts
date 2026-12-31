import 'express-async-errors';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { createHash, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { memState, allDocs, seedDoc, mutateDocs } from './helpers/memoryMongo.js';

const h = vi.hoisted(() => ({
  tiers: new Map<string, string>(),
  fbUsers: {
    'fb-user-1': { uid: 'user-1', email: 'u1@example.com', name: 'User One', email_verified: true },
    'fb-user-2': { uid: 'user-2', email: 'u2@example.com', name: 'User Two', email_verified: true },
    'fb-admin': { uid: 'admin-uid', email: 'admin@example.com', name: 'Admin', email_verified: true },
    'fb-agent-antigravity': { uid: 'agent-antigravity', email: 'antigravity@example.com', name: 'Antigravity', email_verified: true },
    'fb-agent-claude': { uid: 'agent-claude', email: 'claude@example.com', name: 'Claude', email_verified: true },
    'fb-agent-cursor': { uid: 'agent-cursor', email: 'cursor@example.com', name: 'Cursor', email_verified: true },
    'fb-agent-codex': { uid: 'agent-codex', email: 'codex@example.com', name: 'Codex', email_verified: true },
    'fb-agent-lovable': { uid: 'agent-lovable', email: 'lovable@example.com', name: 'Lovable', email_verified: true },
    'fb-agent-advance': { uid: 'agent-advance', email: 'advance@example.com', name: 'Advance', email_verified: true },
  } as Record<string, { uid: string; email: string; name: string; email_verified: boolean }>,
}));

vi.mock('../src/services/mongo.js', async () => {
  const m = await import('./helpers/memoryMongo.js');
  return {
    getCollection: m.getCollection,
    getDb: m.getDb,
    getClient: m.getClient,
    mongoService: { getCollection: m.getCollection, getDb: m.getDb, getClient: m.getClient },
  };
});

vi.mock('../src/services/firebase.js', () => ({
  firebaseService: {
    getUserTier: vi.fn(async (uid: string) => h.tiers.get(uid) || (uid === 'admin-uid' ? 'ADMIN' : 'PRO')),
    getDb: vi.fn(),
    getAdmin: vi.fn(() => ({
      auth: () => ({
        verifyIdToken: vi.fn(async (token: string) => {
          const u = h.fbUsers[token];
          if (!u) throw new Error('mock firebase signature verification failed');
          return { ...u };
        }),
      }),
    })),
  },
}));

vi.mock('../src/services/apiKeyService.js', () => ({
  apiKeyService: {
    validateApiKey: vi.fn(async (key: string) => {
      if (key === 'uh_live_validkey0001') {
        return { record: { id: 'key-1', user_id: 'user-1', key_prefix: 'uh_live_val', name: 'Live Key', status: 'active' }, reason: undefined };
      }
      if (key === 'uh_live_revoked0001') return { record: null, reason: 'REVOKED' };
      return { record: null, reason: 'NOT_FOUND' };
    }),
    touchApiKey: vi.fn(async () => undefined),
    getKeyPrefix: (k: string) => k.slice(0, 12),
  },
}));

vi.mock('../src/services/auditService.js', () => ({
  recordAudit: vi.fn(async () => undefined),
  listAudit: vi.fn(async () => ({ entries: [], total: 0 })),
}));

vi.mock('../src/config/configService.js', () => ({
  configService: {
    get: vi.fn(async () => ({ authEnabled: true, rateLimitFree: 10000, rateLimitPro: 10000, loggingEnabled: false, tools: {} })),
    isToolEnabled: vi.fn(async () => true),
    getToolStates: vi.fn(async () => ({})),
    getToolDrift: vi.fn(async () => ({})),
    invalidate: vi.fn(),
  },
}));

vi.mock('../src/config/env.js', async (importOriginal) => {
  const orig: any = await importOriginal();
  return {
    ...orig,
    default: {
      ...orig.default,
      redisUrl: undefined,
      allowedOrigins: ['https://www.uihub.codes'],
      firebase: { ...orig.default.firebase, clientEmail: 'mock-sa@example.test', privateKey: 'mock-private-key' },
    },
  };
});vi.mock('../src/tools/index.js', async () => {
  const { z } = await import('zod');
  return {
    TOOL_NAMES: ['search_components', 'get_component', 'get_ai_prompts'],
    TOOLS: [
      {
        name: 'search_components',
        description: 'Search components',
        inputSchema: z.object({ query: z.string().optional() }),
        handler: vi.fn(async () => ({ content: [{ type: 'text', text: JSON.stringify({ results: [{ id: 'comp-1' }], count: 1 }) }] })),
      },
      {
        name: 'get_component',
        description: 'Get component details and code',
        inputSchema: z.object({ id: z.string() }),
        handler: vi.fn(async () => ({ content: [{ type: 'text', text: JSON.stringify({ id: 'comp-1', code: 'export const A = 1;' }) }] })),
      },
      {
        name: 'get_ai_prompts',
        description: 'Get AI prompts',
        inputSchema: z.object({ id: z.string() }),
        handler: vi.fn(async () => ({ content: [{ type: 'text', text: JSON.stringify({ prompt: 'Use UI HUB' }) }] })),
      },
    ],
  };
});

vi.mock('../src/services/analyticsService.js', async (importOriginal) => {
  const orig: any = await importOriginal();
  const svc = Object.create(orig.analyticsService);
  svc.track = vi.fn(async () => undefined);
  return { ...orig, analyticsService: svc };
});

vi.mock('../src/services/telemetryService.js', async (importOriginal) => {
  const orig: any = await importOriginal();
  const svc = Object.create(orig.telemetryService);
  svc.recordRequest = vi.fn();
  svc.recordSearch = vi.fn();
  svc.markSearchFetched = vi.fn(async () => undefined);
  return { ...orig, telemetryService: svc };
});

vi.mock('../src/services/diagnosticsService.js', async (importOriginal) => {
  const orig: any = await importOriginal();
  return { ...orig, recordFailure: vi.fn(async () => undefined) };
});

import { cliAuthRouter } from '../src/routes/cliAuth.js';
import { mcpRouter } from '../src/routes/mcp.js';
import { dashboardRouter } from '../src/routes/dashboard.js';
import { adminRouter } from '../src/routes/admin.js';
import { recordAudit } from '../src/services/auditService.js';

function buildApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));
  app.use('/api/cli/auth', cliAuthRouter);
  app.use('/mcp', mcpRouter);
  app.use('/api/dashboard/mcp', dashboardRouter);
  app.use('/api/admin/mcp', adminRouter);
  return app;
}

const app = buildApp();
let ipSeq = 1;
function nextIp(): string {
  ipSeq += 1;
  return `203.${(ipSeq >> 16) & 255}.${(ipSeq >> 8) & 255}.${(ipSeq & 255) || 1}`;
}
function secHeaders(ip: string = nextIp()): Record<string, string> {
  return { host: 'api.uihub.codes', 'x-forwarded-proto': 'https', 'x-forwarded-for': ip };
}

function pkce() {
  const verifier = randomBytes(32).toString('base64url');
  const challenge = createHash('sha256').update(verifier).digest('base64url');
  return { verifier, challenge };
}

async function startDevice(ip: string = nextIp(), extra: Record<string, unknown> = {}) {
  const { verifier, challenge } = pkce();
  const res = await request(app)
    .post('/api/cli/auth/device')
    .set(secHeaders(ip))
    .send({ code_challenge: challenge, code_challenge_method: 'S256', client_name: 'UI HUB CLI', cli_version: '0.1.1', os: 'win32', platform: 'win32', device_name: 'Test Machine', ...extra });
  expect(res.status).toBe(201);
  return {
    deviceCode: res.body.device_code as string,
    userCode: res.body.user_code as string,
    requestId: res.body.request_id as string,
    verificationUri: res.body.verification_uri as string,
    verificationUriComplete: res.body.verification_uri_complete as string,
    interval: res.body.interval as number,
    verifier,
    challenge,
    ip,
  };
}

async function getBrowserCsrf() {
  const res = await request(app).get('/api/cli/auth/csrf').set(secHeaders()).expect(200);
  const setCookie = res.headers['set-cookie'] as unknown as string[];
  return { csrf: res.body.csrfToken as string, cookie: setCookie[0].split(';')[0] };
}

function browserPost(path: string, bs: { csrf: string; cookie: string }, body: any, fbToken = 'fb-user-1', ip: string = nextIp()) {
  return request(app)
    .post(path)
    .set(secHeaders(ip))
    .set('Origin', 'https://www.uihub.codes')
    .set('Cookie', bs.cookie)
    .set('x-csrf-token', bs.csrf)
    .set('Authorization', `Bearer ${fbToken}`)
    .send(body);
}

function pollToken(deviceCode: string, codeVerifier: string, ip: string = nextIp()) {
  return request(app).post('/api/cli/auth/token').set(secHeaders(ip)).send({ device_code: deviceCode, code_verifier: codeVerifier });
}

async function approveAndExchange(fbToken = 'fb-user-1', scopes?: string[]) {
  const dev = await startDevice();
  const bs = await getBrowserCsrf();
  const appRes = await browserPost('/api/cli/auth/approve', bs, { user_code: dev.userCode, ...(scopes ? { scopes } : {}) }, fbToken);
  expect(appRes.status).toBe(200);
  const tokRes = await pollToken(dev.deviceCode, dev.verifier, dev.ip);
  expect(tokRes.status).toBe(200);
  return { dev, token: tokRes.body.access_token as string, sessionId: tokRes.body.session_id as string, tokenBody: tokRes.body };
}

function mcpRpc(token: string | undefined, method: string, params: any = {}, id: number | string = 1) {
  let r = request(app).post('/mcp').set(secHeaders()).send({ jsonrpc: '2.0', id, method, params });
  if (token) r = r.set('Authorization', `Bearer ${token}`);
  return r;
}

beforeEach(() => {
  vi.clearAllMocks();
  memState.collections.clear();
  memState.failUsersFind = false;
  memState.failSessionsFind = false;
  memState.failPing = false;
  h.tiers.clear();
});
describe('CLI browser auth - device flow and sessions', () => {
  it('completes full RFC 8628 + PKCE flow, serves MCP + me/usage, and revokes cleanly', async () => {
    const dev = await startDevice();
    expect(dev.verificationUri).toBe('https://www.uihub.codes/cli/auth');
    expect(dev.verificationUriComplete).toBe(`https://www.uihub.codes/cli/auth?user_code=${dev.userCode}`);
    expect(dev.interval).toBe(5);

    // Browser login + CSRF + lookup
    const bs = await getBrowserCsrf();
    const lookup = await browserPost('/api/cli/auth/lookup', bs, { user_code: dev.userCode });
    expect(lookup.status).toBe(200);
    expect(lookup.body.status).toBe('pending');
    expect(lookup.body.scope_ids).toEqual(['components:read', 'code:read', 'prompts:read', 'usage:read']);
    expect(lookup.body.scopes.length).toBe(4);
    expect(lookup.headers['cache-control']).toContain('no-store');
    expect(lookup.headers['x-robots-tag']).toBe('noindex, nofollow');

    // Approve in browser as user-1
    const approve = await browserPost('/api/cli/auth/approve', bs, { user_code: dev.userCode }, 'fb-user-1');
    expect(approve.status).toBe(200);
    expect(approve.body).toMatchObject({ ok: true, status: 'approved' });
    expect(recordAudit).toHaveBeenCalledWith(expect.objectContaining({ action: 'cli_auth.approve' }));

    // First poll after approval exchanges token
    const tok = await pollToken(dev.deviceCode, dev.verifier, dev.ip);
    expect(tok.status).toBe(200);
    expect(tok.headers['pragma']).toBe('no-cache');
    expect(tok.body.token_type).toBe('Bearer');
    expect(tok.body.access_token.startsWith('uh_cli_')).toBe(true);
    expect(tok.body.scope).toContain('components:read');
    const token = tok.body.access_token as string;

    // Mongo stores BSON Date expires_at and TTL indexes exist
    const reqDoc = allDocs('cli_auth_requests')[0];
    expect(reqDoc.expires_at).toBeInstanceOf(Date);
    const sessDoc = allDocs('cli_sessions')[0];
    expect(sessDoc.expires_at).toBeInstanceOf(Date);
    expect(sessDoc._id).toBe(tok.body.session_id);
    expect(memState.indexes.some((i) => i.collection === 'cli_sessions' && i.options?.expireAfterSeconds === 0)).toBe(true);
    expect(memState.indexes.some((i) => i.collection === 'cli_auth_requests' && i.options?.unique === true)).toBe(true);

    // /me returns session identity
    const me = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${token}`);
    expect(me.status).toBe(200);
    expect(me.body.authType).toBe('cli_session');
    expect(me.body.user).toMatchObject({ uid: 'user-1', email: 'u1@example.com' });
    expect(me.body.tier).toBe('PRO');
    expect(me.body.session.id).toBe(tok.body.session_id);
    expect(JSON.stringify(me.body)).not.toContain(token);

    // MCP tools/list + tools/call with session token
    const list = await mcpRpc(token, 'tools/list');
    expect(list.status).toBe(200);
    const names = list.body.result.tools.map((t: any) => t.name);
    expect(names).toEqual(expect.arrayContaining(['search_components', 'get_component', 'get_ai_prompts']));

    const call = await mcpRpc(token, 'tools/call', { name: 'get_component', arguments: { id: 'comp-1' } });
    expect(call.status).toBe(200);
    expect(call.body.result.isError).toBeFalsy();
    expect(JSON.parse(call.body.result.content[0].text).id).toBe('comp-1');

    // /usage returns plan and limits
    const usage = await request(app).get('/api/cli/auth/usage').set(secHeaders()).set('Authorization', `Bearer ${token}`);
    expect(usage.status).toBe(200);
    expect(usage.body.plan.tier).toBe('PRO');
    expect(usage.body.limits.dailyLimit).toBe(10000);
    expect(usage.body.usage.today).toBeGreaterThanOrEqual(2);
    expect(usage.body.permissions.scopes).toContain('code:read');

    // Logout / revoke
    const revoke = await request(app).post('/api/cli/auth/revoke').set(secHeaders()).set('Authorization', `Bearer ${token}`).send({});
    expect(revoke.status).toBe(200);
    expect(revoke.body).toEqual({ ok: true, revoked: true });
    expect(recordAudit).toHaveBeenCalledWith(expect.objectContaining({ action: 'cli_session.revoke' }));

    const meAfter = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${token}`);
    expect(meAfter.status).toBe(401);
    expect(meAfter.body.error).toBe('session_revoked');
    const mcpAfter = await mcpRpc(token, 'tools/list');
    expect(mcpAfter.body.error.code).toBe(-32001);

    // Hash-only persistence check across every CLI collection
    const serialized = JSON.stringify([
      ...allDocs('cli_auth_requests'),
      ...allDocs('cli_sessions'),
      ...allDocs('cli_auth_events'),
    ]);
    expect(serialized).not.toContain(dev.deviceCode);
    expect(serialized).not.toContain(token);
    expect(serialized).not.toContain(dev.verifier);
    expect(serialized).not.toContain(dev.userCode);
    expect(serialized).not.toContain(dev.userCode.replace('-', ''));
  });

  it('binds session identity to the approver, not another user; second user gets 409', async () => {
    const dev = await startDevice();
    const bs1 = await getBrowserCsrf();
    const a1 = await browserPost('/api/cli/auth/approve', bs1, { user_code: dev.userCode }, 'fb-user-1');
    expect(a1.status).toBe(200);

    // Same user re-approving is idempotent 200
    const a1Again = await browserPost('/api/cli/auth/approve', bs1, { user_code: dev.userCode }, 'fb-user-1');
    expect(a1Again.status).toBe(200);

    // Different user cannot approve or overwrite
    const bs2 = await getBrowserCsrf();
    const a2 = await browserPost('/api/cli/auth/approve', bs2, { user_code: dev.userCode }, 'fb-user-2');
    expect(a2.status).toBe(409);
    expect(a2.body.error).toBe('already_decided');

    const tok = await pollToken(dev.deviceCode, dev.verifier, dev.ip);
    const me = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${tok.body.access_token}`);
    expect(me.body.user.uid).toBe('user-1');
  });

  it('deny in browser rejects token polling with access_denied and audit', async () => {
    const dev = await startDevice();
    const bs = await getBrowserCsrf();
    const deny = await browserPost('/api/cli/auth/deny', bs, { user_code: dev.userCode }, 'fb-user-2');
    expect(deny.status).toBe(200);
    expect(deny.body.status).toBe('denied');
    expect(recordAudit).toHaveBeenCalledWith(expect.objectContaining({ action: 'cli_auth.deny' }));

    const lookup = await browserPost('/api/cli/auth/lookup', bs, { user_code: dev.userCode });
    expect(lookup.body.status).toBe('denied');

    const tok = await pollToken(dev.deviceCode, dev.verifier, dev.ip);
    expect(tok.status).toBe(400);
    expect(tok.body.error).toBe('access_denied');
  });

  it('cancel from CLI marks request cancelled and token poll returns access_denied', async () => {
    const dev = await startDevice();
    const cancel = await request(app).post('/api/cli/auth/cancel').set(secHeaders(dev.ip)).send({ device_code: dev.deviceCode });
    expect(cancel.status).toBe(200);
    expect(cancel.body).toEqual({ ok: true });

    const bs = await getBrowserCsrf();
    const lookup = await browserPost('/api/cli/auth/lookup', bs, { user_code: dev.userCode });
    expect(lookup.body.status).toBe('cancelled');

    const approve = await browserPost('/api/cli/auth/approve', bs, { user_code: dev.userCode });
    expect(approve.status).toBe(409);

    const tok = await pollToken(dev.deviceCode, dev.verifier, dev.ip);
    expect(tok.status).toBe(400);
    expect(tok.body.error).toBe('access_denied');
  });

  it('handles code expiry across token, approve, and lookup', async () => {
    const d1 = await startDevice();
    mutateDocs('cli_auth_requests', (d) => d.request_id === d1.requestId, (d) => { d.expires_at = new Date(Date.now() - 5000); });
    const tok1 = await pollToken(d1.deviceCode, d1.verifier, d1.ip);
    expect(tok1.status).toBe(400);
    expect(tok1.body.error).toBe('expired_token');

    const d2 = await startDevice();
    mutateDocs('cli_auth_requests', (d) => d.request_id === d2.requestId, (d) => { d.expires_at = new Date(Date.now() - 5000); });
    const bs = await getBrowserCsrf();
    const app2 = await browserPost('/api/cli/auth/approve', bs, { user_code: d2.userCode });
    expect(app2.status).toBe(410);
    expect(app2.body.error).toBe('expired_token');

    const d3 = await startDevice();
    mutateDocs('cli_auth_requests', (d) => d.request_id === d3.requestId, (d) => { d.expires_at = new Date(Date.now() - 5000); });
    const look3 = await browserPost('/api/cli/auth/lookup', bs, { user_code: d3.userCode });
    expect(look3.status).toBe(200);
    expect(look3.body.status).toBe('expired');
  });

  it('returns 404 invalid_user_code for unknown or malformed codes and normalizes formatting', async () => {
    const bs = await getBrowserCsrf();
    const bad = await browserPost('/api/cli/auth/lookup', bs, { user_code: 'ZZZZ-9999' });
    expect(bad.status).toBe(404);
    expect(bad.body.error).toBe('invalid_user_code');

    const dev = await startDevice();
    const compactLower = dev.userCode.replace('-', '').toLowerCase();
    const ok = await browserPost('/api/cli/auth/lookup', bs, { user_code: compactLower });
    expect(ok.status).toBe(200);
    expect(ok.body.request_id).toBe(dev.requestId);
  });
});
describe('CLI browser auth - polling, PKCE, replay, and session validation', () => {
  it('enforces authorization_pending then slow_down with Retry-After and +5 interval', async () => {
    const dev = await startDevice();
    const p1 = await pollToken(dev.deviceCode, dev.verifier, dev.ip);
    expect(p1.status).toBe(400);
    expect(p1.body.error).toBe('authorization_pending');

    const p2 = await pollToken(dev.deviceCode, dev.verifier, dev.ip);
    expect(p2.status).toBe(429);
    expect(p2.body.error).toBe('slow_down');
    expect(Number(p2.headers['retry-after'])).toBeGreaterThanOrEqual(10);
    const doc = allDocs('cli_auth_requests').find((d) => d.request_id === dev.requestId);
    expect(doc.interval).toBe(dev.interval + 5);
    expect(doc.slow_down_count).toBe(1);
  });

  it('rejects replay after exchange and allows only one winner under concurrent exchange', async () => {
    const d1 = await startDevice();
    const bs = await getBrowserCsrf();
    await browserPost('/api/cli/auth/approve', bs, { user_code: d1.userCode });
    const first = await pollToken(d1.deviceCode, d1.verifier, d1.ip);
    expect(first.status).toBe(200);
    const replay = await pollToken(d1.deviceCode, d1.verifier, d1.ip);
    expect(replay.status).toBe(400);
    expect(replay.body.error).toBe('invalid_grant');
    expect(allDocs('cli_sessions').length).toBe(1);

    // Concurrent race on a fresh approved request
    const d2 = await startDevice();
    await browserPost('/api/cli/auth/approve', bs, { user_code: d2.userCode });
    const [r1, r2] = await Promise.all([
      pollToken(d2.deviceCode, d2.verifier, d2.ip),
      pollToken(d2.deviceCode, d2.verifier, d2.ip),
    ]);
    const statuses = [r1.status, r2.status].sort();
    expect(statuses).toEqual([200, 400]);
    const winner = r1.status === 200 ? r1 : r2;
    const loser = r1.status === 400 ? r1 : r2;
    expect(winner.body.access_token.startsWith('uh_cli_')).toBe(true);
    expect(loser.body.error).toBe('invalid_grant');
    expect(allDocs('cli_sessions').length).toBe(2);
  });

  it('rejects wrong PKCE verifier with invalid_grant and denies after 10 failures', async () => {
    const dev = await startDevice();
    const bs = await getBrowserCsrf();
    await browserPost('/api/cli/auth/approve', bs, { user_code: dev.userCode });
    const wrongVerifier = randomBytes(32).toString('base64url');

    for (let i = 1; i <= 9; i++) {
      const r = await pollToken(dev.deviceCode, wrongVerifier, dev.ip);
      expect(r.status).toBe(400);
      expect(r.body.error).toBe('invalid_grant');
    }
    let doc = allDocs('cli_auth_requests').find((d) => d.request_id === dev.requestId);
    expect(doc.status).toBe('approved');
    expect(doc.pkce_fail_count).toBe(9);

    const tenth = await pollToken(dev.deviceCode, wrongVerifier, dev.ip);
    expect(tenth.status).toBe(400);
    expect(tenth.body.error).toBe('invalid_grant');
    doc = allDocs('cli_auth_requests').find((d) => d.request_id === dev.requestId);
    expect(doc.status).toBe('denied');

    const correctNow = await pollToken(dev.deviceCode, dev.verifier, dev.ip);
    expect(correctNow.status).toBe(400);
    expect(correctNow.body.error).toBe('access_denied');
  });

  it('rejects malformed verifier length at schema boundary with 400 invalid_request', async () => {
    const dev = await startDevice();
    const r = await pollToken(dev.deviceCode, 'short', dev.ip);
    expect(r.status).toBe(400);
    expect(r.body.error).toBe('invalid_request');
  });

  it('rejects forged, unknown, and expired session tokens on /me and MCP (-32001)', async () => {
    const forged = 'uh_cli_' + randomBytes(32).toString('base64url');
    const meForged = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${forged}`);
    expect(meForged.status).toBe(401);
    expect(meForged.body.error).toBe('invalid_token');
    const mcpForged = await mcpRpc(forged, 'tools/list');
    expect(mcpForged.status).toBe(200);
    expect(mcpForged.body.error.code).toBe(-32001);

    const { token, sessionId } = await approveAndExchange();
    mutateDocs('cli_sessions', (d) => d._id === sessionId, (d) => { d.expires_at = new Date(Date.now() - 1000); });
    const meExp = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${token}`);
    expect(meExp.status).toBe(401);
    expect(meExp.body.error).toBe('session_expired');
    const mcpExp = await mcpRpc(token, 'tools/list');
    expect(mcpExp.body.error.code).toBe(-32001);
  });

  it('maps session store DB errors to MCP -32003 and /me 503 temporarily_unavailable', async () => {
    const { token } = await approveAndExchange();
    memState.failSessionsFind = true;
    const me = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${token}`);
    expect(me.status).toBe(503);
    expect(me.body.error).toBe('temporarily_unavailable');
    const mcp = await mcpRpc(token, 'tools/list');
    expect(mcp.status).toBe(200);
    expect(mcp.body.error.code).toBe(-32003);
    memState.failSessionsFind = false;
  });

  it('enforces session scopes on tools/list, tools/call, and /usage while leaving uh_live_ keys unrestricted', async () => {
    const { token } = await approveAndExchange('fb-user-1', ['components:read']);

    const me = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${token}`);
    expect(me.body.scopes).toEqual(['components:read']);

    const usage = await request(app).get('/api/cli/auth/usage').set(secHeaders()).set('Authorization', `Bearer ${token}`);
    expect(usage.status).toBe(403);
    expect(usage.body.error).toBe('SCOPE_INSUFFICIENT');

    const list = await mcpRpc(token, 'tools/list');
    const names = list.body.result.tools.map((t: any) => t.name);
    expect(names).toContain('search_components');
    expect(names).not.toContain('get_component');
    expect(names).not.toContain('get_ai_prompts');

    const searchOk = await mcpRpc(token, 'tools/call', { name: 'search_components', arguments: { query: 'button' } });
    expect(searchOk.body.result.isError).toBeFalsy();

    const codeDenied = await mcpRpc(token, 'tools/call', { name: 'get_component', arguments: { id: 'comp-1' } });
    expect(codeDenied.status).toBe(200);
    expect(codeDenied.body.result.isError).toBe(true);
    const codeErr = JSON.parse(codeDenied.body.result.content[0].text);
    expect(codeErr.error).toBe('SCOPE_INSUFFICIENT');
    expect(codeErr.requiredScope).toBe('code:read');

    const promptDenied = await mcpRpc(token, 'tools/call', { name: 'get_ai_prompts', arguments: { id: 'comp-1' } });
    expect(promptDenied.body.result.isError).toBe(true);

    // uh_live_ API key behavior is unchanged: scopes null, all tools visible/callable
    const liveKey = 'uh_live_validkey0001';
    const liveList = await mcpRpc(liveKey, 'tools/list');
    expect(liveList.body.result.tools.length).toBe(3);
    const liveCall = await mcpRpc(liveKey, 'tools/call', { name: 'get_component', arguments: { id: 'comp-1' } });
    expect(liveCall.body.result.isError).toBeFalsy();

    const liveMe = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${liveKey}`);
    expect(liveMe.status).toBe(200);
    expect(liveMe.body.authType).toBe('api_key');
    expect(liveMe.body.scopes).toBeNull();

    const liveUsage = await request(app).get('/api/cli/auth/usage').set(secHeaders()).set('Authorization', `Bearer ${liveKey}`);
    expect(liveUsage.status).toBe(200);
    expect(liveUsage.body.permissions.scopes).toBeNull();

    const liveRevoke = await request(app).post('/api/cli/auth/revoke').set(secHeaders()).set('Authorization', `Bearer ${liveKey}`).send({});
    expect(liveRevoke.status).toBe(200);
    expect(liveRevoke.body.revoked).toBe(false);
  });

  it('suspended accounts cannot approve or deny (403) and users DB failures fail closed (503)', async () => {
    seedDoc('users', { _id: 'u1@example.com', uid: 'user-1', email: 'u1@example.com', suspended: true });
    const d1 = await startDevice();
    const bs = await getBrowserCsrf();
    const ap = await browserPost('/api/cli/auth/approve', bs, { user_code: d1.userCode }, 'fb-user-1');
    expect(ap.status).toBe(403);
    expect(ap.body.error).toBe('account_suspended');

    const d2 = await startDevice();
    const dn = await browserPost('/api/cli/auth/deny', bs, { user_code: d2.userCode }, 'fb-user-1');
    expect(dn.status).toBe(403);
    expect(dn.body.error).toBe('account_suspended');

    // DB failure on users collection fails closed with 503
    memState.collections.get('users')?.clear();
    memState.failUsersFind = true;
    const d3 = await startDevice();
    const apDb = await browserPost('/api/cli/auth/approve', bs, { user_code: d3.userCode }, 'fb-user-1');
    expect(apDb.status).toBe(503);
    expect(apDb.body.error).toBe('account_status_unavailable');
    memState.failUsersFind = false;
  });
});
describe('CLI browser auth - HTTP security middleware and health', () => {
  it('issues HttpOnly SameSite=Lax Secure CSRF cookie with no-store and noindex headers', async () => {
    const res = await request(app).get('/api/cli/auth/csrf').set(secHeaders()).expect(200);
    const cookie = String((res.headers['set-cookie'] as unknown as string[])[0]);
    expect(cookie).toContain('uihub_cli_csrf=');
    expect(cookie).toContain('HttpOnly');
    expect(cookie).toContain('SameSite=Lax');
    expect(cookie).toContain('Secure');
    expect(cookie).toContain('Path=/api/cli/auth');
    expect(res.headers['cache-control']).toContain('no-store');
    expect(res.headers['x-robots-tag']).toBe('noindex, nofollow');
  });

  it('rejects missing/mismatched CSRF and disallowed or missing Origin on browser POSTs', async () => {
    const dev = await startDevice();
    const bs = await getBrowserCsrf();

    // Missing Origin on browser endpoint
    const noOrigin = await request(app).post('/api/cli/auth/lookup').set(secHeaders()).set('Cookie', bs.cookie).set('x-csrf-token', bs.csrf).send({ user_code: dev.userCode });
    expect(noOrigin.status).toBe(403);
    expect(noOrigin.body.error).toBe('origin_rejected');

    // Disallowed Origin
    const evilOrigin = await request(app).post('/api/cli/auth/lookup').set(secHeaders()).set('Origin', 'https://evil.example').set('Cookie', bs.cookie).set('x-csrf-token', bs.csrf).send({ user_code: dev.userCode });
    expect(evilOrigin.status).toBe(403);
    expect(evilOrigin.body.error).toBe('origin_rejected');

    // Valid Origin but missing CSRF header
    const noCsrf = await request(app).post('/api/cli/auth/lookup').set(secHeaders()).set('Origin', 'https://www.uihub.codes').set('Cookie', bs.cookie).send({ user_code: dev.userCode });
    expect(noCsrf.status).toBe(403);
    expect(noCsrf.body.error).toBe('csrf_rejected');

    // Valid Origin, cookie present, wrong header token
    const badCsrf = await request(app).post('/api/cli/auth/lookup').set(secHeaders()).set('Origin', 'https://www.uihub.codes').set('Cookie', bs.cookie).set('x-csrf-token', 'wrong-token').send({ user_code: dev.userCode });
    expect(badCsrf.status).toBe(403);
    expect(badCsrf.body.error).toBe('csrf_rejected');

    // Non-JSON content type
    const badCt = await request(app).post('/api/cli/auth/lookup').set(secHeaders()).set('Origin', 'https://www.uihub.codes').set('Content-Type', 'text/plain').set('Cookie', bs.cookie).set('x-csrf-token', bs.csrf).send('hello');
    expect(badCt.status).toBe(415);
    expect(badCt.body.error).toBe('invalid_content_type');
  });

  it('enforces Origin allowlist on /device when Origin is sent and HTTPS outside localhost', async () => {
    const { challenge } = pkce();
    const body = { code_challenge: challenge, code_challenge_method: 'S256' };

    const evil = await request(app).post('/api/cli/auth/device').set(secHeaders()).set('Origin', 'https://evil.example').send(body);
    expect(evil.status).toBe(403);
    expect(evil.body.error).toBe('origin_rejected');

    // Non-HTTPS non-localhost rejected with 426
    const insecure = await request(app).post('/api/cli/auth/device').set('host', 'api.uihub.codes').send(body);
    expect(insecure.status).toBe(426);
    expect(insecure.body.error).toBe('https_required');

    // Localhost over plain HTTP is allowed
    const local = await request(app).post('/api/cli/auth/device').set('host', 'localhost:3001').send(body);
    expect(local.status).toBe(201);
  });

  it('rejects non-strict bodies (extra keys, bad scope enum, bad PKCE method) with 400 invalid_request', async () => {
    const { challenge } = pkce();
    const extraDev = await request(app).post('/api/cli/auth/device').set(secHeaders()).send({ code_challenge: challenge, code_challenge_method: 'S256', hacker: true });
    expect(extraDev.status).toBe(400);
    expect(extraDev.body.error).toBe('invalid_request');

    const plainPkce = await request(app).post('/api/cli/auth/device').set(secHeaders()).send({ code_challenge: challenge, code_challenge_method: 'plain' });
    expect(plainPkce.status).toBe(400);

    const dev = await startDevice();
    const bs = await getBrowserCsrf();
    const extraApprove = await browserPost('/api/cli/auth/approve', bs, { user_code: dev.userCode, uid: 'attacker' });
    expect(extraApprove.status).toBe(400);
    expect(extraApprove.body.error).toBe('invalid_request');

    const badScope = await browserPost('/api/cli/auth/approve', bs, { user_code: dev.userCode, scopes: ['admin:all'] });
    expect(badScope.status).toBe(400);

    const extraToken = await request(app).post('/api/cli/auth/token').set(secHeaders(dev.ip)).send({ device_code: dev.deviceCode, code_verifier: dev.verifier, extra: 1 });
    expect(extraToken.status).toBe(400);
    expect(extraToken.body.error).toBe('invalid_request');
  });

  it('requires Firebase ID token on approve/deny (401 missing_token / invalid_token)', async () => {
    const dev = await startDevice();
    const bs = await getBrowserCsrf();
    const noAuth = await request(app).post('/api/cli/auth/approve').set(secHeaders()).set('Origin', 'https://www.uihub.codes').set('Cookie', bs.cookie).set('x-csrf-token', bs.csrf).send({ user_code: dev.userCode });
    expect(noAuth.status).toBe(401);
    expect(noAuth.body.error).toBe('missing_token');

    const badAuth = await browserPost('/api/cli/auth/approve', bs, { user_code: dev.userCode }, 'fb-invalid-signature');
    expect(badAuth.status).toBe(401);
    expect(badAuth.body.error).toBe('invalid_token');
  });

  it('rate limits /device per IP after 10 requests with 429 rate_limited', async () => {
    const ip = nextIp();
    const { challenge } = pkce();
    for (let i = 0; i < 10; i++) {
      const r = await request(app).post('/api/cli/auth/device').set(secHeaders(ip)).send({ code_challenge: challenge, code_challenge_method: 'S256' });
      expect(r.status).toBe(201);
    }
    const eleventh = await request(app).post('/api/cli/auth/device').set(secHeaders(ip)).send({ code_challenge: challenge, code_challenge_method: 'S256' });
    expect(eleventh.status).toBe(429);
    expect(eleventh.body.error).toBe('rate_limited');
  });

  it('reports /health mongo connected (200) and disconnected (503)', async () => {
    const ok = await request(app).get('/api/cli/auth/health').set(secHeaders());
    expect(ok.status).toBe(200);
    expect(ok.body).toMatchObject({ ok: true, status: 'ok', service: 'cli-auth', mongo: 'connected' });

    memState.failPing = true;
    const bad = await request(app).get('/api/cli/auth/health').set(secHeaders());
    expect(bad.status).toBe(503);
    expect(bad.body).toMatchObject({ ok: false, status: 'degraded', mongo: 'disconnected' });
    memState.failPing = false;
  });
});
describe('CLI session management - owner dashboard and admin security', () => {
  it('lists only own sessions on dashboard, blocks cross-user revoke (404), and lets owner revoke', async () => {
    const s1 = await approveAndExchange('fb-user-1');
    const s2 = await approveAndExchange('fb-user-1');
    const other = await approveAndExchange('fb-user-2');

    const list = await request(app).get('/api/dashboard/mcp/cli-sessions').set(secHeaders()).set('Authorization', 'Bearer fb-user-1');
    expect(list.status).toBe(200);
    expect(list.body.sessions.length).toBe(2);
    expect(list.body.sessions.every((s: any) => s.user_id === 'user-1')).toBe(true);
    expect(JSON.stringify(list.body)).not.toContain('token_hash');

    // User 2 cannot revoke user 1 session
    const crossRevoke = await request(app).post(`/api/dashboard/mcp/cli-sessions/${s1.sessionId}/revoke`).set(secHeaders()).set('Authorization', 'Bearer fb-user-2').send({});
    expect(crossRevoke.status).toBe(404);
    expect(allDocs('cli_sessions').find((d) => d._id === s1.sessionId).status).toBe('active');

    // Owner revokes own session
    const ownRevoke = await request(app).post(`/api/dashboard/mcp/cli-sessions/${s1.sessionId}/revoke`).set(secHeaders()).set('Authorization', 'Bearer fb-user-1').send({});
    expect(ownRevoke.status).toBe(200);
    expect(ownRevoke.body.revoked).toBe(true);
    expect(ownRevoke.body.session.status).toBe('revoked');
    expect(recordAudit).toHaveBeenCalledWith(expect.objectContaining({ action: 'cli_session.revoke' }));

    // Revoked session no longer authenticates
    const me = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${s1.token}`);
    expect(me.status).toBe(401);
    expect(me.body.error).toBe('session_revoked');

    // Other sessions still active; unauthenticated dashboard call rejected
    expect(allDocs('cli_sessions').find((d) => d._id === s2.sessionId).status).toBe('active');
    expect(allDocs('cli_sessions').find((d) => d._id === other.sessionId).status).toBe('active');
    const unauth = await request(app).get('/api/dashboard/mcp/cli-sessions').set(secHeaders());
    expect(unauth.status).toBe(401);
  });

  it('enforces admin-only access to CLI auth summary, events, sessions, and admin revoke with audit', async () => {
    const s1 = await approveAndExchange('fb-user-1');
    const s2 = await approveAndExchange('fb-user-2');

    // Non-admin PRO user forbidden
    const sumDenied = await request(app).get('/api/admin/mcp/cli-auth/summary').set(secHeaders()).set('Authorization', 'Bearer fb-user-1');
    expect(sumDenied.status).toBe(403);
    expect(sumDenied.body.error).toBe('FORBIDDEN');
    const revDenied = await request(app).post(`/api/admin/mcp/cli-auth/sessions/${s1.sessionId}/revoke`).set(secHeaders()).set('Authorization', 'Bearer fb-user-1').send({});
    expect(revDenied.status).toBe(403);

    // Admin summary
    const sum = await request(app).get('/api/admin/mcp/cli-auth/summary').set(secHeaders()).set('Authorization', 'Bearer fb-admin');
    expect(sum.status).toBe(200);
    expect(sum.body.totals.totalSessions).toBe(2);
    expect(sum.body.totals.activeSessions).toBe(2);
    expect(sum.body.window7d.byType.approved).toBeGreaterThanOrEqual(2);
    expect(sum.headers['cache-control']).toContain('no-store');

    // Admin events filter
    const events = await request(app).get('/api/admin/mcp/cli-auth/events?type=approved').set(secHeaders()).set('Authorization', 'Bearer fb-admin');
    expect(events.status).toBe(200);
    expect(events.body.events.length).toBeGreaterThanOrEqual(2);
    expect(events.body.events.every((e: any) => e.type === 'approved')).toBe(true);

    // Admin sessions list + filter
    const sessions = await request(app).get('/api/admin/mcp/cli-auth/sessions?status=active').set(secHeaders()).set('Authorization', 'Bearer fb-admin');
    expect(sessions.status).toBe(200);
    expect(sessions.body.sessions.length).toBe(2);
    expect(sessions.body.sessions.every((s: any) => s.status === 'active')).toBe(true);

    // Admin revokes any session + audit action + token stops working
    const rev = await request(app).post(`/api/admin/mcp/cli-auth/sessions/${s2.sessionId}/revoke`).set(secHeaders()).set('Authorization', 'Bearer fb-admin').send({});
    expect(rev.status).toBe(200);
    expect(rev.body.revoked).toBe(true);
    expect(recordAudit).toHaveBeenCalledWith(expect.objectContaining({ action: 'cli_session.admin_revoke', targetId: s2.sessionId }));
    const me = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${s2.token}`);
    expect(me.status).toBe(401);

    // Unknown session id -> 404
    const missing = await request(app).post('/api/admin/mcp/cli-auth/sessions/nonexistent-id/revoke').set(secHeaders()).set('Authorization', 'Bearer fb-admin').send({});
    expect(missing.status).toBe(404);

    // ELITE tier is also accepted by existing requireAdmin contract
    h.tiers.set('user-2', 'ELITE');
    const eliteSum = await request(app).get('/api/admin/mcp/cli-auth/summary').set(secHeaders()).set('Authorization', 'Bearer fb-user-2');
    expect(eliteSum.status).toBe(200);
    expect(s1.sessionId).toBeTruthy();
  });
});
describe('Manual MCP config endpoint', () => {
  it('generates editor-native config + one-line apply command, creates one revocable session, and blocks replay', async () => {
    const dev = await startDevice();
    const bs = await getBrowserCsrf();
    const res = await browserPost('/api/cli/auth/manual-config', bs, { user_code: dev.userCode, editor: 'cursor' }, 'fb-user-1');
    expect(res.status).toBe(200);
    expect(res.headers['cache-control']).toContain('no-store');
    expect(res.headers['x-robots-tag']).toBe('noindex, nofollow');
    expect(res.headers['pragma']).toBe('no-cache');
    expect(res.body).toMatchObject({
      ok: true,
      status: 'exchanged',
      editor: 'cursor',
      config_format: 'mcp-json',
      config_hint: '.cursor/mcp.json',
      restart_hint: 'Cursor',
      endpoint: 'https://www.uihub.codes/api/mcp',
      user: { uid: 'user-1', email: 'u1@example.com' },
    });
    expect(res.body.session_id).toBeTruthy();

    const authHeader = res.body.config.mcpServers['ui-hub'].headers.Authorization as string;
    expect(authHeader.startsWith('Bearer uh_cli_')).toBe(true);
    const token = authHeader.slice(7);
    expect(res.body.apply_command.startsWith('ui-hub mcp apply ')).toBe(true);
    const decoded = JSON.parse(Buffer.from(res.body.apply_payload, 'base64url').toString('utf8'));
    expect(decoded.ui_hub_mcp).toMatchObject({
      token,
      endpoint: 'https://www.uihub.codes/api/mcp',
      editor: 'cursor',
      user_code: dev.userCode,
      request_id: dev.requestId,
      session_id: res.body.session_id,
    });

    // Generated credential authenticates against MCP and /me
    const list = await mcpRpc(token, 'tools/list');
    expect(list.status).toBe(200);
    expect(list.body.result.tools.length).toBeGreaterThan(0);
    const me = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${token}`);
    expect(me.status).toBe(200);
    expect(me.body.authType).toBe('cli_session');
    expect(recordAudit).toHaveBeenCalledWith(expect.objectContaining({ action: 'cli_auth.manual_mcp_config', targetId: res.body.session_id }));

    // Hash-only persistence; no raw token, code, or PKCE verifier stored
    const serialized = JSON.stringify([
      ...allDocs('cli_auth_requests'),
      ...allDocs('cli_sessions'),
      ...allDocs('cli_auth_events'),
    ]);
    expect(serialized).not.toContain(token);
    expect(serialized).not.toContain(dev.deviceCode);
    expect(serialized).not.toContain(dev.verifier);
    expect(serialized).not.toContain(dev.userCode);

    // CAS approved -> exchanged blocks both token poll and repeated manual generation
    const replayToken = await pollToken(dev.deviceCode, dev.verifier, dev.ip);
    expect(replayToken.status).toBe(400);
    expect(replayToken.body.error).toBe('invalid_grant');
    const replayManual = await browserPost('/api/cli/auth/manual-config', bs, { user_code: dev.userCode, editor: 'cursor' }, 'fb-user-1');
    expect(replayManual.status).toBe(409);
    expect(replayManual.body.error).toBe('already_exchanged');

    // Session revokes cleanly from dashboard
    const revoke = await request(app).post('/api/cli/auth/revoke').set(secHeaders()).set('Authorization', `Bearer ${token}`).send({});
    expect(revoke.status).toBe(200);
    expect(revoke.body.revoked).toBe(true);
    const meAfter = await request(app).get('/api/cli/auth/me').set(secHeaders()).set('Authorization', `Bearer ${token}`);
    expect(meAfter.status).toBe(401);
  });

  it('returns correct native formats for all 6 website agents and legacy editor IDs', async () => {
    const cases = [
      { editor: 'cursor', format: 'mcp-json', hint: '.cursor/mcp.json' },
      { editor: 'windsurf', format: 'mcp-json', hint: '.windsurf/mcp.json' },
      { editor: 'antigravity', format: 'mcp-json', hint: '.antigravity/mcp.json' },
      { editor: 'claude-desktop', format: 'mcp-json', hint: 'claude_desktop_config.json' },
      { editor: 'claude-code', format: 'claude-code', hint: 'claude mcp add' },
      { editor: 'codex', format: 'codex-toml', hint: '~/.codex/config.toml' },
      { editor: 'other', format: 'mcp-json', hint: '.cursor/mcp.json' },
      { editor: 'antigravity', format: 'mcp-json', hint: '.antigravity/mcp.json' },
      { editor: 'claude', format: 'mcp-json', hint: 'claude_desktop_config.json' },
      { editor: 'cursor', format: 'mcp-json', hint: '.cursor/mcp.json' },
      { editor: 'codex', format: 'codex-toml', hint: '~/.codex/config.toml' },
      { editor: 'lovable', format: 'mcp-json', hint: 'Settings \u2192 Integrations \u2192 MCP' },
      { editor: 'advance', format: 'mcp-json', hint: '.cursor/mcp.json' },
    ];
    for (const c of cases) {
      const dev = await startDevice();
      const bs = await getBrowserCsrf();
      const fbToken = 'fb-agent-' + c.editor in h.fbUsers ? 'fb-agent-' + c.editor : 'fb-user-1';
      const res = await browserPost('/api/cli/auth/manual-config', bs, { user_code: dev.userCode, editor: c.editor }, fbToken);
      expect(res.status).toBe(200);
      expect(res.body.editor).toBe(c.editor);
      expect(res.body.config_format).toBe(c.format);
      expect(res.body.config_hint).toBe(c.hint);
      if (c.format === 'mcp-json') {
        const entry = res.body.config.mcpServers['ui-hub'];
        expect(entry.url).toBe('https://www.uihub.codes/api/mcp');
        expect(entry.headers.Authorization.startsWith('Bearer uh_cli_')).toBe(true);
        if (c.editor === 'claude-desktop' || c.editor === 'claude') expect(entry.type).toBe('http');
      } else if (c.format === 'claude-code') {
        expect(res.body.config.startsWith('claude mcp add ui-hub --transport http https://www.uihub.codes/api/mcp --header "Authorization: Bearer uh_cli_')).toBe(true);
      } else {
        expect(res.body.config).toContain('[mcp_servers.ui-hub]');
        expect(res.body.config).toContain('http_headers = { "Authorization" = "Bearer uh_cli_');
      }
    }
  });

  it('enforces browser CSRF, origin, Firebase identity, scope, and editor validation', async () => {
    const dev = await startDevice();
    const bs = await getBrowserCsrf();

    const noCsrf = await request(app)
      .post('/api/cli/auth/manual-config')
      .set(secHeaders())
      .set('Origin', 'https://www.uihub.codes')
      .set('Authorization', 'Bearer fb-user-1')
      .send({ user_code: dev.userCode, editor: 'cursor' });
    expect(noCsrf.status).toBe(403);
    expect(noCsrf.body.error).toBe('csrf_rejected');

    const badOrigin = await request(app)
      .post('/api/cli/auth/manual-config')
      .set(secHeaders())
      .set('Origin', 'https://evil.example')
      .set('Cookie', bs.cookie)
      .set('x-csrf-token', bs.csrf)
      .set('Authorization', 'Bearer fb-user-1')
      .send({ user_code: dev.userCode, editor: 'cursor' });
    expect(badOrigin.status).toBe(403);
    expect(badOrigin.body.error).toBe('origin_rejected');

    const noAuth = await request(app)
      .post('/api/cli/auth/manual-config')
      .set(secHeaders())
      .set('Origin', 'https://www.uihub.codes')
      .set('Cookie', bs.cookie)
      .set('x-csrf-token', bs.csrf)
      .send({ user_code: dev.userCode, editor: 'cursor' });
    expect(noAuth.status).toBe(401);

    const badEditor = await browserPost('/api/cli/auth/manual-config', bs, { user_code: dev.userCode, editor: 'vim' }, 'fb-user-1');
    expect(badEditor.status).toBe(400);
    expect(badEditor.body.error).toBe('invalid_request');

    const badCode = await browserPost('/api/cli/auth/manual-config', bs, { user_code: 'AAAA-BBBB', editor: 'cursor' }, 'fb-user-1');
    expect(badCode.status).toBe(404);
    expect(badCode.body.error).toBe('invalid_user_code');

    const badScope = await browserPost('/api/cli/auth/manual-config', bs, { user_code: dev.userCode, editor: 'cursor', scopes: ['admin:all'] }, 'fb-user-1');
    expect(badScope.status).toBe(400);
    expect(badScope.body.error).toBe('invalid_request');

    // Request remains pending so legitimate approval still works
    const ok = await browserPost('/api/cli/auth/manual-config', bs, { user_code: dev.userCode, editor: 'cursor' }, 'fb-user-1');
    expect(ok.status).toBe(200);
  });

  it('rejects cross-account, denied, cancelled, and expired setup codes', async () => {
    const cross = await startDevice();
    const bs = await getBrowserCsrf();
    const approve = await browserPost('/api/cli/auth/approve', bs, { user_code: cross.userCode }, 'fb-user-1');
    expect(approve.status).toBe(200);
    const otherUser = await browserPost('/api/cli/auth/manual-config', bs, { user_code: cross.userCode, editor: 'cursor' }, 'fb-user-2');
    expect(otherUser.status).toBe(409);
    expect(otherUser.body.error).toBe('already_decided');

    const denied = await startDevice();
    const deny = await browserPost('/api/cli/auth/deny', bs, { user_code: denied.userCode }, 'fb-user-1');
    expect(deny.status).toBe(200);
    const afterDeny = await browserPost('/api/cli/auth/manual-config', bs, { user_code: denied.userCode, editor: 'cursor' }, 'fb-user-1');
    expect(afterDeny.status).toBe(409);

    const cancelled = await startDevice();
    await request(app).post('/api/cli/auth/cancel').set(secHeaders(cancelled.ip)).send({ device_code: cancelled.deviceCode }).expect(200);
    const afterCancel = await browserPost('/api/cli/auth/manual-config', bs, { user_code: cancelled.userCode, editor: 'cursor' }, 'fb-user-1');
    expect(afterCancel.status).toBe(409);

    const { hashUserCode } = await import('../src/services/cliAuthService.js');
    const expiredCode = 'ZZZZ-2222';
    seedDoc('cli_auth_requests', {
      _id: 'expired-manual-req',
      request_id: 'expired-manual-req',
      device_code_hash: 'x'.repeat(64),
      user_code_hash: hashUserCode(expiredCode),
      code_challenge: 'A'.repeat(43),
      code_challenge_method: 'S256',
      status: 'pending',
      scopes: ['components:read', 'code:read', 'prompts:read', 'usage:read'],
      approved_scopes: null,
      expires_at: new Date(Date.now() - 1000),
      created_at: Date.now() - 100000,
      correlation_id: 'expired-manual-correlation',
    });
    const expired = await browserPost('/api/cli/auth/manual-config', bs, { user_code: expiredCode, editor: 'cursor' }, 'fb-user-1');
    expect(expired.status).toBe(410);
    expect(expired.body.error).toBe('expired_token');
  });

  it('points stale 401 API key messages to the current dashboard URL', async () => {
    const missing = await mcpRpc(undefined, 'tools/list');
    expect(missing.status).toBe(200);
    expect(missing.body.error.message).toContain('https://www.uihub.codes/dashboard/mcp');
    expect(missing.body.error.message).not.toContain('ui-hub-design.com/mcp');

    const revoked = await mcpRpc('uh_live_revoked0001', 'tools/list');
    expect(revoked.body.error.message).toContain('https://www.uihub.codes/dashboard/mcp');
    expect(revoked.body.error.message).not.toContain('ui-hub-design.com/mcp');
  });
});
describe('MCP server hosted two-mode setup page', () => {
  it('routes /device with mode+editor to the server-hosted setup page', async () => {
    const dev = await startDevice(nextIp(), { mode: 'manual', editor: 'cursor' });
    expect(dev.verificationUri).toBe('https://www.uihub.codes/mcp/auth');
    const setupUrl = dev.verificationUriComplete;
    expect(setupUrl).toBeTruthy();
    const u = new URL(setupUrl!);
    expect(u.origin + u.pathname).toBe('https://www.uihub.codes/api/cli/auth/setup/cursor');
    expect(u.searchParams.get('user_code')).toBe(dev.userCode);
    expect(u.searchParams.get('mode')).toBe('manual');
    expect(u.searchParams.get('editor')).toBe('cursor');
  });

  it('rejects invalid mode or editor on /device without creating a code', async () => {
    const { challenge } = pkce();
    const bad = await request(app).post('/api/cli/auth/device').set(secHeaders()).send({
      code_challenge: challenge, code_challenge_method: 'S256', mode: 'magic',
    });
    expect(bad.status).toBe(400);
    const badEditor = await request(app).post('/api/cli/auth/device').set(secHeaders()).send({
      code_challenge: challenge, code_challenge_method: 'S256', mode: 'manual', editor: 'vim',
    });
    expect(badEditor.status).toBe(400);
  });

  it('serves hardened HTML, CSS, JS and setup/meta with the 6 website agents', async () => {
    const html = await request(app).get('/api/cli/auth/setup?user_code=ABCD-EFGH&mode=manual&editor=codex').set(secHeaders());
    expect(html.status).toBe(200);
    expect(html.headers['content-type']).toContain('text/html');
    expect(html.headers['cache-control']).toContain('no-store');
    expect(html.headers['x-robots-tag']).toBe('noindex, nofollow');
    expect(html.headers['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(html.text).toContain('data-user-code="ABCD-EFGH"');
    expect(html.text).toContain('data-mode="manual"');
    expect(html.text).toContain('data-editor="codex"');
    expect(html.text).toContain('/api/cli/auth/setup.js');
    expect(html.text).toContain('/api/cli/auth/setup.css');
    expect(html.text).toContain('cc-stage');

    const xss = await request(app).get('/api/cli/auth/setup?user_code=%22%3E%3Cscript%3Ealert(1)%3C%2Fscript%3E').set(secHeaders());
    expect(xss.status).toBe(200);
    expect(xss.text).not.toContain('<script>alert(1)</script>');

    const css = await request(app).get('/api/cli/auth/setup.css').set(secHeaders());
    expect(css.status).toBe(200);
    expect(css.headers['content-type']).toContain('text/css');
    expect(css.headers['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(css.text).toContain('.cc-glass');

    const js = await request(app).get('/api/cli/auth/setup.js').set(secHeaders());
    expect(js.status).toBe(200);
    expect(js.headers['content-type']).toContain('application/javascript');
    expect(js.text).toContain('Create MCP key');
    expect(js.text).toContain('Manual MCP key');
    expect(js.text).toContain('Copy MCP');
    expect(js.text).toContain('Confirm & Connect');
    expect(js.text).toContain('wp_fbm');
    expect(js.text).toContain('Layer 1 · Setup mode');
    expect(js.text).toContain('Layer 2 · Choose your AI');
    expect(js.text).toContain("mode: 'automatic'");
    expect(js.text).toContain('main.appendChild(renderModeToggles());');
    expect(js.text).toContain('main.appendChild(renderProviderGrid());');
    expect(js.text).not.toContain('redirectOnSelect');
    expect(js.text).not.toContain('window.location.assign(moduleUrl())');
    expect(js.text).toContain('body.dataset.providerPalette');
    expect(js.text).toContain('PROVIDER_LOGOS');
    expect(js.text).toContain("'/logos/codex-color.svg'");
    expect(js.text).toContain("'/favicon.svg'");
    expect(js.text).toContain('PROVIDER_PALETTES');
    expect(js.text).toContain('cc-segmented');
    expect(js.text).not.toContain('bindSpecular');
    expect(js.text).not.toContain('pointermove');
    expect(js.text).not.toContain('Glass & Light');
    expect(js.text).not.toContain('renderMiniToggles');
    expect(js.text).not.toContain('renderSliders');
    expect(css.text).toContain('.cc-segmented');
    expect(css.text).toContain('.cc-glass::after');
    expect(css.text).not.toContain('--mx');
    expect(css.text).not.toContain('radial-gradient(320px');
    expect(css.text).not.toContain(':hover { transform');
    expect(css.text).not.toContain('.cc-slider-track');
    expect(css.text).not.toContain('.cc-mini-toggle');

    const dedicated = await request(app).get('/api/cli/auth/setup/claude?user_code=ABCD-EFGH').set(secHeaders());
    expect(dedicated.status).toBe(200);
    expect(dedicated.headers['x-robots-tag']).toBe('noindex, nofollow');
    expect(dedicated.headers['cache-control']).toContain('no-store');
    expect(dedicated.text).toContain('data-editor="claude"');
    expect(dedicated.text).toContain('data-provider-color="#E07A57"');
    expect(dedicated.text).toContain('data-provider-logo="/logos/claude-color.svg"');
    expect(dedicated.text).toContain('data-mode="manual"');
    expect(dedicated.text).not.toContain('<script>alert(1)</script>');

    const badEditor = await request(app).get('/api/cli/auth/setup/not-an-ai').set(secHeaders());
    expect(badEditor.status).toBe(200);
    expect(badEditor.text).not.toContain('data-editor="not-an-ai"');

    const dev = await startDevice();
    const meta = await request(app).get(`/api/cli/auth/setup/meta?user_code=${dev.userCode}`).set(secHeaders());
    expect(meta.status).toBe(200);
    expect(meta.body.status).toBe('pending');
    expect(meta.body.user_code).toBe(dev.userCode);
    expect(meta.body.editors.map((e: any) => e.id)).toEqual([
      'antigravity', 'claude', 'cursor', 'codex', 'lovable', 'advance',
    ]);
    expect(meta.body.editors.map((e: any) => e.color)).toEqual(['#3D5CFF', '#E07A57', '#F5F2EE', '#34D399', '#FF3B30', '#FFC700']);
    expect(meta.body.firebase === null || typeof meta.body.firebase.apiKey === 'string').toBe(true);
    const routeSource = readFileSync(new URL('../src/routes/cliAuth.ts', import.meta.url), 'utf8');
    expect(routeSource).not.toMatch(/AIza[0-9A-Za-z_-]{30,}/);
    expect(js.text).toContain('/api/v1/config/firebase');
    expect(meta.body.mcp_endpoint).toBe('https://www.uihub.codes/api/mcp');
  });

  it('completes the Automatic path: select AI, one confirmation, terminal token exchange', async () => {
    const dev = await startDevice(nextIp(), { mode: 'automatic', editor: 'claude-code' });
    const bs = await getBrowserCsrf();
    const confirm = await browserPost('/api/cli/auth/approve', bs, { user_code: dev.userCode }, 'fb-user-1');
    expect(confirm.status).toBe(200);
    expect(confirm.body.status).toBe('approved');

    const meta = await request(app).get(`/api/cli/auth/setup/meta?user_code=${dev.userCode}`).set(secHeaders());
    expect(meta.body.status).toBe('approved');

    const tok = await pollToken(dev.deviceCode, dev.verifier, dev.ip);
    expect(tok.status).toBe(200);
    expect(tok.body.access_token.startsWith('uh_cli_')).toBe(true);
    const list = await mcpRpc(tok.body.access_token, 'tools/list');
    expect(list.status).toBe(200);
    expect(list.body.result.tools.length).toBeGreaterThan(0);
  });

  it('completes the Manual path: editor redirect view, Create/Generate MCP, copy apply command, terminal connect', async () => {
    const dev = await startDevice(nextIp(), { mode: 'manual', editor: 'codex' });
    const bs = await getBrowserCsrf();
    const meta = await request(app).get(`/api/cli/auth/setup/meta?user_code=${dev.userCode}&mode=manual&editor=codex`).set(secHeaders());
    expect(meta.status).toBe(200);
    expect(meta.body.editor.configHint).toBe('~/.codex/config.toml');

    const gen = await browserPost('/api/cli/auth/manual-config', bs, { user_code: dev.userCode, editor: 'codex' }, 'fb-user-1');
    expect(gen.status).toBe(200);
    expect(gen.body.apply_command.startsWith('ui-hub mcp apply ')).toBe(true);
    const payload = JSON.parse(Buffer.from(gen.body.apply_payload, 'base64url').toString('utf8'));
    expect(payload.ui_hub_mcp).toMatchObject({ editor: 'codex', user_code: dev.userCode });
    expect(payload.ui_hub_mcp.token.startsWith('uh_cli_')).toBe(true);

    const list = await mcpRpc(payload.ui_hub_mcp.token, 'tools/list');
    expect(list.status).toBe(200);
    expect(list.body.result.tools.length).toBeGreaterThan(0);

    const after = await request(app).get(`/api/cli/auth/setup/meta?user_code=${dev.userCode}`).set(secHeaders());
    expect(after.body.status).toBe('exchanged');
  });
});

describe('PKCE S256 and scope helpers (pure)', () => {
  it('verifies RFC 7636 S256 challenge with timing-safe comparison and rejects malformed inputs', async () => {
    const { pkceChallengeS256, verifyPkceS256, normalizeUserCode } = await import('../src/services/cliAuthService.js');
    const verifier = 'dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk';
    const expected = 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM';
    expect(pkceChallengeS256(verifier)).toBe(expected);
    expect(verifyPkceS256(verifier, expected)).toBe(true);
    expect(verifyPkceS256(verifier, 'A'.repeat(43))).toBe(false);
    expect(verifyPkceS256('too-short', expected)).toBe(false);
    expect(verifyPkceS256(123 as any, expected)).toBe(false);
    expect(verifyPkceS256(verifier, 'short')).toBe(false);
    expect(normalizeUserCode(' abcd-efgh ')).toBe('ABCD-EFGH');
    expect(normalizeUserCode('abcd efgh')).toBe('ABCD-EFGH');
    expect(normalizeUserCode('abcd-efg0')).toBeNull();
  });

  it('maps tool names to scopes and preserves uh_live_ sessions (undefined scopes)', async () => {
    const { requiredScopeForTool, sessionHasScope } = await import('../src/services/cliScopes.js');
    expect(requiredScopeForTool('get_component')).toBe('code:read');
    expect(requiredScopeForTool('get_component_code')).toBe('code:read');
    expect(requiredScopeForTool('get_ai_prompts')).toBe('prompts:read');
    expect(requiredScopeForTool('search_components')).toBe('components:read');
    expect(requiredScopeForTool('unknown_future_tool')).toBe('components:read');
    expect(sessionHasScope(undefined, 'code:read')).toBe(true);
    expect(sessionHasScope(['components:read'], 'code:read')).toBe(false);
  });
});