import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import {
  AGENT_MAP,
  AGENTS,
  CYCLE_DURATION_MS,
  type AgentId,
} from '../../data/mcpAgents';
import { AgentIcon, HubEmblemLogo } from './AgentIcons';
import { VortexCanvas } from './VortexCanvas';

interface OrbitalVortexProps {
  activeAgentId: AgentId;
  cycleStartRef: MutableRefObject<number>;
  transitionKey: number;
  onSelectAgent: (id: AgentId) => void;
  reducedMotion: boolean;
}

const STAGE_SIZE = 640;
const CENTER = STAGE_SIZE / 2;
const R_HUB = 66;
const R_INNER = 148;
const R_OUTER = 248;

const INNER_DEG_PER_SEC = 4.6;
const OUTER_DEG_PER_SEC = -3.85;

const OUTER_COMET_CIRC = 2 * Math.PI * R_OUTER;
const INNER_COMET_CIRC = 2 * Math.PI * R_INNER;

const PROGRESS_RING_RADIUS = 38;
const PROGRESS_RING_CIRC = 2 * Math.PI * PROGRESS_RING_RADIUS;

function polarToCartesian(radius: number, angleDeg: number): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  };
}

export function OrbitalVortex({
  activeAgentId,
  cycleStartRef,
  transitionKey,
  onSelectAgent,
  reducedMotion,
}: OrbitalVortexProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  const nodeRefs = useRef<Partial<Record<AgentId, HTMLButtonElement | null>>>({});
  const spokeRefs = useRef<Partial<Record<AgentId, SVGLineElement | null>>>({});
  const activeTetherRef = useRef<SVGLineElement | null>(null);
  const activeTetherGlowRef = useRef<SVGLineElement | null>(null);
  const progressCircleRefs = useRef<Partial<Record<AgentId, SVGCircleElement | null>>>({});
  const outerCometRef = useRef<SVGCircleElement | null>(null);
  const innerCometRef = useRef<SVGCircleElement | null>(null);

  const activeIdRef = useRef<AgentId>(activeAgentId);
  const reducedMotionRef = useRef<boolean>(reducedMotion);

  useEffect(() => {
    activeIdRef.current = activeAgentId;
  }, [activeAgentId]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const updateScale = () => {
      const w = el.getBoundingClientRect().width;
      setScale(Math.min(Math.max(w / STAGE_SIZE, 0.45), 1.06));
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();
    let simTimeSec = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (!reducedMotionRef.current) {
        simTimeSec += dt;
      }

      const innerOffset = simTimeSec * INNER_DEG_PER_SEC;
      const outerOffset = simTimeSec * OUTER_DEG_PER_SEC;
      const currentActiveId = activeIdRef.current;

      for (const agent of AGENTS) {
        const radius = agent.ring === 'inner' ? R_INNER : R_OUTER;
        const angle = agent.baseAngleDeg + (agent.ring === 'inner' ? innerOffset : outerOffset);
        const pos = polarToCartesian(radius, angle);

        const nodeEl = nodeRefs.current[agent.id];
        if (nodeEl) {
          nodeEl.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
        }

        const startPos = polarToCartesian(R_HUB + 4, angle);
        const endPos = polarToCartesian(radius - (agent.ring === 'inner' ? 30 : 32), angle);

        const spokeEl = spokeRefs.current[agent.id];
        if (spokeEl) {
          spokeEl.setAttribute('x1', startPos.x.toFixed(1));
          spokeEl.setAttribute('y1', startPos.y.toFixed(1));
          spokeEl.setAttribute('x2', endPos.x.toFixed(1));
          spokeEl.setAttribute('y2', endPos.y.toFixed(1));
        }

        if (agent.id === currentActiveId) {
          const activeEnd = polarToCartesian(radius - 36, angle);
          if (activeTetherRef.current) {
            activeTetherRef.current.setAttribute('x1', startPos.x.toFixed(1));
            activeTetherRef.current.setAttribute('y1', startPos.y.toFixed(1));
            activeTetherRef.current.setAttribute('x2', activeEnd.x.toFixed(1));
            activeTetherRef.current.setAttribute('y2', activeEnd.y.toFixed(1));
          }
          if (activeTetherGlowRef.current) {
            activeTetherGlowRef.current.setAttribute('x1', startPos.x.toFixed(1));
            activeTetherGlowRef.current.setAttribute('y1', startPos.y.toFixed(1));
            activeTetherGlowRef.current.setAttribute('x2', activeEnd.x.toFixed(1));
            activeTetherGlowRef.current.setAttribute('y2', activeEnd.y.toFixed(1));
          }
        }
      }

      const elapsedCycle = Math.max(0, now - cycleStartRef.current);
      const progress = reducedMotionRef.current ? 1 : Math.min(elapsedCycle / CYCLE_DURATION_MS, 1);
      const activeProgEl = progressCircleRefs.current[currentActiveId];
      if (activeProgEl) {
        const dashOffset = PROGRESS_RING_CIRC * (1 - progress);
        activeProgEl.style.strokeDashoffset = dashOffset.toFixed(2);
      }

      if (outerCometRef.current) {
        const cometAngle = -140 - simTimeSec * 14.5;
        outerCometRef.current.style.transform = `rotate(${cometAngle.toFixed(2)}deg)`;
      }
      if (innerCometRef.current) {
        const cometAngle = 42 + simTimeSec * 19.0;
        innerCometRef.current.style.transform = `rotate(${cometAngle.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [cycleStartRef]);

  const activeAgent = AGENT_MAP[activeAgentId];

  return (
    <div
      ref={wrapperRef}
      className="relative mx-auto flex w-full max-w-[640px] items-center justify-center select-none"
      style={{ height: `${Math.round(STAGE_SIZE * scale)}px` }}
      aria-label="Interactive orbital hub showing compatible coding agents"
    >
      <div
        className="relative shrink-0 origin-center"
        style={{
          width: `${STAGE_SIZE}px`,
          height: `${STAGE_SIZE}px`,
          transform: `scale(${scale})`,
        }}
      >
        {/* Luminous WebGL swirling accretion vortex */}
        <VortexCanvas
          targetRgb={activeAgent.vortexRgb}
          transitionKey={transitionKey}
          reducedMotion={reducedMotion}
        />

        {/* Crisp orbital tracks, traveling comet highlights, faint spokes, and active tether */}
        <svg
          viewBox={`0 0 ${STAGE_SIZE} ${STAGE_SIZE}`}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <filter id="tether-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <circle
            cx={CENTER}
            cy={CENTER}
            r={R_OUTER}
            fill="none"
            stroke="rgba(255, 255, 255, 0.11)"
            strokeWidth="1"
          />

          <circle
            ref={outerCometRef}
            cx={CENTER}
            cy={CENTER}
            r={R_OUTER}
            fill="none"
            stroke="rgba(255, 255, 255, 0.42)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeDasharray={`58 ${OUTER_COMET_CIRC - 58}`}
            style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
          />

          <circle
            cx={CENTER}
            cy={CENTER}
            r={R_INNER}
            fill="none"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="0.9"
            strokeDasharray="2 3"
          />

          <circle
            ref={innerCometRef}
            cx={CENTER}
            cy={CENTER}
            r={R_INNER}
            fill="none"
            stroke="rgba(255, 255, 255, 0.34)"
            strokeWidth="1"
            strokeLinecap="round"
            strokeDasharray={`34 ${INNER_COMET_CIRC - 34}`}
            style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
          />

          {AGENTS.map((agent) => {
            const radius = agent.ring === 'inner' ? R_INNER : R_OUTER;
            const start = polarToCartesian(R_HUB + 4, agent.baseAngleDeg);
            const end = polarToCartesian(radius - 32, agent.baseAngleDeg);
            return (
              <line
                key={agent.id}
                ref={(el) => {
                  spokeRefs.current[agent.id] = el;
                }}
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke="rgba(255, 255, 255, 0.045)"
                strokeWidth="0.85"
              />
            );
          })}

          {/* Active radial tether soft outer glow */}
          <line
            ref={activeTetherGlowRef}
            x1={CENTER}
            y1={CENTER}
            x2={CENTER}
            y2={CENTER}
            stroke={activeAgent.color}
            strokeOpacity="0.34"
            strokeWidth="2.4"
            filter="url(#tether-glow)"
            className="transition-[stroke] duration-700"
          />

          {/* Active crisp radial tether beam */}
          <line
            ref={activeTetherRef}
            x1={CENTER}
            y1={CENTER}
            x2={CENTER}
            y2={CENTER}
            stroke={activeAgent.color}
            strokeOpacity="0.65"
            strokeWidth="1.05"
            className="transition-[stroke] duration-700"
          />
        </svg>

        {/* Orbiting agent nodes */}
        {AGENTS.map((agent) => {
          const isActive = agent.id === activeAgentId;
          const isInner = agent.ring === 'inner';
          const initialPos = polarToCartesian(isInner ? R_INNER : R_OUTER, agent.baseAngleDeg);
          const discSize = isInner ? 58 : 62;

          return (
            <button
              key={agent.id}
              ref={(el) => {
                nodeRefs.current[agent.id] = el;
              }}
              type="button"
              onClick={() => onSelectAgent(agent.id)}
              aria-label={`Highlight ${agent.name}`}
              aria-pressed={isActive}
              className="group absolute top-0 left-0 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 cursor-pointer"
              style={{
                width: `${discSize}px`,
                height: `${discSize}px`,
                transform: `translate3d(${initialPos.x}px, ${initialPos.y}px, 0) translate(-50%, -50%)`,
                zIndex: isActive ? 25 : isInner ? 18 : 14,
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full blur-xl transition-opacity duration-700"
                style={{
                  background: `radial-gradient(circle, ${agent.glowColor} 0%, transparent 70%)`,
                  opacity: isActive ? 0.56 : 0,
                }}
              />

              <svg
                viewBox="0 0 84 84"
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[12px] h-[calc(100%+24px)] w-[calc(100%+24px)] -rotate-90 transition-opacity duration-300"
                style={{ opacity: isActive ? 1 : 0 }}
              >
                <circle
                  cx="42"
                  cy="42"
                  r={PROGRESS_RING_RADIUS}
                  fill="none"
                  stroke={agent.color}
                  strokeOpacity="0.1"
                  strokeWidth="1.2"
                />
                <circle
                  ref={(el) => {
                    progressCircleRefs.current[agent.id] = el;
                  }}
                  cx="42"
                  cy="42"
                  r={PROGRESS_RING_RADIUS}
                  fill="none"
                  stroke={agent.color}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray={PROGRESS_RING_CIRC}
                  strokeDashoffset={PROGRESS_RING_CIRC}
                />
              </svg>

              <span
                className="orbit-node-disc relative flex h-full w-full items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                style={{
                  transform: isActive ? 'scale(1.08)' : 'scale(1)',
                  color: isActive ? agent.color : '#8C909A',
                  borderColor: isActive
                    ? 'rgba(255, 255, 255, 0.16)'
                    : isInner
                      ? 'rgba(255, 255, 255, 0.05)'
                      : 'rgba(255, 255, 255, 0.1)',
                  boxShadow: isActive
                    ? `0 0 22px ${agent.glowColor}, inset 0 1px 0 rgba(255,255,255,0.14)`
                    : undefined,
                }}
              >
                <span
                  className="flex items-center justify-center transition-all duration-500"
                  style={{
                    filter: isActive ? `drop-shadow(0 0 7px ${agent.glowColor})` : 'none',
                  }}
                >
                  <AgentIcon id={agent.id} className="h-[27px] w-[27px]" />
                </span>
              </span>

              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md border border-white/10 bg-[#121318]/95 px-2.5 py-1 text-[11.5px] font-medium whitespace-nowrap text-white/90 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100">
                {agent.name}
              </span>
            </button>
          );
        })}

        {/* Central UI HUB disc */}
        <div
          className="vortex-hub-disc absolute top-1/2 left-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.08] transition-[box-shadow] duration-700"
          style={{
            width: `${R_HUB * 2}px`,
            height: `${R_HUB * 2}px`,
            boxShadow: `inset 0 1px 2px rgba(255,255,255,0.16), inset 0 -12px 24px rgba(0,0,0,0.95), 0 0 26px rgba(0,0,0,0.92), 0 0 18px ${activeAgent.glowColor}`,
          }}
        >
          <HubEmblemLogo className="h-[68px] w-[68px]" />
        </div>
      </div>
    </div>
  );
}
