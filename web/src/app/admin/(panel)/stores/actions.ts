"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { adminDb, must } from "@/lib/admin/db";
import { removeMedia } from "@/lib/admin/media";
import { CHANGED_MEANWHILE, explainDbError, floorOfUnit, foreignMedia, parseForm, seenAt, slugify, storeSchema, tenantStoreSchema, type FormState } from "@/lib/admin/validate";

/** The site's cached catalog is dropped, so the change is visible at once. The bot reads the database directly. */
function refreshSite() {
  updateTag("catalog");
  updateTag("promotions");
}

export async function createStore(_: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin("store:create");
  const { data, state } = parseForm(storeSchema, form, Object.keys(storeSchema.shape));
  if (!data) return state;

  const db = adminDb(admin);
  const base = slugify(data.name);
  const taken = new Set(must<{ slug: string }[]>(await db.from("stores").select("slug")).map((r) => r.slug));
  let slug = base;
  for (let i = 2; taken.has(slug); i++) slug = `${base}-${i}`;

  const { data: row, error } = await db.from("stores").insert({ ...data, slug, floor_id: floorOfUnit(data.unit_code) }).select("id").single();
  if (error) {
    const message = explainDbError(error);
    if (!message) throw new Error(error.message);
    return { error: message };
  }
  refreshSite();
  redirect(`/admin/stores/${row.id}?yangi=1`);
}

export async function updateStore(id: string, _: FormState, form: FormData): Promise<FormState> {
  if (!z.uuid().safeParse(id).success) return { error: "Do'kon topilmadi." };
  const admin = await requireAdmin("store:edit", { storeId: id });
  // A tenant's form is read with the short schema, so extra fields it sends are ignored.
  const schema = admin.role === "tenant" ? tenantStoreSchema : storeSchema;
  const { data, state } = parseForm(schema, form, Object.keys(schema.shape));
  if (!data) return state;

  const db = adminDb(admin);
  const before = must<{ logo_url: string | null; photos: string[] } | null>(await db.from("stores").select("logo_url, photos").eq("id", id).maybeSingle());
  if (!before) return { error: "Do'kon topilmadi. U o'chirilgan bo'lishi mumkin." };

  if (admin.role === "tenant" && foreignMedia([data.logo_url, ...data.photos], [before.logo_url, ...before.photos], id)) {
    return { error: "Rasm noto'g'ri. Uni shu sahifadan qayta yuklang." };
  }

  const floor = "unit_code" in data ? { floor_id: floorOfUnit(data.unit_code as string) } : {};
  const { data: saved, error } = await db.from("stores").update({ ...data, ...floor }).eq("id", id).eq("updated_at", seenAt(form)).select("id");
  if (error) {
    const message = explainDbError(error);
    if (!message) throw new Error(error.message);
    return { error: message };
  }
  if (!saved.length) return { error: CHANGED_MEANWHILE };
  const kept = new Set([data.logo_url, ...data.photos]);
  await removeMedia(admin, [before.logo_url, ...before.photos].filter((u) => u && !kept.has(u)) as string[]);
  refreshSite();
  return { ok: "Saqlandi. Saytda va botda ham yangilandi." };
}

export async function deleteStore(id: string): Promise<FormState> {
  if (!z.uuid().safeParse(id).success) return { error: "Do'kon topilmadi." };
  const admin = await requireAdmin("store:delete", { storeId: id });
  const db = adminDb(admin);
  const row = must<{ logo_url: string | null; photos: string[] } | null>(await db.from("stores").select("logo_url, photos").eq("id", id).maybeSingle());
  const { error } = await db.from("stores").delete().eq("id", id);
  if (error) {
    const message = explainDbError(error);
    if (!message) throw new Error(error.message);
    return { error: message };
  }
  if (row) await removeMedia(admin, [row.logo_url, ...row.photos].filter(Boolean) as string[]);
  refreshSite();
  redirect("/admin/stores?ochirildi=1");
}
