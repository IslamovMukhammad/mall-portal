import { describe, expect, it } from "vitest";
import { CATEGORY_GROUPS, filterCatalog, groupCategories, groupOf, parseFilters } from "@/lib/catalog";
import type { CatalogStore } from "@/lib/types";

const cat = (slug: string, name_uz: string) => ({ id: 1, slug, name_uz, icon: null, sort: 0 });
const floor = (level: number) => ({ id: level, level, name_uz: `${level}-qavat` });
function store(id: string, name: string, c: ReturnType<typeof cat>, level: number, extra: Partial<CatalogStore> = {}): CatalogStore {
  return {
    id, slug: id, name, category_id: c.id, floor_id: level, unit_code: `${level}-0${id.length}`,
    short_description_uz: null, description_uz: null, product_types: [], origin: null, aliases: [],
    logo_url: null, photos: [], phone: null, telegram: null, instagram: null, hours: null,
    is_temporarily_closed: false, category: c, floor: floor(level), ...extra,
  };
}

const shoes = cat("poyabzal", "Poyabzal");
const sport = cat("sport", "Sport");
const stores = [
  store("qadam", "Qadam Shoes", shoes, 1, { product_types: ["Etik"] }),
  store("nord", "Nord Sport", sport, 3, { aliases: ["Норд спорт"], product_types: ["Krossovka"] }),
  store("step", "Step Line", shoes, 1, { product_types: ["Krossovka"] }),
];

describe("filterCatalog", () => {
  it("filters by category and floor", () => {
    expect(filterCatalog(stores, { category: "poyabzal" }).map((s) => s.id)).toEqual(["qadam", "step"]);
    expect(filterCatalog(stores, { floor: 3 }).map((s) => s.id)).toEqual(["nord"]);
  });

  it("searches names, product types and Cyrillic aliases", () => {
    expect(filterCatalog(stores, { q: "krossovka" }).map((s) => s.id)).toEqual(["nord", "step"]);
    expect(filterCatalog(stores, { q: "норд" }).map((s) => s.id)).toEqual(["nord"]);
  });

  it("combines search with filters", () => {
    expect(filterCatalog(stores, { q: "krossovka", floor: 1 }).map((s) => s.id)).toEqual(["step"]);
  });

  it("keeps only stores with an active promotion when asked", () => {
    expect(filterCatalog(stores, { promo: true }, ["nord"]).map((s) => s.id)).toEqual(["nord"]);
  });
});

describe("parseFilters", () => {
  it("reads valid params", () => {
    expect(parseFilters({ q: "nord", toifa: "sport", qavat: "3", aksiya: "1" })).toEqual({
      q: "nord", category: "sport", floor: 3, promo: true,
    });
  });

  it("ignores malformed params instead of failing", () => {
    expect(parseFilters({ toifa: "<script>", qavat: "abc" })).toEqual({
      q: undefined, category: undefined, floor: undefined, promo: false,
    });
  });
});

describe("category groups", () => {
  // The ten categories in supabase/seed.sql: each must sit in a named group, or it falls into "Boshqa".
  const seed = ["erkaklar-kiyimi", "ayollar-kiyimi", "bolalar", "poyabzal", "kosmetika", "aksessuarlar", "sport", "elektronika", "uy-rozgor", "kafe"];

  it("puts every seeded category in exactly one named group", () => {
    for (const slug of seed) {
      expect(CATEGORY_GROUPS.filter((g) => g.categories.includes(slug))).toHaveLength(1);
    }
  });

  it("sends an unknown category to Boshqa instead of hiding it", () => {
    expect(groupOf("yangi-toifa").slug).toBe("boshqa");
    const groups = groupCategories([cat("yangi-toifa", "Yangi"), { ...shoes, sort: 2 }]);
    expect(groups.map((g) => g.group.slug)).toEqual(["kiyim", "boshqa"]);
  });

  it("filters by group and reads ?guruh= safely", () => {
    expect(filterCatalog(stores, { group: "kiyim" })).toHaveLength(3);
    expect(filterCatalog(stores, { group: "kafe" })).toHaveLength(0);
    expect(parseFilters({ guruh: "kafe" }).group).toBe("kafe");
    expect(parseFilters({ guruh: "<script>" }).group).toBeUndefined();
  });
});
