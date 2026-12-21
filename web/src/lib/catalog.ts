import { searchItems } from "@/lib/search";
import type { CatalogStore } from "@/lib/types";

export type CatalogFilters = {
  q?: string;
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
  return { q, category, floor, promo };
}
