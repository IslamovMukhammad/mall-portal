import { daysOf, type Period } from "@/lib/admin/period";

/** The shape public.analytics_report() returns (migration 0003), and what the pages and exports make of it. Pure. */
export type Report = {
  totals: Partial<Record<"search" | "search_zero" | "store_view" | "contact_click" | "promo_view" | "map_open", number>>;
  by_source: { web?: number; bot?: number };
  by_day: { day: string; searches: number; views: number; contacts: number }[];
  by_hour: { hour: number; n: number }[];
  top_searches: { q: string; n: number }[];
  zero_searches: { q: string; n: number }[];
  contacts: Record<string, number>;
  stores: { id: string; name: string; unit_code: string; views: number; contacts: number }[];
  promotions: { id: string; title: string; store: string | null; views: number }[];
};

export const SOURCES = { web: "Sayt", bot: "Telegram bot" } as const;
export type Source = keyof typeof SOURCES;
export const CONTACT_LABEL: Record<string, string> = { phone: "Telefon", telegram: "Telegram", instagram: "Instagram" };

export type Kpi = { key: string; label: string; hint: string; value: number; before: number };

export function kpis(now: Report, before: Report): Kpi[] {
  const n = (r: Report, ...k: (keyof Report["totals"])[]) => k.reduce((sum, x) => sum + (r.totals[x] ?? 0), 0);
  return [
    { key: "searches", label: "Qidiruvlar", hint: "Saytda va botda", value: n(now, "search", "search_zero"), before: n(before, "search", "search_zero") },
    { key: "views", label: "Do'kon ochilgan", hint: "Do'kon kartochkasi ko'rilgan", value: n(now, "store_view"), before: n(before, "store_view") },
    { key: "contacts", label: "Aloqa bosilgan", hint: "Telefon, Telegram yoki Instagram", value: n(now, "contact_click"), before: n(before, "contact_click") },
    { key: "promos", label: "Aksiya ochilgan", hint: "Aksiya sahifasi ko'rilgan", value: n(now, "promo_view"), before: n(before, "promo_view") },
  ];
}

/** "+12%", "−5%", or null when there is nothing to compare with. */
export function change(value: number, before: number): number | null {
  return before === 0 ? null : Math.round(((value - before) / before) * 100);
}

/** Share of `part` in `whole`, as a whole percent; "–" when the whole is zero. */
export function percent(part: number, whole: number): string {
  return whole === 0 ? "–" : `${Math.round((part / whole) * 100)}%`;
}

/** Every day of the period, also the empty ones, so a chart never hides a gap. */
export function fillDays(p: Period, rows: Report["by_day"]): Report["by_day"] {
  const byDay = new Map(rows.map((r) => [r.day, r]));
  return daysOf(p).map((day) => byDay.get(day) ?? { day, searches: 0, views: 0, contacts: 0 });
}
export function fillHours(rows: Report["by_hour"]): Report["by_hour"] {
  const byHour = new Map(rows.map((r) => [r.hour, r.n]));
  return Array.from({ length: 24 }, (_, hour) => ({ hour, n: byHour.get(hour) ?? 0 }));
}

// ───────────── exports ─────────────

export type Cell = string | number;
export type Sheet = { name: string; head: string[]; rows: Cell[][] };

export function sheets(p: Period, label: string, now: Report, before: Report, partial: boolean, source?: Source): Sheet[] {
  return [
    {
      name: "Umumiy",
      head: ["Ko'rsatkich", "Shu davrda", partial ? "Oldingi davrning shu qismida" : "Oldingi davrda"],
      rows: [
        ["Davr", label, ""],
        ["Manba", source ? SOURCES[source] : "Sayt va bot", ""],
        ...kpis(now, before).map((k): Cell[] => [k.label, k.value, k.before]),
        ["Natijasiz qidiruvlar", now.totals.search_zero ?? 0, before.totals.search_zero ?? 0],
      ],
    },
    { name: "Kunlar", head: ["Sana", "Qidiruvlar", "Do'kon ochilgan", "Aloqa bosilgan"], rows: fillDays(p, now.by_day).map((d) => [d.day, d.searches, d.views, d.contacts]) },
    { name: "Do'konlar", head: ["Joy", "Do'kon", "Ochilgan", "Aloqa bosilgan"], rows: now.stores.map((s) => [s.unit_code, s.name, s.views, s.contacts]) },
    { name: "Qidiruvlar", head: ["So'z", "Necha marta", "Natija"], rows: [...now.top_searches.map((s): Cell[] => [s.q, s.n, "topildi"]), ...now.zero_searches.map((s): Cell[] => [s.q, s.n, "topilmadi"])] },
    { name: "Aksiyalar", head: ["Aksiya", "Do'kon", "Ochilgan"], rows: now.promotions.map((x) => [x.title, x.store ?? "Savdo markazi", x.views]) },
  ];
}

/**
 * One CSV cell. A spreadsheet runs a cell that starts with = + - @ as a formula, and search
 * words are typed by strangers (CSV injection). Such a start gets an apostrophe, also after a
 * comma or semicolon inside the text, in case the file is opened with another separator.
 */
export function csvCell(v: Cell): string {
  if (typeof v === "number") return String(v);
  const safe = v.replace(/(^|[,;\t\r\n])(\s*)(?=[=+\-@])/g, "$1$2'");
  return `"${safe.replaceAll('"', '""')}"`;
}

/** Semicolons and a BOM, so Excel with Russian or Uzbek settings opens it in columns with the right letters. */
export function toCsv(list: Sheet[]): string {
  const block = (s: Sheet) => [csvCell(s.name), s.head.map(csvCell).join(";"), ...s.rows.map((r) => r.map(csvCell).join(";"))].join("\r\n");
  return "\uFEFF" + list.map(block).join("\r\n\r\n") + "\r\n";
}
