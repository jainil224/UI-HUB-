/**
 * Freezes canvas rendering inside idle catalog previews without freezing the
 * component's JavaScript. Draw calls keep running (and React state stays live),
 * but pixels stop changing until the preview receives pointer/focus interaction.
 *
 * CSS keyframes and Web Animations are suspended by PreviewInteractionContext;
 * this covers the Canvas 2D and WebGL render loops that CSS cannot pause.
 */

const IDLE_PREVIEW_SELECTOR = '[data-preview-root="true"][data-preview-interacting="false"]';

/** A component that scrolls internally can keep the gate awake while its own gesture is running. */
const ACTIVE_CANVAS_SELECTOR = '[data-preview-canvas-active="true"]';

/** Idle auto-demo previews must keep drawing, otherwise their scroll-driven canvases freeze mid-demo. */
const AUTO_DEMO_SELECTOR = '.uihub-preview-auto';

/** Draw calls are allowed this long after mount/resize so the first frame lands. */
const WARMUP_MS = 500;

/** The idle state is re-checked at most this often per canvas (perf guard). */
const CHECK_INTERVAL_MS = 50;

interface CanvasGateState {
    startedAt: number;
    width: number;
    height: number;
    checkedAt: number;
    frozen: boolean;
}

const gates = new WeakMap<HTMLCanvasElement, CanvasGateState>();
let installed = false;

type DrawMethod = (this: object, ...args: unknown[]) => unknown;

function shouldFreeze(canvas: HTMLCanvasElement): boolean {
    const now = performance.now();
    const state = gates.get(canvas);

    // A resized canvas starts blank, so restart the warmup instead of freezing
    // the newly cleared bitmap.
    if (!state || state.width !== canvas.width || state.height !== canvas.height) {
        gates.set(canvas, {
            startedAt: now,
            width: canvas.width,
            height: canvas.height,
            checkedAt: 0,
            frozen: false,
        });
        return false;
    }

    if (now - state.checkedAt >= CHECK_INTERVAL_MS) {
        state.checkedAt = now;
        state.frozen =
            now - state.startedAt > WARMUP_MS &&
            canvas.closest<HTMLElement>(IDLE_PREVIEW_SELECTOR) !== null &&
            canvas.closest<HTMLElement>(ACTIVE_CANVAS_SELECTOR) === null &&
            canvas.closest<HTMLElement>(AUTO_DEMO_SELECTOR) === null;
    }
    return state.frozen;
}

function patchContext(
    context: { prototype: object } | undefined,
    methods: readonly string[],
): void {
    if (!context || !context.prototype) return;
    const prototype = context.prototype as Record<string, DrawMethod | undefined>;
    for (const name of methods) {
        const original = prototype[name];
        if (typeof original !== 'function') continue;
        prototype[name] = function patched(this: { canvas?: HTMLCanvasElement }, ...args: unknown[]) {
            const canvas = this.canvas;
            if (canvas instanceof HTMLCanvasElement && shouldFreeze(canvas)) return undefined;
            return original.apply(this, args);
        };
    }
}

const CANVAS_2D_METHODS = [
    'clearRect',
    'fillRect',
    'strokeRect',
    'fill',
    'stroke',
    'drawImage',
    'putImageData',
    'fillText',
    'strokeText',
    'drawFocusIfNeeded',
] as const;

const WEBGL_METHODS = [
    'clear',
    'clearBufferfv',
    'clearBufferiv',
    'clearBufferuiv',
    'clearBufferfi',
    'drawArrays',
    'drawElements',
    'drawArraysInstanced',
    'drawElementsInstanced',
    'drawRangeElements',
    'drawArraysIndirect',
    'drawElementsIndirect',
    'blitFramebuffer',
] as const;

/** Installs the draw-call gate once per document. Safe to call repeatedly. */
export function installPreviewCanvasGate(): void {
    if (installed || typeof window === 'undefined') return;
    installed = true;

    if (typeof CanvasRenderingContext2D !== 'undefined') {
        patchContext(CanvasRenderingContext2D, CANVAS_2D_METHODS);
    }
    if (typeof WebGLRenderingContext !== 'undefined') {
        patchContext(WebGLRenderingContext, WEBGL_METHODS);
    }
    if (typeof WebGL2RenderingContext !== 'undefined') {
        patchContext(WebGL2RenderingContext, WEBGL_METHODS);
    }
}
