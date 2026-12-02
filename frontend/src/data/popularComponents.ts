/**
 * The twelve components featured on the home page. Shared with the prerender
 * step so the static HTML links the same set the hydrated page shows. Keep the
 * order - it drives the "01..12" ranking labels.
 */
export const POPULAR_COMPONENT_IDS = [
    '3d-hero',
    'pixel-drift',
    'twin-galaxy-rings',
    'mesh-text-hover',
    'spider-crawler',
    'point-dna-helix',
    'liquid-glass',
    'perspective-carousel',
    'wave-background',
    'radial-glow-button',
    'spider-web',
    'lightfall',
] as const;