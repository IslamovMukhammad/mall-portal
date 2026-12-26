"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { TENANT_FIELDS, tenantSchema } from "@/lib/admin/commerce";
import { adminDb, must } from "@/lib/admin/db";
import { CHANGED_MEANWHILE, parseForm, seenAt, type FormState } from "@/lib/admin/validate";

export async function saveTenant(storeId: string, _: FormState, form: FormData): Promise<FormState> {
  if (!z.uuid().safeParse(storeId).success) return { error: "Do'kon topilmadi." };
  const admin = await requireAdmin("tenants:edit");
  const { data, state } = parseForm(tenantSchema, form, TENANT_FIELDS);
  if (!data) return state;
  const table = adminDb(admin).from("tenants");
  if (form.get("seen")) {
    const saved = must<unknown[]>(await table.update(data).eq("store_id", storeId).eq("updated_at", seenAt(form)).select("store_id"));
    if (!saved.length) return { error: CHANGED_MEANWHILE };
  } else {
    const { error } = await table.insert({ store_id: storeId, ...data });
    if (error?.code === "23505") return { error: CHANGED_MEANWHILE };
    if (error) throw new Error(error.message);
  }
  updateTag("catalog"); // the tier decides which stores come first on the home page
  return { ok: "Saqlandi." };
}
