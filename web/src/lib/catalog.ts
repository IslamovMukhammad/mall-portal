import { searchItems } from "@/lib/search";
import type { Category, CatalogStore } from "@/lib/types";

/**
 * Categories grouped the way a shopper thinks about a visit (like a mall's own
 * "Shopping / Food" menu). Category slugs come from the database; a category
 * that is in no group lands in "Boshqa", so a new category never disappears.
 */
export type CategoryGroup = { slug: string; name: string; categories: string[] };

export const CATEGORY_GROUPS: CategoryGroup[] = [
  { slug: "kiyim", name: "Kiyim va poyabzal", categories: ["erkaklar-kiyimi", "ayollar-kiyimi", "bolalar", "poyabzal", "sport"] },
  { slug: "gozallik", name: "Go'zallik va aksessuarlar", categories: ["kosmetika", "aksessuarlar"] },
  { slug: "uy-texnika", name: "Uy va texnika", categories: ["elektronika", "uy-rozgor"] },
  { slug: "kafe", name: "Kafe va taomlar", categories: ["kafe"] },
];
export const OTHER_GROUP: CategoryGroup = { slug: "boshqa", name: "Boshqa", categories: [] };

export function groupOf(categorySlug: string): CategoryGroup {
  return CATEGORY_GROUPS.find((g) => g.categories.includes(categorySlug)) ?? OTHER_GROUP;
}

/** Groups in menu order with their categories (sorted by `sort`); empty groups are left out. */
export function groupCategories(categories: Category[]): { group: CategoryGroup; categories: Category[] }[] {
  const sorted = [...categories].sort((a, b) => a.sort - b.sort);
  return [...CATEGORY_GROUPS, OTHER_GROUP]
    .map((group) => ({ group, categories: sorted.filter((c) => groupOf(c.slug).slug === group.slug) }))
    .filter((g) => g.categories.length > 0);
}

export type CatalogFilters = {
  q?: string;
  group?: string; // category group slug
  category?: string; // category slug
  floor?: number; // floor level
  promo?: boolean; // only stores with an active promotion
};

/** Searchable words for a store: everything a shopper might type to find it. */
export function storeKeywords(s: CatalogStore): string[] {
  return [s.category.name_uz, s.category.slug, s.unit_code, ...s.product_types, ...s.aliases, s.origin ?? ""];
}

/** Apply the catalog filters, then rank by the search query. Pure: easy to test, shared with the bot. */
export function filterCatalog(
  stores: CatalogStore[],
  f: CatalogFilters,
  promoStoreIds: string[] = [],
): CatalogStore[] {
  const promoSet = new Set(promoStoreIds);
  const filtered = stores.filter(
    (s) =>
      (!f.group || groupOf(s.category.slug).slug === f.group) &&
      (!f.category || s.category.slug === f.category) &&
      (!f.floor || s.floor.level === f.floor) &&
      (!f.promo || promoSet.has(s.id)),
  );
  const withKeywords = filtered.map((s) => ({ ...s, keywords: storeKeywords(s) }));
  return searchItems(withKeywords, f.q ?? "");
}

/** Read filters from URL search params, ignoring anything malformed. */
export function parseFilters(sp: Record<string, string | string[] | undefined>): CatalogFilters {
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const q = one(sp.q)?.slice(0, 100);
  const category = one(sp.toifa)?.match(/^[a-z0-9-]{1,40}$/)?.[0];
  const floorNum = Number(one(sp.qavat));
  const floor = Number.isInteger(floorNum) && floorNum >= 1 && floorNum <= 20 ? floorNum : undefined;
  const promo = one(sp.aksiya) === "1";
  const groupSlug = one(sp.guruh);
  const group = [...CATEGORY_GROUPS, OTHER_GROUP].some((g) => g.slug === groupSlug) ? groupSlug : undefined;
  return { q, group, category, floor, promo };
}
