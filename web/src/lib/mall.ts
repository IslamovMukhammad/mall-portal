/**
 * Infinity Mall facts (demo) — one source of truth for the about, parking, leasing
 * and contacts pages, the footer and the bot. Areas are computed from the floor
 * plan (docs/decisions.md 2026-12-21, "facts are computed from the floor-plan geometry").
 */
import { FLOOR_PLANS, OUTLINE, type Rect } from "@/lib/floorplan";

/** 1 unit of the floor-plan viewBox = 0.1 m. */
export const MAP_SCALE_M = 0.1;

export function areaM2(r: Pick<Rect, "w" | "h">): number {
  return Math.round(r.w * MAP_SCALE_M * r.h * MAP_SCALE_M);
}

const unitAreas = FLOOR_PLANS.flatMap((p) => p.units.map((u) => areaM2(u)));

export const FACTS = {
  openedYear: 2026,
  floors: FLOOR_PLANS.length,
  units: unitAreas.length,
  unitAreaMin: Math.min(...unitAreas),
  unitAreaMax: Math.max(...unitAreas),
  /** Gross leasable area: the sum of all shop units. */
  leasableM2: unitAreas.reduce((a, b) => a + b, 0),
  /** Retail floors only (footprint × floors). */
  retailFloorsM2: areaM2(OUTLINE) * FLOOR_PLANS.length,
} as const;

export const PARKING = {
  levels: 2,
  spaces: 600,
  accessible: 24,
  family: 20,
  evChargers: 12,
  hours: "08:00–24:00",
  zones: [
    { id: "A", name: "Lojuvard", colour: "var(--color-floor-1)", spaces: 220, note: "Lift va 1-qavat kirishiga eng yaqin" },
    { id: "B", name: "Za'faron", colour: "var(--color-floor-2)", spaces: 200, note: "Oilaviy va nogironlar uchun o'rinlar" },
    { id: "C", name: "Anor", colour: "var(--color-floor-3)", spaces: 180, note: "Elektromobil quvvatlash nuqtalari" },
  ],
} as const;

/** Totals that the about page shows next to the parking (underground parking ≈ 25 m² per space incl. aisles). */
export const TOTAL_AREA_M2 = FACTS.retailFloorsM2 + PARKING.spaces * 25;

export const TARIFF = {
  weekdayFreeHours: 2,
  weekendFreeHours: 3,
  firstPaidHour: 10_000,
  nextHour: 5_000,
  nightFlat: 30_000, // 22:00–08:00
} as const;

/**
 * Daytime parking price in so'm for a stay of `hours` (rounded up to whole hours).
 * Weekdays: first 2 hours free, the 3rd hour 10 000, every next hour +5 000.
 * Weekends and holidays: first 3 hours free, then the same.
 */
export function parkingPrice(hours: number, weekend: boolean): number {
  const h = Math.ceil(Math.max(0, hours));
  const free = weekend ? TARIFF.weekendFreeHours : TARIFF.weekdayFreeHours;
  if (h <= free) return 0;
  return TARIFF.firstPaidHour + (h - free - 1) * TARIFF.nextHour;
}

export function formatSum(n: number): string {
  return n === 0 ? "Bepul" : `${n.toLocaleString("ru-RU").replace(/\u00a0/g, " ")} so'm`;
}

export const CONTACTS = [
  { label: "Call-markaz", value: "+998 00 000 00 00", href: "tel:+998000000000" },
  { label: "Ijara bo'limi", value: "+998 00 000 00 10", href: "tel:+998000000010" },
  { label: "Qo'riqlash", value: "+998 00 000 00 20", href: "tel:+998000000020" },
  { label: "Marketing", value: "marketing@infinity-mall.example", href: "mailto:marketing@infinity-mall.example" },
  { label: "Ekspluatatsiya", value: "service@infinity-mall.example", href: "mailto:service@infinity-mall.example" },
  { label: "Umumiy savollar", value: "info@infinity-mall.example", href: "mailto:info@infinity-mall.example" },
] as const;

/** Only the Telegram bot is real; the rest are placeholders with no link (never someone else's account). */
export const SOCIALS = [
  { name: "Telegram", href: "https://t.me/infinity_mall_app" as string | null },
  { name: "Instagram", href: null },
  { name: "Facebook", href: null },
  { name: "LinkedIn", href: null },
] as const;

export const PAYMENT_METHODS = ["Click", "Payme", "Uzcard", "Humo", "Uzum", "Visa", "Mastercard"] as const;

export const AMENITIES = [
  { name: "Info-stoyka", where: "1-qavat, markaziy kirish yonida" },
  { name: "Bankomatlar", where: "1-qavat, sharqiy kirish yonida" },
  { name: "Ona va bola xonasi", where: "2-qavat" },
  { name: "Namozxona", where: "3-qavat" },
  { name: "Bolalar o'yin zonasi", where: "3-qavat, atrium yonida" },
  { name: "Foodcourt terrasa", where: "3-qavat, shaharga qaragan" },
  { name: "Bepul Wi-Fi", where: "Butun savdo markazida" },
  { name: "Elektromobil quvvatlash", where: `Parkovka, ${PARKING.evChargers} ta nuqta` },
] as const;
