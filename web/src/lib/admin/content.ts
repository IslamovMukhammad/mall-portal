import "server-only";
import { toDay } from "@/lib/admin/dates";
import { adminDb, must } from "@/lib/admin/db";
import type { Admin } from "@/lib/admin/roles";
import { promoState, type PromoState, type StoreStatus } from "@/lib/admin/validate";
import { loadCatalog } from "@/lib/catalog-source";
import type { Promotion } from "@/lib/promotions";
import type { CatalogStore } from "@/lib/types";

/** Reads for the admin pages. Always fresh, and already cut down to what this admin may see. */

export type AdminStore = CatalogStore & { status: StoreStatus; updated_at: string };
export type AdminPromotion = Promotion & { pending_review: boolean; updated_at: string; store: AdminStore | null; state: PromoState };

export async function adminCatalog(admin: Admin) {
  const catalog = await loadCatalog(adminDb(admin));
  const all = catalog.stores as AdminStore[];
  return { ...catalog, all, stores: admin.role === "tenant" ? all.filter((s) => s.id === admin.storeId) : all };
}

export async function adminPromotions(admin: Admin, stores: AdminStore[]): Promise<AdminPromotion[]> {
  let q = adminDb(admin).from("promotions").select("*").order("ends_at", { ascending: false });
  if (admin.role === "tenant") q = q.eq("store_id", admin.storeId!);
  const byId = new Map(stores.map((s) => [s.id, s]));
  const rows = must<AdminPromotion[]>(await q);
  const now = Date.now();
  return rows.map((p) => ({ ...p, store: p.store_id ? (byId.get(p.store_id) ?? null) : null, state: promoState(p, now) }));
}

export function todayInTashkent(): string {
  return toDay(Date.now());
}

/** Running promotions that end within `days`, the most urgent first. */
export function endsWithin(promos: AdminPromotion[], days: number): AdminPromotion[] {
  const limit = Date.now() + days * 24 * 60 * 60 * 1000;
  return promos.filter((p) => p.state === "active" && Date.parse(p.ends_at) <= limit).sort((a, b) => Date.parse(a.ends_at) - Date.parse(b.ends_at));
}

/** Coupons live through the same states as promotions; `is_active` plays the part of "published". */
export function withStates<T extends { is_active: boolean; pending_review: boolean; starts_at: string; ends_at: string }>(list: T[]): (T & { state: PromoState })[] {
  const now = Date.now();
  return list.map((c) => ({ ...c, state: promoState({ ...c, is_published: c.is_active }, now) }));
}
