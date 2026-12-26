import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { STATUS_TONE, TIER_TONE } from "@/components/admin/styles";
import { Badge, Card, Loading, Notice, PageHead, PrimaryLink } from "@/components/admin/ui";
import { loadReport } from "@/lib/admin/analytics";
import { requireAdmin } from "@/lib/admin/auth";
import { loadCoupons, loadTenant, loadTenants } from "@/lib/admin/business";
import { contractState, TIERS } from "@/lib/admin/commerce";
import { adminCatalog, adminPromotions, endsWithin, todayInTashkent, withStates } from "@/lib/admin/content";
import { showDay } from "@/lib/admin/dates";
import { kpis } from "@/lib/admin/report";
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
        {kpis(now, before).map((k) => (
            <li key={k.key}>
              <p className="font-display text-4xl font-bold tracking-tight tabular-nums">{k.value}</p>
              <p className="mt-1 font-medium">{k.label}</p>
              <p className="text-sm text-muted">Kecha shu paytgacha: {k.before}</p>
            </li>
        ))}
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
  const tenant = admin.role === "tenant";
  const [promos, coupons, contract, contracts] = await Promise.all([
    adminPromotions(admin, all),
    loadCoupons(admin),
    tenant && admin.storeId ? loadTenant(admin, admin.storeId) : null,
    can(admin, "tenants:view") ? loadTenants(admin) : [],
  ]);
  const pending = [
    ...promos.filter((p) => p.state === "pending").map((p) => ({ id: p.id, href: `/admin/promotions/${p.id}`, title: p.title_uz, note: `Aksiya, ${p.store?.name ?? "savdo markazi"}` })),
    ...withStates(coupons).filter((c) => c.state === "pending").map((c) => ({ id: c.id, href: `/admin/coupons/${c.id}`, title: c.title, note: `Kupon, ${c.store_name}` })),
  ];
  const ending = endsWithin(promos, 3);
  const today = todayInTashkent();
  const names = new Map(all.map((s) => [s.id, s.name]));
  const expiring = contracts
    .map((t) => ({ ...t, ...contractState(t.contract_end, today) }))
    .filter((t) => t.state === "ending" || t.state === "over")
    .sort((a, b) => a.days - b.days);
  const closed = stores.filter((s) => s.status === "renovation" || s.status === "closed");

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card title={tenant ? "Tasdiq kutayotganlar" : "Tasdiqlash kerak"}>
        {pending.length ? (
          <ul className="space-y-4">
            {pending.slice(0, 6).map((p) => (
              <li key={p.id}>
                <Link href={p.href} className="font-medium underline underline-offset-4">
                  {p.title}
                </Link>
                <p className="text-muted">{p.note}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">{tenant ? "Hozir kutayotgan aksiya yoki kupon yo'q." : "Ijarachilardan yangi aksiya yoki kupon kelmagan."}</p>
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
          {contract && (
            <p className="-mt-3 mb-6 flex flex-wrap items-center gap-3">
              <Badge tone={TIER_TONE[contract.tier]}>{TIERS[contract.tier].label}</Badge>
              <span className="text-muted">
                {TIERS[contract.tier].text}
                {contract.contract_end && `. Shartnoma ${showDay(contract.contract_end)} gacha`}
              </span>
            </p>
          )}
          <PrimaryLink href={`/admin/stores/${stores[0].id}`}>Ma&apos;lumotni yangilash</PrimaryLink>
        </Card>
      )}
      {expiring.length > 0 && (
        <Card title="Shartnomasi tugayotganlar">
          <ul className="space-y-3">
            {expiring.slice(0, 6).map((t) => (
              <li key={t.store_id} className="flex flex-wrap items-center justify-between gap-3">
                <Link href={`/admin/tenants/${t.store_id}`} className="font-medium underline underline-offset-4">
                  {names.get(t.store_id)}
                </Link>
                <span className="text-muted">{t.days < 0 ? "muddati o'tgan" : t.days === 0 ? "bugun" : `${t.days} kun qoldi`}</span>
              </li>
            ))}
          </ul>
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
