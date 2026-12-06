import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '../data');

export interface StylePreset {
  id: string; name: string; mood: string; bestFor: string[]; light: boolean;
  tokens: Record<string, string>;
  radius: string; shadow: string; fontHeading: string; fontBody: string; motion: string;
}

export interface SectionPlaybook {
  vibeKeywords: Record<string, string[]>;
  sectionRules: Record<string, { componentCategories: string[]; templateKinds: string[]; queries: string[] }>;
  premiumKeywords: string[];
}

function readJson<T>(file: string, fallback: T): T {
  try { return JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8')) as T; } catch { return fallback; }
}

export function listStylePresets(vibe?: string): StylePreset[] {
  const all = readJson<StylePreset[]>('stylePresets.json', []);
  if (!vibe) return all;
  const v = vibe.toLowerCase();
  return all.filter((p) => p.id.includes(v) || p.mood.toLowerCase().includes(v) || p.bestFor.some((b) => b.includes(v)));
}

export function getStylePresetById(id: string): StylePreset | null {
  const all = listStylePresets();
  return all.find((p) => p.id === id) || null;
}

export function getSectionPlaybook(): SectionPlaybook {
  return readJson<SectionPlaybook>('sectionPlaybook.json', { vibeKeywords: {}, sectionRules: {}, premiumKeywords: [] });
}

export function resolvePresetForVibe(vibe?: string): StylePreset {
  const all = listStylePresets();
  const v = (vibe || 'premium-aesthetic').toLowerCase();
  const map: Record<string, string> = {
    'premium-aesthetic': 'luxury-dark-gold',
    'luxury-dark': 'luxury-dark-gold',
    'editorial-light': 'editorial-light',
    'modern-saas': 'modern-saas-indigo',
    'minimal-clean': 'monochrome-pro',
    'futuristic-neon': 'futuristic-neon',
    'warm-brand': 'warm-brand-terracotta',
  };
  const wanted = map[v] || map['premium-aesthetic'];
  return all.find((p) => p.id === wanted) || all[0] || {
    id: 'fallback', name: 'Fallback', mood: 'clean', bestFor: ['hero'], light: false,
    tokens: { background: '#0b0b0c', surface: '#151517', text: '#fafafa', primary: '#ffffff', accent: '#3b82f6', border: '#2a2a2e', mutedText: '#a1a1aa' },
    radius: '12px', shadow: 'none', fontHeading: 'Inter, sans-serif', fontBody: 'Inter, sans-serif', motion: 'subtle'
  };
}

export function buildRethemeGuide(args: { mode: 'exact' | 'adapt' | 'retheme'; preset?: StylePreset | null; themeTokens?: Record<string, string> }) {
  const preset = args.preset || null;
  const tokens = { ...(preset?.tokens || {}), ...(args.themeTokens || {}) };
  const mode = args.mode;
  return {
    mode,
    presetId: preset?.id || null,
    presetName: preset?.name || null,
    tokens,
    typography: preset ? { heading: preset.fontHeading, body: preset.fontBody } : undefined,
    radius: preset?.radius,
    shadow: preset?.shadow,
    motion: preset?.motion,
    safeToChange: [
      'Color values, gradients, shadows, border colors, and opacity tokens',
      'Typography families/sizes/weights (keep hierarchy readable)',
      'Spacing scale and section paddings (keep layout structure)',
      'Copy/text content and CTA labels/links',
      'Image URLs/assets and brand name/logo',
      'Non-structural Tailwind classes for theme (bg/text/border/ring/shadow)',
    ],
    avoidChanging: [
      'Component export names, prop names, and file structure in exact mode',
      'Animation logic, timelines, canvas/WebGL math, physics, shaders',
      'Event handlers and business logic',
      'Dependency imports and package choices unless required',
      'Layout semantics that would break responsiveness/accessibility',
    ],
    applicationRecipe: [
      'Start from the exact returned source (verbatim).',
      'Define CSS variables or Tailwind theme tokens using the provided tokens.',
      'Map existing hard-coded colors/gradients to tokens (primary/accent/background/surface/text/border).',
      'Apply typography (heading/body) consistently across sections.',
      'Keep animation/layout structure intact; only retheme visual properties.',
      'Verify contrast (WCAG AA), hover/focus states, mobile spacing, and reduced-motion behavior.',
    ],
    accessibilityChecks: [
      'Body text contrast >= 4.5:1 against background/surface.',
      'Primary button text contrast >= 4.5:1.',
      'Visible focus ring using ring token.',
      'Do not rely on color alone for meaning.',
    ],
    promptContract: mode === 'exact'
      ? 'EXACT MODE: Use source verbatim. No renaming/reformatting/redesign.'
      : mode === 'retheme'
        ? 'RETHEME MODE: Start from exact source. Keep structure/layout/animation logic intact. Only apply the provided theme tokens (colors, typography, radius, shadows) and requested brand/copy changes.'
        : 'ADAPT MODE: Start from exact source. Keep structure/layout/animation logic intact. Apply requested branding/copy/colors/props changes only.',
  };
}
