import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { publicClient } from "@/lib/supabase/public";
import { activePromotions, type Promotion } from "@/lib/promotions";
import type { CatalogStore, Category, Floor, Settings, Store } from "@/lib/types";

/**
 * Everything the public site and the bot need to list and search stores.
 * Cached for minutes and tagged "catalog", so an admin edit can refresh it
 * at once with revalidateTag("catalog") (Stage 5).
 */
export async function getCatalog(): Promise<{
  stores: CatalogStore[];
  categories: Category[];
  floors: Floor[];
  promoStoreIds: string[];
}> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const db = publicClient();
  const [stores, categories, floors, promos] = await Promise.all([
    db.from("stores").select("*").order("name"),
    db.from("categories").select("id, slug, name_uz, icon, sort").order("sort"),
    db.from("floors").select("id, level, name_uz").order("level"),
    // RLS returns only published promotions that are running now.
    db.from("promotions").select("store_id"),
  ]);
  for (const r of [stores, categories, floors, promos]) {
    if (r.error) throw new Error(`Supabase: ${r.error.message}`);
  }

  const cats = new Map((categories.data as Category[]).map((c) => [c.id, c]));
  const fls = new Map((floors.data as Floor[]).map((f) => [f.id, f]));
  const joined = (stores.data as Store[]).map((s) => ({
    ...s,
    category: cats.get(s.category_id)!,
    floor: fls.get(s.floor_id)!,
  }));

  const promoStoreIds = [
    ...new Set((promos.data as { store_id: string | null }[]).map((p) => p.store_id).filter(Boolean)),
  ] as string[];

  return {
    stores: joined,
    categories: categories.data as Category[],
    floors: floors.data as Floor[],
    promoStoreIds,
  };
}

export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheLife("hours");
  cacheTag("settings");
  const { data, error } = await publicClient().from("settings").select("*").single();
  if (error) throw new Error(`Supabase: ${error.message}`);
  return data as Settings;
}

/** Promotions that are running now, soonest ending first, with their store (if any). */
export async function getPromotions(): Promise<(Promotion & { store: CatalogStore | null })[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("promotions", "catalog");

  const { data, error } = await publicClient()
    .from("promotions")
    .select("id, store_id, title_uz, description_uz, conditions_uz, image_url, starts_at, ends_at, is_published");
  if (error) throw new Error(`Supabase: ${error.message}`);

  const { stores } = await getCatalog();
  const byId = new Map(stores.map((s) => [s.id, s]));
  // RLS already returns only running promotions; filtering again keeps a cached list from
  // showing a promotion that ended while the cache was warm.
  return activePromotions(data as Promotion[], new Date()).map((p) => ({
    ...p,
    store: p.store_id ? (byId.get(p.store_id) ?? null) : null,
  }));
}
