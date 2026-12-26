import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { adminDb } from "@/lib/admin/db";
import type { Admin } from "@/lib/admin/roles";
import { mediaFile, mediaPrefix } from "@/lib/admin/validate";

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
  await removeUnused(adminDb(admin), urls);
}

async function removeUnused(db: SupabaseClient, urls: string[]): Promise<number> {
  const ours = urls.filter((u) => mediaFile(u));
  if (!ours.length) return 0;
  const found = await Promise.all([
    db.from("stores").select("logo_url, photos").in("logo_url", ours),
    db.from("stores").select("logo_url, photos").overlaps("photos", ours),
    db.from("promotions").select("image_url").in("image_url", ours),
  ]);
  const failed = found.find((r) => r.error);
  if (failed) {
    console.error("media cleanup skipped:", failed.error!.message);
    return 0;
  }
  const used = new Set(found.flatMap((r) => (r.data as { logo_url?: string; photos?: string[]; image_url?: string }[]).flatMap((x) => [x.logo_url, x.image_url, ...(x.photos ?? [])])));
  const paths = ours.filter((u) => !used.has(u)).map((u) => mediaFile(u)!.path);
  if (!paths.length) return 0;
  const { error } = await db.storage.from("media").remove(paths);
  if (error) console.error("media cleanup failed:", error.message);
  return error ? 0 : paths.length;
}

/** Nightly: pictures uploaded more than a day ago whose form was never saved. */
export async function cleanMedia(db: SupabaseClient): Promise<number> {
  const bucket = db.storage.from("media");
  const yesterday = Date.now() - 24 * 60 * 60 * 1000;
  let removed = 0;
  for (const kind of ["stores", "promotions"]) {
    const { data: folders, error } = await bucket.list(kind, { limit: 1000 });
    if (error) {
      console.error("media list failed:", error.message);
      continue;
    }
    for (const folder of folders) {
      const { data: files } = await bucket.list(`${kind}/${folder.name}`, { limit: 1000 });
      const old = (files ?? []).filter((f) => f.created_at && Date.parse(f.created_at) < yesterday).map((f) => `${mediaPrefix()}${kind}/${folder.name}/${f.name}`);
      for (let i = 0; i < old.length; i += 50) removed += await removeUnused(db, old.slice(i, i + 50));
    }
  }
  return removed;
}
