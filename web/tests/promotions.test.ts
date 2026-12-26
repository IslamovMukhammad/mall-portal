import { describe, expect, it } from "vitest";
import { activePromotions, formatDateUz, isActive, promoPicture, untilLabel, type Promotion } from "@/lib/promotions";

const now = new Date("2026-12-21T12:00:00Z");
const promo = (id: string, starts: string, ends: string, published = true): Promotion => ({
  id, store_id: null, title_uz: id, description_uz: null, conditions_uz: null, image_url: null,
  starts_at: starts, ends_at: ends, is_published: published,
});

const running = promo("running", "2026-12-20T00:00:00Z", "2026-12-31T00:00:00Z");
const endsSooner = promo("ends-sooner", "2026-12-01T00:00:00Z", "2026-12-25T00:00:00Z");
const ended = promo("ended", "2026-11-01T00:00:00Z", "2026-12-21T11:59:59Z");
const notStarted = promo("not-started", "2026-12-26T00:00:00Z", "2027-01-10T00:00:00Z");
const draft = promo("draft", "2026-12-20T00:00:00Z", "2026-12-31T00:00:00Z", false);

describe("isActive (TZ: expired promotions are not shown)", () => {
  it("shows a running, published promotion", () => {
    expect(isActive(running, now)).toBe(true);
  });
  it("hides a promotion that has ended, even by one second", () => {
    expect(isActive(ended, now)).toBe(false);
  });
  it("hides a promotion that has not started yet", () => {
    expect(isActive(notStarted, now)).toBe(false);
  });
  it("hides an unpublished draft", () => {
    expect(isActive(draft, now)).toBe(false);
  });
  it("treats the end moment as already ended", () => {
    expect(isActive(promo("edge", "2026-12-01T00:00:00Z", now.toISOString()), now)).toBe(false);
  });
});

describe("activePromotions", () => {
  it("keeps only running ones, soonest ending first", () => {
    expect(activePromotions([running, ended, notStarted, draft, endsSooner], now).map((p) => p.id)).toEqual([
      "ends-sooner",
      "running",
    ]);
  });
});

describe("dates in Tashkent time", () => {
  it("formats a date in Uzbek", () => {
    expect(formatDateUz("2026-12-31T10:00:00Z")).toBe("31-dekabr");
  });
  it("uses Tashkent time (UTC+5), not UTC", () => {
    // 20:00 UTC on 31 Dec is already 1 January in Tashkent.
    expect(formatDateUz("2026-12-31T20:00:00Z")).toBe("1-yanvar");
  });
  it("builds the 'until' label", () => {
    expect(untilLabel({ ends_at: "2027-01-05T10:00:00Z" })).toBe("5-yanvargacha");
  });
});

describe("promoPicture", () => {
  it("prefers the banner, then the store's photo, then the mall's atrium", () => {
    expect(promoPicture({ image_url: "/b.jpg" }, { photos: ["/s.jpg"] })).toBe("/b.jpg");
    expect(promoPicture({ image_url: null }, { photos: ["/s.jpg"] })).toBe("/s.jpg");
    expect(promoPicture({ image_url: null }, { photos: [] })).toBeUndefined(); // a store without photos stays text only
    expect(promoPicture({ image_url: null }, null)).toBe("/images/atrium.jpg");
  });
});
