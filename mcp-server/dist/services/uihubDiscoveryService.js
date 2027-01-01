import { componentService } from './componentService.js';
import { permissionService } from './permissionService.js';
import { publicAssetUrl, loadTemplateCatalog, loadBuildSections, getBuildSectionBySlug, getTemplateSourceById, sourceKindFor, sha256, readThumbBuffer, resolveComponentPreview } from './templateSelectionService.js';
function componentPreviewUrl(componentId) {
    const resolved = resolveComponentPreview(componentId);
    return resolved ? publicAssetUrl(resolved.url) : null;
}
function compAccess(isPremium, user) {
    if (!isPremium)
        return 'free';
    return permissionService.canAccessPremium(user) ? 'premium-available' : 'premium-required';
}
function normalize(s) {
    return (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
function toks(s) { return normalize(s).split(' ').filter(Boolean); }
function scoreText(query, hay) {
    const q = (query || '').trim().toLowerCase();
    if (!q)
        return 1;
    let score = 0;
    const h = hay.toLowerCase();
    if (h.includes(q))
        score += 50;
    for (const t of toks(q)) {
        if (!t)
            continue;
        if (h.includes(t))
            score += 10;
        const s = t.endsWith('s') ? t.slice(0, -1) : t;
        if (s && s !== t && h.includes(s))
            score += 6;
    }
    if (q.includes('hero') && h.includes('hero'))
        score += 20;
    if (q.includes('footer') && h.includes('footer'))
        score += 20;
    if (q.includes('navbar') && h.includes('navbar'))
        score += 15;
    if (q.includes('background') && h.includes('background'))
        score += 15;
    if (q.includes('cursor') && h.includes('cursor'))
        score += 15;
    if (q.includes('loader') && h.includes('loader'))
        score += 15;
    if (q.includes('button') && h.includes('button'))
        score += 10;
    return score;
}
export function searchAllUIHub(args, user) {
    const kind = args.kind || 'all';
    const limit = Math.max(1, Math.min(50, Math.floor(args.limit || 12)));
    const canPremium = permissionService.canAccessPremium(user);
    const freeOnlyApplied = !canPremium ? true : !!args.freeOnly;
    const effectiveFreeOnly = freeOnlyApplied;
    const q = [args.query || '', args.section || '', args.vibe ? String(args.vibe).replace(/-/g, ' ') : '', args.intent === 'restyle' ? 'premium aesthetic modern' : ''].filter(Boolean).join(' ').trim();
    const cat = (args.category || '').trim().toLowerCase();
    const out = [];
    const push = (item, hay) => {
        if (effectiveFreeOnly && item.isPremium)
            return;
        if (cat) {
            const itemCat = normalize(item.category);
            if (!(itemCat === cat || itemCat.includes(cat) || (item.tags || []).some(t => normalize(t).includes(cat)))) {
                // allow but penalize
            }
        }
        let s = scoreText(q, hay);
        if (cat) {
            const itemCat = normalize(item.category);
            if (itemCat === cat || itemCat.includes(cat))
                s += 15;
            else
                s -= 5;
        }
        if (item.sourceAvailable)
            s += 2;
        // free items slight boost for free users only when no query? no.
        if (!q || s > 0)
            out.push({ ...item, score: s, _score: s, why: q ? `Matches \"${q}\"` : item.kind });
    };
    if (kind === 'all' || kind === 'components') {
        const comps = componentService.getFullCatalog();
        for (const c of comps) {
            const hay = [c.id, c.name, c.description, c.category, c.framework, c.styling, ...(c.tags || [])].join(' ');
            push({
                kind: 'component', id: c.id, section: 'components', name: c.name, description: c.description || '',
                category: c.category, isPremium: !!c.isPremium, access: compAccess(!!c.isPremium, user),
                sourceAvailable: !!componentService.getCodeForId(c.id), sourceKind: 'tsx',
                previewImageUrl: componentPreviewUrl(c.id) || publicAssetUrl(c.previewImage || null),
                videoUrl: null,
                pageUrl: publicAssetUrl(`/component/${c.category}/${c.id}`) || `https://www.uihub.codes/component/${c.category}/${c.id}`,
                framework: c.framework || 'react', styling: c.styling || 'tailwind', tags: c.tags || [],
            }, hay);
        }
    }
    if (kind === 'all' || kind === 'templates') {
        for (const t of loadTemplateCatalog()) {
            const hay = [t.id, t.title, t.description, t.category, t.framework, t.styling, t.animation, ...(t.features || []), t.promptPreview || ''].join(' ');
            const src = getTemplateSourceById(t.id);
            push({
                kind: 'template', id: t.id, section: 'templates', name: t.title, description: t.description || '',
                category: t.category || 'Templates', isPremium: !!t.isPro, access: compAccess(!!t.isPro, user),
                sourceAvailable: !!src, sourceKind: sourceKindFor(src),
                previewImageUrl: publicAssetUrl(t.previewImage || null),
                videoUrl: publicAssetUrl(t.previewVideo || null),
                pageUrl: publicAssetUrl(`/templates/${t.id}`) || `https://www.uihub.codes/templates/${t.id}`,
                framework: t.framework || 'React', styling: t.styling || 'Tailwind CSS', templateId: t.id,
            }, hay);
        }
    }
    if (kind === 'all' || kind === 'build-with-uihub') {
        for (const b of loadBuildSections()) {
            const hay = [b.id, b.slug, b.templateId, b.title, b.description, b.category, b.framework, b.styling, b.animation, ...(b.componentIds || []), b.promptPreview || '', 'build with ui hub', 'section'].join(' ');
            const src = getTemplateSourceById(b.templateId);
            // mark premium-required if section isPro OR any referenced component is premium (for access clarity)
            const premiumComps = (b.componentIds || []).filter((cid) => componentService.getComponentMeta(cid)?.isPremium);
            const effectivePremium = !!b.isPro || premiumComps.length > 0;
            push({
                kind: 'build-section', id: b.slug, section: 'build-with-uihub', name: b.title, description: b.description || '',
                category: b.category || 'Build with UI HUB', isPremium: effectivePremium, access: compAccess(effectivePremium, user),
                sourceAvailable: !!src, sourceKind: sourceKindFor(src),
                previewImageUrl: publicAssetUrl(b.previewImage || null),
                videoUrl: publicAssetUrl(b.previewVideo || null),
                pageUrl: publicAssetUrl(`/build-with-ui-hub/${b.slug}`) || `https://www.uihub.codes/build-with-ui-hub/${b.slug}`,
                framework: b.framework || 'React', styling: b.styling || 'Tailwind CSS', componentIds: b.componentIds || [], templateId: b.templateId,
            }, hay);
        }
    }
    out.sort((a, b) => (b._score - a._score) || a.name.localeCompare(b.name));
    const totalCandidates = out.length;
    const picked = out.slice(0, limit).map(({ _score, ...rest }) => rest);
    return { items: picked, totalCandidates, freeOnlyApplied };
}
export function getComponentBundle(componentId) {
    const meta = componentService.getComponentMeta(componentId);
    if (!meta)
        return { found: false };
    const code = componentService.getCodeForId(componentId);
    const metadata = componentService.getComponentMetadata(componentId);
    return {
        found: true,
        kind: 'component',
        id: meta.id,
        name: meta.title,
        description: meta.description,
        category: meta.category,
        isPremium: !!meta.isPremium,
        framework: meta.framework,
        styling: meta.styling,
        dependencies: meta.dependencies || [],
        tags: meta.tags || [],
        source: code,
        sourceKind: (code ? 'tsx' : 'unknown'),
        metadata,
        pageUrl: publicAssetUrl(`/component/${meta.category}/${meta.id}`) || `https://www.uihub.codes/component/${meta.category}/${meta.id}`,
        previewImageUrl: componentPreviewUrl(meta.id),
    };
}
export function getBuildSectionPack(slug) {
    const b = getBuildSectionBySlug(slug);
    if (!b)
        return { found: false };
    const src = getTemplateSourceById(b.templateId);
    const components = (b.componentIds || []).map((id) => {
        const meta = componentService.getComponentMeta(id);
        const code = componentService.getCodeForId(id);
        return {
            id,
            found: !!meta,
            name: meta?.title || id,
            isPremium: !!meta?.isPremium,
            category: meta?.category || null,
            dependencies: meta?.dependencies || [],
            sourceAvailable: !!code,
            sourceKind: code ? 'tsx' : 'unknown',
            source: code || null,
            sourceSha256: code ? sha256(code) : null,
            sourceLines: code ? code.split(/\r?\n/).length : 0,
            pageUrl: meta ? (publicAssetUrl(`/component/${meta.category}/${meta.id}`) || `https://www.uihub.codes/component/${meta.category}/${meta.id}`) : null,
        };
    });
    const premiumComponentIds = components.filter((c) => c.isPremium).map((c) => c.id);
    const missingComponentIds = components.filter((c) => !c.found || !c.sourceAvailable).map((c) => c.id);
    return {
        found: true,
        kind: 'build-section',
        id: b.slug,
        slug: b.slug,
        templateId: b.templateId,
        name: b.title,
        description: b.description || '',
        category: b.category || 'Build with UI HUB',
        isPremium: !!b.isPro,
        framework: b.framework || 'React',
        styling: b.styling || 'Tailwind CSS',
        animation: b.animation || '',
        pageUrl: publicAssetUrl(`/build-with-ui-hub/${b.slug}`) || `https://www.uihub.codes/build-with-ui-hub/${b.slug}`,
        previewImageUrl: publicAssetUrl(b.previewImage || null),
        videoUrl: publicAssetUrl(b.previewVideo || null),
        templateSource: src,
        templateSourceKind: sourceKindFor(src),
        templateSourceSha256: src ? sha256(src) : null,
        templateSourceLines: src ? src.split(/\r?\n/).length : 0,
        componentIds: b.componentIds || [],
        components,
        premiumComponentIds,
        missingComponentIds,
    };
}
export function componentPreviewBlocks(componentId, rank) {
    const blocks = [];
    const img = readThumbBuffer(componentId); // category-wise WebP or legacy asset
    if (img) {
        blocks.push({ type: 'image', data: img.buf.toString('base64'), mimeType: img.mimeType });
        blocks.push({ type: 'text', text: rank ? `Preview image #${rank}: ${componentId}` : `Preview image: ${componentId}` });
    }
    return blocks;
}
//# sourceMappingURL=uihubDiscoveryService.js.map