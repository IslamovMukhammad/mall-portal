import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PROMO_TONE } from "@/components/admin/styles";
import { Badge, Loading, Notice, PageHead } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { loadCoupons } from "@/lib/admin/business";
import { adminCatalog, todayInTashkent, withStates } from "@/lib/admin/content";
import { PROMO_STATE } from "@/lib/admin/validate";
import { updateCoupon } from "../actions";
import { CouponForm } from "../CouponForm";

export const metadata: Metadata = { title: "Kupon" };

export default function CouponPage({ params, searchParams }: PageProps<"/admin/coupons/[id]">) {
  return <Suspense fallback={<Loading />}>{Promise.all([params, searchParams]).then(([{ id }, sp]) => <EditCoupon id={id} created={sp.yangi === "1"} />)}</Suspense>;
}

async function EditCoupon({ id, created }: { id: string; created: boolean }) {
  const admin = await requireAdmin("coupons:list");
  const [{ stores }, coupons] = await Promise.all([adminCatalog(admin), loadCoupons(admin)]);
  const coupon = withStates(coupons).find((c) => c.id === id);
  if (!coupon) notFound();
  return (
    <div className="max-w-4xl space-y-6">
      <PageHead title={coupon.title} back={{ href: "/admin/coupons", label: "Kuponlar" }} />
      <p className="flex flex-wrap items-center gap-3">
        <Badge tone={PROMO_TONE[coupon.state]}>{PROMO_STATE[coupon.state]}</Badge>
        <span className="text-muted">
          {coupon.store_name}, {coupon.issued} ta kod berilgan, {coupon.redeemed} tasi ishlatilgan
        </span>
      </p>
      {created && <Notice>{coupon.state === "pending" ? "Kupon tasdiqqa yuborildi." : "Kupon qo'shildi, botda chiqadi."}</Notice>}
      <CouponForm
        coupon={coupon}
        stores={stores.filter((s) => s.status !== "vacant" || s.id === coupon.store_id)}
        tenantStore={admin.role === "tenant" ? stores[0] : undefined}
        today={todayInTashkent()}
        action={updateCoupon.bind(null, id)}
      />
    </div>
  );
}
