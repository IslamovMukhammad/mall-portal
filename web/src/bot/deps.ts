import "server-only";
import { createHash } from "node:crypto";
import { loadCatalog, loadPromotions, loadSettings } from "@/lib/catalog-source";
import { eventSchema, type AppEvent } from "@/lib/events";
import { rateLimit } from "@/lib/ratelimit";
import { siteUrl } from "@/lib/site-url";
import { publicClient } from "@/lib/supabase/public";
import { serviceClient } from "@/lib/supabase/service";
import type { BotDeps } from "@/bot/bot";

/** Real dependencies for the bot: fresh database reads, event writes, rate limit. */
export function realDeps(): BotDeps {
  const db = publicClient();
  return {
    loadCatalog: () => loadCatalog(db),
    loadPromotions: (stores) => loadPromotions(db, stores, new Date()),
    loadSettings: () => loadSettings(db),
    recordEvent: async (e: AppEvent) => {
      const parsed = eventSchema.safeParse(e);
      const service = serviceClient();
      if (!parsed.success || !service) return;
      const { error } = await service.from("events").insert(parsed.data);
      if (error) console.error("bot event insert failed:", error.message);
    },
    allow: async (key) => (await rateLimit(key, 20, 60)).ok,
    // The chat id never reaches the database; even the rate-limit key only holds a hash of it.
    hashChatId: (id) => createHash("sha256").update(String(id)).digest("hex").slice(0, 16),
    // Telegram buttons need a public https address. For a local bot, point this at the deployed site.
    siteUrl: process.env.TELEGRAM_LINK_BASE_URL || siteUrl().origin,
  };
}
