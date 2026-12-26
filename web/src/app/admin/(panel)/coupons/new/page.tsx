import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading, PageHead } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCatalog, todayInTashkent } from "@/lib/admin/content";
import { createCoupon } from "../actions";
import { CouponForm } from "../CouponForm";

export const metadata: Metadata = { title: "Yangi kupon" };

export default function NewCouponPage() {
  return (
    <div className="max-w-4xl space-y-6">
      <PageHead title="Yangi kupon" back={{ href: "/admin/coupons", label: "Kuponlar" }} />
      <Suspense fallback={<Loading />}>
        <NewCoupon />
      </Suspense>
    </div>
  );
}

async function NewCoupon() {
  const admin = await requireAdmin("coupons:list");
  const { stores } = await adminCatalog(admin);
  return <CouponForm stores={stores.filter((s) => s.status !== "vacant")} tenantStore={admin.role === "tenant" ? stores[0] : undefined} today={todayInTashkent()} action={createCoupon} />;
}
