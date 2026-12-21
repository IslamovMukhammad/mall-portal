import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ATRIUM, FLOOR_PLANS, OUTLINE, findUnit, type Rect } from "@/lib/floorplan";

// The demo stores live in seed.sql: (slug, name, category_id, floor_id, unit_code, ...)
const seed = readFileSync(new URL("../supabase/seed.sql", import.meta.url), "utf8");
const seedStores = [...seed.matchAll(/^\s+\('([a-z0-9-]+)', '(?:[^']|'')+', \d+, (\d+), '(\d+-\d+)'/gm)].map(
  ([, slug, floor, unit]) => ({ slug, floor: Number(floor), unit }),
);

const overlaps = (a: Rect, b: Rect) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const inside = (a: Rect, b: Rect) => a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h;

describe("floor plans", () => {
  it("reads all 30 demo stores from seed.sql", () => {
    expect(seedStores).toHaveLength(30);
  });

  // TZ acceptance: "noto'g'ri do'konni ko'rsatmaslik" — every store must point to its own zone on its own floor.
  it("has a zone for every store, on the store's own floor", () => {
    for (const s of seedStores) {
      const found = findUnit(s.unit);
      expect(found, `no zone for ${s.slug} (${s.unit})`).toBeDefined();
      expect(found!.plan.level, `${s.slug} is on the wrong floor`).toBe(s.floor);
    }
  });

  it("uses each unit code once", () => {
    const codes = FLOOR_PLANS.flatMap((p) => p.units.map((u) => u.code));
    expect(new Set(codes).size).toBe(codes.length);
  });

  it("keeps services apart from shops, the atrium and each other", () => {
    for (const plan of FLOOR_PLANS) {
      const solid = plan.amenities.filter((a) => a.kind !== "entrance");
      for (const [i, a] of solid.entries()) {
        expect(inside(a, OUTLINE), `${a.label} leaves the building`).toBe(true);
        for (const u of plan.units) expect(overlaps(a, u), `${a.label} covers ${u.code}`).toBe(false);
        if (a.kind !== "escalator") expect(overlaps(a, ATRIUM), `${a.label} covers the atrium`).toBe(false);
        for (const b of solid.slice(i + 1)) expect(overlaps(a, b), `${a.label} overlaps ${b.label}`).toBe(false);
      }
    }
  });

  it("keeps zones inside the building and apart from each other and the atrium", () => {
    for (const plan of FLOOR_PLANS) {
      for (const [i, u] of plan.units.entries()) {
        expect(inside(u, OUTLINE), `${u.code} leaves the building`).toBe(true);
        expect(overlaps(u, ATRIUM), `${u.code} covers the atrium`).toBe(false);
        for (const other of plan.units.slice(i + 1)) {
          expect(overlaps(u, other), `${u.code} overlaps ${other.code}`).toBe(false);
        }
      }
    }
  });
});
