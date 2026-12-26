import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PROMO_TONE } from "@/components/admin/styles";
import { Badge, Empty, Loading, Notice, PageHead, PrimaryLink, Tabs } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCatalog, adminPromotions } from "@/lib/admin/content";
import { lastDay, showDay, toDay } from "@/lib/admin/dates";
import { PROMO_STATE, type PromoState } from "@/lib/admin/validate";

export const metadata: Metadata = { title: "Aksiyalar" };

export default function PromotionsPage({ searchParams }: PageProps<"/admin/promotions">) {
  return <Suspense fallback={<Loading />}>{searchParams.then((sp) => <Promotions state={sp.holat} deleted={Boolean(sp.ochirildi)} />)}</Suspense>;
}

async function Promotions({ state, deleted }: { state: unknown; deleted: boolean }) {
  const admin = await requireAdmin("promos:list");
  const { all } = await adminCatalog(admin);
  const promos = await adminPromotions(admin, all);
  const active = typeof state === "string" && state in PROMO_STATE ? (state as PromoState) : undefined;
  const order = Object.keys(PROMO_STATE);
  const shown = promos.filter((p) => !active || p.state === active).sort((a, b) => order.indexOf(a.state) - order.indexOf(b.state));

  return (
    <div className="max-w-6xl space-y-6">
      <PageHead title="Aksiyalar">
        <PrimaryLink href="/admin/promotions/new">Aksiya qo&apos;shish</PrimaryLink>
      </PageHead>
      {deleted && <Notice>Aksiya o&apos;chirildi.</Notice>}
      <Tabs
        label="Holati"
        items={[
          { href: "/admin/promotions", label: "Hammasi", active: !active, count: promos.length },
          ...(order as PromoState[]).map((k) => ({ href: `/admin/promotions?holat=${k}`, label: PROMO_STATE[k], active: active === k, count: promos.filter((p) => p.state === k).length })),
        ]}
      />
      {shown.length ? (
        <ul className="overflow-hidden rounded-2xl bg-paper ring-1 ring-line">
          {shown.map((p) => (
            <li key={p.id} className="border-b border-line last:border-0">
              <Link href={`/admin/promotions/${p.id}`} className="grid gap-x-6 gap-y-2 px-4 py-4 hover:bg-mist sm:grid-cols-[minmax(0,1fr)_auto_10rem] sm:items-center sm:px-6">
                <span className="min-w-0">
                  <span className="block font-semibold">{p.title_uz}</span>
                  <span className="block text-muted">{p.store ? `${p.store.name}, ${p.store.unit_code}` : "Butun savdo markazi"}</span>
                </span>
                <span className="tabular-nums text-muted">
                  {showDay(toDay(p.starts_at))} – {showDay(lastDay(p.ends_at))}
                </span>
                <span className="sm:text-right">
                  <Badge tone={PROMO_TONE[p.state]}>{PROMO_STATE[p.state]}</Badge>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>Bu holatda aksiya yo&apos;q.</Empty>
      )}
    </div>
  );
}
