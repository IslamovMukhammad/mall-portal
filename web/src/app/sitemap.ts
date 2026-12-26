import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getCatalog, getPromotions } from "@/lib/data";
import { siteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");
  const base = siteUrl().origin;
  const [{ stores }, promos] = await Promise.all([getCatalog(), getPromotions()]);
  return [
    { url: `${base}/`, changeFrequency: "daily", priority: 1 },
    { url: `${base}/stores`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/promotions`, changeFrequency: "daily", priority: 0.8 },
    { url: `${base}/map`, changeFrequency: "weekly", priority: 0.7 },
    ...["parking", "how-to-get-here", "about", "contacts", "leasing", "careers", "privacy"].map((p) => ({
      url: `${base}/${p}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...stores.map((s) => ({ url: `${base}/stores/${s.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...promos.map((p) => ({ url: `${base}/promotions/${p.id}`, changeFrequency: "daily" as const, priority: 0.5 })),
  ];
}
