import { describe, expect, it } from "vitest";
import { ATRIUM, FLOOR_PLANS, OUTLINE } from "@/lib/floorplan";
import { ACCESS_POINTS, chance, simulator, snapshotAt } from "@/lib/wifi/simulator";

const tashkent = (day: string, time: string) => new Date(`${day}T${time}:00+05:00`);
const total = (at: Date) => snapshotAt(at).reduce((n, a) => n + a.clients, 0);
const days = Array.from({ length: 60 }, (_, i) => new Date(Date.UTC(2026, 9, 1 + i)).toISOString().slice(0, 10));

describe("simulated Wi-Fi", () => {
  it("gives the same picture for the same moment", () => {
    const at = tashkent("2026-12-26", "18:37");
    expect(snapshotAt(at)).toEqual(snapshotAt(new Date(at)));
    expect(chance("a")).toBe(chance("a"));
    const many = Array.from({ length: 5000 }, (_, i) => chance(`AP-${i}`));
    expect(many.every((x) => x >= 0 && x < 1)).toBe(true);
    expect(many.reduce((a, b) => a + b) / many.length).toBeCloseTo(0.5, 1);
  });

  it("is empty at night, fullest in the evening and busier at weekends", () => {
    expect(total(tashkent("2026-12-26", "03:00"))).toBe(0);
    for (const d of days.slice(0, 14)) expect(total(tashkent(d, "19:00"))).toBeGreaterThan(total(tashkent(d, "11:00")));
    const mean = (weekend: boolean) => {
      const list = days.filter((d) => [0, 6].includes(new Date(`${d}T00:00Z`).getUTCDay()) === weekend).map((d) => total(tashkent(d, "18:00")));
      return list.reduce((a, b) => a + b) / list.length;
    };
    expect(mean(true)).toBeGreaterThan(mean(false) * 1.15);
  });

  it("never holds more people than an access point can, and shows none on a broken one", () => {
    for (const d of days) for (const t of ["12:00", "19:05", "19:35"]) for (const a of snapshotAt(tashkent(d, t))) {
      expect(a.clients).toBeLessThanOrEqual(a.capacity);
      if (a.state === "down") expect(a.clients).toBe(0);
    }
  });

  it("has outages sometimes, and the journal agrees with the map", async () => {
    const now = tashkent("2026-12-26", "21:59");
    const list = await simulator.incidents(now, 60);
    expect(list.length).toBeGreaterThan(20);
    expect(list.length).toBeLessThan(120);
    for (const i of list) {
      const middle = new Date((Date.parse(i.from) + Date.parse(i.to)) / 2);
      expect(snapshotAt(middle).find((a) => a.id === i.apId)!.state).toBe("down");
      expect(Date.parse(i.to)).toBeLessThanOrEqual(now.getTime());
    }
    expect(list.map((i) => i.from)).toEqual([...list.map((i) => i.from)].sort().reverse());
  });

  it("does not know the future", async () => {
    const h = await simulator.hourly("2026-12-26", tashkent("2026-12-26", "15:30"));
    expect(h.slice(0, 16).every((x) => x !== null)).toBe(true);
    expect(h.slice(16).every((x) => x === null)).toBe(true);
  });

  it("hangs every access point in a corridor, not inside a shop", () => {
    for (const a of ACCESS_POINTS) {
      const plan = FLOOR_PLANS.find((p) => p.level === a.level)!;
      const inside = (r: { x: number; y: number; w: number; h: number }) => a.x > r.x && a.x < r.x + r.w && a.y > r.y && a.y < r.y + r.h;
      expect(inside(OUTLINE)).toBe(true);
      expect(plan.units.some(inside)).toBe(false);
      expect(inside(ATRIUM)).toBe(false); // the atrium is an open void
    }
    expect(new Set(ACCESS_POINTS.map((a) => a.id)).size).toBe(15);
  });
});
