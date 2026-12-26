import { z } from "zod";
import { dayEnd, dayStart } from "@/lib/admin/dates";
import { FLOOR_PLANS } from "@/lib/floorplan";

/**
 * What the admin forms accept. Used on the server for every save; pure, so
 * tests/admin-validate.test.ts covers it without a browser or a database.
 */
export type FormState = {
  ok?: string; // message after a successful save
  error?: string; // one message for the whole form
  fields?: Record<string, string>; // messages per field
};

export const STORE_STATUS = {
  active: "Ishlayapti",
  renovation: "Ta'mirda",
  closed: "Vaqtincha yopiq",
  vacant: "Ko'chib ketgan",
} as const;
export type StoreStatus = keyof typeof STORE_STATUS;

/**
 * Every edit form carries the record's updated_at from when it was opened (field "seen"), and the
 * update applies only if it is still the same. Otherwise an old tab would quietly undo a colleague's work.
 */
export const CHANGED_MEANWHILE = "Siz ochgandan keyin bu yozuvni boshqa odam o'zgartirdi. Sahifani yangilang va o'zgarishingizni qayta kiriting.";
export function seenAt(form: FormData): string {
  const v = form.get("seen");
  return typeof v === "string" && !Number.isNaN(Date.parse(v)) ? v : "1970-01-01T00:00:00Z";
}

const REQUIRED = "To'ldirilishi shart.";
const text = (max: number) => z.string().trim().max(max, `${max} belgidan oshmasin.`);
const optional = (max: number) => text(max).transform((v) => v || null);
const list = (max: number) =>
  z
    .string()
    .transform((v) => [...new Set(v.split(/[,\n]/).map((x) => x.trim()).filter(Boolean))])
    .refine((v) => v.length <= max && v.every((x) => x.length <= 60), `Ko'pi bilan ${max} ta, har biri 60 belgigacha.`);
const username = z
  .string()
  .trim()
  .transform((v) => v.replace(/^(https?:\/\/)?(www\.)?(t\.me|instagram\.com)\//i, "").replace(/^@/, "").replace(/\/$/, ""))
  .refine((v) => v === "" || /^[A-Za-z0-9_.]{3,32}$/.test(v), "Faqat nomini yozing, masalan: nordsport")
  .transform((v) => v || null);
const phone = z
  .string()
  .trim()
  .refine((v) => v === "" || /^\+?[\d\s()-]{5,20}$/.test(v), "Masalan: +998 90 123 45 67")
  .transform((v) => v || null);

/** Only files uploaded to our own bucket may be shown on the site. */
export function mediaPrefix(): string {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/`;
}
/** Exactly what the uploader creates: kind / store id / random name. Nothing like "..", "%" or "?" fits. */
const MEDIA_FILE = /^(stores|promotions)\/([0-9a-f-]{36}|umumiy)\/[0-9a-f-]{36}\.(jpg|png|webp)$/;

/** The path inside our bucket and the store folder it is in, or null when the address is not one of our files. */
export function mediaFile(url: string): { path: string; folder: string } | null {
  if (!url.startsWith(mediaPrefix())) return null;
  const path = url.slice(mediaPrefix().length);
  const m = MEDIA_FILE.exec(path);
  return m && { path, folder: m[2] };
}
/** Demo pictures shipped with the site (migration 0005). Kept when a form is saved; the uploader never makes them. */
const DEMO_PICTURE = /^\/images\/stores\/[a-z0-9-]+\.jpg$/;
const media = z.string().refine((v) => v === "" || DEMO_PICTURE.test(v) || mediaFile(v) !== null, "Rasm noto'g'ri.");

/**
 * A tenant may only use pictures from its own folder, or ones already on the record.
 * Otherwise it could attach another store's picture and delete the file by removing it.
 */
export function foreignMedia(urls: (string | null)[], before: (string | null)[], storeId: string): boolean {
  return urls.some((u) => u && !before.includes(u) && mediaFile(u)?.folder !== storeId);
}
const image = media.transform((v) => v || null);
const images = z
  .string()
  .transform((v) => v.split("\n").filter(Boolean))
  .pipe(z.array(media).max(6, "Ko'pi bilan 6 ta rasm."));

const UNITS = new Map(FLOOR_PLANS.flatMap((p) => p.units.map((u) => [u.code, p.level] as const)));

/** What a tenant may change about its own store. */
export const tenantStoreSchema = z.object({
  short_description_uz: optional(120),
  description_uz: optional(2000),
  product_types: list(12),
  phone,
  telegram: username,
  instagram: username,
  hours: optional(60),
  logo_url: image,
  photos: images,
});

/** Staff may also change what identifies the store. The floor always follows from the unit. */
export const storeSchema = tenantStoreSchema.extend({
  name: text(60).min(2, REQUIRED),
  category_id: z.coerce.number("Toifani tanlang.").int().positive("Toifani tanlang."),
  unit_code: z.string().refine((v) => UNITS.has(v), "Joyni tanlang."),
  status: z.enum(Object.keys(STORE_STATUS) as [StoreStatus, ...StoreStatus[]], "Holatni tanlang."),
  aliases: list(12),
  origin: optional(40),
});

export function floorOfUnit(code: string): number {
  return UNITS.get(code)!;
}

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Sanani tanlang.").refine((v) => !Number.isNaN(Date.parse(v)), "Sanani tanlang.");

export const promotionSchema = z
  .object({
    store_id: z.union([z.literal(""), z.uuid("Do'konni tanlang.")]).transform((v) => v || null),
    title_uz: text(90).min(3, REQUIRED),
    description_uz: optional(1000),
    conditions_uz: optional(600),
    image_url: image,
    starts: day,
    ends: day,
    is_published: z.preprocess((v) => v === "on", z.boolean()),
  })
  .refine((v) => v.ends >= v.starts, { path: ["ends"], message: "Tugash sanasi boshlanishidan oldin." })
  .transform(({ starts, ends, ...rest }) => ({ ...rest, starts_at: dayStart(starts), ends_at: dayEnd(ends) }));

/** Form data → plain strings; a missing field counts as empty, so nothing is silently kept. */
export function parseForm<T extends z.ZodType>(schema: T, form: FormData, names: string[]) {
  const input = Object.fromEntries(names.map((n) => [n, typeof form.get(n) === "string" ? form.get(n) : ""]));
  const r = schema.safeParse(input);
  if (r.success) return { data: r.data as z.output<T>, state: null };
  const fields: Record<string, string> = {};
  for (const issue of r.error.issues) fields[String(issue.path[0])] ??= issue.message;
  return { data: null, state: { error: "Ba'zi maydonlarni tuzatish kerak.", fields } satisfies FormState };
}

const APOSTROPHES = /['’‘ʻʼ`´]/g;
const CYRILLIC: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
  п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "x", ц: "s", ч: "ch", ш: "sh", щ: "sh", ъ: "", ы: "i", ь: "", э: "e", ю: "yu", я: "ya",
  ў: "o", қ: "q", ғ: "g", ҳ: "h",
};

/** "Uy Go'zali" → "uy-gozali": the store's address on the site. */
export function slugify(name: string): string {
  const latin = [...name.toLowerCase().replace(APOSTROPHES, "")].map((c) => CYRILLIC[c] ?? c).join("");
  return latin.normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50) || "dokon";
}

/** Database refusals the person can act on, in words. Anything else is a real error. */
export function explainDbError(e: { code?: string; message: string; details?: string | null }): string | null {
  if (e.message.includes("promo_limit")) {
    return `Bu do'kon uchun aksiya limiti to'lgan (${e.details ?? "?"} ta). Eskisini yashiring yoki ijarachi darajasini oshiring.`;
  }
  if (e.message.includes("stores_unit_code_live")) return "Bu joyda boshqa do'kon ishlayapti. Boshqa joyni tanlang.";
  if (e.message.includes("stores_slug_key")) return "Shu nomli do'kon allaqachon bor.";
  if (e.code === "23503") return "Bu do'konga ijarachi hisobi bog'langan. Avval uni boshqa do'konga o'tkazing.";
  return null;
}

export type PromoState = "pending" | "active" | "planned" | "hidden" | "ended";
export const PROMO_STATE: Record<PromoState, string> = {
  pending: "Tasdiq kutmoqda",
  active: "Faol",
  planned: "Rejada",
  hidden: "Yashirin",
  ended: "Tugagan",
};

export function promoState(p: { is_published: boolean; pending_review: boolean; starts_at: string; ends_at: string }, now: number): PromoState {
  if (Date.parse(p.ends_at) <= now) return "ended";
  if (p.pending_review) return "pending";
  if (!p.is_published) return "hidden";
  return Date.parse(p.starts_at) > now ? "planned" : "active";
}
