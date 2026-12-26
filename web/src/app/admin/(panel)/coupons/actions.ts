"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { loadCoupons } from "@/lib/admin/business";
import { cleanCode, COUPON_CODE, COUPON_FIELDS, couponChangeError, couponSchema } from "@/lib/admin/commerce";
import { adminDb, must } from "@/lib/admin/db";
import type { Admin } from "@/lib/admin/roles";
import { CHANGED_MEANWHILE, parseForm, seenAt, type FormState } from "@/lib/admin/validate";
import { rateLimit } from "@/lib/ratelimit";

/** Like promotions: what a tenant saves is shown to shoppers only after the mall approves it. */
function withApproval<T extends { store_id: string; is_active: boolean }>(admin: Admin, data: T) {
  return admin.role === "tenant" ? { ...data, store_id: admin.storeId!, is_active: false, pending_review: true } : { ...data, pending_review: false };
}

export async function createCoupon(_: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin("coupons:list");
  const { data, state } = parseForm(couponSchema, form, COUPON_FIELDS);
  if (!data) return state;
  const row = withApproval(admin, data);
  await requireAdmin("coupon:edit", { storeId: row.store_id });
  const saved = must<{ id: string }>(await adminDb(admin).from("coupons").insert(row).select("id").single());
  updateTag("coupons");
  redirect(`/admin/coupons/${saved.id}?yangi=1`);
}

export async function updateCoupon(id: string, _: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin("coupons:list");
  const before = (await loadCoupons(admin)).find((c) => c.id === id); // a tenant's list holds only its own
  if (!before) return { error: "Kupon topilmadi." };
  await requireAdmin("coupon:edit", { storeId: before.store_id });
  const { data, state } = parseForm(couponSchema, form, COUPON_FIELDS);
  if (!data) return state;
  const row = withApproval(admin, data);
  const fields = couponChangeError(before, before.issued, row, admin.role === "tenant");
  if (fields) return { error: "Xaridorlar allaqachon kod olgan.", fields };

  let update = adminDb(admin).from("coupons").update(row).eq("id", id).eq("updated_at", seenAt(form));
  if (admin.role === "tenant") update = update.eq("store_id", admin.storeId!);
  if (!must<{ id: string }[]>(await update.select("id")).length) return { error: CHANGED_MEANWHILE };
  updateTag("coupons");
  return { ok: admin.role === "tenant" ? "Saqlandi. Savdo markazi tasdiqlagach botda chiqadi." : "Saqlandi. Botda va saytda yangilandi." };
}

export type RedeemState = { status?: string; code?: string; title?: string; percent?: number; conditions?: string | null; store?: string; redeemed_at?: string; error?: string };

/** The cashier checks the code first (commit = false) and marks it used with a second press. */
export async function redeemCoupon(_: RedeemState, form: FormData): Promise<RedeemState> {
  const admin = await requireAdmin("coupon:redeem");
  if (!(await rateLimit(`redeem:${admin.userId}`, 40, 60)).ok) return { error: "Juda ko'p urinish. Bir daqiqa kuting." };
  const code = cleanCode(form.get("code"));
  if (!COUPON_CODE.test(code)) return { code, error: "Kod 8 ta belgidan iborat, masalan: AB2C D3EF." };
  if (admin.role === "tenant" && !z.uuid().safeParse(admin.storeId).success) return { code, error: "Hisobingizga do'kon bog'lanmagan." };

  const commit = form.get("commit") === "1";
  const result = must<RedeemState>(
    await adminDb(admin).rpc("redeem_coupon", { p_code: code, p_store: admin.role === "tenant" ? admin.storeId : null, p_actor: admin.userId, p_commit: commit }),
  );
  return { ...result, code };
}
