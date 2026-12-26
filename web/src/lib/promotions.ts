/** Promotion rules shared by the website and the bot. Pure functions: tested in tests/promotions.test.ts. */

export type Promotion = {
  id: string;
  store_id: string | null; // null = a promotion of the whole mall
  title_uz: string;
  description_uz: string | null;
  conditions_uz: string | null;
  image_url: string | null;
  starts_at: string; // ISO timestamp
  ends_at: string;
  is_published: boolean;
};

/**
 * A promotion is shown only while it runs: published, already started, not yet ended.
 * The database applies the same rule (RLS policy "public read active promotions");
 * this copy keeps cached lists honest and lets the bot and tests use the rule directly.
 */
export function isActive(p: Pick<Promotion, "is_published" | "starts_at" | "ends_at">, now: Date): boolean {
  const t = now.getTime();
  return p.is_published && Date.parse(p.starts_at) <= t && t < Date.parse(p.ends_at);
}

/** Running promotions, the ones ending soonest first (they are the most urgent). */
export function activePromotions<T extends Promotion>(all: T[], now: Date): T[] {
  return all.filter((p) => isActive(p, now)).sort((a, b) => Date.parse(a.ends_at) - Date.parse(b.ends_at));
}

const MONTHS_UZ = [
  "yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr",
];

/** "31-dekabr" in Tashkent time (UTC+5, no daylight saving), without relying on ICU locale data. */
export function formatDateUz(iso: string): string {
  const d = new Date(Date.parse(iso) + 5 * 60 * 60 * 1000);
  return `${d.getUTCDate()}-${MONTHS_UZ[d.getUTCMonth()]}`;
}

/**
 * The last day a promotion still runs. The stored end is the moment it stops, usually
 * midnight, so a promotion "until 31 December" ends at 1 January 00:00.
 */
export function lastDayUz(p: Pick<Promotion, "ends_at">): string {
  return formatDateUz(new Date(Date.parse(p.ends_at) - 1).toISOString());
}

/** Short label for a promotion's end: "31-dekabrgacha". */
export function untilLabel(p: Pick<Promotion, "ends_at">): string {
  return `${lastDayUz(p)}gacha`;
}

/** The banner; without one the store itself, and for an offer of the whole mall its atrium. */
export function promoPicture(promo: Pick<Promotion, "image_url">, store: { photos: string[] } | null): string | undefined {
  return promo.image_url ?? (store ? store.photos[0] : "/images/atrium.jpg");
}
