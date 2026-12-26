import type { Metadata } from "next";
import { Suspense } from "react";
import { Columns } from "@/components/admin/Columns";
import { AdminForm, FileField, SelectField, SubmitButton, TextField } from "@/components/admin/form";
import { TIER_TONE } from "@/components/admin/styles";
import { Badge, Card, Loading, Notice, PageHead, Tabs } from "@/components/admin/ui";
import { FloorPlate } from "@/components/FloorPlate";
import { requireAdmin } from "@/lib/admin/auth";
import { loadSales } from "@/lib/admin/business";
import { shortSum, TIERS, type Tier } from "@/lib/admin/commerce";
import { adminCatalog, todayInTashkent } from "@/lib/admin/content";
import { can } from "@/lib/admin/roles";
import { importSales, saveSale } from "./actions";

export const metadata: Metadata = { title: "Savdo" };

const MONTHS = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];

export default function SalesPage({ searchParams }: PageProps<"/admin/sales">) {
  return <Suspense fallback={<Loading />}>{searchParams.then((sp) => <Sales asked={Number(sp.yil)} />)}</Suspense>;
}

async function Sales({ asked }: { asked: number }) {
  const admin = await requireAdmin("sales:view");
  const thisYear = Number(todayInTashkent().slice(0, 4));
  const years = [thisYear - 1, thisYear];
  const year = years.includes(asked) ? asked : thisYear;
  const [report, { all }] = await Promise.all([loadSales(admin, `${year}-01-01`, `${year + 1}-01-01`), adminCatalog(admin)]);

  const months = MONTHS.map((label, i) => ({ key: `${year}-${String(i + 1).padStart(2, "0")}`, label }));
  const series = (tier?: Tier) =>
    months.map((m) => {
      const sum = report.by_month.filter((r) => r.month === m.key && (!tier || r.tier === tier)).reduce((n, r) => n + r.amount, 0);
      return { key: m.key, label: `${m.label} ${year}`, tick: m.label, value: Math.round(sum / 1e6) };
    });
  const tierMax = Math.max(...(Object.keys(TIERS) as Tier[]).flatMap((t) => series(t).map((d) => d.value)));
  const total = report.by_store.reduce((n, s) => n + s.amount, 0);
  const top = report.by_store[0]?.amount ?? 1;

  return (
    <div className="max-w-6xl space-y-6">
      <PageHead title="Savdo" lead="Ijarachilar topshirgan oylik savdo. Faqat superadmin va analitik ko'radi." />
      <Notice tone="wait">Demo: bu yerdagi summalar o&apos;ylab topilgan. Haqiqiy loyihada ular ijarachi hisobotidan yoki kassa tizimidan keladi.</Notice>
      <Tabs label="Yil" items={years.map((y) => ({ href: `/admin/sales?yil=${y}`, label: String(y), active: y === year }))} />

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <li className="rounded-2xl bg-paper p-5 ring-1 ring-line">
          <p className="font-medium">Jami</p>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight">{shortSum(total)}</p>
          <p className="mt-2 text-sm text-muted">so&apos;m, {report.by_store.length} ta do&apos;kon</p>
        </li>
        {(Object.keys(TIERS) as Tier[]).reverse().map((t) => {
          const stores = report.by_store.filter((s) => s.tier === t);
          const sum = stores.reduce((n, s) => n + s.amount, 0);
          return (
            <li key={t} className="rounded-2xl bg-paper p-5 ring-1 ring-line">
              <p className="font-medium">{TIERS[t].label}</p>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight">{shortSum(sum)}</p>
              <p className="mt-2 text-sm text-muted">{stores.length ? `${stores.length} ta do'kon, o'rtacha ${shortSum(sum / stores.length)}` : "Do'kon yo'q"}</p>
            </li>
          );
        })}
      </ul>

      <Card title="Oylar bo'yicha">
        <Columns title="Butun savdo markazi" unit="mln so'm" data={series()} />
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {(Object.keys(TIERS) as Tier[]).reverse().map((t) => (
            <Columns key={t} title={TIERS[t].label} unit="mln so'm" scaleTo={tierMax} data={series(t).map((d, i) => ({ ...d, tick: i % 2 === 0 ? d.tick : undefined }))} />
          ))}
        </div>
      </Card>

      {can(admin, "sales:edit") && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Bitta do'kon">
            <AdminForm action={saveSale}>
              <SelectField name="store_id" label="Do'kon" placeholder="Tanlang" options={all.filter((s) => s.status !== "vacant").map((s) => ({ value: s.id, label: `${s.name} (${s.unit_code})` }))} />
              <TextField name="month" type="month" label="Oy" max={todayInTashkent().slice(0, 7)} />
              <TextField name="amount" label="Savdo, so'm" inputMode="numeric" placeholder="125 000 000" />
              <SubmitButton>Saqlash</SubmitButton>
            </AdminForm>
          </Card>
          <Card title="CSV fayldan">
            <AdminForm action={importSales}>
              <FileField name="file" label="Fayl" accept=".csv,text/csv,text/plain" hint="Bitta xato bo'lsa ham hech narsa saqlanmaydi, xato qatorlar ko'rsatiladi." />
              <div>
                <p className="font-medium">Fayl shunday ko&apos;rinishda bo&apos;lsin:</p>
                <pre className="mt-2 overflow-x-auto rounded-xl bg-mist p-4 text-sm">{`joy;oy;summa\n1-01;${year}-11;125000000\n3-04;${year}-11;98000000`}</pre>
              </div>
              <SubmitButton>Yuklash</SubmitButton>
            </AdminForm>
          </Card>
        </div>
      )}

      <Card title="Do'konlar">
        {report.by_store.length ? (
          <ol>
            {report.by_store.map((s) => (
              <li key={s.store_id} className="grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-line py-3 last:border-0 sm:grid-cols-[4rem_minmax(0,14rem)_minmax(0,1fr)_7rem_6rem]">
                <FloorPlate level={Number(s.unit_code[0])} code={s.unit_code} />
                <span className="min-w-0 font-medium">{s.name}</span>
                <span className="hidden sm:block" aria-hidden>
                  <span className="block h-1.5 rounded-r bg-floor-1" style={{ width: `${Math.max(1, (s.amount / top) * 100)}%` }} />
                </span>
                <span className="text-right tabular-nums">{shortSum(s.amount)}</span>
                <span className="col-start-2 sm:col-start-5 sm:text-right">
                  <Badge tone={TIER_TONE[s.tier as Tier]}>{TIERS[s.tier as Tier].label}</Badge>
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-muted">{year}-yil uchun savdo kiritilmagan.</p>
        )}
      </Card>
    </div>
  );
}
