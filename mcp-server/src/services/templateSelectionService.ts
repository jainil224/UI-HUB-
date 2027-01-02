import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { permissionService } from './permissionService.js';
import config from '../config/env.js';
import type { McpContentBlock, McpUser } from '../types/index.js';
import { COMPONENT_METADATA } from '../data/components.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '../data');
const ASSETS_THUMBS_DIR = path.join(__dirname, '../assets/template-thumbs');
const FRONTEND_THUMBS_DIR = path.join(__dirname, '../../..', 'frontend/public/assets/template-previews/thumbs');
// In dist, __dirname is dist/services so ../assets/template-thumbs works when copied.
const DIST_ASSETS_THUMBS_DIR = path.join(__dirname, '../../dist/assets/template-thumbs');
const THUMBS_DIR = fs.existsSync(ASSETS_THUMBS_DIR) ? ASSETS_THUMBS_DIR : fs.existsSync(DIST_ASSETS_THUMBS_DIR) ? DIST_ASSETS_THUMBS_DIR : FRONTEND_THUMBS_DIR;

const COMPONENT_CATEGORY_BY_ID = new Map<string, string>(COMPONENT_METADATA.map((c) => [c.id, c.category]));
const ASSETS_COMPONENT_PREVIEWS_DIR = path.join(__dirname, '../assets/component-previews');
const FRONTEND_COMPONENT_PREVIEWS_DIR = path.join(__dirname, '../../..', 'frontend/public/assets/component-previews');
const DIST_ASSETS_COMPONENT_PREVIEWS_DIR = path.join(__dirname, '../../dist/assets/component-previews');
const MIRROR_ASSETS_COMPONENT_PREVIEWS_DIR = path.join(__dirname, '../../assets/component-previews');
const COMPONENT_PREVIEW_DIRS = [ASSETS_COMPONENT_PREVIEWS_DIR, DIST_ASSETS_COMPONENT_PREVIEWS_DIR, MIRROR_ASSETS_COMPONENT_PREVIEWS_DIR, FRONTEND_COMPONENT_PREVIEWS_DIR];

export interface PreviewImage {
  buf: Buffer;
  mimeType: 'image/webp' | 'image/jpeg' | 'image/png' | 'image/gif';
  url: string;
}

const PREVIEW_EXTENSIONS: Array<{ ext: string; mimeType: PreviewImage['mimeType'] }> = [
  { ext: 'webp', mimeType: 'image/webp' },
  { ext: 'png', mimeType: 'image/png' },
  { ext: 'gif', mimeType: 'image/gif' },
  { ext: 'jpg', mimeType: 'image/jpeg' },
  { ext: 'jpeg', mimeType: 'image/jpeg' },
];

/**
 * Resolves the category-wise WebP preview supplied for a component.
 * Preference: <category>/<id>.webp (chat-visible) -> legacy flat asset.
 */
const VIDEO_EXTENSIONS = ['webm', 'mp4'];

/** Optional short muted loop supplied alongside category-wise PNG/WebP previews. */
export function resolveComponentVideo(componentId: string): string | null {
  const safe = String(componentId || '').replace(/[^a-zA-Z0-9._-]+/g, '-');
  const category = COMPONENT_CATEGORY_BY_ID.get(componentId);
  if (!safe || !category) return null;
  for (const dir of COMPONENT_PREVIEW_DIRS) {
    for (const ext of VIDEO_EXTENSIONS) {
      if (fs.existsSync(path.join(dir, category, `${safe}.${ext}`))) {
        return `/assets/component-previews/${category}/${safe}.${ext}`;
      }
    }
  }
  // On Vercel the MCP function ships only WebP posters (~5.7 MB); the paired
  // WebM loop is served from the frontend CDN at the same category path.
  if (resolveComponentPreview(componentId)) {
    return `/assets/component-previews/${category}/${safe}.webm`;
  }
  return null;
}

/** Inline animated WebP hover loop used in chat image blocks (auto-plays without a link). */
export function resolveComponentAnimatedPreview(componentId: string): string | null {
  const safe = String(componentId || '').replace(/[^a-zA-Z0-9._-]+/g, '-');
  const category = COMPONENT_CATEGORY_BY_ID.get(componentId);
  if (!safe || !category) return null;
  for (const dir of COMPONENT_PREVIEW_DIRS) {
    if (fs.existsSync(path.join(dir, category, `${safe}.anim.webp`))) {
      return `/assets/component-previews/${category}/${safe}.anim.webp`;
    }
  }
  return null;
}

/** Universal animated GIF hover loop (renders natively in every chat image viewer, unlike WebP in some IDEs). */
export function resolveComponentAnimatedGifUrl(componentId: string): string | null {
  const safe = String(componentId || '').replace(/[^a-zA-Z0-9._-]+/g, '-');
  const category = COMPONENT_CATEGORY_BY_ID.get(componentId);
  if (!safe || !category) return null;
  return `/assets/component-previews/${category}/${safe}.anim.gif`;
}

export function resolveTemplateAnimatedGifUrl(templateId: string): string | null {
  const safe = String(templateId || '').replace(/[^a-zA-Z0-9._-]+/g, '-');
  if (!safe) return null;
  return `/assets/template-previews/thumbs/${safe}.anim.gif`;
}

const INLINE_GIF_DIRS = [
  path.join(__dirname, '../../..', 'frontend/public/assets'),
  path.join(__dirname, '../assets'),
  path.join(__dirname, '../../assets'),
];

/**
 * Returns an auto-playing animated GIF as an inline base64 MCP image block.
 * Prefers local files (tests + standalone MCP repo), then fetches from the
 * frontend CDN for serverless deployments where GIFs are excluded from the bundle.
 */
export async function readInlineAnimatedGif(relUrl: string | null | undefined): Promise<{ buf: Buffer; mimeType: 'image/gif' } | null> {
  if (!relUrl) return null;
  const clean = relUrl.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
  for (const dir of INLINE_GIF_DIRS) {
    const file = path.join(dir, clean.replace(/^\/assets\//, ''));
    if (!fs.existsSync(file)) continue;
    try {
      const buf = fs.readFileSync(file);
      if (buf.toString('ascii', 0, 4) === 'GIF8') return { buf, mimeType: 'image/gif' };
    } catch { continue; }
  }
  const url = publicAssetUrl(clean);
  if (!url) return null;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.toString('ascii', 0, 4) !== 'GIF8') return null;
    return { buf, mimeType: 'image/gif' };
  } catch {
    return null;
  }
}

export function resolveComponentPreview(componentId: string): PreviewImage | null {
  const safe = String(componentId || '').replace(/[^a-zA-Z0-9._-]+/g, '-');
  if (!safe) return null;
  const category = COMPONENT_CATEGORY_BY_ID.get(componentId);
  for (const dir of COMPONENT_PREVIEW_DIRS) {
    const searchDirs = category ? [path.join(dir, category), dir] : [dir];
    for (const searchDir of searchDirs) {
      for (const { ext, mimeType } of PREVIEW_EXTENSIONS) {
        const file = path.join(searchDir, `${safe}.${ext}`);
        if (!fs.existsSync(file)) continue;
        try {
          const buf = fs.readFileSync(file);
          const rel = category && path.basename(searchDir) === category
            ? `/assets/component-previews/${category}/${safe}.${ext}`
            : `/assets/component-previews/${safe}.${ext}`;
          return { buf, mimeType, url: rel };
        } catch {
          continue;
        }
      }
    }
  }
  return null;
}

export type SectionKind = 'templates' | 'build-with-uihub';

export interface TemplateCatalogItem {
  id: string; title: string; description: string; category: string; badge?: string;
  framework: string; styling: string; animation: string; isPro: boolean;
  liveDemoUrl?: string | null; previewImage?: string | null; previewVideo?: string | null;
  previewGradient: string; accentColor: string; features: string[]; promptPreview?: string;
}

export interface BuildSectionCatalogItem {
  id: string; slug: string; templateId: string; title: string; description: string; category: string;
  componentIds: string[]; framework: string; styling: string; animation: string; isPro: boolean;
  previewImage?: string | null; previewVideo?: string | null; liveDemoUrl?: string | null;
  previewGradient: string; accentColor: string; promptPreview?: string; sourceAvailable?: boolean;
}

export interface TemplateOption {
  rank: number;
  id: string;               // template id (or build section slug)
  kind: 'template' | 'build-section';
  section: SectionKind;
  templateId: string;       // underlying template source id
  slug?: string;            // build-with-uihub slug
  title: string;
  description: string;
  category: string;
  isPro: boolean;
  sourceAvailable: boolean;
  sourceKind: 'html' | 'tsx' | 'unknown';
  componentIds: string[];
  framework: string;
  styling: string;
  animation: string;
  why: string;
  thumbnailUrl: string | null;
  videoUrl: string | null;
  pageUrl: string;
  liveDemoUrl: string | null;
  previewGradient: string;
  accentColor: string;
}

const templateCatalogCache: { v: TemplateCatalogItem[] | null } = { v: null };
const buildCatalogCache: { v: BuildSectionCatalogItem[] | null } = { v: null };
const templateSourceCache: { v: Record<string, string> | null } = { v: null };
const thumbCache = new Map<string, Buffer | null | { buf: Buffer; mimeType: string }>();

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8')) as T;
}

export function loadTemplateCatalog(): TemplateCatalogItem[] {
  if (!templateCatalogCache.v) templateCatalogCache.v = readJson<TemplateCatalogItem[]>('templates.json');
  return templateCatalogCache.v;
}

export function loadBuildSections(): BuildSectionCatalogItem[] {
  if (!buildCatalogCache.v) {
    const p = path.join(DATA_DIR, 'buildWithUIHub.json');
    buildCatalogCache.v = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) as BuildSectionCatalogItem[] : [];
  }
  return buildCatalogCache.v;
}

export function loadTemplateSources(): Record<string, string> {
  if (!templateSourceCache.v) templateSourceCache.v = readJson<Record<string, string>>('templateSourceCode.json');
  return templateSourceCache.v;
}

export function normalizeText(s: string): string {
  return (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

export function tokenize(s: string): string[] {
  return normalizeText(s).split(' ').filter(Boolean);
}

export function sha256(text: string): string {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

export function getTemplateSourceById(templateId: string): string | null {
  const sources = loadTemplateSources();
  const src = sources[templateId];
  return typeof src === 'string' && src.length > 0 ? src : null;
}

function scoreItem(query: string | undefined, hay: string): number {
  const q = (query || '').trim().toLowerCase();
  if (!q) return 1;
  let score = 0;
  if (hay.includes(q)) score += 50;
  const tokens = tokenize(q);
  for (const tok of tokens) {
    if (!tok) continue;
    if (hay.includes(tok)) score += 10;
    const singular = tok.endsWith('s') ? tok.slice(0, -1) : tok;
    if (singular && singular !== tok && hay.includes(singular)) score += 6;
  }
  if (q.includes('hero') && hay.includes('hero')) score += 20;
  if (q.includes('footer') && hay.includes('footer')) score += 20;
  if (q.includes('landing') && hay.includes('hero')) score += 8;
  if (q.includes('agency') && hay.includes('agency')) score += 10;
  return score;
}

export function sourceKindFor(source: string | null): 'html' | 'tsx' | 'unknown' {
  if (!source) return 'unknown';
  const t = source.trimStart();
  if (t.startsWith('<!DOCTYPE') || t.startsWith('<html') || t.startsWith('<!--')) return 'html';
  if (t.includes('export default') || t.includes('import React') || t.includes('from \'react\'')) return 'tsx';
  return 'unknown';
}

export function publicAssetUrl(rel: string | null | undefined): string | null {
  if (!rel) return null;
  if (/^https?:\/\//i.test(rel)) return rel;
  const base = ((config as any).publicAssetBaseUrl || 'https://www.uihub.codes').replace(/\/$/, '');
  const rawPath = rel.startsWith('/') ? rel : `/${rel}`;
  const [pathPart, query] = rawPath.split('?');
  // Encode spaces and special characters so Markdown <video>/![image] URLs never break.
  const safePath = pathPart.split('/').map((seg) => {
    try { return encodeURIComponent(decodeURIComponent(seg)); } catch { return encodeURIComponent(seg); }
  }).join('/');
  return `${base}${safePath}${query ? '?' + query : ''}`;
}

function resolveThumbFile(id: string): { file: string; mimeType: 'image/webp' | 'image/jpeg' | 'image/png' } | null {
  const safe = id.replace(/[^a-zA-Z0-9._-]+/g, '-');
  const candidates: Array<{ name: string; mimeType: 'image/webp' | 'image/jpeg' | 'image/png' }> = [
    { name: `${safe}.webp`, mimeType: 'image/webp' },
    { name: `${safe}.jpg`, mimeType: 'image/jpeg' },
    { name: `${safe}.png`, mimeType: 'image/png' },
  ];
  if (safe === 'logo-here') candidates.push({ name: 'logo-here.png', mimeType: 'image/png' });
  for (const dir of [THUMBS_DIR, DIST_ASSETS_THUMBS_DIR, FRONTEND_THUMBS_DIR]) {
    for (const c of candidates) {
      const p = path.join(dir, c.name);
      if (fs.existsSync(p)) return { file: p, mimeType: c.mimeType };
    }
  }
  return null;
}

function thumbExistsForId(id: string): boolean {
  return !!resolveThumbFile(id);
}

/** Returns the animated WebP hover loop when available, otherwise the static preview poster. */
export function readAnimatedThumbBuffer(id: string): { buf: Buffer; mimeType: 'image/webp' | 'image/jpeg' | 'image/png' | 'image/gif' } | null {
  if (COMPONENT_CATEGORY_BY_ID.has(id)) {
    const animRel = resolveComponentAnimatedPreview(id);
    if (animRel) {
      const safe = String(id).replace(/[^a-zA-Z0-9._-]+/g, '-');
      const category = COMPONENT_CATEGORY_BY_ID.get(id)!;
      for (const dir of COMPONENT_PREVIEW_DIRS) {
        const file = path.join(dir, category, `${safe}.anim.webp`);
        if (!fs.existsSync(file)) continue;
        try {
          return { buf: fs.readFileSync(file), mimeType: 'image/webp' };
        } catch {
          break;
        }
      }
    }
  }
  return readThumbBuffer(id);
}

export function readThumbBuffer(id: string): { buf: Buffer; mimeType: 'image/webp' | 'image/jpeg' | 'image/png' | 'image/gif' } | null {
  if (COMPONENT_CATEGORY_BY_ID.has(id)) {
    const comp = resolveComponentPreview(id);
    if (comp) return { buf: comp.buf, mimeType: comp.mimeType };
  }
  if (thumbCache.has(id)) {
    const v: any = thumbCache.get(id);
    if (!v) return null;
    if (Buffer.isBuffer(v)) return { buf: v, mimeType: 'image/webp' };
    return v;
  }
  const found = resolveThumbFile(id);
  if (!found) { (thumbCache as any).set(id, null); return null; }
  try {
    const buf = fs.readFileSync(found.file);
    const out = { buf, mimeType: found.mimeType };
    (thumbCache as any).set(id, out);
    return out;
  } catch {
    (thumbCache as any).set(id, null);
    return null;
  }
}

function templateToOption(t: TemplateCatalogItem, rank: number, why: string): TemplateOption {
  const source = getTemplateSourceById(t.id);
  const poster = (t as any).posterImage || `/assets/template-previews/thumbs/${t.id}.webp`;
  const posterExists = thumbExistsForId(t.id) || !!(t as any).posterImage || (!!t.previewImage && false);
  return {
    rank,
    id: t.id,
    kind: 'template',
    section: 'templates',
    templateId: t.id,
    title: t.title,
    description: t.description || '',
    category: t.category || 'Templates',
    isPro: !!t.isPro,
    sourceAvailable: typeof source === 'string' && source.length > 0,
    sourceKind: sourceKindFor(source),
    componentIds: [],
    framework: t.framework || 'React',
    styling: t.styling || 'Tailwind CSS',
    animation: t.animation || '',
    why,
    thumbnailUrl: posterExists ? publicAssetUrl(poster) : publicAssetUrl(t.previewImage || null),
    videoUrl: publicAssetUrl(t.previewVideo || null),
    pageUrl: publicAssetUrl(`/templates/${t.id}`) || `https://www.uihub.codes/templates/${t.id}`,
    liveDemoUrl: publicAssetUrl(t.liveDemoUrl || null),
    previewGradient: t.previewGradient || 'from-[#0a0a0a] to-[#111111]',
    accentColor: t.accentColor || '#3D5CFF',
  };
}

function buildToOption(s: BuildSectionCatalogItem, rank: number, why: string): TemplateOption {
  const source = getTemplateSourceById(s.templateId);
  const poster = (s as any).posterImage || `/assets/template-previews/thumbs/${s.templateId}.webp`;
  return {
    rank,
    id: s.slug,
    kind: 'build-section',
    section: 'build-with-uihub',
    templateId: s.templateId,
    slug: s.slug,
    title: s.title,
    description: s.description || '',
    category: s.category || 'Build with UI HUB',
    isPro: !!s.isPro,
    sourceAvailable: typeof source === 'string' && source.length > 0,
    sourceKind: sourceKindFor(source),
    componentIds: Array.isArray(s.componentIds) ? s.componentIds : [],
    framework: s.framework || 'React',
    styling: s.styling || 'Tailwind CSS',
    animation: s.animation || '',
    why,
    thumbnailUrl: thumbExistsForId(s.templateId) || !!(s as any).posterImage ? publicAssetUrl(poster) : publicAssetUrl(s.previewImage || null),
    videoUrl: publicAssetUrl(s.previewVideo || null),
    pageUrl: publicAssetUrl(`/build-with-ui-hub/${s.slug}`) || `https://www.uihub.codes/build-with-ui-hub/${s.slug}`,
    liveDemoUrl: publicAssetUrl(s.liveDemoUrl || null),
    previewGradient: s.previewGradient || 'from-[#0a0a0a] to-[#111111]',
    accentColor: s.accentColor || '#3D5CFF',
  };
}

export interface BrowseInput {
  section: 'templates' | 'build-with-uihub' | 'all';
  query?: string;
  category?: string;
  freeOnly: boolean;
  maxResults: number;
}

export function browseOptions(input: BrowseInput, user: McpUser): { options: TemplateOption[]; freeOnlyApplied: boolean; totalCandidates: number } {
  const maxResults = Math.max(1, Math.min(6, Math.floor(input.maxResults || 4)));
  const wantsAll = input.section === 'all';
  const wantTemplates = wantsAll || input.section === 'templates';
  const wantBuild = wantsAll || input.section === 'build-with-uihub';

  const isPrivileged = permissionService.canAccessPremium(user);
  // Free users can NEVER see premium options. If they asked for freeOnly=false, force true.
  const freeOnlyApplied = !isPrivileged ? true : !!input.freeOnly;
  const effectiveFreeOnly = !isPrivileged ? true : !!input.freeOnly;

  let pool: Array<{ kind: 'template' | 'build-section'; t?: TemplateCatalogItem; b?: BuildSectionCatalogItem; hay: string; base: number }> = [];

  if (wantTemplates) {
    for (const t of loadTemplateCatalog()) {
      if (effectiveFreeOnly && t.isPro) continue;
      const hay = normalizeText([t.id, t.title, t.description, t.category, t.framework, t.styling, t.animation, ...(t.features || []), t.promptPreview].join(' '));
      pool.push({ kind: 'template', t, hay, base: 0 });
    }
  }
  if (wantBuild) {
    // Load premium component ids for gating (build sections may reference premium components even when section.isPro is false)
    let premiumIds = new Set<string>();
    try {
      const prem = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'premiumComponents.json'), 'utf8'));
      if (Array.isArray(prem)) premiumIds = new Set(prem.map((x: any) => String(x)));
    } catch { /* ignore */ }
    for (const b of loadBuildSections()) {
      const hasPremiumComponent = Array.isArray((b as any).componentIds) && (b as any).componentIds.some((id: string) => premiumIds.has(id));
      if (effectiveFreeOnly && ((b as any).isPro || hasPremiumComponent)) continue;
      const hay = normalizeText([b.id, b.slug, b.templateId, b.title, b.description, b.category, b.framework, b.styling, b.animation, ...(b.componentIds || []), b.promptPreview, 'build with ui hub', 'section', 'full section'].join(' '));
      pool.push({ kind: 'build-section', b, hay, base: 0 });
    }
  }

  const q = (input.query || '').trim();
  const cat = (input.category || '').trim().toLowerCase();
  const scored = pool.map((p) => {
    let score = scoreItem(q, p.hay);
    if (cat) {
      const itemCat = normalizeText(p.t?.category || p.b?.category || '');
      if (itemCat === cat || itemCat.includes(cat)) score += 15;
      else score -= 5;
    }
    // small boost for source-available exact-buildable items
    const src = p.kind === 'template' ? getTemplateSourceById(p.t!.id) : getTemplateSourceById(p.b!.templateId);
    if (src) score += 3;
    return { p, score };
  });

  scored.sort((a, b2) => b2.score - a.score || String(a.p.t?.title || a.p.b?.title).localeCompare(String(b2.p.t?.title || b2.p.b?.title)));
  const picked = (q ? scored.filter((s) => s.score > 0) : scored).slice(0, maxResults);
  const finalPick = picked.length > 0 ? picked : scored.slice(0, maxResults);

  const options: TemplateOption[] = finalPick.map((s, i) => {
    const why = q ? `Matches "${q}"` + (s.p.kind === 'build-section' ? ' (Build with UI HUB section)' : ' (template)') : (s.p.kind === 'build-section' ? 'Build with UI HUB section' : 'Template');
    if (s.p.kind === 'template' && s.p.t) return templateToOption(s.p.t, i + 1, why);
    return buildToOption(s.p.b!, i + 1, why);
  });

  return { options, freeOnlyApplied, totalCandidates: pool.length };
}

export function getBuildSectionBySlug(slug: string): BuildSectionCatalogItem | null {
  return loadBuildSections().find((s) => s.slug === slug || s.id === slug) || null;
}

export function getTemplateById(id: string): TemplateCatalogItem | null {
  return loadTemplateCatalog().find((t) => t.id === id) || null;
}

export function buildTemplateBundle(optionId: string, section: SectionKind): {
  found: boolean;
  kind: 'template' | 'build-section';
  id: string;
  templateId: string;
  slug?: string;
  title: string;
  description: string;
  category: string;
  isPro: boolean;
  framework: string;
  styling: string;
  animation: string;
  componentIds: string[];
  promptPreview: string;
  source: string | null;
  sourceKind: 'html' | 'tsx' | 'unknown';
  thumbnailUrl: string | null;
  videoUrl: string | null;
  pageUrl: string;
  liveDemoUrl: string | null;
  previewGradient: string;
  accentColor: string;
} {
  if (section === 'build-with-uihub') {
    const b = getBuildSectionBySlug(optionId);
    if (!b) return { found: false } as any;
    const source = getTemplateSourceById(b.templateId);
    const poster = (b as any).posterImage || `/assets/template-previews/thumbs/${b.templateId}.webp`;
    return {
      found: true, kind: 'build-section', id: b.slug, templateId: b.templateId, slug: b.slug,
      title: b.title, description: b.description, category: b.category, isPro: !!b.isPro,
      framework: b.framework, styling: b.styling, animation: b.animation,
      componentIds: b.componentIds || [], promptPreview: b.promptPreview || '',
      source, sourceKind: sourceKindFor(source),
      thumbnailUrl: thumbExistsForId(b.templateId) || !!(b as any).posterImage ? publicAssetUrl(poster) : publicAssetUrl(b.previewImage || null),
      videoUrl: publicAssetUrl(b.previewVideo || null),
      pageUrl: publicAssetUrl(`/build-with-ui-hub/${b.slug}`) || `https://www.uihub.codes/build-with-ui-hub/${b.slug}`,
      liveDemoUrl: publicAssetUrl(b.liveDemoUrl || null),
      previewGradient: b.previewGradient, accentColor: b.accentColor,
    };
  }
  const t = getTemplateById(optionId);
  if (!t) return { found: false } as any;
  const source = getTemplateSourceById(t.id);
  const poster = (t as any).posterImage || `/assets/template-previews/thumbs/${t.id}.webp`;
  return {
    found: true, kind: 'template', id: t.id, templateId: t.id,
    title: t.title, description: t.description, category: t.category, isPro: !!t.isPro,
    framework: t.framework, styling: t.styling, animation: t.animation,
    componentIds: [], promptPreview: t.promptPreview || '',
    source, sourceKind: sourceKindFor(source),
    thumbnailUrl: thumbExistsForId(t.id) || !!(t as any).posterImage ? publicAssetUrl(poster) : publicAssetUrl(t.previewImage || null),
    videoUrl: publicAssetUrl(t.previewVideo || null),
    pageUrl: publicAssetUrl(`/templates/${t.id}`) || `https://www.uihub.codes/templates/${t.id}`,
    liveDemoUrl: publicAssetUrl(t.liveDemoUrl || null),
    previewGradient: t.previewGradient, accentColor: t.accentColor,
  };
}

export function imageBlocksForOptions(options: TemplateOption[], media: 'images' | 'links' | 'none'): McpContentBlock[] {
  if (media !== 'images') return [];
  const blocks: McpContentBlock[] = [];
  for (const opt of options) {
    // Use templateId as thumb key (build sections share template preview)
    const key = opt.templateId || opt.id;
    const img = readThumbBuffer(key);
    if (!img) continue;
    blocks.push({ type: 'image', data: img.buf.toString('base64'), mimeType: img.mimeType });
    blocks.push({ type: 'text', text: `Preview image #${opt.rank}: ${opt.title} (${opt.id})` });
  }
  return blocks;
}

export function videoLinkBlocks(options: TemplateOption[]): McpContentBlock[] {
  const blocks: McpContentBlock[] = [];
  for (const opt of options) {
    if (opt.videoUrl) {
      blocks.push({ type: 'resource_link', uri: opt.videoUrl, name: `${opt.title} preview video`, description: `Video preview for ${opt.title}`, mimeType: 'video/webm' });
    }
  }
  return blocks;
}
