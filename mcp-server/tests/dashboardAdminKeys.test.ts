import { describe, it, expect, vi } from 'vitest';
import express from 'express';
import request from 'supertest';

const h = vi.hoisted(() => ({
  users: {
    'fb-jainil': 'a.' + Buffer.from(JSON.stringify({ uid: 'uid-jainil', email: 'jainil11199@gmail.com' })).toString('base64url') + '.c',
    'fb-normal': 'a.' + Buffer.from(JSON.stringify({ uid: 'uid-normal', email: 'normal@example.com' })).toString('base64url') + '.c',
  } as Record<string, string>,
  keys: [] as Array<{ user_id: string; created_at: number; id: string }>,
  seq: 0,
}));

vi.mock('../src/services/firebase.js', () => ({
  firebaseService: {
    getUserTier: vi.fn(async (uid: string, email?: string) =>
      String(email || '').toLowerCase() === 'jainil11199@gmail.com' ? 'ADMIN' : 'FREE'),
    getAdmin: vi.fn(() => ({
      auth: () => ({
        verifyIdToken: vi.fn(async (token: string) => {
          const payload = token.split('.')[1];
          if (!payload) throw new Error('unknown token');
          return JSON.parse(Buffer.from(payload, 'base64url').toString());
        }),
      }),
    })),
  },
}));
vi.mock('../src/services/mongo.js', () => ({
  getCollection: vi.fn(async (name: string) => {
    if (name !== 'mcp_api_keys') throw new Error('unexpected collection ' + name);
    return {
      countDocuments: vi.fn(async (q: any) => h.keys.filter(k => k.user_id === q.user_id && k.created_at >= q.created_at.$gte).length),
      findOne: vi.fn(async (q: any) => h.keys.filter(k => k.user_id === q.user_id && k.created_at >= q.created_at.$gte).sort((a,b)=>b.created_at-a.created_at)[0] || null),
    };
  }),
}));
vi.mock('../src/services/apiKeyService.js', () => ({
  apiKeyService: {
    createApiKey: vi.fn(async (userId: string) => {
      h.seq += 1;
      const record = { id: 'k' + h.seq, user_id: userId, key_hash: 'hash', created_at: Date.now() };
      h.keys.push(record);
      return { plaintextKey: 'uh_live_created' + h.seq, record };
    }),
  },
}));

import { dashboardRouter } from '../src/routes/dashboard.js';

const app = express();
app.use(express.json());
app.use('/api/dashboard/mcp', dashboardRouter);

describe('unlimited MCP API keys for admin jainil11199@gmail.com', () => {
  it('admin creates multiple keys in 24h while normal FREE user is capped at 1', async () => {
    h.keys.length = 0; h.seq = 0;
    const a1 = await request(app).post('/api/dashboard/mcp/keys').set('Authorization', 'Bearer ' + h.users['fb-jainil']).send({});
    const a2 = await request(app).post('/api/dashboard/mcp/keys').set('Authorization', 'Bearer ' + h.users['fb-jainil']).send({});
    const a3 = await request(app).post('/api/dashboard/mcp/keys').set('Authorization', 'Bearer ' + h.users['fb-jainil']).send({});
    expect(a1.status).toBe(201); expect(a2.status).toBe(201); expect(a3.status).toBe(201);
    const n1 = await request(app).post('/api/dashboard/mcp/keys').set('Authorization', 'Bearer ' + h.users['fb-normal']).send({});
    const n2 = await request(app).post('/api/dashboard/mcp/keys').set('Authorization', 'Bearer ' + h.users['fb-normal']).send({});
    expect(n1.status).toBe(201); expect(n2.status).toBe(429);
    expect(n2.body.error).toBe('DAILY_KEY_LIMIT');
  });
});