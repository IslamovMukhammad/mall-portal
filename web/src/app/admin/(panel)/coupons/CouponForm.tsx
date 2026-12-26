import { AdminForm, SelectField, SubmitButton, TextArea, TextField } from "@/components/admin/form";
import { Card } from "@/components/admin/ui";
import type { CouponStats } from "@/lib/admin/commerce";
import type { AdminStore } from "@/lib/admin/content";
import { lastDay, toDay } from "@/lib/admin/dates";
import type { FormState } from "@/lib/admin/validate";

export function CouponForm({ coupon, stores, tenantStore, today, action }: {
  coupon?: CouponStats;
  stores: AdminStore[];
  tenantStore?: AdminStore;
  today: string;
  action: (s: FormState, f: FormData) => Promise<FormState>;
}) {
  return (
    <AdminForm action={action}>
      {coupon && <input type="hidden" name="seen" value={coupon.updated_at} />}
      <Card title="Chegirma">
        <div className="space-y-6">
          {tenantStore ? (
            <input type="hidden" name="store_id" value={tenantStore.id} />
          ) : (
            <SelectField name="store_id" label="Do'kon" defaultValue={coupon?.store_id} placeholder="Tanlang" options={stores.map((s) => ({ value: s.id, label: `${s.name} (${s.unit_code})` }))} />
          )}
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_10rem]">
            <TextField name="title" label="Nomi" defaultValue={coupon?.title} placeholder="Masalan: Sport kiyimga −15%" />
            <TextField name="percent" label="Chegirma, %" inputMode="numeric" defaultValue={coupon?.percent} />
          </div>
          <TextArea name="conditions" rows={2} label="Shartlari" defaultValue={coupon?.conditions} hint="Masalan: bitta xarid uchun, boshqa aksiyalar bilan qo'shilmaydi." />
        </div>
      </Card>
      <Card title="Muddati va soni">
        <div className="grid gap-6 md:grid-cols-3">
          <TextField name="starts" type="date" label="Boshlanadi" defaultValue={coupon ? toDay(coupon.starts_at) : today} />
          <TextField name="ends" type="date" label="Oxirgi kuni" defaultValue={coupon ? lastDay(coupon.ends_at) : ""} />
          <TextField name="total_limit" label="Nechta kod" inputMode="numeric" defaultValue={coupon?.total_limit ?? 100} hint="Har bir kishi bitta kod oladi." />
        </div>
        {tenantStore ? (
          <p className="mt-6 text-muted">{coupon && coupon.issued > 0 && "Xaridorlar kod olgan: endi faqat kodlar sonini oshira olasiz, qolganini savdo markazi o'zgartiradi. "}Saqlagandan keyin kuponni savdo markazi ko&apos;rib chiqadi va tasdiqlasa, u botda chiqadi.</p>
        ) : (
          <label className="mt-6 flex items-start gap-3 font-medium">
            <input type="checkbox" name="is_active" defaultChecked={coupon ? coupon.is_active || coupon.pending_review : true} className="mt-1 h-5 w-5 accent-[#2350a8]" />
            <span>
              Botda berilsin
              <span className="block font-normal text-muted">{coupon?.pending_review ? "Ijarachi yubordi. Belgini qoldirib saqlasangiz, kupon tasdiqlanadi." : "Belgi olib tashlansa, yangi kod berilmaydi va berilgan kodlar ham ishlamaydi."}</span>
            </span>
          </label>
        )}
      </Card>
      <SubmitButton>{coupon?.pending_review && !tenantStore ? "Saqlash va tasdiqlash" : "Saqlash"}</SubmitButton>
    </AdminForm>
  );
}
