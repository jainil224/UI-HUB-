import { VISUAL_REVIEW_APP_HTML } from '../ui/visualReviewAppHtml.js';
export const VISUAL_REVIEW_RESOURCE_URI = 'ui://ui-hub/visual-review';
export const VISUAL_REVIEW_RESOURCE_NAME = 'UI HUB Visual Review';
export const VISUAL_REVIEW_MIME_TYPE = 'text/html;profile=mcp-app';
export const VISUAL_REVIEW_RESOURCE_DESCRIPTION = 'Interactive 3-option visual review app with auto-playing animated GIF previews, Copy Prompt IDs, and Copy Build Commands. Renders the result of get_visual_options via MCP Apps postMessage.';
export const VISUAL_REVIEW_UI_META = {
    ui: { resourceUri: VISUAL_REVIEW_RESOURCE_URI },
    'ui/resourceUri': VISUAL_REVIEW_RESOURCE_URI,
};
export function visualReviewResourcesList() {
    return {
        resources: [
            {
                uri: VISUAL_REVIEW_RESOURCE_URI,
                name: VISUAL_REVIEW_RESOURCE_NAME,
                description: VISUAL_REVIEW_RESOURCE_DESCRIPTION,
                mimeType: VISUAL_REVIEW_MIME_TYPE,
            },
        ],
    };
}
export function visualReviewResourceRead(uri) {
    const requested = typeof uri === 'string' ? uri.split('?')[0] : '';
    if (requested !== VISUAL_REVIEW_RESOURCE_URI)
        return null;
    return {
        contents: [
            {
                uri: VISUAL_REVIEW_RESOURCE_URI,
                mimeType: VISUAL_REVIEW_MIME_TYPE,
                text: VISUAL_REVIEW_APP_HTML,
            },
        ],
    };
}
//# sourceMappingURL=visualReviewAppResource.js.map