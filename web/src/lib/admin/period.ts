import { addDays, dayStart, showDay, toDay } from "@/lib/admin/dates";

/** Report periods, in Tashkent calendar days. Weeks start on Monday. */
export const PERIODS = { kun: "Kun", hafta: "Hafta", oy: "Oy" } as const;
export type PeriodKind = keyof typeof PERIODS;
export type Period = { kind: PeriodKind; from: string; to: string }; // days; `to` is the first day after the period

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const shiftMonth = (day: string, n: number) => new Date(Date.UTC(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1 + n, 1)).toISOString().slice(0, 10);

export function periodOf(kind: PeriodKind, day: string): Period {
  if (kind === "kun") return { kind, from: day, to: addDays(day, 1) };
  if (kind === "hafta") {
    const weekday = (new Date(`${day}T00:00:00Z`).getUTCDay() + 6) % 7; // Monday = 0
    const from = addDays(day, -weekday);
    return { kind, from, to: addDays(from, 7) };
  }
  return { kind, from: shiftMonth(day, 0), to: shiftMonth(day, 1) };
}

export function previous(p: Period): Period {
  return periodOf(p.kind, addDays(p.from, -1));
}
export function next(p: Period): Period {
  return periodOf(p.kind, p.to);
}

/** From the address: ?davr=hafta&sana=2026-12-26. Anything odd, or in the future, becomes today's week. */
export function parsePeriod(sp: Record<string, string | string[] | undefined>, now: number): Period {
  const today = toDay(now);
  const kind = typeof sp.davr === "string" && sp.davr in PERIODS ? (sp.davr as PeriodKind) : "hafta";
  const asked = typeof sp.sana === "string" && DAY.test(sp.sana) && !Number.isNaN(Date.parse(sp.sana)) ? sp.sana : today;
  return periodOf(kind, asked > today ? today : asked);
}

export function range(p: Period): { p_from: string; p_to: string } {
  return { p_from: dayStart(p.from), p_to: dayStart(p.to) };
}

/**
 * What to compare with. A period that is still running is compared with the same part of
 * the one before: 26 days of December against 26 days of November, not against all of it.
 */
export function comparison(p: Period, now: number): { p_from: string; p_to: string; partial: boolean } {
  const { p_from, p_to } = range(p);
  const before = range(previous(p));
  if (now >= Date.parse(p_to)) return { ...before, partial: false };
  const end = Math.min(Date.parse(before.p_from) + (now - Date.parse(p_from)), Date.parse(before.p_to));
  return { p_from: before.p_from, p_to: new Date(end).toISOString(), partial: true };
}

export function daysOf(p: Period): string[] {
  const out: string[] = [];
  for (let d = p.from; d < p.to; d = addDays(d, 1)) out.push(d);
  return out;
}

const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
export function periodLabel(p: Period): string {
  if (p.kind === "kun") return showDay(p.from);
  if (p.kind === "oy") return `${p.from.slice(0, 4)}-yil ${MONTHS[Number(p.from.slice(5, 7)) - 1]}`;
  return `${showDay(p.from)} – ${showDay(addDays(p.to, -1))}`;
}
