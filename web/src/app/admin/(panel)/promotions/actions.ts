"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { adminDb, must } from "@/lib/admin/db";
import { removeMedia } from "@/lib/admin/media";
import type { Admin } from "@/lib/admin/roles";
import { CHANGED_MEANWHILE, explainDbError, foreignMedia, parseForm, promotionSchema, seenAt, type FormState } from "@/lib/admin/validate";

const FIELDS = ["store_id", "title_uz", "description_uz", "conditions_uz", "image_url", "starts", "ends", "is_published"];

const BAD_IMAGE = "Rasm noto'g'ri. Uni shu sahifadan qayta yuklang.";

function refreshSite() {
  updateTag("catalog");
  updateTag("promotions");
}

/** What a tenant saves is never public by itself: it waits until the mall approves it. */
function withApproval<T extends { store_id: string | null; is_published: boolean }>(admin: Admin, data: T) {
  return admin.role === "tenant"
    ? { ...data, store_id: admin.storeId, is_published: false, pending_review: true }
    : { ...data, pending_review: false };
}

/** The store a promotion belongs to now, read from the database: the form's value is not proof. */
async function currentPromotion(admin: Admin, id: string) {
  return must<{ store_id: string | null; image_url: string | null } | null>(await adminDb(admin).from("promotions").select("store_id, image_url").eq("id", id).maybeSingle());
}

export async function createPromotion(_: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin("promos:list");
  const { data, state } = parseForm(promotionSchema, form, FIELDS);
  if (!data) return state;
  const row = withApproval(admin, data);
  await requireAdmin("promo:create", { storeId: row.store_id });
  if (admin.role === "tenant" && foreignMedia([data.image_url], [], admin.storeId!)) return { error: BAD_IMAGE };

  const { data: saved, error } = await adminDb(admin).from("promotions").insert(row).select("id").single();
  if (error) {
    const message = explainDbError(error);
    if (!message) throw new Error(error.message);
    return { error: message };
  }
  refreshSite();
  redirect(`/admin/promotions/${saved.id}?yangi=1`);
}

export async function updatePromotion(id: string, _: FormState, form: FormData): Promise<FormState> {
  if (!z.uuid().safeParse(id).success) return { error: "Aksiya topilmadi." };
  const admin = await requireAdmin("promos:list");
  const before = await currentPromotion(admin, id);
  if (!before) return { error: "Aksiya topilmadi. U o'chirilgan bo'lishi mumkin." };
  await requireAdmin("promo:edit", { storeId: before.store_id });
  const { data, state } = parseForm(promotionSchema, form, FIELDS);
  if (!data) return state;
  if (admin.role === "tenant" && foreignMedia([data.image_url], [before.image_url], admin.storeId!)) return { error: BAD_IMAGE };

  let update = adminDb(admin).from("promotions").update(withApproval(admin, data)).eq("id", id).eq("updated_at", seenAt(form));
  if (admin.role === "tenant") update = update.eq("store_id", admin.storeId!); // checked again in the same step as the write
  const { data: saved, error } = await update.select("id");
  if (error) {
    const message = explainDbError(error);
    if (!message) throw new Error(error.message);
    return { error: message };
  }
  if (!saved.length) return { error: CHANGED_MEANWHILE };
  if (before.image_url && before.image_url !== data.image_url) await removeMedia(admin, [before.image_url]);
  refreshSite();
  return { ok: admin.role === "tenant" ? "Saqlandi. Savdo markazi tasdiqlagach saytda chiqadi." : "Saqlandi. Saytda va botda ham yangilandi." };
}

export async function deletePromotion(id: string): Promise<FormState> {
  if (!z.uuid().safeParse(id).success) return { error: "Aksiya topilmadi." };
  const admin = await requireAdmin("promos:list");
  const before = await currentPromotion(admin, id);
  if (before) {
    await requireAdmin("promo:delete", { storeId: before.store_id });
    let remove = adminDb(admin).from("promotions").delete().eq("id", id);
    if (admin.role === "tenant") remove = remove.eq("store_id", admin.storeId!);
    must(await remove);
    if (before.image_url) await removeMedia(admin, [before.image_url]);
  }
  refreshSite();
  redirect("/admin/promotions?ochirildi=1");
}
