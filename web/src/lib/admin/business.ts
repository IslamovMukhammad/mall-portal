import "server-only";
import type { CouponStats, Tenant } from "@/lib/admin/commerce";
import { adminDb, must } from "@/lib/admin/db";
import type { Admin } from "@/lib/admin/roles";

/** Reads for tenants, coupons and sales. Callers have already checked the role. */

export async function loadTenants(admin: Admin): Promise<Tenant[]> {
  return must<Tenant[]>(await adminDb(admin).from("tenants").select("*"));
}

/** A tenant may see its own contract; anyone else's returns null. */
export async function loadTenant(admin: Admin, storeId: string): Promise<Tenant | null> {
  if (admin.role === "tenant" && admin.storeId !== storeId) return null;
  return must<Tenant | null>(await adminDb(admin).from("tenants").select("*").eq("store_id", storeId).maybeSingle());
}

export async function loadCoupons(admin: Admin): Promise<CouponStats[]> {
  let q = adminDb(admin).from("coupon_stats").select("*").order("ends_at", { ascending: false });
  if (admin.role === "tenant") q = q.eq("store_id", admin.storeId!);
  return must<CouponStats[]>(await q);
}

export type SalesReport = {
  by_month: { month: string; tier: string; amount: number }[];
  by_store: { store_id: string; name: string; unit_code: string; tier: string; amount: number }[];
};
export async function loadSales(admin: Admin, from: string, to: string): Promise<SalesReport> {
  return must<SalesReport>(await adminDb(admin).rpc("sales_report", { p_from: from, p_to: to }));
}
