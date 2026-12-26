import { addDays, dayStart, toDay } from "@/lib/admin/dates";
import type { AccessPoint, ApSnapshot, ApState, Incident, WifiProvider } from "@/lib/wifi/types";

/**
 * A made-up network that behaves like a real one: quiet in the morning, full in the
 * evening, busier at weekends, and now and then an access point goes down. Everything
 * is computed from the time and the access point's name, so the same moment always gives
 * the same picture: nothing is stored, and tests can check it.
 */

const PLACES: [place: string, x: number, y: number, capacity: number][] = [
  ["g'arbiy qanot", 180, 215, 60],
  ["atrium", 500, 225, 120],
  ["sharqiy qanot", 820, 215, 60],
  ["janubi-g'arb", 260, 385, 50],
  ["janubi-sharq", 740, 385, 50],
];
export const ACCESS_POINTS: AccessPoint[] = [1, 2, 3].flatMap((level) =>
  PLACES.map(([place, x, y, capacity], i) => ({ id: `AP-${level}${i + 1}`, level, x, y, place: `${level}-qavat, ${place}`, capacity })),
);

const REASONS = ["Elektr uzilishi", "Kabel aloqasi uzildi", "Qurilma qayta ishga tushdi", "Kontroller bilan aloqa yo'qoldi"];
const MINUTE = 60_000;
const BUSY = 0.85;

/** A number from 0 to 1 that depends only on the text (FNV-1a with a final mix). */
export function chance(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 0x01000193);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return ((h ^ (h >>> 15)) >>> 0) / 2 ** 32;
}

// Share of the peak at each hour of the day (Tashkent). The mall is open 10:00–22:00.
const DAY_CURVE = [0, 0, 0, 0, 0, 0, 0, 0.01, 0.03, 0.06, 0.22, 0.35, 0.5, 0.6, 0.58, 0.55, 0.6, 0.72, 0.9, 1, 0.92, 0.6, 0.12, 0.02];

function local(at: Date): { day: string; hour: number; minute: number } {
  const t = new Date(at.getTime() + 5 * 60 * MINUTE);
  return { day: toDay(at), hour: t.getUTCHours(), minute: t.getUTCMinutes() };
}

/** At most one outage per access point and day, on about one day in fourteen, during opening hours. */
function outage(ap: AccessPoint, day: string): { from: number; to: number; reason: string } | null {
  if (chance(`${ap.id}|${day}|down`) > 0.07) return null;
  const from = Date.parse(dayStart(day)) + (10 * 60 + Math.floor(chance(`${ap.id}|${day}|start`) * 11 * 60)) * MINUTE;
  const minutes = 6 + Math.floor(chance(`${ap.id}|${day}|length`) ** 2 * 80);
  return { from, to: from + minutes * MINUTE, reason: REASONS[Math.floor(chance(`${ap.id}|${day}|why`) * REASONS.length)] };
}

function clientsOf(ap: AccessPoint, at: Date): number {
  const { day, hour, minute } = local(at);
  const next = DAY_CURVE[(hour + 1) % 24];
  const curve = DAY_CURVE[hour] + ((next - DAY_CURVE[hour]) * minute) / 60; // glide between hours
  const weekday = new Date(`${day}T00:00:00Z`).getUTCDay();
  const weekend = weekday === 0 || weekday === 6 ? 1.15 : 0.85;
  const busyDay = 0.85 + chance(`${ap.id}|${day}`) * 0.3;
  const wobble = 0.93 + chance(`${ap.id}|${day}|${hour}|${Math.floor(minute / 5)}`) * 0.14;
  return Math.min(ap.capacity, Math.round(ap.capacity * 0.88 * curve * weekend * busyDay * wobble));
}

export function snapshotAt(at: Date): ApSnapshot[] {
  const { day } = local(at);
  return ACCESS_POINTS.map((ap) => {
    const o = outage(ap, day);
    if (o && at.getTime() >= o.from && at.getTime() < o.to) return { ...ap, state: "down" as ApState, clients: 0 };
    const clients = clientsOf(ap, at);
    return { ...ap, state: clients >= ap.capacity * BUSY ? "busy" : "ok", clients };
  });
}

export const simulator: WifiProvider = {
  simulated: true,
  async snapshot(at) {
    return snapshotAt(at);
  },
  async hourly(day, now) {
    const start = Date.parse(dayStart(day));
    return Array.from({ length: 24 }, (_, h) => {
      const at = start + h * 60 * MINUTE;
      return at > now.getTime() ? null : snapshotAt(new Date(at)).reduce((n, a) => n + a.clients, 0);
    });
  },
  async incidents(now, days) {
    const today = toDay(now);
    const out: Incident[] = [];
    for (let i = 0; i < days; i++) {
      const day = addDays(today, -i);
      for (const ap of ACCESS_POINTS) {
        const o = outage(ap, day);
        if (!o || o.from > now.getTime()) continue;
        const ongoing = o.to > now.getTime();
        const to = Math.min(o.to, now.getTime());
        out.push({ apId: ap.id, place: ap.place, level: ap.level, from: new Date(o.from).toISOString(), to: new Date(to).toISOString(), minutes: Math.round((to - o.from) / MINUTE), reason: o.reason, ongoing });
      }
    }
    return out.sort((a, b) => b.from.localeCompare(a.from));
  },
};

/** The one place that chooses the provider. A real controller would be returned here when it is configured. */
export function wifiProvider(): WifiProvider {
  return simulator;
}
