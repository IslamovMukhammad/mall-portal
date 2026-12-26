/** Dates in admin forms are Tashkent calendar days (UTC+5, no daylight saving). */
const OFFSET_MS = 5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** "2026-12-31" → the moment that day starts in Tashkent. */
export function dayStart(day: string): string {
  return new Date(`${day}T00:00:00+05:00`).toISOString();
}

/** The end shown to people is the last day *included*, so the stored end is the next midnight. */
export function dayEnd(day: string): string {
  return new Date(Date.parse(`${day}T00:00:00+05:00`) + DAY_MS).toISOString();
}

export function toDay(iso: string | number | Date): string {
  return new Date(new Date(iso).getTime() + OFFSET_MS).toISOString().slice(0, 10);
}

/** The last included day of a stored end. */
export function lastDay(endIso: string): string {
  return toDay(Date.parse(endIso) - 1);
}

export function addDays(day: string, n: number): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);
}

/** "26.12.2026" and "26.12.2026, 14:05" for tables. */
export function showDay(day: string): string {
  return day.slice(0, 10).split("-").reverse().join(".");
}
export function showTime(iso: string): string {
  const local = new Date(Date.parse(iso) + OFFSET_MS).toISOString();
  return `${showDay(local)}, ${local.slice(11, 16)}`;
}
