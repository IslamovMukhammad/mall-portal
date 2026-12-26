import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading, PageHead } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCatalog, todayInTashkent } from "@/lib/admin/content";
import { createPromotion } from "../actions";
import { PromotionForm } from "../PromotionForm";

export const metadata: Metadata = { title: "Yangi aksiya" };

export default function NewPromotionPage() {
  return (
    <div className="max-w-4xl space-y-6">
      <PageHead title="Yangi aksiya" back={{ href: "/admin/promotions", label: "Aksiyalar" }} />
      <Suspense fallback={<Loading />}>
        <NewPromotion />
      </Suspense>
    </div>
  );
}

async function NewPromotion() {
  const admin = await requireAdmin("promos:list");
  const { stores } = await adminCatalog(admin);
  return (
    <PromotionForm
      stores={stores.filter((s) => s.status !== "vacant")}
      tenantStore={admin.role === "tenant" ? stores[0] : undefined}
      today={todayInTashkent()}
      action={createPromotion}
    />
  );
}
