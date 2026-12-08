/**
 * Category relationship map used by both the runtime related-components block
 * and the prerendered SEO seed. Keeping it in a dependency-free module means
 * the build-time bundler can import it without pulling in React components.
 *
 * Every value is a real category slug that already exists in `CATEGORY_SEO`.
 */
export const RELATED_CATEGORIES: Record<string, string[]> = {
    text: ['text-scroll', 'effect'],
    'text-scroll': ['text', 'scroll'],
    effect: ['interactive-background', 'image-interaction'],
    background: ['interactive-background', 'particles-background'],
    'interactive-background': ['particles-background', 'background'],
    'particles-background': ['interactive-background', '3d'],
    '3d': ['space', 'particles-background'],
    space: ['3d', 'background'],
    cursor: ['effect', 'image-interaction'],
    scroll: ['text-scroll', 'effect'],
    'image-interaction': ['effect', 'scroll'],
    button: ['effect', 'navbar'],
    navbar: ['footer', 'button', 'navigation'],
    footer: ['navbar', 'button'],
    navigation: ['navbar', 'footer'],
    loader: ['effect', 'background'],
    form: ['button', 'effect'],
};

export interface CategoryLinked {
    id: string;
    category: string;
}

const MAX_RELATED = 5;

/**
 * Picks up to `MAX_RELATED` neighbours: same-category siblings first, then
 * components from the thematic neighbour categories, then a catalogue-wide
 * fill so sparse categories still produce a full set of real links.
 */
export function pickRelated<T extends CategoryLinked>(
    item: T,
    pool: readonly T[],
    sameCategoryCount = 3,
    relatedCategoryCount = 2,
): T[] {
    const limit = Math.min(
        MAX_RELATED,
        Math.max(0, sameCategoryCount) + Math.max(0, relatedCategoryCount),
    );
    if (limit === 0) return [];

    const seen = new Set<string>([item.id]);
    const picks: T[] = [];

    const add = (candidate: T) => {
        if (picks.length >= limit) return;
        if (candidate.category === 'custom') return;
        if (seen.has(candidate.id)) return;
        seen.add(candidate.id);
        picks.push(candidate);
    };

    const sameCategoryLimit = Math.min(limit, Math.max(0, sameCategoryCount));
    for (const other of pool) {
        if (picks.length >= sameCategoryLimit) break;
        if (other.category === item.category) add(other);
    }

    for (const category of RELATED_CATEGORIES[item.category] ?? []) {
        if (picks.length >= limit) break;
        if (category === item.category) continue;
        for (const other of pool) {
            if (picks.length >= limit) break;
            if (other.category === category) add(other);
        }
    }

    // Guarantee a full set for sparse categories, still using real entries.
    if (picks.length < limit) {
        for (const other of pool) {
            if (picks.length >= limit) break;
            add(other);
        }
    }

    return picks;
}