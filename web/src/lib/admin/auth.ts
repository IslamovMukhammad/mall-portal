import "server-only";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { can, isRole, type Action, type Admin } from "@/lib/admin/roles";
import { authClient } from "@/lib/supabase/server";
import { serviceClient } from "@/lib/supabase/service";

/**
 * Data Access Layer for the admin panel. Every admin page and every server
 * action calls requireAdmin(); nothing trusts the browser.
 *
 * 1. getClaims() verifies the session token's signature (not just decodes it).
 * 2. The `admins` row is read fresh on every request, so removing someone's
 *    role takes effect at once.
 */
export async function currentAdmin(): Promise<Admin | null> {
  // The session check reads the clock, so it must never run while a page is prerendered.
  await io();
  const supabase = await authClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) return null;
  return adminByUserId(userId);
}

export async function adminByUserId(userId: string): Promise<Admin | null> {
  const db = serviceClient();
  if (!db) return null;
  const { data: row } = await db.from("admins").select("user_id, email, role, store_id").eq("user_id", userId).maybeSingle();
  if (!row || !isRole(row.role)) return null;
  return { userId: row.user_id, email: row.email, role: row.role, storeId: row.store_id };
}

/** The signed-in admin, or a redirect: to the login page, or to the panel home when the role does not allow `action`. */
export async function requireAdmin(action: Action = "dashboard:view", target?: { storeId?: string | null }): Promise<Admin> {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");
  if (!can(admin, action, target)) redirect("/admin?xato=ruxsat");
  return admin;
}
