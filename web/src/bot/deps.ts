import "server-only";
import { createHash, createHmac } from "node:crypto";
import { loadCatalog, loadCoupons, loadPromotions, loadSettings } from "@/lib/catalog-source";
import type { IssueResult } from "@/lib/coupons";
import { eventSchema, type AppEvent } from "@/lib/events";
import { rateLimit } from "@/lib/ratelimit";
import { siteUrl } from "@/lib/site-url";
import { publicClient } from "@/lib/supabase/public";
import { serviceClient } from "@/lib/supabase/service";
import type { BotDeps } from "@/bot/bot";

/** The coupon functions run with the secret key; an error must reach bot.catch, not look like "no coupon". */
async function call<T>(fn: string, args: Record<string, string>): Promise<T> {
  const service = serviceClient();
  if (!service) throw new Error("SUPABASE_SECRET_KEY is not configured");
  const { data, error } = await service.rpc(fn, args);
  if (error) throw new Error(`${fn}: ${error.message}`);
  return data as T;
}

/** Real dependencies for the bot: fresh database reads, event writes, rate limit. */
export function realDeps(): BotDeps {
  const db = publicClient();
  // Its own secret, not the bot token: after a token is revoked everyone would look like a new
  // person, take each coupon again, and /ochirish would no longer find their data.
  const secret = process.env.COUPON_HOLDER_SECRET;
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
    // A plain hash of an id could be reversed by trying every id, so the hash is keyed.
    holderOf: (id) => (secret ? createHmac("sha256", secret).update(`coupon:${id}`).digest("hex") : ""),
    loadCoupons: async () => {
      if (secret) return loadCoupons(db);
      console.error("COUPON_HOLDER_SECRET is not configured: the bot offers no coupons");
      return [];
    },
    issueCoupon: (id, holder) => call<IssueResult>("issue_coupon", { p_coupon: id, p_holder: holder }),
    giveConsent: async (holder) => {
      const { error } = (await serviceClient()?.from("bot_consents").upsert({ holder }, { onConflict: "holder", ignoreDuplicates: true })) ?? { error: { message: "SUPABASE_SECRET_KEY is not configured" } };
      if (error) throw new Error(`consent: ${error.message}`);
    },
    forget: (holder) => call<void>("forget_holder", { p_holder: holder }),
    // Telegram buttons need a public https address. For a local bot, point this at the deployed site.
    siteUrl: process.env.TELEGRAM_LINK_BASE_URL || siteUrl().origin,
  };
}
