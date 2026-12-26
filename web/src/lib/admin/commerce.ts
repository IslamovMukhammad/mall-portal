import { z } from "zod";
import { dayEnd, dayStart } from "@/lib/admin/dates";

/** Rules for tenants, coupons and sales. Pure: tests/admin-commerce.test.ts. */

const optional = (max: number) => z.string().trim().max(max, `${max} belgidan oshmasin.`).transform((v) => v || null);
const isDay = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));

// ───────────── tenants ─────────────

/** What a tier gives (ASSUMPTION, OPEN_QUESTIONS #17). The promotion limit is enforced by the database (promo_limit). */
export const TIERS = {
  silver: { label: "Silver", promos: 1, text: "1 ta aksiya" },
  gold: { label: "Gold", promos: 3, text: "3 tagacha aksiya" },
  platinum: { label: "Platinum", promos: 5, text: "5 tagacha aksiya, bosh sahifada birinchi" },
} as const;
export type Tier = keyof typeof TIERS;

export type Tenant = {
  store_id: string;
  company_name: string;
  contact_name: string | null;
  contact_phone: string | null;
  contact_email: string | null;
  contract_start: string | null;
  contract_end: string | null;
  tier: Tier;
  notes: string | null;
  updated_at: string;
};

const contractDay = z.string().refine((v) => v === "" || isDay(v), "Sanani tanlang.").transform((v) => v || null);
export const TENANT_FIELDS = ["company_name", "contact_name", "contact_phone", "contact_email", "contract_start", "contract_end", "tier", "notes"];
export const tenantSchema = z
  .object({
    company_name: z.string().trim().min(2, "To'ldirilishi shart.").max(120, "120 belgidan oshmasin."),
    contact_name: optional(80),
    contact_phone: z.string().trim().refine((v) => v === "" || /^\+?[\d\s()-]{5,20}$/.test(v), "Masalan: +998 90 123 45 67").transform((v) => v || null),
    contact_email: z.union([z.literal(""), z.email("Email noto'g'ri yozilgan.")]).transform((v) => v || null),
    contract_start: contractDay,
    contract_end: contractDay,
    tier: z.enum(["silver", "gold", "platinum"], "Darajani tanlang."),
    notes: optional(1000),
  })
  .refine((v) => !v.contract_start || !v.contract_end || v.contract_end > v.contract_start, { path: ["contract_end"], message: "Tugash sanasi boshlanishidan keyin bo'lsin." });

export const ENDING_DAYS = 60;
export type ContractState = "none" | "running" | "ending" | "over";
export function contractState(end: string | null, today: string): { state: ContractState; days: number } {
  if (!end) return { state: "none", days: 0 };
  const days = Math.round((Date.parse(end) - Date.parse(today)) / 86_400_000);
  return { state: days < 0 ? "over" : days <= ENDING_DAYS ? "ending" : "running", days };
}

// ───────────── coupons ─────────────

export type Coupon = {
  id: string;
  store_id: string;
  title: string;
  percent: number;
  conditions: string | null;
  starts_at: string;
  ends_at: string;
  total_limit: number;
  is_active: boolean;
  pending_review: boolean;
};
export type CouponStats = Coupon & { updated_at: string; store_name: string; unit_code: string; issued: number; redeemed: number };

/** Codes are kept 12 months; a coupon must end before that (the database checks 11 months). */
export const MAX_COUPON_DAYS = 300;
export const COUPON_FIELDS = ["store_id", "title", "percent", "conditions", "starts", "ends", "total_limit", "is_active"];
const whole = (min: number, max: number) => z.string().trim().regex(/^\d+$/, "Butun son yozing.").transform(Number).refine((n) => n >= min && n <= max, `${min} dan ${max} gacha.`);
export const couponSchema = z
  .object({
    store_id: z.uuid("Do'konni tanlang."),
    title: z.string().trim().min(3, "To'ldirilishi shart.").max(80, "80 belgidan oshmasin."),
    percent: whole(1, 90),
    conditions: optional(300),
    starts: z.string().refine(isDay, "Sanani tanlang."),
    ends: z.string().refine(isDay, "Sanani tanlang."),
    total_limit: whole(1, 100_000),
    is_active: z.preprocess((v) => v === "on", z.boolean()),
  })
  .refine((v) => v.ends >= v.starts, { path: ["ends"], message: "Tugash sanasi boshlanishidan oldin." })
  .refine((v) => Date.parse(v.ends) - Date.parse(v.starts) <= MAX_COUPON_DAYS * 86_400_000, { path: ["ends"], message: `Kupon ko'pi bilan ${MAX_COUPON_DAYS} kun amal qiladi.` })
  .transform(({ starts, ends, ...rest }) => ({ ...rest, starts_at: dayStart(starts), ends_at: dayEnd(ends) }));

type CouponTerms = { title: string; percent: number; conditions: string | null; starts_at: string; ends_at: string; store_id: string };

/**
 * People already hold codes: what those codes promise may not get worse. A tenant may not change it
 * at all, because the change would count before the mall sees it (guard_coupon() in 0004 also refuses).
 */
export function couponChangeError(before: CouponTerms, issued: number, after: CouponTerms & { total_limit: number }, byTenant: boolean): Record<string, string> | null {
  if (issued === 0) return null;
  const e: Record<string, string> = {};
  if (byTenant) {
    const locked = "Kod berilgan: buni endi faqat savdo markazi o'zgartiradi.";
    if (after.title !== before.title) e.title = locked;
    if (after.percent !== before.percent) e.percent = locked;
    if ((after.conditions ?? "") !== (before.conditions ?? "")) e.conditions = locked;
    if (Date.parse(after.starts_at) !== Date.parse(before.starts_at)) e.starts = locked;
    if (Date.parse(after.ends_at) !== Date.parse(before.ends_at)) e.ends = locked;
    if (after.total_limit < issued) e.total_limit = `${issued} ta kod berilgan, undan kam bo'lmasin.`;
    return Object.keys(e).length ? e : null;
  }
  if (after.percent < before.percent) e.percent = `${issued} kishi kod olgan: chegirmani kamaytirib bo'lmaydi.`;
  if ((after.conditions ?? "") !== (before.conditions ?? "")) e.conditions = "Kod berilgandan keyin shartlarni o'zgartirib bo'lmaydi.";
  if (after.store_id !== before.store_id) e.store_id = "Kod berilgan kuponni boshqa do'konga o'tkazib bo'lmaydi.";
  if (Date.parse(after.starts_at) > Date.parse(before.starts_at)) e.starts = "Kod berilgan kuponni keyinga surib bo'lmaydi.";
  if (Date.parse(after.ends_at) < Date.parse(before.ends_at)) e.ends = "Kod berilgan kuponning muddatini qisqartirib bo'lmaydi.";
  if (after.total_limit < issued) e.total_limit = `${issued} ta kod berilgan, undan kam bo'lmasin.`;
  return Object.keys(e).length ? e : null;
}

export const COUPON_CODE = /^[A-HJ-NP-Z2-9]{8}$/;
export const cleanCode = (v: unknown) => (typeof v === "string" ? v.toUpperCase().replace(/[\s-]/g, "") : "");

// ───────────── sales ─────────────

export type SalesRow = { store_id: string; month: string; amount: number };
export const MAX_SALE = 1_000_000_000_000;

/** "125 000 000" → 125000000; anything that is not a whole sum in so'm → null. */
export function parseSum(v: string): number | null {
  const clean = v.replace(/[\s\u00a0\u202f']/g, "").replace(/so.?m$/i, "");
  if (!/^\d{1,13}$/.test(clean)) return null;
  const n = Number(clean);
  return n <= MAX_SALE ? n : null;
}

/**
 * A CSV from a shop or from Excel: unit; month (2026-11 or 11.2026); sum. All or nothing:
 * with one wrong line nothing is saved, and every mistake is named with its line number.
 */
export function parseSalesCsv(text: string, unitToStore: Map<string, string>, thisMonth: string): { rows: SalesRow[]; errors: string[] } {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
  const rows: SalesRow[] = [];
  const errors: string[] = [];
  const seen = new Set<string>();
  lines.forEach((line, i) => {
    if (!line.trim()) return;
    const at = `${i + 1}-qator`;
    const [unit = "", month = "", sum = "", ...extra] = line.split(line.includes(";") ? ";" : line.includes("\t") ? "\t" : ",").map((c) => c.trim().replace(/^"(.*)"$/, "$1").replace(/^'/, ""));
    if (i === 0 && !/\d/.test(unit)) return; // the heading line
    // "125,000,000" in a comma file falls apart into cells; saving 125 would be a silent mistake
    if (extra.some((c) => c !== "")) return void errors.push(`${at}: ustunlar soni 3 ta bo'lsin. Summani ajratgichsiz yozing: 125000000.`);
    const store = unitToStore.get(unit);
    const m = /^(\d{4})-(\d{1,2})$/.exec(month) ?? /^()(\d{1,2})\.(\d{4})$/.exec(month);
    const year = m ? m[1] || m[3] : "", mon = m ? m[2].padStart(2, "0") : "";
    const amount = parseSum(sum);
    if (!store) return void errors.push(`${at}: “${unit}” joyida ishlayotgan do'kon yo'q.`);
    if (!m || Number(mon) < 1 || Number(mon) > 12) return void errors.push(`${at}: oy “2026-11” ko'rinishida yozilsin.`);
    if (`${year}-${mon}` > thisMonth) return void errors.push(`${at}: ${year}-${mon} hali kelmagan.`);
    if (amount === null) return void errors.push(`${at}: summa butun son bo'lsin, masalan 125000000.`);
    const key = `${store}|${year}-${mon}`;
    if (seen.has(key)) return void errors.push(`${at}: ${unit}, ${year}-${mon} faylda ikki marta yozilgan.`);
    seen.add(key);
    rows.push({ store_id: store, month: `${year}-${mon}-01`, amount });
  });
  if (!rows.length && !errors.length) errors.push("Faylda ma'lumot yo'q.");
  if (rows.length > 2000) errors.push("Bir faylda 2000 qatordan ko'p bo'lmasin.");
  return { rows, errors };
}

/** 1250000000 → "1,25 mlrd"; 420000000 → "420 mln". */
export function shortSum(n: number): string {
  const f = (x: number, d: number) => x.toLocaleString("ru-RU", { maximumFractionDigits: d }).replace(/\u00a0/g, " ");
  return n >= 1e9 ? `${f(n / 1e9, 2)} mlrd` : n >= 1e6 ? `${f(n / 1e6, 0)} mln` : f(n, 0);
}
