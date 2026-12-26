import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading, PageHead } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCatalog } from "@/lib/admin/content";
import { createStore } from "../actions";
import { StoreForm } from "../StoreForm";

export const metadata: Metadata = { title: "Yangi do'kon" };

export default function NewStorePage() {
  return (
    <div className="max-w-4xl space-y-6">
      <PageHead title="Yangi do'kon" back={{ href: "/admin/stores", label: "Do'konlar" }} />
      <Suspense fallback={<Loading />}>
        <NewStore />
      </Suspense>
    </div>
  );
}

async function NewStore() {
  const admin = await requireAdmin("store:create");
  const { all, categories } = await adminCatalog(admin);
  const taken = new Set(all.filter((s) => s.status !== "vacant").map((s) => s.unit_code));
  return <StoreForm categories={categories} taken={taken} tenant={false} action={createStore} />;
}
