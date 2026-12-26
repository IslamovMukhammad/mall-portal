/** A running coupon as shoppers see it. Codes are given only by the bot (public.issue_coupon). */
export type PublicCoupon = { id: string; store_id: string; title: string; percent: number; conditions: string | null; ends_at: string };

export type IssueResult = { status: "ok" | "already" | "used" | "sold_out" | "not_running" | "not_found" | "no_consent"; code?: string };

/** Opens the bot on this coupon: t.me/<bot>?start=coupon_<id> (Telegram allows 64 characters; this is 43). */
export function couponBotLink(botUrl: string, id: string): string {
  return `${botUrl}?start=coupon_${id}`;
}

/** "AB2CD3EF" → "AB2C D3EF": easier to read out at the cash desk. */
export function showCode(code: string): string {
  return `${code.slice(0, 4)} ${code.slice(4)}`;
}
