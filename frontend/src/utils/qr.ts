/**
 * Minimal, dependency-light QR encoder for the "scan to open" card.
 *
 * `qrcode` builds the module matrix synchronously (`create`), and this module
 * serialises it to a hand-written SVG so the render is deterministic, crisp at
 * any device pixel ratio, and unit-testable without a DOM or canvas.
 *
 * Scanner-safety rules are part of the contract, not styling choices:
 *   - a light quiet zone of at least 4 modules on every side
 *   - dark modules on a light panel (never brand colours on black)
 *   - integer module scaling with `shape-rendering="crispEdges"`
 */

import { create } from 'qrcode';

export interface QrSvgOptions {
    /** Rendered box size in CSS pixels. Defaults to 220. */
    size?: number;
    /** Quiet zone in modules. Spec minimum is 4. Defaults to 4. */
    quietZone?: number;
    /** Module colour. Defaults to near-black `#0B0C10`. */
    dark?: string;
    /** Panel colour. Defaults to `#FFFFFF`. */
    light?: string;
}

export interface QrSvg {
    /** Complete `<svg>` markup, safe to inline or encode as a data URL. */
    svg: string;
    /** Module count per side of the symbol (excluding the quiet zone). */
    modules: number;
    /** Rendered size in CSS pixels. */
    size: number;
    /** Quiet zone in modules. */
    quietZone: number;
}

const DEFAULT_SIZE = 220;
const DEFAULT_QUIET_ZONE = 4;
const DEFAULT_DARK = '#0B0C10';
const DEFAULT_LIGHT = '#FFFFFF';

function assertPositiveInt(value: number, name: string): number {
    if (!Number.isInteger(value) || value <= 0) {
        throw new Error(`QR ${name} must be a positive integer, received ${String(value)}`);
    }
    return value;
}

/**
 * Builds an SVG QR symbol for `text`.
 * Throws on empty payloads, invalid options, or content too large to encode.
 */
export function buildQrSvg(text: string, options: QrSvgOptions = {}): QrSvg {
    const payload = text.trim();
    if (!payload) {
        throw new Error('Cannot build a QR symbol from an empty payload');
    }

    const size = assertPositiveInt(options.size ?? DEFAULT_SIZE, 'size');
    const quietZone = assertPositiveInt(options.quietZone ?? DEFAULT_QUIET_ZONE, 'quiet zone');
    if (quietZone < 4) {
        throw new Error(`QR quiet zone must be at least 4 modules for reliable scanning, received ${quietZone}`);
    }
    const dark = options.dark ?? DEFAULT_DARK;
    const light = options.light ?? DEFAULT_LIGHT;

    const symbol = create(payload, { errorCorrectionLevel: 'M' });
    const modules = symbol.modules.size;
    const data = symbol.modules.data;
    const total = modules + quietZone * 2;

    const segments: string[] = [];
    for (let row = 0; row < modules; row += 1) {
        let runStart = -1;
        for (let col = 0; col <= modules; col += 1) {
            const isDark = col < modules && data[row * modules + col] === 1;
            if (isDark && runStart === -1) {
                runStart = col;
            } else if (!isDark && runStart !== -1) {
                const x = runStart + quietZone;
                const y = row + quietZone;
                segments.push(`M${x} ${y}h${col - runStart}v1h-${col - runStart}z`);
                runStart = -1;
            }
        }
    }

    const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" ` +
        `viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img">` +
        `<rect width="${total}" height="${total}" fill="${light}"/>` +
        `<path d="${segments.join('')}" fill="${dark}"/>` +
        `</svg>`;

    return { svg, modules, size, quietZone };
}

/** Encodes an SVG string as an `image/svg+xml` data URL for `<img src>`. */
export function toSvgDataUrl(svg: string): string {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}