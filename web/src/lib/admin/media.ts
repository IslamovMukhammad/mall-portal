import "server-only";
import { adminDb } from "@/lib/admin/db";
import type { Admin } from "@/lib/admin/roles";
import { mediaPrefix } from "@/lib/admin/validate";

export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

/** The real type, read from the file's first bytes: the name and the browser's claim prove nothing. */
export function imageType(b: Uint8Array): { ext: "jpg" | "png" | "webp"; mime: string } | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (b[0] === 0x89 && ascii(1, 4) === "PNG") return { ext: "png", mime: "image/png" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return { ext: "webp", mime: "image/webp" };
  return null;
}

/** Delete files that nothing shows any more. A failure only leaves an unused file, so it is logged, not shown. */
export async function removeMedia(admin: Admin, urls: string[]) {
  const paths = urls.filter((u) => u.startsWith(mediaPrefix())).map((u) => u.slice(mediaPrefix().length));
  if (!paths.length) return;
  const { error } = await adminDb(admin).storage.from("media").remove(paths);
  if (error) console.error("media cleanup failed:", error.message);
}
