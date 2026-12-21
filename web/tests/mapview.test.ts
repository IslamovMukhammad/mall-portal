import { describe, expect, it } from "vitest";
import { countByLevel, floorForCategory, wrapLabel } from "@/lib/mapview";

describe("wrapLabel", () => {
  it("keeps a short name on one line", () => {
    expect(wrapLabel("Nord Sport", 14)).toEqual(["Nord Sport"]);
  });
  it("breaks a long name between words instead of cutting it", () => {
    expect(wrapLabel("O'yinchoqlar Dunyosi", 14)).toEqual(["O'yinchoqlar", "Dunyosi"]);
  });
  it("adds an ellipsis only when two lines are not enough", () => {
    expect(wrapLabel("Very Long Store Name Here", 9)).toEqual(["Very Long", "Store…"]);
  });
  it("shortens a single word that is longer than a line", () => {
    expect(wrapLabel("Supercalifragilistic", 10)).toEqual(["Supercali…"]);
  });
});

describe("category counts and floor choice", () => {
  const stores = [
    { level: 1, categorySlug: "poyabzal" },
    { level: 1, categorySlug: "poyabzal" },
    { level: 3, categorySlug: "sport" },
    { level: 2, categorySlug: "ayollar-kiyimi" },
  ];
  it("counts stores of a category per floor", () => {
    expect(countByLevel(stores, "poyabzal")).toEqual({ 1: 2 });
    expect(countByLevel(stores, "kafe")).toEqual({});
  });
  it("stays on the current floor when it has matches, else jumps to the first floor that has", () => {
    expect(floorForCategory(1, { 1: 2 })).toBe(1);
    expect(floorForCategory(1, { 3: 1 })).toBe(3);
    expect(floorForCategory(2, {})).toBe(2);
  });
});
