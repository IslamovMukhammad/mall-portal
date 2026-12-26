"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { TENANT_FIELDS, tenantSchema } from "@/lib/admin/commerce";
import { adminDb } from "@/lib/admin/db";
import { parseForm, type FormState } from "@/lib/admin/validate";

export async function saveTenant(storeId: string, _: FormState, form: FormData): Promise<FormState> {
  if (!z.uuid().safeParse(storeId).success) return { error: "Do'kon topilmadi." };
  const admin = await requireAdmin("tenants:edit");
  const { data, state } = parseForm(tenantSchema, form, TENANT_FIELDS);
  if (!data) return state;
  const { error } = await adminDb(admin).from("tenants").upsert({ store_id: storeId, ...data }, { onConflict: "store_id" });
  if (error) throw new Error(error.message);
  updateTag("catalog"); // the tier decides which stores come first on the home page
  return { ok: "Saqlandi." };
}
