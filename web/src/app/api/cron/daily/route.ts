import { cleanMedia } from "@/lib/admin/media";
import { secretMatches } from "@/lib/secret";
import { serviceClient } from "@/lib/supabase/service";

/**
 * GET /api/cron/daily — Vercel calls this every night at 03:00 Tashkent time (vercel.json) with
 * "Authorization: Bearer $CRON_SECRET". Deletes personal records past their time and pictures
 * nothing uses. The daily query also keeps a free Supabase project from pausing as idle.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const db = serviceClient();
  if (!secret || !db) return new Response("Cron is not configured", { status: 503 });
  if (!secretMatches(request.headers.get("authorization"), `Bearer ${secret}`)) return new Response(null, { status: 401 });

  const { data, error } = await db.rpc("daily_cleanup");
  if (error) {
    console.error("daily cleanup failed:", error.message);
    return Response.json({ status: "error" }, { status: 500 }); // shows as failed in Vercel
  }
  return Response.json({ status: "ok", ...(data as object), pictures: await cleanMedia(db) });
}
