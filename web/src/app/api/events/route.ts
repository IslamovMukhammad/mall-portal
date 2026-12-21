import { headers } from "next/headers";
import { eventSchema } from "@/lib/events";
import { rateLimit } from "@/lib/ratelimit";
import { serviceClient } from "@/lib/supabase/service";

// POST /api/events — records one anonymous analytics event from the website.
export async function POST(request: Request) {
  const h = await headers();
  // The IP is used only as a rate-limit key in memory/Redis; it is never stored in the database.
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const limit = await rateLimit(`events:${ip}`, 60, 60);
  if (!limit.ok) return new Response(null, { status: 429 });

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ error: "Body must be JSON" }, { status: 400 });
  }
  const parsed = eventSchema.safeParse(json);
  if (!parsed.success) return Response.json({ error: "Invalid event" }, { status: 400 });
  // The website may only report web events; bot events are written by the bot itself.
  const event = { ...parsed.data, source: "web" as const };

  const db = serviceClient();
  if (!db) return new Response(null, { status: 503 });
  const { error } = await db.from("events").insert(event);
  if (error) {
    console.error("events insert failed:", error.message);
    return new Response(null, { status: 500 });
  }
  return new Response(null, { status: 204 });
}
