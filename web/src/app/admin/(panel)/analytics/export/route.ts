import type { NextRequest } from "next/server";
import writeExcelFile from "write-excel-file/node";
import { loadReport } from "@/lib/admin/analytics";
import { requireAdmin } from "@/lib/admin/auth";
import { sheets, toCsv, type Sheet } from "@/lib/admin/report";

/** GET /admin/analytics/export?davr=hafta&sana=2026-12-26&tur=xlsx — the same report as a file. */
export async function GET(req: NextRequest) {
  const admin = await requireAdmin("analytics:export");
  const sp = Object.fromEntries(req.nextUrl.searchParams);
  const { period, source, label, now, before, partial } = await loadReport(admin, sp);
  const list = sheets(period, label, now, before, partial, source);
  const csv = sp.tur === "csv";
  const name = `infinity-mall-hisobot-${period.kind}-${period.from}${source ? `-${source}` : ""}.${csv ? "csv" : "xlsx"}`;

  return new Response(csv ? toCsv(list) : new Uint8Array(await toXlsx(list)), {
    headers: {
      "Content-Type": csv ? "text/csv; charset=utf-8" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "private, no-store",
    },
  });
}

/** Text is written as text cells, so nothing in it can run as a formula. */
function toXlsx(list: Sheet[]) {
  return writeExcelFile(
    list.map((s) => ({
      sheet: s.name,
      stickyRowsCount: 1,
      columns: s.head.map((_, i) => ({ width: i === 0 ? 28 : 20 })),
      data: [
        s.head.map((h) => ({ value: h, fontWeight: "bold" as const })),
        ...s.rows.map((r) => r.map((v) => (typeof v === "number" ? { type: Number, value: v } : { type: String, value: v }))),
      ],
    })),
  ).toBuffer();
}
