import { getCollection } from './mongo.js';
import {
  CLI_AUTH_REQUESTS_COLLECTION,
  ensureCliAuthIndexes,
  getDefaultMcpEndpoint,
  hashUserCode,
  normalizeUserCode,
  requestEffectiveStatus,
  type DeviceRequestDoc,
  type ServiceResponse,
} from './cliAuthService.js';
import { CLI_SCOPES, isCliScope, sanitizeScopes, type CliScope } from './cliScopes.js';
import { createCliSession, toMs } from './cliSessionService.js';
import { assertAccountActive, type StrictFirebaseIdentity } from './strictFirebaseAuth.js';
import { recordCliAuthEvent } from './cliAuthEvents.js';
import { recordAudit } from './auditService.js';

/** Exact "Works in" agent order from frontend/src/data/mcpAgents.ts. */
export const WEBSITE_AGENT_EDITORS = [
  'antigravity',
  'claude',
  'cursor',
  'codex',
  'lovable',
  'advance',
] as const;
export type WebsiteAgentEditorId = (typeof WEBSITE_AGENT_EDITORS)[number];

/** Legacy editor IDs remain valid for already-issued apply payloads and direct API calls. */
export const LEGACY_MANUAL_EDITORS = [
  'windsurf',
  'claude-desktop',
  'claude-code',
  'other',
] as const;

export const MANUAL_EDITORS = [
  ...WEBSITE_AGENT_EDITORS,
  ...LEGACY_MANUAL_EDITORS,
] as const;
export type ManualEditorId = (typeof MANUAL_EDITORS)[number];

const EDITOR_ALIASES: Partial<Record<ManualEditorId, WebsiteAgentEditorId>> = {
  'claude-desktop': 'claude',
  'claude-code': 'claude',
  other: 'advance',
  windsurf: 'cursor',
};

export function normalizeManualEditor(id: string): WebsiteAgentEditorId | null {
  const clean = id.trim().toLowerCase();
  if ((WEBSITE_AGENT_EDITORS as readonly string[]).includes(clean)) {
    return clean as WebsiteAgentEditorId;
  }
  if ((MANUAL_EDITORS as readonly string[]).includes(clean)) {
    return EDITOR_ALIASES[clean as ManualEditorId] ?? null;
  }
  return null;
}

export interface ManualConfigInput {
  userCode: string;
  editor: ManualEditorId;
  scopes?: string[];
  identity: StrictFirebaseIdentity;
}

type ConfigFormat = 'mcp-json' | 'claude-code' | 'codex-toml';

interface EditorNativeConfig {
  format: ConfigFormat;
  config: Record<string, unknown> | string;
  configHint: string;
  restartHint: string;
}

const DASHBOARD_URL = 'https://www.uihub.codes/dashboard/mcp';

function escapeTomlString(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function editorNativeConfig(editor: ManualEditorId, endpoint: string, token: string): EditorNativeConfig {
  const auth = `Bearer ${token}`;
  switch (editor) {
    case 'claude-code':
      return {
        format: 'claude-code',
        config: `claude mcp add ui-hub --transport http ${endpoint} --header "Authorization: ${auth}"`,
        configHint: 'claude mcp add',
        restartHint: 'Claude Code',
      };
    case 'codex':
      return {
        format: 'codex-toml',
        config: `[mcp_servers.ui-hub]\nurl = "${escapeTomlString(endpoint)}"\nhttp_headers = { "Authorization" = "${escapeTomlString(auth)}" }`,
        configHint: '~/.codex/config.toml',
        restartHint: 'OpenAI Codex',
      };
    case 'claude':
    case 'claude-desktop':
      return {
        format: 'mcp-json',
        config: {
          mcpServers: {
            'ui-hub': { type: 'http', url: endpoint, headers: { Authorization: auth } },
          },
        },
        configHint: 'claude_desktop_config.json',
        restartHint: 'Claude Desktop',
      };
    case 'cursor':
    case 'windsurf':
    case 'antigravity':
    case 'lovable':
    case 'advance':
    case 'other': {
      const hints: Record<string, { configHint: string; restartHint: string }> = {
        cursor: { configHint: '.cursor/mcp.json', restartHint: 'Cursor' },
        windsurf: { configHint: '.windsurf/mcp.json', restartHint: 'Windsurf' },
        antigravity: { configHint: '.antigravity/mcp.json', restartHint: 'Antigravity' },
        lovable: { configHint: 'Settings \u2192 Integrations \u2192 MCP', restartHint: 'Lovable' },
        advance: { configHint: '.cursor/mcp.json', restartHint: 'Advance' },
        other: { configHint: '.cursor/mcp.json', restartHint: 'your MCP client' },
      };
      return {
        format: 'mcp-json',
        config: {
          mcpServers: {
            'ui-hub': { url: endpoint, headers: { Authorization: auth } },
          },
        },
        ...hints[editor],
      };
    }
  }
}

function errorResponse(httpStatus: number, error: string, message: string): ServiceResponse {
  return { httpStatus, body: { error, message } };
}

/**
 * Manual-mode endpoint: browser approves a pending CLI device code, claims it
 * exactly once (CAS approved -> exchanged), and returns a single revocable
 * uh_cli_ session embedded in editor-native config plus a one-line apply command.
 * Never persists or logs the raw credential.
 */
export async function generateManualMcpConfig(input: ManualConfigInput): Promise<ServiceResponse> {
  await assertAccountActive(input.identity);
  const normalized = normalizeUserCode(input.userCode);
  if (!normalized) return errorResponse(404, 'invalid_user_code', 'Code not found. Check the code in your terminal.');

  await ensureCliAuthIndexes();
  const col = await getCollection(CLI_AUTH_REQUESTS_COLLECTION);
  const raw = await col.findOne({ user_code_hash: hashUserCode(normalized) });
  if (!raw) return errorResponse(404, 'invalid_user_code', 'Code not found. Check the code in your terminal.');
  const doc = raw as unknown as DeviceRequestDoc;
  const now = Date.now();

  if (requestEffectiveStatus(doc, now) === 'expired') {
    await col.updateOne({ _id: doc._id, status: doc.status } as any, { $set: { status: 'expired' } } as any);
    await recordCliAuthEvent({
      type: 'expired',
      result: 'failure',
      reason: 'manual_config_expired',
      requestId: doc.request_id,
      correlationId: doc.correlation_id,
      userId: input.identity.uid,
    });
    return errorResponse(410, 'expired_token', 'This setup code has expired. Restart `ui-hub mcp init` in your terminal.');
  }

  if (doc.status === 'exchanged') {
    return errorResponse(409, 'already_exchanged', 'This setup code was already used. Restart `ui-hub mcp init` to generate a new code.');
  }
  if (doc.status === 'denied' || doc.status === 'cancelled') {
    return errorResponse(409, 'already_decided', 'This setup request was already handled. Restart `ui-hub mcp init`.');
  }

  const allowedFromRequest = (Array.isArray(doc.scopes) ? doc.scopes : [...CLI_SCOPES]).filter(isCliScope) as CliScope[];
  const requested = sanitizeScopes(input.scopes, [...CLI_SCOPES]);
  const approvedScopes = requested.filter((scope) => allowedFromRequest.includes(scope));
  if (approvedScopes.length === 0) {
    return errorResponse(400, 'invalid_scope', 'Select at least one permission.');
  }

  let current = doc;
  if (doc.status === 'pending') {
    const approveRes: any = await col.findOneAndUpdate(
      { _id: doc._id, status: 'pending', expires_at: { $gt: new Date(now) } } as any,
      {
        $set: {
          status: 'approved',
          user_id: input.identity.uid,
          email: input.identity.email,
          name: input.identity.name,
          approved_scopes: approvedScopes,
          decided_at: now,
        },
      } as any,
      { returnDocument: 'after' },
    );
    const approved = (approveRes?.value ?? approveRes) as DeviceRequestDoc | null;
    if (!approved || !approved.request_id) {
      const latest: any = await col.findOne({ _id: doc._id } as any);
      if (latest && latest.status === 'approved' && latest.user_id === input.identity.uid) {
        current = latest as DeviceRequestDoc;
      } else {
        return errorResponse(409, 'already_decided', 'This setup request was already handled.');
      }
    } else {
      current = approved;
      await recordCliAuthEvent({
        type: 'approved',
        result: 'success',
        reason: 'manual_config_approved',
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
        meta: { actorType: 'user', scopes: approvedScopes, deviceName: doc.device_name, mode: 'manual' },
      });
    }
  } else if (current.user_id !== input.identity.uid) {
    return errorResponse(409, 'already_decided', 'This setup request belongs to a different account.');
  }

  const effectiveScopes = Array.isArray(current.approved_scopes) && current.approved_scopes.length
    ? current.approved_scopes
    : approvedScopes;

  const claimRes: any = await col.findOneAndUpdate(
    { _id: current._id, status: 'approved', user_id: input.identity.uid, expires_at: { $gt: new Date(now) } } as any,
    { $set: { status: 'exchanged', exchanged_at: now } } as any,
    { returnDocument: 'after' },
  );
  const claimed = (claimRes?.value ?? claimRes) as DeviceRequestDoc | null;
  if (!claimed || !claimed.request_id) {
    return errorResponse(409, 'already_exchanged', 'This setup code was already used. Restart `ui-hub mcp init` to generate a new code.');
  }

  let token: string;
  let sessionId: string;
  let expiresAt: number;
  try {
    const created = await createCliSession({
      userId: current.user_id || input.identity.uid,
      email: current.email || input.identity.email,
      name: current.name || input.identity.name,
      scopes: effectiveScopes,
      cliVersion: current.cli_version,
      os: current.os,
      platform: current.platform,
      deviceName: `Manual MCP setup (${input.editor})`,
      requestId: current.request_id,
      correlationId: current.correlation_id,
    });
    if (!created.doc.user_id) throw new Error('missing user binding');
    token = created.token;
    sessionId = created.doc._id;
    expiresAt = toMs(created.doc.expires_at);
  } catch {
    await col.updateOne(
      { _id: current._id, status: 'exchanged' } as any,
      { $set: { status: 'approved', exchanged_at: null } } as any,
    ).catch(() => undefined);
    await recordCliAuthEvent({
      type: 'exchange_failed',
      result: 'failure',
      reason: 'manual_session_create_failed',
      requestId: current.request_id,
      correlationId: current.correlation_id,
    });
    return errorResponse(503, 'temporarily_unavailable', 'Could not create session. Retry shortly.');
  }

  await col.updateOne({ _id: current._id } as any, { $set: { session_id: sessionId } } as any).catch(() => undefined);
  await recordCliAuthEvent({
    type: 'exchange_success',
    result: 'success',
    reason: 'manual_mcp_config',
    requestId: current.request_id,
    correlationId: current.correlation_id,
    sessionId,
    userId: input.identity.uid,
    cliVersion: current.cli_version,
    os: current.os,
    platform: current.platform,
  });
  await recordAudit({
    adminEmail: input.identity.email || input.identity.uid,
    action: 'cli_auth.manual_mcp_config',
    targetType: 'cli_session',
    targetId: sessionId,
    meta: { actorType: 'user', editor: input.editor, requestId: current.request_id },
  });

  const endpoint = getDefaultMcpEndpoint();
  const native = editorNativeConfig(input.editor, endpoint, token);
  const applyPayload = Buffer.from(
    JSON.stringify({
      ui_hub_mcp: {
        token,
        endpoint,
        editor: input.editor,
        user_code: normalized,
        request_id: current.request_id,
        session_id: sessionId,
      },
    }),
    'utf8',
  ).toString('base64url');

  return {
    httpStatus: 200,
    body: {
      ok: true,
      status: 'exchanged',
      editor: input.editor,
      endpoint,
      session_id: sessionId,
      expires_at: expiresAt,
      expires_in: Math.max(1, Math.floor((expiresAt - Date.now()) / 1000)),
      scope: effectiveScopes.join(' '),
      user: { uid: input.identity.uid, email: input.identity.email, name: input.identity.name },
      config_format: native.format,
      config: native.config,
      config_hint: native.configHint,
      restart_hint: native.restartHint,
      apply_payload: applyPayload,
      apply_command: `ui-hub mcp apply ${applyPayload}`,
      dashboard_url: DASHBOARD_URL,
    },
    headers: { Pragma: 'no-cache' },
  };
}