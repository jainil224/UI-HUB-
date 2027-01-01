import React, { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getApiBaseUrl } from '../../utils/apiConfig';

interface ReviewOption {
  rank: number;
  copyPromptId: string;
  kind: 'component' | 'template' | 'build-section';
  id: string;
  name: string;
  description: string;
  category: string;
  isPremium: boolean;
  access: string;
  previewImageUrl: string | null;
  videoUrl: string | null;
  pageUrl: string;
  buildCommand: string;
  why: string;
}

interface ReviewData {
  reviewId: string;
  query: string | null;
  expiresAt: number;
  reviewUrl: string;
  options: ReviewOption[];
}

const McpReviewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<ReviewData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);
  const [clipboardError, setClipboardError] = useState(false);

  useEffect(() => {
    document.title = 'UI HUB - MCP Visual Review';
    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');
  }, []);
  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    const endpoints = [`/api/mcp/review/${encodeURIComponent(id)}`, `${getApiBaseUrl()}/api/mcp/review/${encodeURIComponent(id)}`];
    (async () => {
      let lastError = 'Review not found or expired.';
      for (const url of endpoints) {
        try {
          const res = await fetch(url, { headers: { Accept: 'application/json' } });
          if (!res.ok) {
            if (res.status === 404) lastError = 'This visual review has expired (24-hour lifetime). Generate fresh options in your AI chat.';
            continue;
          }
          const json = (await res.json()) as ReviewData;
          if (active) { setData(json); setError(null); }
          return;
        } catch (err) {
          lastError = err instanceof Error ? err.message : lastError;
        }
      }
      if (active) setError(lastError);
    })().finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  const copy = useCallback(async (text: string, key: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      setCopied(key);
      setClipboardError(false);
      window.setTimeout(() => setCopied((cur) => (cur === key ? null : cur)), 2200);
    } catch {
      setClipboardError(true);
    }
  }, []);
  return (
    <div className="min-h-[100dvh] bg-[#07090F] text-white px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#38BDF8]">UI HUB MCP / Visual Review</p>
            <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Choose one of 3 options</h1>
            <p className="mt-2 text-sm text-white/60">
              {data?.query ? `Request: "${data.query}" | ` : ''}
              {data?.reviewId ? `Review ID: ${data.reviewId} | ` : ''}
              Active for 24 hours
            </p>
          </div>
          {data && (
            <button
              type="button"
              onClick={() => copy(data.reviewId, 'review')}
              className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm text-[#34D399] transition hover:bg-white/10"
            >
              {copied === 'review' ? 'Copied!' : 'Copy Review ID'}
            </button>
          )}
        </div>

        {loading && <p className="text-white/60">Loading visual options...</p>}
        {error && (
          <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-5 text-sm text-amber-200">{error}</div>
        )}
        {clipboardError && (
          <div className="mb-5 rounded-lg border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-200">
            Clipboard access was blocked by the browser. Select and copy the ID manually.
          </div>
        )}
        {data && (
          <>
            <div className="grid gap-5 md:grid-cols-3">
              {data.options.map((opt, idx) => (
                <article
                  key={opt.copyPromptId}
                  className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D111B] shadow-[0_0_0_1px_rgba(61,92,255,0.15)]"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0A0A0A]">
                    {opt.videoUrl ? (
                      <video
                        src={opt.videoUrl}
                        poster={opt.previewImageUrl || undefined}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="h-full w-full object-contain"
                      />
                    ) : opt.previewImageUrl ? (
                      <img
                        src={opt.previewImageUrl}
                        alt={`${opt.name} preview`}
                        className="h-full w-full object-contain"
                        loading="eager"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-white/40">Preview unavailable</div>
                    )}
                    <span className="absolute left-3 top-3 rounded-md bg-black/70 px-2 py-1 text-xs font-semibold text-[#38BDF8]">
                      Option {opt.rank}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-xs text-white/50">
                      <span className="uppercase tracking-wide">{opt.category}</span>
                      {opt.isPremium && <span className="rounded bg-[#3D5CFF]/20 px-1.5 py-0.5 text-[#A78BFA]">Pro</span>}
                    </div>
                    <h2 className="mt-1 text-lg font-semibold">{opt.name}</h2>
                    <p className="mt-2 line-clamp-2 text-sm text-white/60">{opt.description || opt.why}</p>
                    <code className="mt-4 block rounded-lg border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-3 py-2 text-center text-sm font-semibold tracking-wider text-[#A78BFA]">
                      {opt.copyPromptId}
                    </code>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => copy(opt.copyPromptId, `${opt.copyPromptId}-copy`)}
                        className="rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                      >
                        {copied === `${opt.copyPromptId}-copy` ? 'Copied ID!' : 'Copy Prompt ID'}
                      </button>
                      <button
                        type="button"
                        onClick={() => copy(opt.buildCommand, `${opt.copyPromptId}-build`)}
                        className="rounded-lg bg-[#3D5CFF] px-3 py-2.5 text-sm font-semibold text-white shadow-[3px_3px_0px_#1B2B8A] transition hover:bg-[#4F6BFF]"
                      >
                        {copied === `${opt.copyPromptId}-build` ? 'Copied Build!' : 'Build'}
                      </button>
                    </div>
                    <a
                      href={opt.pageUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 text-center text-xs text-[#22C55E] hover:underline"
                    >
                      View on UI HUB
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-white/50">
              Paste the copied Copy Prompt ID or Build command into your AI agent chat connected to UI HUB MCP.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default McpReviewPage;
