import React, { useState } from 'react';
import { ShieldCheck, RefreshCw, MonitorSmartphone, Activity, Ban, AlertTriangle } from 'lucide-react';
import {
  getCliAuthEvents,
  getCliAuthSessions,
  getCliAuthSummary,
  revokeCliAuthSession,
  type CliAuthEventItem,
} from '../../services/cliAdmin';
import {
  EmptyState,
  Panel,
  PanelHeader,
  StatCard,
  StatusBadge,
  Table,
  Td,
  Th,
  formatCompact,
  formatDate,
  timeAgo,
  useData,
} from './AdminUi';

function resultTone(result: string): 'ok' | 'warn' | 'bad' | 'muted' | 'blue' | 'violet' {
  if (result === 'success') return 'ok';
  if (result === 'failure') return 'bad';
  if (result === 'blocked') return 'warn';
  return 'muted';
}

function shortId(value: string | null | undefined): string {
  if (!value) return '-';
  return value.length > 10 ? `${value.slice(0, 8)}...` : value;
}

export const CliAuthSecurityPanels: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState('');
  const [revokingId, setRevokingId] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState('');

  const summaryQ = useData(() => getCliAuthSummary(), []);
  const eventsQ = useData(() => getCliAuthEvents(40), []);
  const sessionsQ = useData(() => getCliAuthSessions(statusFilter || undefined, 50), [statusFilter]);

  const refreshAll = () => {
    void summaryQ.reload(true);
    void eventsQ.reload(true);
    void sessionsQ.reload(true);
  };

  const handleRevoke = async (sessionId: string) => {
    setRevokingId(sessionId);
    setActionMsg('');
    try {
      await revokeCliAuthSession(sessionId);
      setActionMsg('CLI session revoked.');
      void sessionsQ.reload(true);
      void summaryQ.reload(true);
    } catch (err: any) {
      setActionMsg(err?.message || 'Failed to revoke CLI session.');
    } finally {
      setRevokingId(null);
    }
  };

  const unavailable = summaryQ.error && eventsQ.error && sessionsQ.error;

  return (
    <div className="mt-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-base font-black uppercase tracking-wider text-white">
            <ShieldCheck size={18} className="text-brand-blue" /> CLI Browser Authentication
          </h2>
          <p className="mt-1 text-xs text-neutral-400">
            Device authorization events, active browser-approved CLI sessions, and revocation controls.
          </p>
        </div>
        <button
          type="button"
          onClick={refreshAll}
          className="inline-flex items-center gap-2 rounded-md border-2 border-white bg-brand-surface px-3 py-2 text-[10px] font-black uppercase tracking-widest text-white transition-colors hover:bg-neutral-900 cursor-pointer"
        >
          <RefreshCw size={13} /> Refresh CLI data
        </button>
      </div>

      {unavailable ? (
        <Panel>
          <EmptyState
            icon={AlertTriangle}
            title="CLI telemetry temporarily unavailable"
            message={summaryQ.error || 'The CLI auth endpoints did not respond. Existing security panels are unaffected.'}
          />
        </Panel>
      ) : (
        <>
          {summaryQ.data ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard label="Active CLI Sessions" value={formatCompact(summaryQ.data.totals.activeSessions)} icon={MonitorSmartphone} tone="ok" sub={`${formatCompact(summaryQ.data.totals.totalSessions)} total`} />
              <StatCard label="Pending Sign-in Requests" value={formatCompact(summaryQ.data.totals.pendingRequests)} icon={Activity} sub="awaiting browser decision" />
              <StatCard label="CLI Auth Events (24h)" value={formatCompact(summaryQ.data.totals.events24h)} icon={ShieldCheck} sub={`${formatCompact(summaryQ.data.totals.events7d)} in 7d`} />
              <StatCard label="Failures / Blocks (24h)" value={formatCompact(summaryQ.data.totals.failures24h)} icon={Ban} tone={summaryQ.data.totals.failures24h > 0 ? 'warn' : 'ok'} sub="denied, expired, exchange errors" />
            </div>
          ) : null}
          {actionMsg ? <p className="text-xs font-bold text-white/80">{actionMsg}</p> : null}

          <Panel>
            <PanelHeader
              title="CLI sessions"
              subtitle="Browser-approved CLI sessions (tokens are never shown or stored here)"
              actions={
                <div className="flex items-center gap-2">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-md border-2 border-white/30 bg-brand-surface px-2.5 py-1 text-xs font-bold text-white"
                  >
                    <option value="">All statuses</option>
                    <option value="active">Active</option>
                    <option value="revoked">Revoked</option>
                    <option value="expired">Expired</option>
                  </select>
                  <MonitorSmartphone size={14} className="text-brand-blue" />
                </div>
              }
            />
            {sessionsQ.error && !sessionsQ.data ? (
              <div className="px-5 py-4 text-xs text-brand-yellow">{sessionsQ.error}</div>
            ) : sessionsQ.data && sessionsQ.data.length > 0 ? (
              <Table>
                <thead>
                  <tr>
                    <Th>Account</Th>
                    <Th>Device / OS</Th>
                    <Th>Status</Th>
                    <Th>Last Used</Th>
                    <Th>Expires</Th>
                    <Th>Action</Th>
                  </tr>
                </thead>
                <tbody>
                  {sessionsQ.data.map((s) => (
                    <tr key={s.id} className="transition-colors hover:bg-neutral-900/40">
                      <Td>
                        <div className="font-bold text-white">{s.email || shortId(s.user_id)}</div>
                        <div className="font-mono text-[11px] text-neutral-500">{s.cli_version ? `CLI v${s.cli_version}` : s.id.slice(0, 8)}</div>
                      </Td>
                      <Td className="text-xs text-neutral-300">
                        {s.device_name || 'UI HUB CLI'}
                        <div className="text-neutral-500">{[s.os, s.platform].filter(Boolean).join(' / ') || '-'}</div>
                      </Td>
                      <Td><StatusBadge value={s.status} /></Td>
                      <Td className="text-xs text-neutral-400">{s.last_used_at ? timeAgo(s.last_used_at) : 'Never'}</Td>
                      <Td className="text-xs text-neutral-400">{s.expires_at ? formatDate(s.expires_at) : '-'}</Td>
                      <Td>
                        {s.status === 'active' ? (
                          <button
                            type="button"
                            disabled={revokingId === s.id}
                            onClick={() => void handleRevoke(s.id)}
                            className="rounded-md border-2 border-brand-red px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-brand-red transition-colors hover:bg-brand-red hover:text-white disabled:opacity-40 cursor-pointer"
                          >
                            {revokingId === s.id ? 'Revoking...' : 'Revoke'}
                          </button>
                        ) : (
                          <span className="text-xs text-neutral-500">-</span>
                        )}
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            ) : (
              <EmptyState title="No CLI sessions" message={sessionsQ.loading ? 'Loading CLI sessions...' : 'No browser-approved CLI sessions match this filter.'} />
            )}
          </Panel>

          <Panel>
            <PanelHeader title="Recent CLI auth activity" subtitle="Login starts, approvals, denials, expirations, token exchanges, and revocations" actions={<Activity size={14} className="text-brand-blue" />} />
            {eventsQ.error && !eventsQ.data ? (
              <div className="px-5 py-4 text-xs text-brand-yellow">{eventsQ.error}</div>
            ) : eventsQ.data && eventsQ.data.length > 0 ? (
              <Table>
                <thead>
                  <tr>
                    <Th>When</Th>
                    <Th>Event</Th>
                    <Th>Result</Th>
                    <Th>Reason</Th>
                    <Th>Client</Th>
                    <Th>Correlation</Th>
                  </tr>
                </thead>
                <tbody>
                  {eventsQ.data.map((e: CliAuthEventItem) => (
                    <tr key={e.event_id} className="transition-colors hover:bg-neutral-900/40">
                      <Td className="text-xs text-neutral-400">{timeAgo(e.timestamp)}</Td>
                      <Td><span className="font-mono text-xs text-white">{e.type}</span></Td>
                      <Td><StatusBadge value={e.result} tone={resultTone(e.result)} /></Td>
                      <Td className="font-mono text-xs text-neutral-400">{e.reason || '-'}</Td>
                      <Td className="text-xs text-neutral-400">
                        {e.os || 'unknown'}{e.cli_version ? ` | v${e.cli_version}` : ''}
                      </Td>
                      <Td><span className="font-mono text-[11px] text-neutral-500" title={e.correlation_id || ''}>{shortId(e.correlation_id)}</span></Td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            ) : (
              <EmptyState title="No CLI auth events" message={eventsQ.loading ? 'Loading events...' : 'CLI authentication events will appear here once users run ui-hub login.'} />
            )}
          </Panel>
        </>
      )}
    </div>
  );
};

export default CliAuthSecurityPanels;