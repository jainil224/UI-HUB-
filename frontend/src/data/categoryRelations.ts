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
    button: ['effect', 'form'],
    navbar: ['footer', 'button'],
    footer: ['navbar', 'button'],
    loader: ['effect', 'background'],
    form: ['button', 'effect'],
};

export interface CategoryLinked {
    id: string;
    category: string;
    title?: string;
    description?: string;
}

const MAX_RELATED = 5;

/** Filler words that say nothing about a component's vibe. */
const STOP_WORDS = new Set([
    'with',
    'that',
    'this',
    'from',
    'into',
    'your',
    'their',
    'when',
    'then',
    'than',
    'have',
    'will',
    'each',
    'over',
    'onto',
    'also',
    'more',
    'most',
    'very',
    'just',
    'full',
    'made',
    'using',
    'based',
    'build',
    'built',
    'create',
    'source',
    'preview',
    'component',
    'components',
    'layout',
    'supports',
    'support',
]);

function keywords(text: string | undefined): Set<string> {
    const words: string[] = (text ?? '').toLowerCase().match(/[a-z0-9]+/g) ?? [];
    return new Set(words.filter((word) => word.length >= 4 && !STOP_WORDS.has(word)));
}

function sharedKeywordCount(a: Set<string>, b: Set<string>): number {
    let shared = 0;
    for (const word of b) {
        if (a.has(word)) shared += 1;
    }
    return shared;
}

/**
 * Picks up to `MAX_RELATED` neighbours, ranked by how close their vibe is.
 *
 * Score = category distance (same category > thematic neighbour > rest) plus a
 * bonus for wording the two entries share in their title/description. A quota
 * of same-category siblings is filled first, then thematic neighbours, then the
 * best remaining candidates, so sparse categories still produce a full set.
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

    const neighbours = new Set(RELATED_CATEGORIES[item.category] ?? []);
    const itemKeywords = keywords(`${item.title ?? ''} ${item.description ?? ''}`);

    const ranked = pool
        .filter((candidate) => candidate.id !== item.id && candidate.category !== 'custom')
        .map((candidate, order) => {
            const candidateKeywords = keywords(`${candidate.title ?? ''} ${candidate.description ?? ''}`);
            const affinity = candidate.category === item.category ? 100 : neighbours.has(candidate.category) ? 35 : 0;
            const wording = Math.min(sharedKeywordCount(itemKeywords, candidateKeywords), 4) * 6;
            return { candidate, order, score: affinity + wording };
        })
        // Stable: equal scores keep catalogue order so results never shuffle.
        .sort((a, b) => b.score - a.score || a.order - b.order);

    const picks: T[] = [];
    const seen = new Set<string>([item.id]);

    const add = (candidate: T) => {
        if (picks.length >= limit) return;
        if (seen.has(candidate.id)) return;
        seen.add(candidate.id);
        picks.push(candidate);
    };

    const sameCategoryLimit = Math.min(limit, Math.max(0, sameCategoryCount));
    for (const entry of ranked) {
        if (picks.length >= sameCategoryLimit) break;
        if (entry.candidate.category === item.category) add(entry.candidate);
    }

    const neighbourLimit = Math.min(limit, sameCategoryLimit + Math.max(0, relatedCategoryCount));
    for (const entry of ranked) {
        if (picks.length >= neighbourLimit) break;
        if (entry.candidate.category === item.category) continue;
        if (!neighbours.has(entry.candidate.category)) continue;
        add(entry.candidate);
    }

    // Guarantee a full set for sparse categories, still using real entries.
    for (const entry of ranked) {
        if (picks.length >= limit) break;
        add(entry.candidate);
    }

    return picks;
}