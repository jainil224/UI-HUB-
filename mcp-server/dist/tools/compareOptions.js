import { z } from 'zod';
import { createTool, mcpError } from './helpers.js';
import { analyticsService } from '../services/analyticsService.js';
import { permissionService } from '../services/permissionService.js';
import { componentService } from '../services/componentService.js';
import { getTemplateById, getBuildSectionBySlug, getTemplateSourceById, sourceKindFor, publicAssetUrl } from '../services/templateSelectionService.js';
const itemSchema = z.object({
    kind: z.enum(['component', 'template', 'build-with-uihub']),
    id: z.string().min(1),
});
export const compare_options = createTool('compare_options', 'Compare 2-6 UI HUB options (components/templates/build-with-uihub sections) side by side: tier/access, source availability, deps, framework/styling, preview links, and selection guidance. Does not return source code. Premium items remain visible but marked premium-required for free users.', z.object({
    items: z.array(itemSchema).min(2).max(6).describe('Items to compare.'),
}), { requiresPremium: false }, async (args, user) => {
    const canPremium = permissionService.canAccessPremium(user);
    const rows = args.items.map((item) => {
        const { kind, id } = item;
        if (kind === 'component') {
            const meta = componentService.getComponentMeta(id);
            if (!meta)
                return { kind, id, found: false };
            const isPremium = !!meta.isPremium;
            return {
                kind, id, found: true,
                name: meta.title,
                category: meta.category,
                isPremium,
                access: !isPremium ? 'free' : (canPremium ? 'premium-available' : 'premium-required'),
                sourceAvailable: !!componentService.getCodeForId(id),
                sourceKind: 'tsx',
                framework: meta.framework,
                styling: meta.styling,
                dependencies: meta.dependencies || [],
                tags: meta.tags || [],
                pageUrl: publicAssetUrl(`/component/${meta.category}/${meta.id}`) || `https://www.uihub.codes/component/${meta.category}/${meta.id}`,
                previewImageUrl: publicAssetUrl(`/assets/component-previews/${meta.id}.png`),
                videoUrl: null,
            };
        }
        if (kind === 'template') {
            const t = getTemplateById(id);
            if (!t)
                return { kind, id, found: false };
            const src = getTemplateSourceById(t.id);
            const isPremium = !!t.isPro;
            return {
                kind, id, found: true,
                name: t.title,
                category: t.category,
                isPremium,
                access: !isPremium ? 'free' : (canPremium ? 'premium-available' : 'premium-required'),
                sourceAvailable: !!src,
                sourceKind: sourceKindFor(src),
                framework: t.framework || 'React',
                styling: t.styling || 'Tailwind CSS',
                dependencies: [],
                tags: t.features || [],
                pageUrl: publicAssetUrl(`/templates/${t.id}`) || `https://www.uihub.codes/templates/${t.id}`,
                previewImageUrl: publicAssetUrl(t.previewImage || null),
                videoUrl: publicAssetUrl(t.previewVideo || null),
            };
        }
        const b = getBuildSectionBySlug(id);
        if (!b)
            return { kind, id, found: false };
        const src = getTemplateSourceById(b.templateId);
        const premiumComps = (b.componentIds || []).filter((cid) => componentService.getComponentMeta(cid)?.isPremium);
        const isPremium = !!b.isPro || premiumComps.length > 0;
        return {
            kind, id, found: true,
            name: b.title,
            category: b.category,
            isPremium,
            access: !isPremium ? 'free' : (canPremium ? 'premium-available' : 'premium-required'),
            sourceAvailable: !!src,
            sourceKind: sourceKindFor(src),
            framework: b.framework || 'React',
            styling: b.styling || 'Tailwind CSS',
            dependencies: [],
            componentIds: b.componentIds || [],
            premiumComponentIds: premiumComps,
            tags: [],
            pageUrl: publicAssetUrl(`/build-with-ui-hub/${b.slug}`) || `https://www.uihub.codes/build-with-ui-hub/${b.slug}`,
            previewImageUrl: publicAssetUrl(b.previewImage || null),
            videoUrl: publicAssetUrl(b.previewVideo || null),
        };
    });
    const found = rows.filter((r) => r.found);
    if (found.length === 0)
        return mcpError('NOT_FOUND', 'None of the requested items were found.');
    await analyticsService.track({ event: 'compare_fetch', userId: user.userId, apiKeyId: user.keyId, tier: user.tier, keyPrefix: user.keyPrefix, tool: 'compare_options', timestamp: Date.now(), success: true, metadata: { count: rows.length } });
    const recommendation = (() => {
        const usable = found.filter((r) => r.sourceAvailable && r.access !== 'premium-required');
        const pick = usable[0] || found[0];
        return pick ? { id: pick.id, kind: pick.kind, reason: usable.length ? 'First option that is source-available and accessible for this tier.' : 'Best metadata match; may require Pro or source unavailable.' } : null;
    })();
    return { count: rows.length, planTier: user.tier, recommendation, items: rows };
});
//# sourceMappingURL=compareOptions.js.map