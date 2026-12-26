import { AdminForm, SelectField, SubmitButton, TextArea, TextField } from "@/components/admin/form";
import { ImagesField } from "@/components/admin/ImagesField";
import { Card } from "@/components/admin/ui";
import type { AdminPromotion, AdminStore } from "@/lib/admin/content";
import { lastDay, toDay } from "@/lib/admin/dates";
import type { FormState } from "@/lib/admin/validate";

export function PromotionForm({ promo, stores, tenantStore, today, action, actions }: {
  promo?: AdminPromotion;
  stores: AdminStore[];
  tenantStore?: AdminStore; // set for a tenant: the store is fixed
  today: string;
  action: (s: FormState, f: FormData) => Promise<FormState>;
  actions?: React.ReactNode;
}) {
  return (
    <AdminForm action={action}>
      {promo && <input type="hidden" name="seen" value={promo.updated_at} />}
      <Card title="Aksiya">
        <div className="space-y-6">
          {tenantStore ? (
            <input type="hidden" name="store_id" value={tenantStore.id} />
          ) : (
            <SelectField name="store_id" label="Kimning aksiyasi" defaultValue={promo?.store_id ?? ""} placeholder="Butun savdo markazi" options={stores.map((s) => ({ value: s.id, label: `${s.name} (${s.unit_code})` }))} />
          )}
          <TextField name="title_uz" label="Sarlavha" defaultValue={promo?.title_uz} placeholder="Masalan: Qishki poyabzalga −30%" />
          <TextArea name="description_uz" label="Tavsif" defaultValue={promo?.description_uz} />
          <TextArea name="conditions_uz" rows={2} label="Shartlari" defaultValue={promo?.conditions_uz} hint="Masalan: boshqa chegirmalar bilan qo'shilmaydi." />
        </div>
      </Card>
      <Card title="Muddati">
        <div className="grid gap-6 md:grid-cols-2">
          <TextField name="starts" type="date" label="Boshlanadi" defaultValue={promo ? toDay(promo.starts_at) : today} />
          <TextField name="ends" type="date" label="Oxirgi kuni" defaultValue={promo ? lastDay(promo.ends_at) : ""} hint="Shu kun ham kiradi. Keyin aksiya saytdan o'zi yo'qoladi." />
        </div>
        {tenantStore ? (
          <p className="mt-6 text-muted">Saqlagandan keyin aksiyani savdo markazi ko&apos;rib chiqadi va tasdiqlasa, u saytda chiqadi.</p>
        ) : (
          <label className="mt-6 flex items-start gap-3 font-medium">
            <input type="checkbox" name="is_published" defaultChecked={promo ? promo.is_published || promo.pending_review : true} className="mt-1 h-5 w-5 accent-[#2350a8]" />
            <span>
              Saytda va botda ko&apos;rsatilsin
              {promo?.pending_review && <span className="block font-normal text-muted">Ijarachi yubordi. Belgini qoldirib saqlasangiz, aksiya tasdiqlanadi.</span>}
            </span>
          </label>
        )}
      </Card>
      <Card title="Rasm">
        <ImagesField name="image_url" label="Aksiya rasmi" max={1} kind="promotions" storeId={tenantStore?.id ?? promo?.store_id} defaultValue={promo?.image_url ? [promo.image_url] : []} />
      </Card>
      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton>{promo?.pending_review && !tenantStore ? "Saqlash va tasdiqlash" : "Saqlash"}</SubmitButton>
        {actions}
      </div>
    </AdminForm>
  );
}
