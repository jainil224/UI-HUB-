import { z } from 'zod';
import { createTool, mcpError } from './helpers.js';
import { getVisualSelection, findOptionInRecord, extractSelectionId } from '../services/selectionIdService.js';
import { signTemplateSelection, candidateKey } from '../services/templateSelectionToken.js';
import { readThumbBuffer } from '../services/templateSelectionService.js';
import { get_component_bundle } from './getComponentBundle.js';
import { get_template_bundle } from './getTemplateBundle.js';
import { get_build_section_pack } from './getBuildSectionPack.js';
import type { McpContentBlock, McpRequestContext } from '../types/index.js';

export const resolve_uihub_selection = createTool(
  'resolve_uihub_selection',
  'Resolve a short UI HUB visual option ID (UH-XXXX-XXXX) copied from get_visual_options or the /mcp/review page, then return the EXACT verbatim source bundle, dependencies, SHA-256, related components, and build instructions for the selected option. Call this whenever the user pastes a UH-XXXX-XXXX ID or says "Build" on a visual option.',
  z.object({
    selectionId: z.string().optional().describe('Short Copy Prompt ID such as "UH-7K4Q-2M9X" from get_visual_options.'),
    text: z.string().optional().describe('Raw user chat text containing a UH-XXXX-XXXX ID; the ID is extracted automatically.'),
    mode: z.enum(['exact', 'adapt', 'retheme']).optional().default('exact').describe('exact = reproduce source verbatim (default).'),
  }),
  { requiresPremium: false },
  async (args, user) => {
    const id = extractSelectionId(args.selectionId) || extractSelectionId(args.text);
    if (!id) {
      return mcpError('SELECTION_ID_MISSING', 'No UI HUB option ID found. Provide a UH-XXXX-XXXX Copy Prompt ID from get_visual_options.');
    }
    const record = await getVisualSelection(id);
    if (!record) {
      return mcpError('SELECTION_NOT_FOUND', `Selection "${id}" was not found or expired (IDs are valid for 24 hours). Call get_visual_options to show fresh options.`);
    }
    const option = findOptionInRecord(record, id);
    if (!option) {
      return mcpError('SELECT_OPTION', `"${id}" is a review ID. Choose one of its 3 Copy Prompt IDs: ${record.options.map((o) => o.copyPromptId).join(', ')}.`);
    }
    if (record.expiresAt <= Date.now()) {
      return mcpError('SELECTION_EXPIRED', `Selection "${id}" expired. Call get_visual_options to show fresh options.`);
    }

    const selectionToken = signTemplateSelection({
      section: 'uihub',
      candidateIds: record.options.map((o) => candidateKey(o.section as 'components' | 'templates' | 'build-with-uihub', o.id)),
      tier: user.tier,
      uid: user.userId,
      query: record.query || undefined,
    }, 15 * 60 * 1000);

    const ctx = { user } as McpRequestContext;
    let result: any;
    if (option.kind === 'component') {
      result = await get_component_bundle.handler(
        { componentId: option.id, selectionToken, mode: args.mode || 'exact' }, ctx
      );
    } else if (option.kind === 'template') {
      result = await get_template_bundle.handler(
        { id: option.id, section: 'templates', selectionToken, mode: args.mode || 'exact' }, ctx
      );
    } else {
      result = await get_build_section_pack.handler(
        { slug: option.id, selectionToken, mode: args.mode || 'exact' }, ctx
      );
    }

    const isError = !!(result && (result as any).isError);
    const header: McpContentBlock[] = [{
      type: 'text',
      text: JSON.stringify({
        resolvedSelectionId: option.copyPromptId,
        reviewId: record.reviewId,
        selectedOption: {
          rank: option.rank,
          name: option.name,
          kind: option.kind,
          id: option.id,
          category: option.category,
          previewImageUrl: option.previewImageUrl,
          videoUrl: option.videoUrl,
          pageUrl: option.pageUrl,
        },
        instruction: 'BUILD MODE: Use the exact source returned below. Reproduce it verbatim unless the user explicitly asked to adapt it. Do not rename exports, props, classes, or omit lines.',
      }, null, 2),
    }];
    const img = readThumbBuffer(option.kind === 'component' ? option.id : option.id);
    if (img) header.push({ type: 'image', data: img.buf.toString('base64'), mimeType: img.mimeType });

    return {
      ...(result as any),
      content: [...header, ...(((result as any)?.content || []) as McpContentBlock[])],
      isError,
    };
  }
);
