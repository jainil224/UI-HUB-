import { auth } from '../lib/firebase';
import { MCP_BASE_URL } from '../utils/mcpConfig';

/**
 * Typed clients for CLI browser-auth admin telemetry and user session management.
 * Tries MCP_BASE_URL first, then same-origin /api (for deployments where the
 * standalone Render MCP host is suspended or unreachable).
 * Never handles or exposes raw CLI tokens (APIs return public session metadata only).
 */

export interface CliAuthSummary {
  generatedAt: number;
  window7d: { byType: Record<string, number> };
  totals: {
    events24h: number;
    failures24h: number;
    events7d: number;
    activeSessions: number;
    totalSessions: number;
    pendingRequests: number;
  };
}

export interface CliAuthEventItem {
  event_id: string;
  type: string;
  result: 'success' | 'failure' | 'pending' | 'blocked' | string;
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
}

export interface CliSessionPublic {
  id: string;
  session_id: string;
  user_id: string;
  email: string;
  name: string;
  device_name: string;
  scopes: string[];
  status: 'active' | 'revoked' | 'expired' | string;
  cli_version: string | null;
  os: string | null;
  platform: string | null;
  created_at: number;
  last_used_at: number | null;
  expires_at: number;
  revoked_at: number | null;
}

async function authHeaders(hasBody: boolean): Promise<Record<string, string>> {
  const user = auth.currentUser;
  if (!user) throw new Error('Not authenticated');
  const token = await user.getIdToken();
  const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
  if (hasBody) headers['Content-Type'] = 'application/json';
  return headers;
}

function baseCandidates(): string[] {
  const out: string[] = [];
  const primary = (MCP_BASE_URL || '').replace(/\/+$/, '');
  if (primary) out.push(primary);
  out.push(''); // same-origin /api fallback
  return out;
}
async function requestWithFallback<T>(path: string, method: 'GET' | 'POST' = 'GET'): Promise<T> {
  const bases = baseCandidates();
  const headers = await authHeaders(method !== 'GET');
  const hasBody = method !== 'GET';
  let lastError: Error = new Error('Request failed');

  for (let i = 0; i < bases.length; i++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(`${bases[i]}${path}`, {
        method,
        headers,
        body: hasBody ? '{}' : undefined,
        signal: controller.signal,
      });
      if (res.ok) return (await res.json()) as T;

      let message = `Request failed (${res.status})`;
      try {
        const data = await res.json();
        if (data?.error === 'FORBIDDEN' || res.status === 403) message = 'Admin access required';
        else if (data?.message) message = data.message;
      } catch {
        // non-JSON error body
      }
      lastError = new Error(message);
      const canTryNextBase = i < bases.length - 1 && (res.status === 404 || res.status >= 500);
      if (!canTryNextBase) throw lastError;
    } catch (err: any) {
      lastError = err instanceof Error ? err : new Error(String(err));
      const isLast = i === bases.length - 1;
      if (isLast) break;
      const msg = lastError.message || '';
      if (msg === 'Admin access required' || msg === 'Not authenticated' || /\(40[13]\)/.test(msg)) break;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

export function getCliAuthSummary(): Promise<CliAuthSummary> {
  return requestWithFallback<CliAuthSummary>('/api/admin/mcp/cli-auth/summary');
}

export async function getCliAuthEvents(limit = 40): Promise<CliAuthEventItem[]> {
  const data = await requestWithFallback<{ events: CliAuthEventItem[] }>(`/api/admin/mcp/cli-auth/events?limit=${encodeURIComponent(String(limit))}`);
  return Array.isArray(data.events) ? data.events : [];
}

export async function getCliAuthSessions(status?: string, limit = 50): Promise<CliSessionPublic[]> {
  const params = new URLSearchParams({ limit: String(limit) });
  if (status) params.set('status', status);
  const data = await requestWithFallback<{ sessions: CliSessionPublic[] }>(`/api/admin/mcp/cli-auth/sessions?${params.toString()}`);
  return Array.isArray(data.sessions) ? data.sessions : [];
}

export function revokeCliAuthSession(sessionId: string): Promise<{ ok: boolean; revoked: boolean }> {
  return requestWithFallback(`/api/admin/mcp/cli-auth/sessions/${encodeURIComponent(sessionId)}/revoke`, 'POST');
}

export async function listUserCliSessions(): Promise<CliSessionPublic[]> {
  const data = await requestWithFallback<{ sessions: CliSessionPublic[] }>('/api/dashboard/mcp/cli-sessions');
  return Array.isArray(data.sessions) ? data.sessions : [];
}

export function revokeUserCliSession(sessionId: string): Promise<{ ok: boolean; revoked: boolean }> {
  return requestWithFallback(`/api/dashboard/mcp/cli-sessions/${encodeURIComponent(sessionId)}/revoke`, 'POST');
}