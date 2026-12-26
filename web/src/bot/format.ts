/**
 * Bot message texts and link builders. Pure functions: tested in tests/bot.test.ts.
 * Messages use Telegram HTML, so every value from the database is escaped first
 * (outside text is data, never markup).
 */
import type { PromotionWithStore } from "@/lib/catalog-source";
import { showCode, type PublicCoupon } from "@/lib/coupons";
import { untilLabel } from "@/lib/promotions";
import type { CatalogStore, Settings } from "@/lib/types";

export function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export const MENU = {
  find: "🔍 Do'kon topish",
  promos: "🏷 Aksiyalar",
  coupons: "🎟 Kuponlar",
  categories: "🗂 Toifalar",
  map: "🗺 Xarita",
  visit: "📍 Manzil va ish vaqti",
  contact: "📞 Bog'lanish",
} as const;

export function welcomeText(mallName: string): string {
  return [
    `Assalomu alaykum! Bu <b>${escapeHtml(mallName)}</b> boti (demo).`,
    "",
    "Do'kon nomini yoki kerakli narsani yozing, masalan: <i>krossovka</i>, <i>atir</i>, <i>Nord</i>.",
    "Yoki pastdagi menyudan tanlang.",
  ].join("\n");
}

export const ASK_QUERY = "Do'kon nomini yoki mahsulotni yozing, masalan: <i>atir</i> yoki <i>Nord</i>.";

export function notFoundText(query: string): string {
  return `«${escapeHtml(query)}» bo'yicha do'kon topilmadi.\nBoshqa so'z bilan yozing yoki ${MENU.categories} dan tanlang.`;
}

export function resultsHeader(query: string, count: number): string {
  return `«${escapeHtml(query)}»: ${count} ta do'kon. Keraklisini tanlang:`;
}

export function storeCardText(store: CatalogStore, hasPromo: boolean): string {
  const lines = [
    `<b>${escapeHtml(store.name)}</b>${hasPromo ? "  🏷 Aksiya bor" : ""}`,
    `${store.category.icon ?? ""} ${escapeHtml(store.category.name_uz)}`.trim(),
    `📍 ${store.floor.level}-qavat, ${escapeHtml(store.unit_code)}-joy`,
  ];
  if (store.short_description_uz) lines.push(escapeHtml(store.short_description_uz));
  if (store.is_temporarily_closed) lines.push("⚠️ Do'kon vaqtincha yopiq");
  lines.push(`🕙 ${escapeHtml(store.hours ?? "Savdo markazi ish vaqtida")}`);
  if (store.phone) lines.push(`📞 ${escapeHtml(store.phone)}`);
  return lines.join("\n");
}

export function promotionsText(promos: PromotionWithStore[]): string {
  if (!promos.length) return "Hozir faol aksiya yo'q. Yangi aksiyalar shu yerda chiqadi.";
  const items = promos.map(
    (p) => `🏷 <b>${escapeHtml(p.title_uz)}</b>\n${escapeHtml(p.store?.name ?? "Infinity Mall")}, ${untilLabel(p)}`,
  );
  return ["<b>Hozirgi aksiyalar</b>", "", ...items].join("\n\n");
}

export function visitText(s: Settings): string {
  return [`<b>${escapeHtml(s.mall_name)}</b>`, `📍 ${escapeHtml(s.address_uz)}`, `🕙 ${escapeHtml(s.hours_uz)}`].join("\n");
}

export function contactText(s: Settings): string {
  const lines = [`<b>Bog'lanish</b>`];
  if (s.phone) lines.push(`📞 ${escapeHtml(s.phone)}`);
  if (s.telegram) lines.push(`✈️ @${escapeHtml(s.telegram)}`);
  if (s.instagram) lines.push(`📷 instagram.com/${escapeHtml(s.instagram)}`);
  if (lines.length === 1) lines.push("Kontaktlar hali kiritilmagan.");
  return lines.join("\n");
}

export const NO_COUPONS = "Hozir kupon yo'q. Yangi kuponlar shu yerda chiqadi.";
export const PRIVATE_ONLY = "Kupon faqat shaxsiy suhbatda beriladi: kodni boshqalar ko'rib qolmasligi uchun. Menga alohida yozing.";
export const FORGOTTEN = "Rozilik va ishlatilmagan kuponlaringiz o'chirildi. Ishlatilgan kupon yozuvi kupon muddati tugaguncha saqlanadi, chunki bitta kuponni ikki marta olib bo'lmaydi.";

export function couponsText(coupons: (PublicCoupon & { storeName: string })[]): string {
  if (!coupons.length) return NO_COUPONS;
  const items = coupons.map((c) => `🎟 <b>${escapeHtml(c.title)}</b>\n${escapeHtml(c.storeName)}, ${untilLabel(c)}`);
  return ["<b>Kuponlar</b>", "Kod olish uchun kuponni tanlang. Bir kishiga bitta kod beriladi.", ...items].join("\n\n");
}

/** Shown once, before the first coupon: what is kept and for how long. Must match /privacy. */
export const CONSENT = [
  "Kupon berish uchun quyidagilarni saqlaymiz: <b>shifrlangan belgi</b> (bir kishiga bitta kod berish uchun), kupon kodi, u qachon berilgani va ishlatilgani.",
  "Ismingiz, raqamingiz va Telegram ID'ingiz saqlanmaydi. Hammasi ko'pi bilan 12 oyda o'chadi. Oldinroq o'chirish uchun /ochirish yuboring (ishlatilgan kupon yozuvi kupon tugagach o'chadi).",
  "Rozimisiz?",
].join("\n\n");

export function codeText(c: PublicCoupon & { storeName: string }, code: string, store: CatalogStore | undefined, repeated: boolean): string {
  const lines = [
    repeated ? "Bu kupon sizda bor:" : "Kupon sizniki:",
    "",
    `<b>−${c.percent}%</b>  ${escapeHtml(c.title)}`,
    `<code>${showCode(code)}</code>`,
    "",
    `${escapeHtml(c.storeName)}${store ? `, ${store.floor.level}-qavat, ${escapeHtml(store.unit_code)}-joy` : ""}`,
    `Muddati: ${untilLabel(c)}`,
  ];
  if (c.conditions) lines.push(escapeHtml(c.conditions));
  lines.push("", "Kodni kassada ko'rsating. U bir marta ishlaydi.");
  return lines.join("\n");
}

export const REFUSAL: Record<string, string> = {
  used: "Bu kuponni avval ishlatgansiz. Bir kishiga bitta kod beriladi.",
  sold_out: "Bu kuponning kodlari tugab bo'ldi.",
  not_running: "Bu kupon hozir berilmayapti.",
  not_found: "Bu kupon endi yo'q.",
};

/** Absolute links into the website; Telegram only accepts public https URLs in buttons. */
export function links(base: string) {
  const b = base.replace(/\/$/, "");
  return {
    store: (slug: string) => `${b}/stores/${slug}`,
    storeOnMap: (slug: string) => `${b}/map?store=${slug}`,
    floor: (level: number) => `${b}/map?qavat=${level}`,
    map: () => `${b}/map`,
    category: (slug: string) => `${b}/stores?toifa=${slug}`,
    search: (q: string) => `${b}/stores?q=${encodeURIComponent(q)}`,
    promotion: (id: string) => `${b}/promotions/${id}`,
    promotions: () => `${b}/promotions`,
    privacy: () => `${b}/privacy`,
  };
}

/** Button text is plain (not HTML) but has a length limit; keep labels short. */
export function shorten(s: string, max = 40): string {
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}
