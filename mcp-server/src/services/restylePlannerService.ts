import { componentService } from './componentService.js';
import { permissionService } from './permissionService.js';
import { getSectionPlaybook, resolvePresetForVibe } from './stylePresetService.js';
import { searchAllUIHub } from './uihubDiscoveryService.js';
import type { McpUser } from '../types/index.js';

export interface RestylePlanInput {
  brief: string;
  currentStack?: 'nextjs-react' | 'vite-react' | 'react' | 'html' | 'unknown';
  sections?: string[];
  currentColors?: string[];
  targetVibe?: string;
  constraints?: { keepLayout?: boolean; keepCopy?: boolean; keepBrandColors?: boolean };
  freeOnly?: boolean;
  limitPerSection?: number;
}

const DEFAULT_SECTIONS = ['navbar', 'hero', 'features', 'testimonials', 'pricing', 'cta', 'footer'];

function norm(s: string) { return (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }

function inferSections(brief: string, requested?: string[]): string[] {
  if (requested && requested.length) return [...new Set(requested.map((s) => norm(s)).filter(Boolean))];
  const b = norm(brief);
  const out: string[] = [];
  for (const s of DEFAULT_SECTIONS) if (b.includes(s)) out.push(s);
  if (b.includes('landing') || b.includes('website') || b.includes('full site') || b.includes('full website')) return DEFAULT_SECTIONS;
  return out.length ? out : ['hero', 'features', 'footer'];
}

export function planWebsiteRestyle(input: RestylePlanInput, user: McpUser) {
  const canPremium = permissionService.canAccessPremium(user);
  const freeOnlyApplied = !canPremium ? true : !!input.freeOnly;
  const playbook = getSectionPlaybook();
  const sections = inferSections(input.brief || '', input.sections);
  const preset = resolvePresetForVibe(input.targetVibe);
  const limitPerSection = Math.max(1, Math.min(4, Math.floor(input.limitPerSection || 3)));
  const vibe = (input.targetVibe || 'premium-aesthetic').toLowerCase();

  const sectionPlans = sections.map((section) => {
    const rule = playbook.sectionRules[section] || { componentCategories: [section], templateKinds: ['components', 'templates', 'build-with-uihub'], queries: [section] };
    const query = [input.brief || '', section, ...rule.queries, vibe.replace(/-/g, ' '), 'premium aesthetic'].filter(Boolean).join(' ');
    // Search across kinds then filter/rank.
    const { items } = searchAllUIHub({ query, kind: 'all', freeOnly: freeOnlyApplied, limit: 30 }, user);
    const filtered = items.filter((it) => {
      if (freeOnlyApplied && it.isPremium) return false;
      const hay = norm([it.id, it.name, it.description, it.category, ...(it.tags || []), it.kind, section].join(' '));
      const catOk = rule.componentCategories.some((c) => hay.includes(norm(c))) || hay.includes(norm(section));
      return catOk;
    });
    const ranked = (filtered.length ? filtered : items).slice(0, limitPerSection).map((it) => ({
      id: it.id,
      kind: it.kind,
      section: it.section,
      name: it.name,
      category: it.category,
      isPremium: it.isPremium,
      access: it.access,
      sourceAvailable: it.sourceAvailable,
      sourceKind: it.sourceKind,
      pageUrl: it.pageUrl,
      previewImageUrl: it.previewImageUrl,
      videoUrl: it.videoUrl,
      componentIds: it.componentIds || undefined,
      templateId: it.templateId || undefined,
      why: `Matches ${section} + ${vibe} and is ${it.isPremium ? 'premium' : 'free'}${it.sourceAvailable ? ', source-available' : ''}.`,
      nextTool: it.kind === 'component' ? 'get_component_bundle' : (it.kind === 'build-section' ? 'get_build_section_pack' : 'get_template_bundle'),
      nextArgs: it.kind === 'component'
        ? { componentId: it.id, mode: 'retheme' }
        : it.kind === 'build-section'
          ? { slug: it.id, mode: 'retheme' }
          : { id: it.id, section: 'templates', mode: 'retheme' },
    }));

    return {
      section,
      goal: `Make the ${section} feel ${vibe.replace(/-/g, ' ')} with consistent premium styling.`,
      recommended: ranked,
      fallbackSearch: { tool: 'search_uihub', args: { query: `${section} ${vibe.replace(/-/g,' ')}`, kind: 'all', freeOnly: freeOnlyApplied, limit: 8 } },
    };
  });

  const globalEnhancements = [] as any[];
  // suggest background/cursor only when relevant
  const briefNorm = norm(input.brief || '');
  const addGlobal = (label: string, q: string, category: string) => {
    const { items } = searchAllUIHub({ query: q, kind: 'components', category, freeOnly: freeOnlyApplied, limit: 2 }, user);
    if (items[0]) globalEnhancements.push({ label, pick: { id: items[0].id, name: items[0].name, access: items[0].access, nextTool: 'get_component_bundle', nextArgs: { componentId: items[0].id, mode: 'retheme' } } });
  };
  if (briefNorm.includes('background') || briefNorm.includes('hero') || sections.includes('hero')) addGlobal('Premium background', 'premium animated background', 'background');
  if (briefNorm.includes('cursor') || vibe.includes('futuristic') || vibe.includes('premium')) addGlobal('Cursor effect (optional)', 'premium cursor effect', 'cursor');

  return {
    planTier: user.tier,
    freeOnlyApplied,
    brief: input.brief,
    targetVibe: vibe,
    currentStack: input.currentStack || 'unknown',
    constraints: {
      keepLayout: !!input.constraints?.keepLayout,
      keepCopy: !!input.constraints?.keepCopy,
      keepBrandColors: !!input.constraints?.keepBrandColors,
    },
    stylePreset: { id: preset.id, name: preset.name, mood: preset.mood, bestFor: preset.bestFor },
    themeTokens: preset.tokens,
    typography: { heading: preset.fontHeading, body: preset.fontBody },
    radius: preset.radius,
    shadow: preset.shadow,
    motion: preset.motion,
    sectionPlans,
    globalEnhancements,
    applicationOrder: [
      'Pick style preset and define CSS variables/Tailwind tokens.',
      'Apply global background/typography/spacing tokens.',
      'Replace or retheme sections in this order: navbar -> hero -> content sections -> CTA -> footer.',
      'For each picked UI HUB item, fetch exact bundle/pack then apply RETHEME mode changes only.',
      'Verify contrast, responsiveness, and interactions.',
    ],
    doNotDo: [
      'Do not use premium components for FREE users.',
      'Do not invent source code when a UI HUB bundle exists; fetch exact source.',
      'Do not rename exports/props or rewrite animation logic during retheme.',
      'Do not apply random colors; use the selected theme tokens consistently.',
    ],
  };
}
