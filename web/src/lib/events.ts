import { z } from "zod";

/**
 * Anonymous analytics events. The same schema validates what the browser
 * sends to /api/events and what the bot records (Stage 4).
 * No personal data: no IP, no user id, no Telegram id.
 */
export const eventSchema = z
  .object({
    type: z.enum(["search", "search_zero", "store_view", "contact_click", "promo_view", "map_open"]),
    source: z.enum(["web", "bot"]).default("web"),
    store_id: z.uuid().optional(),
    promotion_id: z.uuid().optional(),
    // search text, or the contact kind for contact_click ("phone" | "telegram" | "instagram")
    query: z.string().trim().max(100).optional(),
    results_count: z.number().int().min(0).max(100000).optional(),
  })
  .strict();

export type AppEvent = z.input<typeof eventSchema>;

/** Browser helper: fire-and-forget, survives page navigation (sendBeacon). */
export function sendEvent(event: AppEvent): void {
  if (typeof window === "undefined") return;
  const body = JSON.stringify(event);
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/events", new Blob([body], { type: "application/json" }));
  } else {
    void fetch("/api/events", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } });
  }
}
