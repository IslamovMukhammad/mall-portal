import "server-only";
import { adminDb } from "@/lib/admin/db";
import type { Admin } from "@/lib/admin/roles";
import { mediaFile } from "@/lib/admin/validate";

export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

/** The real type, read from the file's first bytes: the name and the browser's claim prove nothing. */
export function imageType(b: Uint8Array): { ext: "jpg" | "png" | "webp"; mime: string } | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (b[0] === 0x89 && ascii(1, 4) === "PNG") return { ext: "png", mime: "image/png" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return { ext: "webp", mime: "image/webp" };
  return null;
}

/**
 * Delete files that nothing shows any more: a promotion may have moved to another store and
 * still use a file from the old store's folder. Call it after the record itself is saved.
 * A failure only leaves an unused file, so it is logged, not shown.
 */
export async function removeMedia(admin: Admin, urls: string[]) {
  if (!urls.some((u) => mediaFile(u))) return;
  const db = adminDb(admin);
  const [stores, promos] = await Promise.all([db.from("stores").select("logo_url, photos"), db.from("promotions").select("image_url")]);
  if (stores.error || promos.error) return console.error("media cleanup skipped:", (stores.error ?? promos.error)!.message);
  const used = new Set([...(stores.data as { logo_url: string | null; photos: string[] }[]).flatMap((s) => [s.logo_url, ...s.photos]), ...(promos.data as { image_url: string | null }[]).map((p) => p.image_url)]);
  const paths = urls.filter((u) => !used.has(u)).flatMap((u) => mediaFile(u)?.path ?? []);
  if (!paths.length) return;
  const { error } = await db.storage.from("media").remove(paths);
  if (error) console.error("media cleanup failed:", error.message);
}
