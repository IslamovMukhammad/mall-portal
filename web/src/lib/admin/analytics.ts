import "server-only";
import { adminDb, must } from "@/lib/admin/db";
import { comparison, parsePeriod, periodLabel, range } from "@/lib/admin/period";
import { SOURCES, type Report, type Source } from "@/lib/admin/report";
import type { Admin } from "@/lib/admin/roles";

export type SearchParams = Record<string, string | string[] | undefined>;

/** The report the address asks for, with the period before it for comparison. Same data for the page, print and export. */
export async function loadReport(admin: Admin, sp: SearchParams) {
  const clock = Date.now();
  const period = parsePeriod(sp, clock);
  const source = typeof sp.manba === "string" && sp.manba in SOURCES ? (sp.manba as Source) : undefined;
  const db = adminDb(admin);
  const run = async (r: { p_from: string; p_to: string }) => must<Report>(await db.rpc("analytics_report", { ...r, p_source: source ?? null }));
  const { partial, ...earlier } = comparison(period, clock);
  const [now, before] = await Promise.all([run(range(period)), run(earlier)]);
  return { period, source, label: periodLabel(period), now, before, partial };
}
