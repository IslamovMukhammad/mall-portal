import { describe, expect, it } from "vitest";
import { comparison, parsePeriod, periodLabel, periodOf, previous, next, range, daysOf } from "@/lib/admin/period";
import { change, csvCell, fillDays, fillHours, kpis, percent, sheets, toCsv, type Report } from "@/lib/admin/report";

const empty: Report = { totals: {}, by_source: {}, by_day: [], by_hour: [], top_searches: [], zero_searches: [], contacts: {}, stores: [], promotions: [] };
const now = Date.parse("2026-12-26T20:00:00Z"); // already the 27th (Sunday) in Tashkent

describe("periods", () => {
  it("starts weeks on Monday and covers whole months", () => {
    expect(periodOf("hafta", "2026-12-26")).toMatchObject({ from: "2026-12-21", to: "2026-12-28" });
    expect(periodOf("hafta", "2026-12-21")).toMatchObject({ from: "2026-12-21" });
    expect(periodOf("oy", "2026-12-26")).toMatchObject({ from: "2026-12-01", to: "2027-01-01" });
    expect(daysOf(periodOf("oy", "2028-02-10"))).toHaveLength(29);
  });
  it("moves back and forward, over the new year too", () => {
    expect(previous(periodOf("oy", "2027-01-05"))).toMatchObject({ from: "2026-12-01", to: "2027-01-01" });
    expect(previous(periodOf("kun", "2027-01-01")).from).toBe("2026-12-31");
    expect(next(periodOf("hafta", "2026-12-28")).from).toBe("2027-01-04");
  });
  it("compares a running period with the same part of the one before", () => {
    const at = Date.parse("2026-12-26T07:00:00Z"); // 25.5 days into December
    expect(comparison(periodOf("oy", "2026-12-26"), at)).toEqual({ p_from: "2026-10-31T19:00:00.000Z", p_to: "2026-11-26T07:00:00.000Z", partial: true });
    expect(comparison(periodOf("oy", "2026-11-05"), at)).toEqual({ ...range(periodOf("oy", "2026-10-01")), partial: false });
    // 30 days into March: February has only 28, so all of it
    expect(comparison(periodOf("oy", "2027-03-01"), Date.parse("2027-03-30T20:00:00Z")).p_to).toBe("2027-02-28T19:00:00.000Z");
  });
  it("uses Tashkent's today and ignores bad or future dates", () => {
    expect(parsePeriod({ davr: "kun" }, now).from).toBe("2026-12-27");
    expect(parsePeriod({ davr: "yil", sana: "'; drop" }, now)).toMatchObject({ kind: "hafta", from: "2026-12-21" });
    expect(parsePeriod({ davr: "kun", sana: "2030-01-01" }, now).from).toBe("2026-12-27");
    expect(range(periodOf("kun", "2026-12-26"))).toEqual({ p_from: "2026-12-25T19:00:00.000Z", p_to: "2026-12-26T19:00:00.000Z" });
    expect(periodLabel(periodOf("oy", "2026-12-26"))).toBe("2026-yil dekabr");
  });
});

describe("report", () => {
  it("compares with the previous period without dividing by zero", () => {
    const r = { ...empty, totals: { search: 8, search_zero: 2, store_view: 5 } };
    const k = kpis(r, { ...empty, totals: { search: 5 } });
    expect(k.map((x) => [x.value, change(x.value, x.before)])).toEqual([[10, 100], [5, null], [0, null], [0, null]]);
    expect(change(5, 10)).toBe(-50);
    expect([percent(1, 3), percent(0, 0)]).toEqual(["33%", "–"]);
  });
  it("keeps empty days and hours visible", () => {
    const days = fillDays(periodOf("hafta", "2026-12-26"), [{ day: "2026-12-23", searches: 4, views: 1, contacts: 0 }]);
    expect(days.map((d) => d.searches)).toEqual([0, 0, 4, 0, 0, 0, 0]);
    expect(fillHours([{ hour: 23, n: 2 }])).toHaveLength(24);
  });
});

describe("exports", () => {
  it("never lets a search word become a formula", () => {
    for (const bad of ["=HYPERLINK(\"http://x\")", "+1", "-1", "@SUM(A1)", "\t=1", "x,=1+1,", "a; -2+3"]) expect(csvCell(bad)).not.toMatch(/(^"|[,;\t])\s*[=+\-@]/);
    expect(csvCell("x,=1+1")).toBe(`"x,'=1+1"`);
    expect(csvCell(-5)).toBe("-5"); // our own numbers stay numbers
    expect(csvCell('a;"b"')).toBe('"a;""b"""')
    expect(csvCell("ko'ylak")).toBe(`"ko'ylak"`);
  });
  it("opens in Excel: BOM, semicolons, one block per sheet", () => {
    const p = periodOf("kun", "2026-12-26");
    const csv = toCsv(sheets(p, periodLabel(p), { ...empty, zero_searches: [{ q: "velosiped", n: 3 }] }, empty, false, "bot"));
    expect(csv.startsWith(`\uFEFF"Umumiy"\r\n"Ko'rsatkich";"Shu davrda";"Oldingi davrda"\r\n"Davr";"26.12.2026";`)).toBe(true);
    expect(csv).toContain('"Manba";"Telegram bot";');
    expect(csv).toContain('"velosiped";3;"topilmadi"');
  });
});
