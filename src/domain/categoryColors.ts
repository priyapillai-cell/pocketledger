import type { Category } from './types';

export const CATEGORY_RED = '#C0504D';
export const CATEGORY_GREEN = '#5B8C5A';

/** Colour for the category at `position` (0-based) in its list: red, green, red, green… */
export function alternatingColor(position: number): string {
  return position % 2 === 0 ? CATEGORY_RED : CATEGORY_GREEN;
}

/**
 * Colours each category by its place in its own type's list, active ones first, so neighbours
 * always differ however categories are added, reordered or archived. Input order is kept.
 */
export function withAlternatingColors(categories: readonly Category[]): Category[] {
  const positions = new Map<string, number>();
  for (const archived of [false, true]) {
    const counters = new Map<Category['type'], number>();
    for (const c of categories) {
      if (c.isArchived !== archived) continue;
      const next = counters.get(c.type) ?? 0;
      positions.set(c.id, next);
      counters.set(c.type, next + 1);
    }
  }
  return categories.map((c) => ({ ...c, color: alternatingColor(positions.get(c.id) ?? 0) }));
}
