"use server";

import { randomUUID } from "node:crypto";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { adminDb } from "@/lib/admin/db";
import { imageType, MAX_IMAGE_BYTES } from "@/lib/admin/media";
import { mediaPrefix } from "@/lib/admin/validate";
import { rateLimit } from "@/lib/ratelimit";

const targetSchema = z.object({ kind: z.enum(["stores", "promotions"]), storeId: z.uuid().nullable() });

/** Puts one picture into the public `media` bucket under a random name and returns its address. */
export async function uploadImage(target: { kind: "stores" | "promotions"; storeId: string | null }, form: FormData): Promise<{ url?: string; error?: string }> {
  const parsed = targetSchema.safeParse(target);
  if (!parsed.success) return { error: "Rasm yuklanmadi." };
  const { kind, storeId } = parsed.data;
  const admin = await (kind === "stores"
    ? requireAdmin(storeId ? "store:edit" : "store:create", { storeId })
    : requireAdmin("promo:create", { storeId }));
  const [soon, daily] = await Promise.all([rateLimit(`upload:${admin.userId}`, 40, 600), rateLimit(`upload-day:${admin.userId}`, 200, 86_400)]);
  if (!soon.ok || !daily.ok) return { error: "Juda ko'p rasm yuklandi. Keyinroq urinib ko'ring." };

  const file = form.get("file");
  if (!(file instanceof File) || !file.size) return { error: "Rasm tanlanmadi." };
  if (file.size > MAX_IMAGE_BYTES) return { error: "Rasm 4 MB dan katta." };
  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = imageType(bytes);
  if (!type) return { error: "Faqat JPG, PNG yoki WebP rasm yuklang." };

  const path = `${kind}/${storeId ?? "umumiy"}/${randomUUID()}.${type.ext}`;
  const { error } = await adminDb(admin).storage.from("media").upload(path, bytes, { contentType: type.mime, cacheControl: "31536000" });
  if (error) {
    console.error("image upload failed:", error.message);
    return { error: "Rasm saqlanmadi. Birozdan keyin qayta urinib ko'ring." };
  }
  // The bucket is public at once, so an upload is logged even if the form is never saved.
  const { error: logError } = await adminDb(admin).from("audit_log").insert({ user_id: admin.userId, user_email: admin.email, action: "create", entity: "media", entity_id: path, label: path.split("/").pop() });
  if (logError) console.error("upload not logged:", logError.message);
  return { url: mediaPrefix() + path };
}
