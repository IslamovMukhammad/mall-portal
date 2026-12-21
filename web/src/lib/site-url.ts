/**
 * The public address of the site, used for absolute links (Open Graph,
 * sitemap, bot buttons). Fails with a clear message instead of a bare
 * "Invalid URL" when the protocol is missing (a real deploy failure on 2026-12-21).
 */
export function siteUrl(value = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"): URL {
  if (!/^https?:\/\//.test(value)) {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL must start with https:// (or http:// locally), got "${value}". Example: https://mall-portal-two.vercel.app`,
    );
  }
  return new URL(value);
}
