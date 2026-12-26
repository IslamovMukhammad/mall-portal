import { AdminForm, SelectField, SubmitButton, TextArea, TextField } from "@/components/admin/form";
import { ImagesField } from "@/components/admin/ImagesField";
import { Card } from "@/components/admin/ui";
import type { AdminStore } from "@/lib/admin/content";
import { STORE_STATUS, type FormState } from "@/lib/admin/validate";
import { FLOOR_PLANS } from "@/lib/floorplan";
import type { Category } from "@/lib/types";

/** One form for both cases: a tenant sees only the fields it may change. */
export function StoreForm({ store, categories, taken, tenant, action, actions }: {
  store?: AdminStore;
  categories: Category[];
  taken: Set<string>; // units where another store works
  tenant: boolean;
  action: (s: FormState, f: FormData) => Promise<FormState>;
  actions?: React.ReactNode;
}) {
  const units = FLOOR_PLANS.flatMap((p) => p.units.map((u) => u.code)).filter((c) => !taken.has(c) || c === store?.unit_code);
  return (
    <AdminForm action={action} className="space-y-6">
      {store && <input type="hidden" name="seen" value={store.updated_at} />}
      {!tenant && (
        <Card title="Asosiy">
          <div className="grid gap-6 md:grid-cols-2">
            <TextField name="name" label="Do'kon nomi" defaultValue={store?.name} />
            <SelectField name="category_id" label="Toifa" defaultValue={store?.category_id} placeholder="Tanlang" options={categories.map((c) => ({ value: c.id, label: c.name_uz }))} />
            <SelectField
              name="unit_code"
              label="Joy"
              defaultValue={store?.unit_code}
              placeholder={units.length ? "Tanlang" : "Bo'sh joy yo'q"}
              hint={units.length ? "Bo'sh joylar ro'yxati. Birinchi raqam qavatni bildiradi." : "Joyni bo'shatish uchun ketgan do'kon holatini “Ko'chib ketgan” qiling."}
              options={units.map((c) => ({ value: c, label: `${c} (${c[0]}-qavat)` }))}
            />
            <SelectField name="status" label="Holati" defaultValue={store?.status ?? "active"} hint="“Ko'chib ketgan” do'kon saytdan olinadi va joyi bo'shaydi." options={Object.entries(STORE_STATUS).map(([value, label]) => ({ value, label }))} />
          </div>
        </Card>
      )}
      <Card title="Xaridor ko'radigan ma'lumot">
        <div className="space-y-6">
          <TextField name="short_description_uz" label="Qisqa tavsif" defaultValue={store?.short_description_uz} hint="Bitta gap. Kartochkada va botda chiqadi." />
          <TextArea name="description_uz" label="To'liq tavsif" defaultValue={store?.description_uz} />
          <TextArea name="product_types" rows={2} label="Nima sotiladi" defaultValue={store?.product_types.join(", ")} hint="Vergul bilan ajrating: krossovka, etik, tufli. Qidiruv shu so'zlardan topadi." />
          {!tenant && (
            <div className="grid gap-6 md:grid-cols-2">
              <TextField name="aliases" label="Boshqa yozilishlari" defaultValue={store?.aliases.join(", ")} hint="Masalan, kirillcha nomi: Норд спорт" />
              <TextField name="origin" label="Tovarlar qayerdan" defaultValue={store?.origin} hint="Masalan: Turkiya" />
            </div>
          )}
        </div>
      </Card>
      <Card title="Aloqa">
        <div className="grid gap-6 md:grid-cols-2">
          <TextField name="phone" type="tel" label="Telefon" defaultValue={store?.phone} placeholder="+998 90 123 45 67" />
          <TextField name="hours" label="Ish vaqti" defaultValue={store?.hours} placeholder="10:00–22:00" hint="Bo'sh qolsa, savdo markazi ish vaqti chiqadi." />
          <TextField name="telegram" label="Telegram" defaultValue={store?.telegram} placeholder="nordsport" />
          <TextField name="instagram" label="Instagram" defaultValue={store?.instagram} placeholder="nordsport" />
        </div>
      </Card>
      <Card title="Rasmlar">
        <div className="grid gap-8 md:grid-cols-[16rem_1fr]">
          <ImagesField name="logo_url" label="Logotip" max={1} kind="stores" storeId={store?.id} defaultValue={store?.logo_url ? [store.logo_url] : []} />
          <ImagesField name="photos" label="Do'kon suratlari" max={6} kind="stores" storeId={store?.id} defaultValue={store?.photos ?? []} />
        </div>
      </Card>
      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton>Saqlash</SubmitButton>
        {actions}
      </div>
    </AdminForm>
  );
}
