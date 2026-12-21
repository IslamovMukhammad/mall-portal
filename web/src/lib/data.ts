import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { loadCatalog, loadPromotions, loadSettings, type Catalog, type PromotionWithStore } from "@/lib/catalog-source";
import { publicClient } from "@/lib/supabase/public";
import type { Settings } from "@/lib/types";

/**
 * The website's cached view of the database. Cached for minutes and tagged, so an
 * admin edit can refresh it at once with revalidateTag("catalog") (admin stage).
 * The bot does not use this file: it reads fresh data through lib/catalog-source.ts.
 */
export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");
  return loadCatalog(publicClient());
}

export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheLife("hours");
  cacheTag("settings");
  return loadSettings(publicClient());
}

/** Promotions that are running now, soonest ending first, with their store (if any). */
export async function getPromotions(): Promise<PromotionWithStore[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("promotions", "catalog");
  const { stores } = await getCatalog();
  return loadPromotions(publicClient(), stores, new Date());
}
