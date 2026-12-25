import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, Copy, Terminal } from 'lucide-react';
import {
  AGENT_MAP,
  CYCLE_DURATION_MS,
  CYCLE_ORDER,
  INIT_COMMAND,
  WORKS_IN_ORDER,
  type AgentId,
} from '../../../data/mcpAgents';
import { AgentIcon } from '../../../components/mcp/AgentIcons';
import { OrbitalVortex } from '../../../components/mcp/OrbitalVortex';
import { componentList } from '../../../data/componentData';
import { websiteTemplates } from '../../../data/templatesData';

async function copyToClipboard(text: string): Promise<void> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // Fallback for restricted iframe contexts
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

const McpAgentSection = () => {
  const [cycleIndex, setCycleIndex] = useState(0);
  const [transitionKey, setTransitionKey] = useState(0);
  const [copiedCli, setCopiedCli] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const cycleStartRef = useRef<number>(performance.now());
  const activeAgentId: AgentId = CYCLE_ORDER[cycleIndex];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      cycleStartRef.current = performance.now();
      setCycleIndex((prev) => (prev + 1) % CYCLE_ORDER.length);
      setTransitionKey((prev) => prev + 1);
    }, CYCLE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [cycleIndex, reducedMotion]);

  const handleSelectAgent = useCallback((id: AgentId) => {
    const idx = CYCLE_ORDER.indexOf(id);
    if (idx === -1) return;
    cycleStartRef.current = performance.now();
    setCycleIndex(idx);
    setTransitionKey((prev) => prev + 1);
  }, []);

  const handleCopyCli = async () => {
    await copyToClipboard(INIT_COMMAND);
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1800);
  };

  return (
    <section
      aria-labelledby="mcp-agent-section-heading"
      className="relative w-full overflow-hidden bg-brand-bg text-white border-t-2 border-neutral-900"
    >
      {/* Subtle UI HUB grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:gap-8 lg:py-20">
        {/* Left column: UI HUB neo-brutalist copy, CLI bar, CTAs, and AI providers */}
        <div className="relative z-10 max-w-[650px]">
          <button
            type="button"
            onClick={handleCopyCli}
            className="inline-flex items-center gap-2.5 rounded-md border-2 border-white bg-black py-1.5 pr-3.5 pl-1.5 text-[11px] font-mono font-black uppercase tracking-wider text-white shadow-[3px_3px_0px_0px_#3D5CFF] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue cursor-pointer"
          >
            <span className="rounded-sm bg-brand-blue px-2 py-0.5 text-[10px] font-black tracking-widest text-white">
              MCP
            </span>
            <span>Works with UI HUB AI</span>
            <ChevronRight className="h-3.5 w-3.5 text-brand-yellow" strokeWidth={2.5} />
          </button>

          <h2
            id="mcp-agent-section-heading"
            className="mt-7 font-heading text-3xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight leading-[1.03]"
          >
            <span className="block text-white">Describe it.</span>
            <span className="block text-brand-blue">
              Your agent <span className="text-brand-yellow">builds it.</span>
            </span>
          </h2>

          <p className="mt-5 max-w-[460px] text-sm sm:text-base leading-relaxed font-medium text-neutral-400">
            Connect once. Your AI provider reads the real source of{' '}
            <strong className="text-white">{componentList.length}+ components</strong> and{' '}
            <strong className="text-white">{websiteTemplates.length} templates</strong>, then writes them straight into your project.
          </p>

          {/* CLI command bar */}
          <div className="mt-8">
            <button
              type="button"
              onClick={handleCopyCli}
              aria-label="Copy install command"
              className="group flex w-full max-w-[440px] items-center justify-between gap-4 rounded-lg border-2 border-neutral-700 bg-black px-4 py-3.5 text-left shadow-[4px_4px_0px_0px_#000000] transition-all duration-200 hover:border-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue cursor-pointer"
            >
              <span className="flex min-w-0 items-center font-mono text-xs sm:text-[13px] font-bold tracking-tight">
                <Terminal className="mr-2.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                <span className="truncate text-white">{INIT_COMMAND}</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-neutral-700 bg-neutral-900 px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-neutral-300 transition-colors group-hover:border-brand-blue group-hover:text-white">
                {copiedCli ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Primary CTA & Secondary Link */}
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link
              to="/dashboard/mcp"
              className="inline-flex items-center gap-2.5 rounded-lg border-2 border-white bg-brand-blue px-6 py-3 text-xs sm:text-sm font-black uppercase tracking-wider text-white shadow-[4px_4px_0px_0px_#000000] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2540D6] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <span>Connect your agent</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>

            <button
              type="button"
              onClick={() => handleSelectAgent(CYCLE_ORDER[(cycleIndex + 1) % CYCLE_ORDER.length])}
              className="group inline-flex items-center gap-2 font-mono text-xs font-black uppercase tracking-wider text-neutral-400 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-brand-yellow cursor-pointer"
            >
              <span>Cycle {WORKS_IN_ORDER.length} AI providers</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={2.5}
              />
            </button>
          </div>

          {/* "Works in" synchronized AI providers row */}
          <div className="mt-10">
            <p className="mb-3 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500">
              Works in
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {WORKS_IN_ORDER.map((id) => {
                const agent = AGENT_MAP[id];
                const isActive = id === activeAgentId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectAgent(id)}
                    title={agent.name}
                    aria-label={`Select ${agent.name}`}
                    aria-pressed={isActive}
                    className="inline-flex items-center gap-2 rounded-md border-2 px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue cursor-pointer"
                    style={{
                      backgroundColor: isActive ? '#141724' : '#0B0B0D',
                      borderColor: isActive ? agent.color : 'rgba(255, 255, 255, 0.12)',
                      color: isActive ? '#FFFFFF' : '#A3A3A3',
                      boxShadow: isActive ? `0 0 18px ${agent.glowColor}` : 'none',
                    }}
                  >
                    <AgentIcon id={id} className="h-4 w-4 shrink-0" />
                    <span>{agent.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Swirling WebGL vortex & counter-rotating orbital nodes */}
        <div className="relative flex items-center justify-center lg:justify-end">
          <OrbitalVortex
            activeAgentId={activeAgentId}
            cycleStartRef={cycleStartRef}
            transitionKey={transitionKey}
            onSelectAgent={handleSelectAgent}
            reducedMotion={reducedMotion}
          />
        </div>
      </div>
    </section>
  );
};

export default McpAgentSection;
