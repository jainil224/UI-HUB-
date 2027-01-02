import 'express-async-errors';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { memState } from './helpers/memoryMongo.js';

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
    getUserTier: vi.fn(async () => 'PRO'),
    getDb: vi.fn(),
    getAdmin: vi.fn(() => ({ auth: () => ({ verifyIdToken: vi.fn() }) })),
  },
}));

vi.mock('../src/services/apiKeyService.js', () => ({
  apiKeyService: {
    validateApiKey: vi.fn(async (key: string) => {
      if (key === 'uh_live_validkey0001') {
        return { record: { id: 'key-1', user_id: 'user-1', key_prefix: 'uh_live_val', name: 'Live Key', status: 'active' }, reason: undefined };
      }
      return { record: null, reason: 'NOT_FOUND' };
    }),
    touchApiKey: vi.fn(async () => undefined),
    getKeyPrefix: (k: string) => k.slice(0, 12),
  },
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

import { mcpRouter } from '../src/routes/mcp.js';

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '1mb' }));
app.use('/mcp', mcpRouter);

const headers = { host: 'api.uihub.codes', 'x-forwarded-proto': 'https', 'x-forwarded-for': '198.51.100.42' };
const auth = { Authorization: 'Bearer uh_live_validkey0001' };

function rpc(method: string, params: Record<string, unknown> = {}, id = 1) {
  return request(app).post('/mcp').set(headers).set(auth).send({ jsonrpc: '2.0', id, method, params });
}

beforeEach(() => {
  vi.clearAllMocks();
  memState.collections.clear();
});

describe('MCP Apps ui://ui-hub/visual-review resource', () => {
  it('advertises resources capability and exposes the HTML app resource via resources/list', async () => {
    const init = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1' } });
    expect(init.status).toBe(200);
    expect(init.body.result.capabilities.resources).toEqual({});

    const list = await rpc('resources/list');
    expect(list.status).toBe(200);
    const resource = list.body.result.resources.find((r: any) => r.uri === 'ui://ui-hub/visual-review');
    expect(resource).toBeDefined();
    expect(resource.mimeType).toBe('text/html;profile=mcp-app');
    expect(resource.name).toContain('Visual Review');
  });

  it('resources/read returns valid self-contained 3-card HTML app with GIF auto-play, copy buttons, links and postMessage', async () => {
    const read = await rpc('resources/read', { uri: 'ui://ui-hub/visual-review' });
    expect(read.status).toBe(200);
    const entry = read.body.result.contents[0];
    expect(entry.uri).toBe('ui://ui-hub/visual-review');
    expect(entry.mimeType).toBe('text/html;profile=mcp-app');
    const html: string = entry.text;
    expect(html.startsWith('<!doctype html>')).toBe(true);
    expect(html).toContain('#0B0B0D');
    expect(html).toContain('#141416');
    expect(html).toContain('grid-template-columns:repeat(3,minmax(0,1fr))');
    expect(html).toContain('.anim.gif');
    expect(html).toContain('autoplay');
    expect(html).toContain('loop');
    expect(html).toContain('muted');
    expect(html).toContain('playsinline');
    expect(html).toContain('Copy Prompt ID');
    expect(html).toContain('Copy Build Command');
    expect(html).toContain('Build UI HUB option');
    expect(html).toContain('Open Component Page');
    expect(html).toContain('Full Review Page');
    expect(html).toContain('ui/notifications/tool-result');
    expect(html).toContain('postMessage');
    expect(html).toContain('tool-result');
  });

  it('rejects unknown resource URIs', async () => {
    const read = await rpc('resources/read', { uri: 'ui://ui-hub/unknown' });
    expect(read.status).toBe(200);
    expect(read.body.error?.code).toBe(-32602);
  });

  it('attaches _meta.ui.resourceUri to get_visual_options tools/call result alongside 3 image/gif blocks', async () => {
    const call = await rpc('tools/call', { name: 'get_visual_options', arguments: { request: 'glass navbar', kind: 'component' } });
    expect(call.status).toBe(200);
    const result = call.body.result;
    expect(result._meta?.ui?.resourceUri).toBe('ui://ui-hub/visual-review');
    expect(result._meta?.['ui/resourceUri']).toBe('ui://ui-hub/visual-review');
    const images = result.content.filter((b: any) => b.type === 'image');
    expect(images).toHaveLength(3);
    expect(images.every((b: any) => b.mimeType === 'image/gif' && b.data.length > 100)).toBe(true);
    const data = JSON.parse(result.content[0].text);
    expect(data.options).toHaveLength(3);
    expect(data.reviewUrl).toMatch(/\/mcp\/review\/UH-/);
    const text = result.content.filter((b: any) => b.type === 'text').map((b: any) => b.text).join('\n');
    expect(text).not.toContain('<video');
    expect(text).not.toMatch(/!\[[^\]]*\]\(https:\/\/www\.uihub\.codes\//);
  });
});