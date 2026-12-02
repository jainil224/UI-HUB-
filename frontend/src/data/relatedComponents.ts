import { componentList, type ComponentItem } from './componentData';
import { pickRelated } from './categoryRelations';

/**
 * Related component picks for a detail page: three same-category siblings plus
 * two from a thematic neighbour category. `custom` (community) entries are
 * skipped because they have no indexable detail route of their own.
 */
export function getRelatedComponents(
    item: ComponentItem,
    sameCategoryCount = 3,
    relatedCategoryCount = 2,
): ComponentItem[] {
    return pickRelated(item, componentList, sameCategoryCount, relatedCategoryCount);
}