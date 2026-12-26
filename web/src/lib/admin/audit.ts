/** Turning change-log rows (written by the database, migration 0003) into words. Pure: tests/admin-validate.test.ts. */
import { ROLE_LABEL, type Role } from "@/lib/admin/roles";
import { showTime } from "@/lib/admin/dates";
import { STORE_STATUS, type StoreStatus } from "@/lib/admin/validate";

export type AuditRow = {
  id: number;
  user_email: string | null;
  action: "create" | "update" | "delete";
  entity: string;
  label: string | null;
  diff: Record<string, [unknown, unknown]> | null;
  created_at: string;
};

export const ENTITY: Record<string, string> = { stores: "Do'kon", promotions: "Aksiya", admins: "Admin", tenants: "Ijarachi", coupons: "Kupon", sales: "Savdo", media: "Rasm", coupon_codes: "Kupon kodi" };
export const ACTION = { create: "qo'shildi", update: "o'zgartirildi", delete: "o'chirildi" } as const;

const FIELD: Record<string, string> = {
  name: "Nomi", category_id: "Toifa", unit_code: "Joy", floor_id: "Qavat", status: "Holati", short_description_uz: "Qisqa tavsif",
  description_uz: "Tavsif", product_types: "Mahsulotlar", aliases: "Boshqa yozilishlari", origin: "Kelib chiqishi", logo_url: "Logotip",
  photos: "Suratlar", phone: "Telefon", telegram: "Telegram", instagram: "Instagram", hours: "Ish vaqti", is_temporarily_closed: "Vaqtincha yopiq",
  title_uz: "Sarlavha", conditions_uz: "Shartlari", image_url: "Rasm", starts_at: "Boshlanishi", ends_at: "Tugashi", is_published: "Saytda ko'rinadi",
  pending_review: "Tasdiq kutmoqda", store_id: "Do'kon", role: "Rol", email: "Email", title: "Nomi", percent: "Chegirma, %", conditions: "Shartlari",
  total_limit: "Jami soni", is_active: "Faol", codes_valid: "Berilgan kodlar ishlaydi", company_name: "Kompaniya", contact_name: "Mas'ul shaxs", contact_phone: "Telefon", contact_email: "Email",
  contract_start: "Shartnoma boshi", contract_end: "Shartnoma oxiri", tier: "Daraja", notes: "Izoh",
};
// Internal values that mean nothing to a reader, or repeat another line.
const HIDDEN = new Set(["id", "slug", "floor_id", "category_id", "user_id", "is_temporarily_closed"]);

function show(field: string, v: unknown, stores: Map<string, string>): string {
  if (field === "store_id") return v ? (stores.get(String(v)) ?? "o'chirilgan do'kon") : "butun savdo markazi";
  if (v === null || v === undefined || v === "" || (Array.isArray(v) && !v.length)) return "bo'sh";
  if (typeof v === "boolean") return v ? "ha" : "yo'q";
  if (field === "status") return STORE_STATUS[v as StoreStatus] ?? String(v);
  if (field === "role") return ROLE_LABEL[v as Role] ?? String(v);
  if (field.endsWith("_url")) return "rasm";
  if (field === "photos") return `${(v as unknown[]).length} ta rasm`;
  if (field.endsWith("_at")) return showTime(String(v));
  const s = Array.isArray(v) ? v.join(", ") : String(v);
  return s.length > 80 ? `${s.slice(0, 80)}…` : s;
}

/** "Kupon kodi … ishlatildi" reads better than "o'zgartirildi". */
export function verb(row: Pick<AuditRow, "entity" | "action">): string {
  return row.entity === "coupon_codes" ? "ishlatildi" : row.entity === "sales" ? "kiritildi" : row.entity === "media" ? "yuklandi" : ACTION[row.action];
}

/** `stores` turns store ids into names, for records that moved from one store to another. */
export function changes(row: AuditRow, stores: Map<string, string> = new Map()): { field: string; from: string; to: string }[] {
  if (row.action !== "update" || !row.diff) return [];
  return Object.entries(row.diff)
    .filter(([k]) => !HIDDEN.has(k))
    .map(([k, [from, to]]) => ({ field: FIELD[k] ?? k, from: show(k, from, stores), to: show(k, to, stores) }));
}
