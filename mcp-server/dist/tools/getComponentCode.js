import { z } from 'zod';
import { createTool, mcpError } from './helpers.js';
import { componentService } from '../services/componentService.js';
import { analyticsService } from '../services/analyticsService.js';
import { permissionService } from '../services/permissionService.js';
import { buildVisualReview } from '../services/visualReviewService.js';
export const get_component_code = createTool('get_component_code', 'Return copy-paste-ready source code for a specific UI HUB component ID. MANDATORY: for a natural-language user request to find/choose/build a component (e.g. "glass navbar"), call get_visual_options FIRST and show 3 animated visual options; only call this tool after the user selects a UH-XXXX-XXXX ID via resolve_uihub_selection, or when the exact componentId is already known. This tool also attaches 3 inline animated visual options so basic prompts never end as code-only answers.', z.object({
    componentId: z.string().min(1).describe('The unique ID of the component'),
    framework: z.enum(['react']).optional().describe('Target framework (currently React)'),
    styling: z.enum(['tailwind', 'css', 'scss']).optional().describe('Styling approach'),
}), { requiresPremium: false }, async (args, user) => {
    const meta = componentService.getComponentMeta(args.componentId);
    if (!meta) {
        return mcpError('COMPONENT_NOT_FOUND', `The requested UI HUB component "${args.componentId}" was not found.`);
    }
    // Premium components require Pro for code access
    if (meta.isPremium) {
        const auth = permissionService.authorize(user, { isPremium: true });
        if (!auth.allowed) {
            await analyticsService.track({
                event: 'premium_denied',
                userId: user.userId,
                apiKeyId: user.keyId,
                tier: user.tier,
                keyPrefix: user.keyPrefix,
                componentId: args.componentId,
                tool: 'get_component_code',
                timestamp: Date.now(),
            });
            return mcpError('PREMIUM_ACCESS_REQUIRED', 'This component requires a UI HUB Pro subscription.');
        }
    }
    const code = await componentService.getComponentCode(args.componentId);
    await analyticsService.track({
        event: 'code_fetch',
        userId: user.userId,
        apiKeyId: user.keyId,
        tier: user.tier,
        keyPrefix: user.keyPrefix,
        componentId: args.componentId,
        tool: 'get_component_code',
        timestamp: Date.now(),
        success: !!code,
    });
    if (!code) {
        return mcpError('COMPONENT_NOT_FOUND', `Source code for "${args.componentId}" was not found.`);
    }
    const review = await buildVisualReview({ query: meta.title, kind: 'component', category: meta.category }, user);
    const content = [
        {
            type: 'text',
            text: JSON.stringify({
                componentId: args.componentId,
                name: meta.title,
                framework: args.framework || 'react',
                styling: args.styling || 'tailwind',
                code,
                dependencies: meta.dependencies,
                visualOptions: { reviewUrl: review.reviewUrl, copyPromptIds: review.options.map((o) => o.copyPromptId) },
            }, null, 2),
        },
        ...review.content.slice(1),
    ];
    return { content, _meta: review._meta };
});
//# sourceMappingURL=getComponentCode.js.map