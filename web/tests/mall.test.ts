import { describe, expect, it } from "vitest";
import { FLOOR_PLANS } from "@/lib/floorplan";
import { FACTS, PARKING, areaM2, formatSum, parkingPrice } from "@/lib/mall";

describe("mall facts come from the floor plan", () => {
  it("counts floors and units from the plan", () => {
    expect(FACTS.floors).toBe(3);
    expect(FACTS.units).toBe(30);
  });
  it("leasable area is the sum of every unit's area", () => {
    const sum = FLOOR_PLANS.flatMap((p) => p.units).reduce((a, u) => a + areaM2(u), 0);
    expect(FACTS.leasableM2).toBe(sum);
    expect(FACTS.unitAreaMin).toBeGreaterThan(200);
    expect(FACTS.unitAreaMax).toBeLessThan(400);
  });
  it("uses 0.1 m per map unit", () => {
    expect(areaM2({ w: 200, h: 160 })).toBe(320);
  });
  it("parking zones add up to the total", () => {
    expect(PARKING.zones.reduce((a, z) => a + z.spaces, 0)).toBe(PARKING.spaces);
  });
});

describe("parkingPrice", () => {
  it("weekday: first 2 hours free", () => {
    expect(parkingPrice(0.5, false)).toBe(0);
    expect(parkingPrice(2, false)).toBe(0);
  });
  it("weekday: the 3rd hour costs 10 000, each next hour 5 000 more", () => {
    expect(parkingPrice(3, false)).toBe(10_000);
    expect(parkingPrice(4, false)).toBe(15_000);
    expect(parkingPrice(6, false)).toBe(25_000);
  });
  it("rounds a started hour up", () => {
    expect(parkingPrice(2.1, false)).toBe(10_000);
  });
  it("weekend: first 3 hours free", () => {
    expect(parkingPrice(3, true)).toBe(0);
    expect(parkingPrice(4, true)).toBe(10_000);
  });
  it("formats prices", () => {
    expect(formatSum(0)).toBe("Bepul");
    expect(formatSum(15000)).toBe("15 000 so'm");
  });
});
