/**
 * The visitor's IP for rate limiting. A client can put anything in the *first*
 * entry of X-Forwarded-For, so it is never used. On Vercel `x-real-ip` is set by
 * the platform itself; otherwise the right-most X-Forwarded-For entry is the
 * address our own proxy saw.
 */
export function clientIp(h: Pick<Headers, "get">): string {
  const real = h.get("x-real-ip")?.trim();
  if (real) return real;
  const chain = h.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean);
  return chain?.at(-1) || "unknown";
}
