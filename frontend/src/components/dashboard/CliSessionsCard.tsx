import React, { useCallback, useEffect, useState } from 'react';
import { MonitorSmartphone, RefreshCw, ShieldCheck, Terminal, Ban } from 'lucide-react';
import { listUserCliSessions, revokeUserCliSession, type CliSessionPublic } from '../../services/cliAdmin';

function fmtDate(ts?: number | null): string {
  if (!ts) return 'Never';
  return new Date(ts).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export const CliSessionsCard: React.FC = () => {
  const [sessions, setSessions] = useState<CliSessionPublic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [revokingId, setRevokingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const list = await listUserCliSessions();
      setSessions(list);
    } catch (err: any) {
      setError(err?.message || 'Could not load CLI sessions right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleRevoke = async (sessionId: string) => {
    setRevokingId(sessionId);
    setNotice('');
    try {
      await revokeUserCliSession(sessionId);
      setSessions((prev) => prev.map((s) => (s.id === sessionId ? { ...s, status: 'revoked', revoked_at: Date.now() } : s)));
      setNotice('CLI session signed out and revoked.');
      setConfirmId(null);
    } catch (err: any) {
      setError(err?.message || 'Could not revoke this CLI session.');
    } finally {
      setRevokingId(null);
    }
  };

  const activeCount = sessions.filter((s) => s.status === 'active').length;

  return (
    <section className="rounded-lg border-2 border-white bg-brand-surface p-5 brutal-shadow-blue sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2.5 font-heading text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
            <MonitorSmartphone size={22} className="text-brand-blue" /> CLI Sessions
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-neutral-400 sm:text-sm">
            Terminals signed in through <code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-xs text-white">ui-hub login</code> in your browser.
            Revoking a session signs out that terminal immediately without affecting your <code className="font-mono text-neutral-200">uh_live_</code> API keys.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-[11px] font-black uppercase tracking-widest text-white">
            {activeCount} active
          </span>
          <button
            type="button"
            onClick={() => void load()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-md border-2 border-white bg-brand-surface px-3 py-2 text-[10px] font-black uppercase tracking-widest text-white transition-colors hover:bg-neutral-900 disabled:opacity-40 cursor-pointer"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
        </div>
      </div>
      {error ? (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-md border-2 border-brand-yellow bg-brand-yellow/10 px-4 py-3 text-xs text-brand-yellow">
          <span>{error}</span>
          <button type="button" onClick={() => void load()} className="font-black uppercase tracking-wider underline cursor-pointer">Retry</button>
        </div>
      ) : null}

      {notice ? (
        <div className="mt-4 flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200">
          <ShieldCheck size={14} /> {notice}
        </div>
      ) : null}

      {sessions.length === 0 ? (
        <div className="mt-5 rounded-md border border-neutral-800 bg-black/40 px-4 py-6 text-center text-sm text-neutral-400">
          {loading ? 'Loading CLI sessions...' : 'No CLI browser sessions yet. Run ui-hub login in your terminal to connect one.'}
        </div>
      ) : (
        <div className="mt-5 grid gap-3">
          {sessions.map((s) => {
            const active = s.status === 'active';
            return (
              <div key={s.id} className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-neutral-800 bg-black/50 p-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Terminal size={15} className="text-brand-blue" />
                    <span className="text-sm font-bold text-white">{s.device_name || 'UI HUB CLI'}</span>
                    <span className={`rounded border px-2 py-0.5 text-[10px] font-black uppercase tracking-widest ${active ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300' : 'border-neutral-700 bg-neutral-900 text-neutral-400'}`}>
                      {s.status}
                    </span>
                    {s.os ? <span className="text-xs text-neutral-500">{s.os}{s.platform ? ` / ${s.platform}` : ''}</span> : null}
                  </div>
                  <p className="mt-1.5 text-xs text-neutral-400">
                    Signed in {fmtDate(s.created_at)} | Last active {fmtDate(s.last_used_at)} | Expires {fmtDate(s.expires_at)}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-neutral-500">
                    Permissions: {s.scopes.length ? s.scopes.join(', ') : 'none'}
                  </p>
                </div>

                {active ? (
                  confirmId === s.id ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={revokingId === s.id}
                        onClick={() => void handleRevoke(s.id)}
                        className="rounded-md bg-brand-red px-3 py-2 text-[10px] font-black uppercase tracking-widest text-white disabled:opacity-40 cursor-pointer"
                      >
                        {revokingId === s.id ? 'Signing out...' : 'Confirm revoke'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                        className="rounded-md border border-neutral-700 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-neutral-300 cursor-pointer"
                      >
                        Keep
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmId(s.id)}
                      className="inline-flex items-center gap-1.5 rounded-md border-2 border-brand-red/60 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-brand-red transition-colors hover:bg-brand-red hover:text-white cursor-pointer"
                    >
                      <Ban size={13} /> Revoke
                    </button>
                  )
                ) : null}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default CliSessionsCard;