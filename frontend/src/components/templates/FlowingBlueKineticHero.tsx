import { useEffect, useRef, useState } from 'react';
import { Check, Command, Copy, Maximize2, Minimize2, Search, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { FlowingBlueBackground } from '../ui/FlowingBlueBackground';

type ActivePanel = 'components' | 'pricing' | 'quickstart' | 'command' | null;

const CLI_SNIPPET = 'npx --yes @uihub1/cli@latest login';

const COMPONENT_ITEMS = [
  {
    name: 'Flowing Blue Hero',
    slug: 'flowing-hero',
    summary: 'Real-time WebGL shader backdrop with balanced editorial typography.',
  },
  {
    name: 'Floating Command Bar',
    slug: 'floating-nav',
    summary: 'Centered dark-glass navigation bar with integrated command trigger.',
  },
  {
    name: 'CLI Action Dock',
    slug: 'cli-dock',
    summary: 'One-click copyable install bar paired with a primary action button.',
  },
] as const;

const FONT_IMPORT =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@400;500;600;700&display=swap";

export interface FlowingBlueKineticHeroProps {
  className?: string;
}

/**
 * The Flow of Future / Kinetic Components - UI HUB (Build with UI HUB template)
 *
 * Full-viewport editorial hero layered directly over the existing FlowingBlueBackground
 * WebGL shader (kept unchanged). No dark scrims, vignette, or blur overlays are placed
 * over the background canvas so the flowing blue wave remains crisp and visible.
 *
 * Adapted for the 1280x720 UI HUB template preview stage:
 * - Fixed 720px stage (not 100dvh/100vw) so it scales inside the preview.
 * - Fonts loaded via scoped @import (no global index.html changes).
 * - Modal overlay uses absolute positioning (not fixed) to stay inside the preview canvas.
 * - Fullscreen targets the hero root element.
 */
export default function FlowingBlueKineticHero({ className = '' }: FlowingBlueKineticHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [copied, setCopied] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [query, setQuery] = useState('');
  const [flowSpeed, setFlowSpeed] = useState(0.5);
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'pro'>('pro');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setActivePanel((prev) => (prev === 'command' ? null : 'command'));
      } else if (event.key === 'Escape') {
        setActivePanel(null);
      }
    };

    const onFullscreenChange = () => {
      const root = rootRef.current;
      setIsFullscreen(Boolean(document.fullscreenElement) && document.fullscreenElement === root);
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, []);

  const handleCopyCommand = async (text: string, slug?: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    if (slug) {
      setCopiedSlug(slug);
      window.setTimeout(() => setCopiedSlug((curr) => (curr === slug ? null : curr)), 1800);
    } else {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleToggleFullscreen = async () => {
    const root = rootRef.current;
    if (!root) return;
    try {
      if (!document.fullscreenElement) {
        await root.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  const filteredComponents = COMPONENT_ITEMS.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.slug.toLowerCase().includes(query.toLowerCase()) ||
      item.summary.toLowerCase().includes(query.toLowerCase()),
  );

  const motionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div
      ref={rootRef}
      className={`relative h-[720px] w-full overflow-hidden bg-[#0b0b0b] text-slate-100 ${className}`}
      style={{ fontFamily: "'Outfit', ui-sans-serif, system-ui, sans-serif" }}
    >
      <style>{`
        @import url('${FONT_IMPORT}');
        .fbk-root { font-family: 'Outfit', ui-sans-serif, system-ui, sans-serif; }
        .fbk-root .fbk-serif { font-family: 'Cormorant Garamond', ui-serif, Georgia, serif; }
        .fbk-root .fbk-mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace; }
        .fbk-root .fbk-display { font-family: 'Outfit', ui-sans-serif, system-ui, sans-serif; }
      `}</style>

      <div className="fbk-root absolute inset-0">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <FlowingBlueBackground speed={flowSpeed} />
        </div>

        <div className="relative z-10 flex h-full flex-col justify-between px-4 pt-5 pb-9 sm:px-6 sm:pb-12">
          {/* Centered floating top bar */}
          <header className="mx-auto w-full max-w-[660px]">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#121318]/85 px-4 py-2 shadow-[0_10px_34px_rgba(0,0,0,0.45)] backdrop-blur-md">
              <a
                href="#top"
                onClick={(event) => {
                  event.preventDefault();
                  setActivePanel(null);
                }}
                className="fbk-display inline-flex items-center gap-2.5 rounded-lg py-1 text-sm font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-5 w-5 rounded-full bg-[radial-gradient(circle_at_70%_55%,#38bdf8_0%,#0284c7_42%,#090d16_72%)] ring-1 ring-sky-300/25"
                />
                <span>UI-HUB</span>
              </a>

              <div className="flex items-center gap-5 sm:gap-6">
                <nav aria-label="Primary navigation" className="flex items-center gap-5 text-[13px] font-medium text-slate-300/85">
                  <button
                    type="button"
                    onClick={() => setActivePanel('pricing')}
                    className="whitespace-nowrap shrink-0 cursor-pointer rounded-md py-1 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    Pricing
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePanel('components')}
                    className="whitespace-nowrap shrink-0 cursor-pointer rounded-md py-1 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    Components
                  </button>
                </nav>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setActivePanel('command');
                    }}
                    aria-label="Open command search"
                    title="Command search (Ctrl+K)"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors duration-200 hover:border-sky-300/35 hover:bg-white/[0.08] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <Command className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleFullscreen}
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors duration-200 hover:border-sky-300/35 hover:bg-white/[0.08] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-3.5 w-3.5" />
                    ) : (
                      <Maximize2 className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Centered monumental headline */}
          <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center text-center">
            <motion.div {...motionProps} className="flex flex-col items-center">
              <p className="fbk-serif mb-3 text-xs font-medium tracking-[0.16em] text-white/85 sm:text-sm">
                UI-HUB&rsquo;s
              </p>

              <h1 className="fbk-display text-[clamp(2.8rem,7.2vw,5.65rem)] font-bold uppercase tracking-[-0.04em] leading-[0.94] text-[#f2f4f8] text-balance drop-shadow-[0_6px_28px_rgba(0,0,0,0.4)]">
                <span className="block">Kinetic</span>
                <span className="block">Components</span>
              </h1>

              <p className="fbk-serif mt-4 text-xs font-medium tracking-[0.16em] text-white/85 sm:text-sm">
                For React &amp; Tailwind
              </p>
            </motion.div>
          </main>

          {/* Bottom CLI + Quick Start dock */}
          <div className="mx-auto flex flex-wrap items-center justify-center gap-3">
            <div className="flex min-h-[44px] items-center gap-3 rounded-xl border border-white/12 bg-[#07090d]/95 px-4 py-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.5)]">
              <code className="fbk-mono text-xs sm:text-[13px] whitespace-nowrap">
                <span className="text-white">npx --yes @uihub1/cli@latest </span>
                <span className="text-slate-400">login</span>
              </code>
              <button
                type="button"
                onClick={() => handleCopyCommand(CLI_SNIPPET)}
                aria-label="Copy CLI command"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors duration-150 hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-sky-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setActivePanel('quickstart')}
              className="min-h-[44px] rounded-xl bg-[#007bff] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(0,123,255,0.45)] transition-all duration-200 hover:bg-[#1a8cff] hover:shadow-[0_0_34px_rgba(26,140,255,0.65)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Quick Start
            </button>
          </div>
        </div>

        {/* Interactive panel overlay (absolute so it stays inside the preview stage) */}
        {activePanel && (
          <div
            role="dialog"
            aria-modal="true"
            className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setActivePanel(null)}
          >
            <div
              className="relative w-full max-w-lg rounded-2xl border border-sky-300/20 bg-[#0b0d12]/95 p-6 text-left shadow-[0_24px_70px_-14px_rgba(0,123,255,0.35)] backdrop-blur-xl sm:p-7"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActivePanel(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <X className="h-4 w-4" />
              </button>

              {activePanel === 'quickstart' && (
                <div>
                  <p className="fbk-serif text-xs tracking-[0.14em] text-sky-300/90">
                    Quick Start
                  </p>
                  <h2 className="fbk-display mt-1 text-2xl font-semibold tracking-tight text-white">
                    Add Flowing Hero in Seconds
                  </h2>
                  <p className="mt-2 text-sm text-slate-300/85">
                    Copy the component into your React project and configure the motion speed.
                  </p>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/50 px-4 py-3">
                      <code className="fbk-mono text-xs text-slate-200 truncate">
                        {CLI_SNIPPET}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopyCommand(CLI_SNIPPET, 'qs-cli')}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                        aria-label="Copy install snippet"
                      >
                        {copiedSlug === 'qs-cli' ? (
                          <Check className="h-4 w-4 text-sky-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-medium text-slate-300">
                          Live Background Flow Speed
                        </span>
                        <div className="flex items-center gap-1 rounded-lg bg-black/50 p-1">
                          {[0.25, 0.5, 1.0].map((speed) => (
                            <button
                              key={speed}
                              type="button"
                              onClick={() => setFlowSpeed(speed)}
                              className={`px-2.5 py-1 text-xs fbk-mono tabular-nums rounded-md transition-colors cursor-pointer ${
                                flowSpeed === speed
                                  ? 'bg-[#007bff] text-white'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              {speed}x
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePanel === 'components' && (
                <div>
                  <p className="fbk-serif text-xs tracking-[0.14em] text-sky-300/90">
                    Component Library
                  </p>
                  <h2 className="fbk-display mt-1 text-2xl font-semibold tracking-tight text-white">
                    Featured Primitives
                  </h2>

                  <div className="mt-5 divide-y divide-white/10 border-t border-white/10">
                    {COMPONENT_ITEMS.map((item) => {
                      const cmd = `npx --yes @uihub1/cli@latest use ${item.slug}`;
                      return (
                        <div key={item.slug} className="flex items-center justify-between gap-4 py-3.5">
                          <div>
                            <h3 className="text-sm font-medium text-white">{item.name}</h3>
                            <p className="mt-0.5 text-xs text-slate-400">{item.summary}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopyCommand(cmd, item.slug)}
                            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 fbk-mono text-xs text-slate-200 hover:border-sky-300/40 hover:text-white cursor-pointer whitespace-nowrap"
                          >
                            {copiedSlug === item.slug ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-sky-400" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activePanel === 'pricing' && (
                <div>
                  <p className="fbk-serif text-xs tracking-[0.14em] text-sky-300/90">
                    Licensing
                  </p>
                  <h2 className="fbk-display mt-1 text-2xl font-semibold tracking-tight text-white">
                    Simple Access
                  </h2>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPlan('free')}
                      className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                        selectedPlan === 'free'
                          ? 'border-sky-400 bg-sky-500/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <p className="text-xs font-medium text-slate-400">Open Core</p>
                      <p className="fbk-display mt-1 text-2xl font-semibold text-white tabular-nums">
                        $0
                      </p>
                      <p className="mt-1.5 text-xs text-slate-400">
                        Core primitives and CLI installer for personal builds.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedPlan('pro')}
                      className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                        selectedPlan === 'pro'
                          ? 'border-sky-400 bg-sky-500/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <p className="text-xs font-medium text-sky-300">All-Access</p>
                      <p className="fbk-display mt-1 text-2xl font-semibold text-white tabular-nums">
                        $79
                      </p>
                      <p className="mt-1.5 text-xs text-slate-400">
                        Every WebGL shader hero, motion template, and lifetime updates.
                      </p>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActivePanel('quickstart')}
                    className="mt-5 w-full min-h-[44px] rounded-xl bg-[#007bff] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1a8cff] cursor-pointer"
                  >
                    Continue with {selectedPlan === 'free' ? 'Open Core' : 'All-Access'}
                  </button>
                </div>
              )}

              {activePanel === 'command' && (
                <div>
                  <div className="flex items-center gap-2.5 border-b border-white/10 pb-3 pr-8">
                    <Search className="h-4 w-4 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      autoFocus
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search components or actions..."
                      className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>

                  <div className="mt-3 space-y-1">
                    {filteredComponents.length === 0 ? (
                      <p className="py-4 text-center text-xs text-slate-400">
                        No matching components found.
                      </p>
                    ) : (
                      filteredComponents.map((item) => (
                        <button
                          key={item.slug}
                          type="button"
                          onClick={() => {
                            handleCopyCommand(`npx --yes @uihub1/cli@latest use ${item.slug}`, item.slug);
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white cursor-pointer"
                        >
                          <span>{item.name}</span>
                          <span className="fbk-mono text-xs text-slate-400">
                            {copiedSlug === item.slug ? 'Copied' : item.slug}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
