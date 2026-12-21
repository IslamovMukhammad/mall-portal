/** Small pure helpers for drawing the floor map. Tested in tests/mapview.test.ts. */

/**
 * Split a store name into at most two lines of `maxChars`, breaking between words.
 * Only a name that cannot fit in two lines gets an ellipsis.
 */
export function wrapLabel(name: string, maxChars: number): string[] {
  const words = name.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);

  const fitted = lines.slice(0, 2).map((l) => (l.length > maxChars ? `${l.slice(0, maxChars - 1)}…` : l));
  if (lines.length > 2) {
    const last = fitted[1];
    fitted[1] = last.length >= maxChars ? `${last.slice(0, maxChars - 1)}…` : `${last}…`;
  }
  return fitted;
}

/** How many stores of a category each floor has: drives the "1-qavat · 2" counts on the floor tabs. */
export function countByLevel(stores: { level: number; categorySlug: string }[], categorySlug: string): Record<number, number> {
  const counts: Record<number, number> = {};
  for (const s of stores) {
    if (s.categorySlug === categorySlug) counts[s.level] = (counts[s.level] ?? 0) + 1;
  }
  return counts;
}

/** The floor to show for a category: stay if it has matches, else the lowest floor that does. */
export function floorForCategory(current: number, counts: Record<number, number>): number {
  if (counts[current]) return current;
  const levels = Object.keys(counts).map(Number).sort((a, b) => a - b);
  return levels[0] ?? current;
}
