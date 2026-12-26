import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DeleteButton } from "@/components/admin/form";
import { PROMO_TONE } from "@/components/admin/styles";
import { Badge, Loading, Notice, PageHead } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCatalog, adminPromotions, todayInTashkent } from "@/lib/admin/content";
import { can } from "@/lib/admin/roles";
import { PROMO_STATE } from "@/lib/admin/validate";
import { deletePromotion, updatePromotion } from "../actions";
import { PromotionForm } from "../PromotionForm";

export const metadata: Metadata = { title: "Aksiyani tahrirlash" };

export default function EditPromotionPage({ params, searchParams }: PageProps<"/admin/promotions/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      {Promise.all([params, searchParams]).then(([{ id }, sp]) => (
        <EditPromotion id={id} created={sp.yangi === "1"} />
      ))}
    </Suspense>
  );
}

async function EditPromotion({ id, created }: { id: string; created: boolean }) {
  const admin = await requireAdmin("promos:list");
  const { all, stores } = await adminCatalog(admin);
  // adminPromotions returns only the tenant's own rows, so someone else's id is simply "not found"
  const promo = (await adminPromotions(admin, all)).find((p) => p.id === id);
  if (!promo) notFound();

  return (
    <div className="max-w-4xl space-y-6">
      <PageHead title={promo.title_uz} back={{ href: "/admin/promotions", label: "Aksiyalar" }}>
        {promo.state === "active" && (
          <Link href={`/promotions/${promo.id}`} className="rounded-xl bg-paper px-5 py-3 font-medium ring-1 ring-line hover:ring-ink">
            Saytda ko&apos;rish
          </Link>
        )}
      </PageHead>
      <p className="flex flex-wrap items-center gap-3">
        <Badge tone={PROMO_TONE[promo.state]}>{PROMO_STATE[promo.state]}</Badge>
        <span className="text-muted">{promo.store ? `${promo.store.name}, ${promo.store.unit_code}-joy` : "Butun savdo markazi"}</span>
      </p>
      {created && <Notice>{promo.state === "pending" ? "Aksiya tasdiqqa yuborildi." : "Aksiya qo'shildi."}</Notice>}
      <PromotionForm
        promo={promo}
        stores={stores.filter((s) => s.status !== "vacant" || s.id === promo.store_id)}
        tenantStore={admin.role === "tenant" ? stores[0] : undefined}
        today={todayInTashkent()}
        action={updatePromotion.bind(null, id)}
        actions={
          can(admin, "promo:delete", { storeId: promo.store_id }) && (
            <DeleteButton action={deletePromotion.bind(null, id)} title="Aksiya o'chirilsinmi?" text={`“${promo.title_uz}” butunlay o'chadi. Vaqtincha yashirish uchun “Saytda va botda ko'rsatilsin” belgisini olib tashlash kifoya.`} />
          )
        }
      />
    </div>
  );
}
