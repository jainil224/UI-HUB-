import { z } from 'zod';
import { createTool, mcpError } from './helpers.js';
import { getStylePresetById, buildRethemeGuide } from '../services/stylePresetService.js';
export const get_style_preset = createTool('get_style_preset', 'Get one style preset with full theme tokens and retheme guidance for changing a website color/theme safely.', z.object({ presetId: z.string().min(1).describe('Preset id from list_style_presets.') }), { requiresPremium: false }, async (args) => {
    const preset = getStylePresetById(args.presetId);
    if (!preset)
        return mcpError('NOT_FOUND', `Style preset "${args.presetId}" was not found. Call list_style_presets first.`);
    const guide = buildRethemeGuide({ mode: 'retheme', preset });
    return { preset, guide, usage: {
            cssVariables: Object.entries(preset.tokens).map(([k, v]) => `--uihub-${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}: ${v};`),
            tailwindHint: 'Map these tokens in tailwind.config (colors/radius/fontFamily/boxShadow) or use CSS variables.',
        } };
});
//# sourceMappingURL=getStylePreset.js.map