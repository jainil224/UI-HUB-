export type AgentId =
  | 'antigravity'
  | 'claude'
  | 'cursor'
  | 'codex'
  | 'lovable'
  | 'advance';

export interface AgentConfig {
  id: AgentId;
  name: string;
  logo: string;
  ring: 'inner' | 'outer';
  /** Base angle in degrees (0 = 12 o'clock, clockwise positive) */
  baseAngleDeg: number;
  /** Primary accent hex for active border, arc, and tether */
  color: string;
  /** Normalized RGB [0..1] for the WebGL vortex shader tint */
  vortexRgb: [number, number, number];
  /** Secondary softer tint for icon ambient glow */
  glowColor: string;
}

export const AGENTS: AgentConfig[] = [
  {
    id: 'antigravity',
    name: 'Antigravity',
    logo: '/logos/antigravity-color.svg',
    ring: 'inner',
    baseAngleDeg: 35,
    color: '#3D5CFF',
    vortexRgb: [0.24, 0.36, 1.0],
    glowColor: 'rgba(61, 92, 255, 0.55)',
  },
  {
    id: 'claude',
    name: 'Claude',
    logo: '/logos/claude-color.svg',
    ring: 'outer',
    baseAngleDeg: 95,
    color: '#E07A57',
    vortexRgb: [0.89, 0.45, 0.31],
    glowColor: 'rgba(224, 122, 87, 0.5)',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    logo: '/logos/cursor.svg',
    ring: 'inner',
    baseAngleDeg: 155,
    color: '#F5F2EE',
    vortexRgb: [0.92, 0.87, 0.84],
    glowColor: 'rgba(245, 240, 236, 0.48)',
  },
  {
    id: 'codex',
    name: 'Codex',
    logo: '/logos/codex-color.svg',
    ring: 'outer',
    baseAngleDeg: 215,
    color: '#34D399',
    vortexRgb: [0.2, 0.83, 0.6],
    glowColor: 'rgba(52, 211, 153, 0.5)',
  },
  {
    id: 'lovable',
    name: 'Lovable',
    logo: '/logos/lovable-color.svg',
    ring: 'inner',
    baseAngleDeg: 275,
    color: '#FF3B30',
    vortexRgb: [0.98, 0.28, 0.35],
    glowColor: 'rgba(255, 59, 48, 0.5)',
  },
  {
    id: 'advance',
    name: 'Advance',
    logo: '/favicon.svg',
    ring: 'outer',
    baseAngleDeg: 335,
    color: '#FFC700',
    vortexRgb: [1.0, 0.78, 0.0],
    glowColor: 'rgba(255, 199, 0, 0.5)',
  },
];

/** Exact display order in the bottom "Works in" row */
export const WORKS_IN_ORDER: AgentId[] = [
  'antigravity',
  'claude',
  'cursor',
  'codex',
  'lovable',
  'advance',
];

export const CYCLE_ORDER: AgentId[] = [
  'antigravity',
  'claude',
  'cursor',
  'codex',
  'lovable',
  'advance',
];

export const AGENT_MAP: Record<AgentId, AgentConfig> = AGENTS.reduce(
  (acc, agent) => {
    acc[agent.id] = agent;
    return acc;
  },
  {} as Record<AgentId, AgentConfig>,
);

export const CYCLE_DURATION_MS = 4000;
export const INIT_COMMAND = 'npx --yes https://github.com/jainil224/UI-HUB-/releases/download/cli-v0.1.1/ui-hub-cli-0.1.1.tgz mcp init';
