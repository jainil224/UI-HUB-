import { z } from 'zod';
import { createTool, mcpError } from './helpers.js';
import { analyticsService } from '../services/analyticsService.js';
import { permissionService } from '../services/permissionService.js';
import { verifyTemplateSelection, isCandidateAllowed } from '../services/templateSelectionToken.js';
import { buildTemplateBundle, sha256 } from '../services/templateSelectionService.js';
import { componentService } from '../services/componentService.js';
import { getStylePresetById, buildRethemeGuide } from '../services/stylePresetService.js';
export const get_template_bundle = createTool('get_template_bundle', 'Return the EXACT source bundle for a template or Build-with-UI-HUB section the user selected from browse_template_options. Requires the selectionToken from browse_template_options. The returned source must be used verbatim (no renaming, no reformatting, no omitted lines) unless the user explicitly asked to adapt it.', z.object({
    selectionToken: z.string().min(10).describe('The selectionToken returned by browse_template_options.'),
    id: z.string().min(1).describe('The chosen option id from browse_template_options (template id, or build-with-uihub slug).'),
    section: z.enum(['templates', 'build-with-uihub']).describe('The section of the chosen option.'),
    mode: z.enum(['exact', 'adapt', 'retheme']).optional().default('exact').describe('exact = copy source verbatim. adapt = keep structure but allow requested branding/copy/color changes. retheme = keep source verbatim and include theme/color adaptation guide.'),
    presetId: z.string().optional().describe('Optional style preset id (from list_style_presets) for retheme guidance.'),
    themeTokens: z.record(z.string()).optional().describe('Optional theme token overrides.'),
}), { requiresPremium: false }, async (args, user) => {
    const tokenCheck = verifyTemplateSelection(args.selectionToken);
    if (!tokenCheck.ok) {
        return mcpError(tokenCheck.error, tokenCheck.message);
    }
    const { payload } = tokenCheck;
    if (payload.uid !== user.userId) {
        return mcpError('TOKEN_INVALID', 'Selection token does not belong to the current API key user. Browse options again.');
    }
    if (!isCandidateAllowed(payload, args.section, args.id)) {
        return mcpError('SELECTION_MISMATCH', `The id "${args.id}" (section ${args.section}) was not one of the options shown to the user for this selection. Use an id from browse_template_options, or browse again.`);
    }
    const bundle = buildTemplateBundle(args.id, args.section);
    if (!bundle.found) {
        return mcpError('NOT_FOUND', `No ${args.section === 'templates' ? 'template' : 'Build with UI HUB section'} found for id "${args.id}".`);
    }
    // Also block build-with-uihub sections that reference premium components (even if section is not marked Pro)
    let premiumComponentIds = [];
    if (bundle.kind === 'build-section') {
        premiumComponentIds = (bundle.componentIds || []).filter((id) => !!componentService.getComponentMeta(id)?.isPremium);
    }
    const needsPremium = !!bundle.isPro || premiumComponentIds.length > 0;
    if (needsPremium) {
        const auth = permissionService.authorize(user, { isPremium: true });
        if (!auth.allowed) {
            await analyticsService.track({
                event: 'premium_denied',
                userId: user.userId,
                apiKeyId: user.keyId,
                tier: user.tier,
                keyPrefix: user.keyPrefix,
                componentId: bundle.templateId,
                tool: 'get_template_bundle',
                timestamp: Date.now(),
                metadata: { premiumComponentIds },
            });
            return mcpError('PREMIUM_ACCESS_REQUIRED', premiumComponentIds.length > 0
                ? `This section requires a UI HUB Pro subscription because it includes premium component(s): ${premiumComponentIds.join(', ')}. Free users can only access free templates/sections.`
                : 'This template requires a UI HUB Pro subscription. Free users can only access free templates/sections.');
        }
    }
    if (!bundle.source) {
        return mcpError('SOURCE_NOT_AVAILABLE', `The source for "${bundle.title}" (${args.id}) is not available in the MCP catalog yet. Choose another option with sourceAvailable=true.`);
    }
    const source = bundle.source;
    const hash = sha256(source);
    const lines = source.split(/\r?\n/).length;
    const bytes = Buffer.byteLength(source, 'utf8');
    await analyticsService.track({
        event: 'template_fetch',
        userId: user.userId,
        apiKeyId: user.keyId,
        tier: user.tier,
        keyPrefix: user.keyPrefix,
        componentId: bundle.templateId,
        tool: 'get_template_bundle',
        timestamp: Date.now(),
        success: true,
        metadata: { section: args.section, id: args.id, mode: args.mode || 'exact' },
    });
    const mode = args.mode || 'exact';
    const preset = args.presetId ? getStylePresetById(args.presetId) : null;
    const adaptationGuide = (mode === 'adapt' || mode === 'retheme') ? buildRethemeGuide({ mode, preset, themeTokens: args.themeTokens }) : undefined;
    const contract = {
        id: bundle.id,
        kind: bundle.kind,
        section: args.section,
        templateId: bundle.templateId,
        slug: bundle.slug || null,
        title: bundle.title,
        description: bundle.description,
        category: bundle.category,
        isPro: bundle.isPro,
        framework: bundle.framework,
        styling: bundle.styling,
        animation: bundle.animation,
        componentIds: bundle.componentIds,
        mode,
        verbatim: mode === 'exact',
        sourceSha256: hash,
        sourceBytes: bytes,
        sourceLines: lines,
        sourceKind: bundle.sourceKind,
        files: [bundle.sourceKind === 'html' ? 'index.html' : `${bundle.title.replace(/[^a-zA-Z0-9]+/g, '') || 'Component'}.${bundle.sourceKind === 'tsx' ? 'tsx' : 'txt'}`],
        pageUrl: bundle.pageUrl,
        videoUrl: bundle.videoUrl,
        thumbnailUrl: bundle.thumbnailUrl,
        liveDemoUrl: bundle.liveDemoUrl,
        installSteps: bundle.sourceKind === 'html'
            ? ['Create an index.html file.', 'Paste the source exactly as provided.', 'Open it in a browser.']
            : ['Create a React + Tailwind project (Vite or Next.js).', 'Install the dependencies used by the source (framer-motion/lucide-react/three/etc. as imported).', 'Add the component file and paste the source exactly as provided.', 'Render the component in a page.'],
        adaptationGuide,
        promptContract: mode === 'exact'
            ? 'EXACT MODE: Reproduce this UI HUB template/section exactly as selected by the user. Use the source verbatim. Do NOT rename components, do NOT reformat, do NOT remove comments, do NOT improve or redesign, and do NOT substitute a different template. Output the full source file.'
            : mode === 'retheme'
                ? 'RETHEME MODE: Start from the exact source below. Keep structure, layout, animation logic, and markup hierarchy intact. Only apply provided theme tokens/colors/typography and requested brand/copy changes. Do not swap in a different template.'
                : 'ADAPT MODE: Start from the exact source below. Keep structure, layout, animation logic, and markup hierarchy intact. Only change the specific branding/copy/colors/assets the user asked to adapt. Do not swap in a different template.',
        userPromptPreview: bundle.promptPreview || null,
    };
    return {
        content: [
            { type: 'text', text: JSON.stringify(contract, null, 2) },
            { type: 'text', text: `EXACT SOURCE (SHA-256: ${hash})\n\n\`\`\`${bundle.sourceKind === 'html' ? 'html' : 'tsx'}\n${source}\n\`\`\`` },
            { type: 'text', text: `Verification: after generating, call verify_template_output with { id: "${bundle.id}", section: "${args.section}", code: "<your full output>" } and confirm match=true.` },
        ],
    };
});
//# sourceMappingURL=getTemplateBundle.js.map