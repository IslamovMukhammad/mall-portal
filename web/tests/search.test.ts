import { describe, expect, it } from "vitest";
import { normalize, searchItems } from "@/lib/search";

describe("normalize", () => {
  it("lowercases and trims", () => {
    expect(normalize("  NIKE  ")).toBe("nike");
  });

  it("treats every Uzbek apostrophe the same and lets people skip it", () => {
    const forms = ["O'yinchoqlar", "Oʻyinchoqlar", "O‘yinchoqlar", "O`yinchoqlar", "Oyinchoqlar"];
    for (const f of forms) expect(normalize(f)).toBe("oyinchoqlar");
  });

  it("transliterates Uzbek and Russian Cyrillic to Latin", () => {
    expect(normalize("Пойабзал")).toBe("poyabzal");
    expect(normalize("Ўйинчоқлар")).toBe("oyinchoqlar");
    expect(normalize("Ғишт")).toBe("gisht");
    expect(normalize("Ҳамён")).toBe("hamyon");
    expect(normalize("найк")).toBe("nayk");
  });

  it("understands the 2026 Latin reform letters", () => {
    expect(normalize("Ōyinchoq")).toBe("oyinchoq");
    expect(normalize("Şim")).toBe("shim");
  });

  it("turns punctuation into single spaces", () => {
    expect(normalize("H&M — kiyim!")).toBe("h m kiyim");
  });
});

describe("searchItems", () => {
  const stores = [
    { name: "Nike", keywords: ["Poyabzal", "Sport kiyim", "найк"] },
    { name: "Nika Kids", keywords: ["Bolalar kiyimi"] },
    { name: "Lady Shoes", keywords: ["Poyabzal", "Ayollar"] },
    { name: "O'yinchoqlar dunyosi", keywords: ["Bolalar"] },
  ];

  it("finds by name and ranks the exact name first", () => {
    expect(searchItems(stores, "nike").map((s) => s.name)).toEqual(["Nike"]);
  });

  it("finds by category keyword", () => {
    expect(searchItems(stores, "poyabzal").map((s) => s.name)).toEqual(["Lady Shoes", "Nike"]);
  });

  it("finds a store by a Cyrillic alias", () => {
    expect(searchItems(stores, "Найк").map((s) => s.name)).toEqual(["Nike"]);
  });

  it("matches a Cyrillic query against a Latin name", () => {
    expect(searchItems(stores, "ўйинчоқ").map((s) => s.name)).toEqual(["O'yinchoqlar dunyosi"]);
  });

  it("requires every query word to match", () => {
    expect(searchItems(stores, "nika kids").map((s) => s.name)).toEqual(["Nika Kids"]);
    expect(searchItems(stores, "nike kids")).toEqual([]);
  });

  it("returns everything for an empty query", () => {
    expect(searchItems(stores, "   ")).toHaveLength(4);
  });

  it("returns nothing when nothing matches (a 'search_zero' event)", () => {
    expect(searchItems(stores, "elektronika")).toEqual([]);
  });
});
