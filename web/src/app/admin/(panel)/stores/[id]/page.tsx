import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DeleteButton } from "@/components/admin/form";
import { STATUS_TONE } from "@/components/admin/styles";
import { Badge, Loading, Notice, PageHead } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCatalog } from "@/lib/admin/content";
import { can } from "@/lib/admin/roles";
import { STORE_STATUS } from "@/lib/admin/validate";
import { deleteStore, updateStore } from "../actions";
import { StoreForm } from "../StoreForm";

export const metadata: Metadata = { title: "Do'konni tahrirlash" };

export default function EditStorePage({ params, searchParams }: PageProps<"/admin/stores/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      {Promise.all([params, searchParams]).then(([{ id }, sp]) => (
        <EditStore id={id} created={sp.yangi === "1"} />
      ))}
    </Suspense>
  );
}

async function EditStore({ id, created }: { id: string; created: boolean }) {
  const admin = await requireAdmin("store:edit", { storeId: id });
  const { all, stores, categories } = await adminCatalog(admin);
  const store = stores.find((s) => s.id === id);
  if (!store) notFound();
  const taken = new Set(all.filter((s) => s.status !== "vacant" && s.id !== id).map((s) => s.unit_code));

  return (
    <div className="max-w-4xl space-y-6">
      <PageHead title={store.name} back={{ href: "/admin/stores", label: admin.role === "tenant" ? "Mening do'konim" : "Do'konlar" }}>
        {store.status !== "vacant" && (
          <Link href={`/stores/${store.slug}`} className="rounded-xl bg-paper px-5 py-3 font-medium ring-1 ring-line hover:ring-ink">
            Saytda ko&apos;rish
          </Link>
        )}
      </PageHead>
      <p className="flex flex-wrap items-center gap-3">
        <Badge tone={STATUS_TONE[store.status]}>{STORE_STATUS[store.status]}</Badge>
        <span className="text-muted">
          {store.unit_code}-joy, {store.category.name_uz}
        </span>
      </p>
      {created && <Notice>Do&apos;kon qo&apos;shildi va saytda ko&apos;rinadi. Endi rasm va aksiya qo&apos;shishingiz mumkin.</Notice>}
      <StoreForm
        store={store}
        categories={categories}
        taken={taken}
        tenant={admin.role === "tenant"}
        action={updateStore.bind(null, id)}
        actions={
          can(admin, "store:delete", { storeId: id }) && (
            <DeleteButton
              action={deleteStore.bind(null, id)}
              title={`“${store.name}” o'chirilsinmi?`}
              text="Do'kon bilan birga uning aksiyalari, kuponlari va savdo tarixi ham butunlay o'chadi. Do'kon ko'chib ketgan bo'lsa, o'chirish o'rniga holatini “Ko'chib ketgan” qiling."
            />
          )
        }
      />
    </div>
  );
}
