import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { STATUS_TONE } from "@/components/admin/styles";
import { Badge, Card, Loading, Notice, PageHead, PrimaryLink } from "@/components/admin/ui";
import { loadReport } from "@/lib/admin/analytics";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCatalog, adminPromotions, endsWithin, todayInTashkent } from "@/lib/admin/content";
import { showDay } from "@/lib/admin/dates";
import { change, kpis } from "@/lib/admin/report";
import { can, type Admin } from "@/lib/admin/roles";
import { STORE_STATUS } from "@/lib/admin/validate";
import { untilLabel } from "@/lib/promotions";

export const metadata: Metadata = { title: "Bosh panel" };

export default function AdminHome({ searchParams }: PageProps<"/admin">) {
  return <Suspense fallback={<Loading />}>{searchParams.then((sp) => <Home denied={sp.xato === "ruxsat"} />)}</Suspense>;
}

async function Home({ denied }: { denied: boolean }) {
  const admin = await requireAdmin();
  return (
    <div className="max-w-6xl space-y-6">
      <PageHead title="Bosh panel" lead={showDay(todayInTashkent())} />
      {denied && (
        <div role="alert">
          <Notice tone="bad">Bu bo&apos;limga sizning rolingiz bilan kirib bo&apos;lmaydi.</Notice>
        </div>
      )}
      {can(admin, "analytics:view") && (
        <Suspense fallback={<Loading />}>
          <Today admin={admin} />
        </Suspense>
      )}
      {can(admin, "promos:list") && (
        <Suspense fallback={<Loading />}>
          <Attention admin={admin} />
        </Suspense>
      )}
    </div>
  );
}

async function Today({ admin }: { admin: Admin }) {
  const { now, before } = await loadReport(admin, { davr: "kun" });
  return (
    <Card title="Bugun">
      <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
        {kpis(now, before).map((k) => {
          const diff = change(k.value, k.before);
          return (
            <li key={k.key}>
              <p className="font-display text-4xl font-bold tracking-tight tabular-nums">{k.value}</p>
              <p className="mt-1 font-medium">{k.label}</p>
              <p className="text-sm text-muted">{diff === null ? "Kecha bo'lmagan" : `Kecha kun bo'yi: ${k.before}`}</p>
            </li>
          );
        })}
      </ul>
      <Link href="/admin/analytics" className="mt-6 inline-block font-medium underline underline-offset-4">
        To&apos;liq hisobot
      </Link>
    </Card>
  );
}

/** What needs a person today: approvals first, then promotions about to end. */
async function Attention({ admin }: { admin: Admin }) {
  const { all, stores } = await adminCatalog(admin);
  const promos = await adminPromotions(admin, all);
  const pending = promos.filter((p) => p.state === "pending");
  const ending = endsWithin(promos, 3);
  const tenant = admin.role === "tenant";
  const closed = stores.filter((s) => s.status === "renovation" || s.status === "closed");

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card title={tenant ? "Tasdiq kutayotgan aksiyalarim" : "Tasdiqlash kerak"}>
        {pending.length ? (
          <ul className="space-y-4">
            {pending.slice(0, 6).map((p) => (
              <li key={p.id}>
                <Link href={`/admin/promotions/${p.id}`} className="font-medium underline underline-offset-4">
                  {p.title_uz}
                </Link>
                <p className="text-muted">{p.store?.name ?? "Savdo markazi"}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">{tenant ? "Hozir kutayotgan aksiya yo'q." : "Ijarachilardan yangi aksiya kelmagan."}</p>
        )}
      </Card>
      <Card title="Uch kun ichida tugaydi">
        {ending.length ? (
          <ul className="space-y-4">
            {ending.map((p) => (
              <li key={p.id}>
                <Link href={`/admin/promotions/${p.id}`} className="font-medium underline underline-offset-4">
                  {p.title_uz}
                </Link>
                <p className="text-muted">
                  {p.store?.name ?? "Savdo markazi"}, {untilLabel(p)}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">Yaqin kunlarda tugaydigan aksiya yo&apos;q.</p>
        )}
      </Card>
      {tenant && stores[0] && (
        <Card title={stores[0].name}>
          <Badge tone={STATUS_TONE[stores[0].status]}>{STORE_STATUS[stores[0].status]}</Badge>
          <p className="mb-6 mt-3 text-muted">
            {stores[0].floor.level}-qavat, {stores[0].unit_code}-joy
          </p>
          <PrimaryLink href={`/admin/stores/${stores[0].id}`}>Ma&apos;lumotni yangilash</PrimaryLink>
        </Card>
      )}
      {!tenant && closed.length > 0 && (
        <Card title="Hozir ishlamayotgan do'konlar">
          <ul className="space-y-3">
            {closed.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-3">
                <Link href={`/admin/stores/${s.id}`} className="font-medium underline underline-offset-4">
                  {s.name}
                </Link>
                <Badge tone={STATUS_TONE[s.status]}>{STORE_STATUS[s.status]}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
