import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PROMO_TONE } from "@/components/admin/styles";
import { Badge, Empty, Loading, PageHead, PrimaryLink } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { loadCoupons } from "@/lib/admin/business";
import { withStates } from "@/lib/admin/content";
import { lastDay, showDay } from "@/lib/admin/dates";
import { PROMO_STATE } from "@/lib/admin/validate";

export const metadata: Metadata = { title: "Kuponlar" };

export default function CouponsPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Coupons />
    </Suspense>
  );
}

async function Coupons() {
  const admin = await requireAdmin("coupons:list");
  const coupons = withStates(await loadCoupons(admin));

  return (
    <div className="max-w-6xl space-y-6">
      <PageHead title="Kuponlar" lead="Xaridor kodni Telegram botda oladi, do'kon uni kassada ishlatildi deb belgilaydi.">
        <PrimaryLink href="/admin/coupons/redeem">Kodni ishlatish</PrimaryLink>
        <Link href="/admin/coupons/new" className="rounded-xl bg-paper px-5 py-3 font-medium ring-1 ring-line hover:ring-ink">
          Kupon qo&apos;shish
        </Link>
      </PageHead>
      {coupons.length ? (
        <ul className="overflow-hidden rounded-2xl bg-paper ring-1 ring-line">
          {coupons.map((c) => (
            <li key={c.id} className="border-b border-line last:border-0">
              <Link href={`/admin/coupons/${c.id}`} className="grid gap-x-6 gap-y-2 px-4 py-4 hover:bg-mist sm:px-6 lg:grid-cols-[minmax(0,1fr)_16rem_9rem_10rem] lg:items-center">
                <span className="min-w-0">
                  <span className="block font-semibold">{c.title}</span>
                  <span className="block text-muted">
                    {c.store_name}, {c.unit_code}
                  </span>
                </span>
                <span>
                  <span className="block tabular-nums">
                    {c.issued} / {c.total_limit} berilgan, {c.redeemed} ishlatilgan
                  </span>
                  <span className="mt-1.5 block h-1.5 rounded bg-mist" aria-hidden>
                    <span className="block h-1.5 rounded bg-floor-1" style={{ width: `${Math.min(100, (c.issued / c.total_limit) * 100)}%` }} />
                  </span>
                </span>
                <span className="tabular-nums text-muted">{showDay(lastDay(c.ends_at))} gacha</span>
                <span className="lg:text-right">
                  <Badge tone={PROMO_TONE[c.state]}>{PROMO_STATE[c.state]}</Badge>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>Hali kupon yo&apos;q.</Empty>
      )}
    </div>
  );
}
