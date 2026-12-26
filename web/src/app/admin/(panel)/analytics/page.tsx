import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Columns } from "@/components/admin/Columns";
import { inputClass } from "@/components/admin/styles";
import { Card, Loading, PageHead, Tabs } from "@/components/admin/ui";
import { FloorPlate } from "@/components/FloorPlate";
import { loadReport, type SearchParams } from "@/lib/admin/analytics";
import { requireAdmin } from "@/lib/admin/auth";
import { showDay } from "@/lib/admin/dates";
import { next, PERIODS, previous, type Period, type PeriodKind } from "@/lib/admin/period";
import { change, CONTACT_LABEL, fillDays, fillHours, kpis, percent, SOURCES, type Kpi, type Source } from "@/lib/admin/report";
import { can } from "@/lib/admin/roles";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = { title: "Analitika" };

export default function AnalyticsPage({ searchParams }: PageProps<"/admin/analytics">) {
  return <Suspense fallback={<Loading />}>{searchParams.then((sp) => <Analytics sp={sp} />)}</Suspense>;
}

function query(p: { davr: PeriodKind; sana: string; manba?: Source }): string {
  return new URLSearchParams({ davr: p.davr, sana: p.sana, ...(p.manba ? { manba: p.manba } : {}) }).toString();
}

async function Analytics({ sp }: { sp: SearchParams }) {
  const admin = await requireAdmin("analytics:view");
  const { period, source, label, now, before, partial } = await loadReport(admin, sp);
  const here = query({ davr: period.kind, sana: period.from, manba: source });
  const link = (p: Period) => `/admin/analytics?${query({ davr: p.kind, sana: p.from, manba: source })}`;
  const days = fillDays(period, now.by_day);
  const every = Math.ceil(days.length / 8);
  const series = (key: "searches" | "views" | "contacts") => days.map((d, i) => ({ key: d.day, label: showDay(d.day), tick: i % every === 0 ? d.day.slice(8) : undefined, value: d[key] }));
  const searches = (now.totals.search ?? 0) + (now.totals.search_zero ?? 0);
  const [, views, contacts] = kpis(now, before);

  return (
    <div className="max-w-6xl space-y-6">
      <PageHead title="Analitika" lead={`${label}. ${source ? SOURCES[source] : "Sayt va Telegram bot birga"}.`}>
        <div className="flex flex-wrap gap-3 print:hidden">
          {can(admin, "analytics:export") && (
            <>
              <a href={`/admin/analytics/export?${here}&tur=xlsx`} className="rounded-xl bg-[#2350a8] px-5 py-3 font-semibold text-white hover:brightness-110">
                Excel yuklab olish
              </a>
              <a href={`/admin/analytics/export?${here}&tur=csv`} className="rounded-xl bg-paper px-5 py-3 font-medium ring-1 ring-line hover:ring-ink">
                CSV
              </a>
            </>
          )}
          <PrintButton />
        </div>
      </PageHead>

      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 print:hidden">
        <Tabs label="Davr" items={(Object.keys(PERIODS) as PeriodKind[]).map((k) => ({ href: `/admin/analytics?${query({ davr: k, sana: period.from, manba: source })}`, label: PERIODS[k], active: k === period.kind }))} />
        <form className="flex flex-wrap items-center gap-2">
          <Link href={link(previous(period))} aria-label="Oldingi davr" className="rounded-xl bg-paper px-4 py-2.5 font-medium ring-1 ring-line hover:ring-ink">
            ←
          </Link>
          <input type="hidden" name="davr" value={period.kind} />
          {source && <input type="hidden" name="manba" value={source} />}
          <input key={period.from} type="date" name="sana" defaultValue={period.from} aria-label="Sana" className={`${inputClass} w-auto! py-2!`} />
          <button className="rounded-xl bg-paper px-4 py-2.5 font-medium ring-1 ring-line hover:ring-ink">Ko&apos;rsatish</button>
          <Link href={link(next(period))} aria-label="Keyingi davr" className="rounded-xl bg-paper px-4 py-2.5 font-medium ring-1 ring-line hover:ring-ink">
            →
          </Link>
        </form>
        <Tabs
          label="Manba"
          items={[
            { href: `/admin/analytics?${query({ davr: period.kind, sana: period.from })}`, label: "Hammasi", active: !source },
            ...(Object.keys(SOURCES) as Source[]).map((s) => ({ href: `/admin/analytics?${query({ davr: period.kind, sana: period.from, manba: s })}`, label: SOURCES[s], active: s === source })),
          ]}
        />
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 print:grid-cols-4">
        {kpis(now, before).map((k) => (
          <KpiTile key={k.key} kpi={k} partial={partial} />
        ))}
      </ul>

      {period.kind === "kun" ? (
        <Card title="Kun davomida">
          <Columns title="Barcha harakatlar, soat bo'yicha" unit="marta" data={fillHours(now.by_hour).map((h) => ({ key: String(h.hour), label: `${h.hour}:00`, tick: h.hour % 3 === 0 ? String(h.hour) : undefined, value: h.n }))} />
        </Card>
      ) : (
        <Card title="Kunlar bo'yicha">
          <div className="grid gap-10 lg:grid-cols-3 print:grid-cols-3">
            <Columns title="Qidiruvlar" unit="ta" data={series("searches")} />
            <Columns title="Do'kon ochilgan" unit="marta" data={series("views")} />
            <Columns title="Aloqa bosilgan" unit="marta" data={series("contacts")} />
          </div>
          <details className="mt-6 print:hidden">
            <summary className="cursor-pointer font-medium underline underline-offset-4">Jadval ko&apos;rinishida</summary>
            <Table head={["Sana", "Qidiruvlar", "Do'kon ochilgan", "Aloqa bosilgan"]} rows={days.map((d) => [showDay(d.day), d.searches, d.views, d.contacts])} />
          </details>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2 print:grid-cols-2">
        <Card title="Eng ko'p qidirilgan">
          <Bars rows={now.top_searches.slice(0, 10).map((s) => ({ key: s.q, label: s.q, value: s.n }))} empty="Bu davrda qidiruv bo'lmagan." />
        </Card>
        <Card title="Qidirilgan, lekin topilmagan">
          <p className="-mt-3 mb-5 text-muted">Barcha qidiruvlarning {percent(now.totals.search_zero ?? 0, searches)} qismi. Bu so&apos;zlar qaysi do&apos;kon yoki tovar yetishmayotganini ko&apos;rsatadi.</p>
          <Bars rows={now.zero_searches.slice(0, 10).map((s) => ({ key: s.q, label: s.q, value: s.n }))} empty="Hamma qidiruv natija bergan." />
        </Card>
      </div>

      <Card title="Do'konlar: ko'rishdan aloqagacha">
        <p className="-mt-3 text-muted">
          {views.value} marta ochilgan, {contacts.value} marta aloqa bosilgan: har 100 ta ko&apos;rishdan {views.value ? Math.round((contacts.value / views.value) * 100) : 0} tasi.
          {Object.keys(now.contacts).length > 0 && ` Shundan ${Object.entries(now.contacts).map(([k, n]) => `${CONTACT_LABEL[k] ?? k} ${n}`).join(", ")}.`}
        </p>
        {now.stores.length ? (
          <ul className="mt-4">
            {now.stores.slice(0, 15).map((s) => (
              <li key={s.id} className="grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-x-4 border-b border-line py-3 last:border-0 sm:grid-cols-[4rem_minmax(0,1fr)_7rem_7rem_4rem]">
                <FloorPlate level={Number(s.unit_code[0])} code={s.unit_code} />
                <span className="min-w-0 font-medium">{s.name}</span>
                <span className="text-right tabular-nums">{s.views} ko&apos;rish</span>
                <span className="col-start-2 tabular-nums text-muted sm:col-start-4 sm:text-right">{s.contacts} aloqa</span>
                <span className="text-right tabular-nums text-muted">{percent(s.contacts, s.views)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-muted">Bu davrda do&apos;kon ochilmagan.</p>
        )}
      </Card>

      <Card title="Aksiyalar">
        <Bars rows={now.promotions.slice(0, 10).map((p) => ({ key: p.id, label: p.title, note: p.store ?? "Savdo markazi", value: p.views }))} empty="Bu davrda aksiya ochilmagan." />
      </Card>
    </div>
  );
}

function KpiTile({ kpi, partial }: { kpi: Kpi; partial: boolean }) {
  const diff = change(kpi.value, kpi.before);
  const than = partial ? "Oldingi davrning shu paytidan" : "Oldingi davrdan";
  return (
    <li className="rounded-2xl bg-paper p-5 ring-1 ring-line">
      <p className="font-medium">{kpi.label}</p>
      <p className="mt-2 font-display text-4xl font-bold tracking-tight tabular-nums">{kpi.value}</p>
      <p className="mt-2 text-sm text-muted">{diff === null ? "Oldingi davrda bo'lmagan" : diff === 0 ? "Oldingi davrdagidek" : `${than} ${Math.abs(diff)}% ${diff > 0 ? "ko'p" : "kam"} (${kpi.before})`}</p>
    </li>
  );
}

function Bars({ rows, empty }: { rows: { key: string; label: ReactNode; note?: string; value: number }[]; empty: string }) {
  if (!rows.length) return <p className="text-muted">{empty}</p>;
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.key}>
          <span className="flex items-baseline justify-between gap-4">
            <span className="min-w-0 break-words">
              {r.label}
              {r.note && <span className="ml-2 text-sm text-muted">{r.note}</span>}
            </span>
            <span className="tabular-nums">{r.value}</span>
          </span>
          <span className="mt-1 block h-1.5 rounded-r bg-floor-1" style={{ width: `${Math.max(1, (r.value / max) * 100)}%` }} aria-hidden />
        </li>
      ))}
    </ul>
  );
}

function Table({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full text-right tabular-nums">
        <thead>
          <tr className="border-b border-line text-muted">
            {head.map((h, i) => (
              <th key={h} scope="col" className={`py-2 font-medium ${i === 0 ? "text-left" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-line last:border-0">
              {r.map((c, i) => (i === 0 ? <th key={i} scope="row" className="py-2 text-left font-normal">{c}</th> : <td key={i} className="py-2">{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
