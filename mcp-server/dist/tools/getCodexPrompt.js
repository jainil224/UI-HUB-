import { z } from 'zod';
import { createTool, mcpError } from './helpers.js';
import { componentService } from '../services/componentService.js';
import { analyticsService } from '../services/analyticsService.js';
/**
 * Codex is a Pro-gated, generated-only prompt system. Its contract is produced at
 * sync time by the canonical frontend builder, so this tool serves the exact
 * same text the website shows while enforcing the same Pro entitlement.
 */
export const get_codex_prompt = createTool('get_codex_prompt', 'Return the agentic Codex build contract for a UI HUB component, generated from its verbatim source. Requires a UI HUB Pro subscription.', z.object({
    componentId: z.string().min(1).describe('The unique ID of the component'),
}), { requiresPremium: true }, async (args, user) => {
    const meta = componentService.getComponentMeta(args.componentId);
    if (!meta) {
        return mcpError('COMPONENT_NOT_FOUND', `The requested UI HUB component "${args.componentId}" was not found.`);
    }
    const prompt = componentService.getCodexPrompt(args.componentId);
    await analyticsService.track({
        event: 'ai_prompt_fetch',
        userId: user.userId,
        apiKeyId: user.keyId,
        tier: user.tier,
        keyPrefix: user.keyPrefix,
        componentId: args.componentId,
        tool: 'get_codex_prompt',
        timestamp: Date.now(),
        success: !!prompt,
    });
    if (!prompt) {
        return mcpError('PROMPT_NOT_FOUND', `No generated Codex build contract is available for "${args.componentId}". Try get_component_code for its source instead.`);
    }
    return {
        componentId: args.componentId,
        name: meta.title,
        system: 'codex',
        prompt,
        availableSystems: ['codex'],
    };
});
//# sourceMappingURL=getCodexPrompt.js.map