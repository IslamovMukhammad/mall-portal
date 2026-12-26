"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { parseSalesCsv, parseSum, type SalesRow } from "@/lib/admin/commerce";
import { adminCatalog, todayInTashkent } from "@/lib/admin/content";
import { adminDb, must } from "@/lib/admin/db";
import type { Admin } from "@/lib/admin/roles";
import type { FormState } from "@/lib/admin/validate";

async function save(admin: Admin, rows: SalesRow[], source: "manual" | "csv") {
  must(await adminDb(admin).rpc("save_sales", { p_rows: rows, p_source: source }));
  revalidatePath("/admin/sales");
}

async function workingUnits(admin: Admin) {
  return new Map((await adminCatalog(admin)).all.filter((s) => s.status !== "vacant").map((s) => [s.unit_code, s.id]));
}

export async function saveSale(_: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin("sales:edit");
  const store_id = String(form.get("store_id") ?? "");
  const month = String(form.get("month") ?? "");
  const amount = parseSum(String(form.get("amount") ?? ""));
  const fields: Record<string, string> = {};
  if (![...(await workingUnits(admin)).values()].includes(store_id)) fields.store_id = "Do'konni tanlang.";
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month) || month > todayInTashkent().slice(0, 7)) fields.month = "Bo'lib o'tgan oyni tanlang.";
  if (amount === null) fields.amount = "Butun son yozing, masalan 125 000 000.";
  if (Object.keys(fields).length) return { error: "Ba'zi maydonlarni tuzatish kerak.", fields };
  await save(admin, [{ store_id, month: `${month}-01`, amount: amount! }], "manual");
  return { ok: "Saqlandi. Shu oy uchun avval kiritilgan summa bo'lsa, almashtirildi." };
}

export async function importSales(_: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin("sales:edit");
  const file = form.get("file");
  if (!(file instanceof File) || !file.size) return { error: "CSV faylni tanlang." };
  if (file.size > 300_000) return { error: "Fayl juda katta. Bir yillik ma'lumot 300 KB ga sig'adi." };
  const { rows, errors } = parseSalesCsv(await file.text(), await workingUnits(admin), todayInTashkent().slice(0, 7));
  if (errors.length) return { error: `Hech narsa saqlanmadi. ${errors.slice(0, 5).join(" ")}${errors.length > 5 ? ` Yana ${errors.length - 5} ta xato bor.` : ""}` };
  await save(admin, rows, "csv");
  return { ok: `${rows.length} ta yozuv saqlandi.` };
}
