import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdminForm, SelectField, SubmitButton, TextArea, TextField } from "@/components/admin/form";
import { Card, Loading, PageHead } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { loadTenant } from "@/lib/admin/business";
import { TIERS } from "@/lib/admin/commerce";
import { adminCatalog } from "@/lib/admin/content";
import { saveTenant } from "../actions";

export const metadata: Metadata = { title: "Ijarachi" };

export default function TenantPage({ params }: PageProps<"/admin/tenants/[id]">) {
  return <Suspense fallback={<Loading />}>{params.then(({ id }) => <TenantEditor id={id} />)}</Suspense>;
}

async function TenantEditor({ id }: { id: string }) {
  const admin = await requireAdmin("tenants:edit");
  const store = (await adminCatalog(admin)).all.find((s) => s.id === id);
  if (!store) notFound();
  const t = await loadTenant(admin, id);

  return (
    <div className="max-w-4xl space-y-6">
      <PageHead title={store.name} lead={`${store.unit_code}-joy, ${store.category.name_uz}`} back={{ href: "/admin/tenants", label: "Ijarachilar" }}>
        <Link href={`/admin/stores/${id}`} className="rounded-xl bg-paper px-5 py-3 font-medium ring-1 ring-line hover:ring-ink">
          Do&apos;kon ma&apos;lumoti
        </Link>
      </PageHead>
      <AdminForm action={saveTenant.bind(null, id)}>
        {t && <input type="hidden" name="seen" value={t.updated_at} />}
        <Card title="Kompaniya">
          <div className="grid gap-6 md:grid-cols-2">
            <TextField name="company_name" label="Kompaniya nomi" defaultValue={t?.company_name} />
            <TextField name="contact_name" label="Mas'ul shaxs" defaultValue={t?.contact_name} />
            <TextField name="contact_phone" type="tel" label="Telefoni" defaultValue={t?.contact_phone} placeholder="+998 90 123 45 67" />
            <TextField name="contact_email" type="email" label="Emaili" defaultValue={t?.contact_email} />
          </div>
        </Card>
        <Card title="Shartnoma">
          <div className="grid gap-6 md:grid-cols-2">
            <TextField name="contract_start" type="date" label="Boshlangan" defaultValue={t?.contract_start} />
            <TextField name="contract_end" type="date" label="Tugaydi" defaultValue={t?.contract_end} hint="60 kun qolganda ro'yxatda belgilanadi." />
            <SelectField name="tier" label="Daraja" defaultValue={t?.tier ?? "silver"} hint="Daraja aksiyalar sonini va bosh sahifadagi o'rinni belgilaydi." options={Object.entries(TIERS).map(([value, x]) => ({ value, label: `${x.label}: ${x.text}` }))} />
          </div>
          <div className="mt-6">
            <TextArea name="notes" label="Ichki izoh" defaultValue={t?.notes} hint="Faqat superadmin ko'radi." />
          </div>
        </Card>
        <SubmitButton>Saqlash</SubmitButton>
      </AdminForm>
    </div>
  );
}
