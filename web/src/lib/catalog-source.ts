import type { SupabaseClient } from "@supabase/supabase-js";
import type { PublicCoupon } from "@/lib/coupons";
import { activePromotions, type Promotion } from "@/lib/promotions";
import type { CatalogStore, Category, Floor, Settings, Store } from "@/lib/types";

/**
 * Loading the catalog from Postgres, with no caching and no Next.js APIs.
 * - The website wraps these in `'use cache'` (lib/data.ts).
 * - The Telegram bot calls them directly, so an admin edit shows up in the bot at once.
 */

export type Catalog = {
  stores: CatalogStore[];
  categories: Category[];
  floors: Floor[];
  promoStoreIds: string[];
};
export type PromotionWithStore = Promotion & { store: CatalogStore | null };

function check<T>(r: { data: T | null; error: { message: string } | null }): T {
  if (r.error) throw new Error(`Supabase: ${r.error.message}`);
  return r.data as T;
}

export async function loadCatalog(db: SupabaseClient): Promise<Catalog> {
  const [stores, categories, floors, promos] = await Promise.all([
    db.from("stores").select("*").order("name"),
    db.from("categories").select("id, slug, name_uz, icon, sort").order("sort"),
    db.from("floors").select("id, level, name_uz").order("level"),
    // RLS returns only published promotions that are running now.
    db.from("promotions").select("store_id"),
  ]);
  const cats = new Map(check<Category[]>(categories).map((c) => [c.id, c]));
  const fls = new Map(check<Floor[]>(floors).map((f) => [f.id, f]));
  const joined = check<Store[]>(stores).map((s) => ({ ...s, category: cats.get(s.category_id)!, floor: fls.get(s.floor_id)! }));
  const promoStoreIds = [
    ...new Set(check<{ store_id: string | null }[]>(promos).map((p) => p.store_id).filter(Boolean)),
  ] as string[];
  return { stores: joined, categories: [...cats.values()], floors: [...fls.values()], promoStoreIds };
}

export async function loadPromotions(db: SupabaseClient, stores: CatalogStore[], now: Date): Promise<PromotionWithStore[]> {
  const rows = check<Promotion[]>(
    await db
      .from("promotions")
      .select("id, store_id, title_uz, description_uz, conditions_uz, image_url, starts_at, ends_at, is_published"),
  );
  const byId = new Map(stores.map((s) => [s.id, s]));
  // RLS already returns only running promotions; filtering again keeps a cached list honest.
  return activePromotions(rows, now).map((p) => ({ ...p, store: p.store_id ? (byId.get(p.store_id) ?? null) : null }));
}

export async function loadSettings(db: SupabaseClient): Promise<Settings> {
  return check<Settings>(await db.from("settings").select("*").single());
}

/** Running coupons (the public key sees no others), the ones ending soonest first. */
export async function loadCoupons(db: SupabaseClient): Promise<PublicCoupon[]> {
  return check<PublicCoupon[]>(await db.from("coupons").select("id, store_id, title, percent, conditions, ends_at").order("ends_at"));
}
