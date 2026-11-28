import * as haloArchHeroPromptModule from './haloArchHeroPrompt.txt?raw';

// Vite exposes `?raw` as a default export; the MCP sync sandbox hands back the
// raw string. Support both so the supplied vibe prompt stays byte-for-byte exact.
const rawPrompt = ((haloArchHeroPromptModule as unknown as { default?: string }).default ?? haloArchHeroPromptModule) as string;

export const HALO_ARCH_HERO_PROMPT: string = rawPrompt;