import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Admin } from "@/lib/admin/roles";

/**
 * Database access for a signed-in admin. Uses the secret key, so call it only after
 * requireAdmin(). The x-admin-id header tells the database's change log who is acting
 * (migration 0003, audit_row).
 */
export function adminDb(admin: Admin) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("SUPABASE_SECRET_KEY is not configured.");
  return createClient(url, key, { auth: { persistSession: false }, global: { headers: { "x-admin-id": admin.userId } } });
}

/** Unwrap a Supabase result; an error here is a bug or an outage, so it goes to the error page and the log. */
export function must<T>(r: { data: T | null; error: { message: string } | null }): T {
  if (r.error) throw new Error(`Supabase: ${r.error.message}`);
  return r.data as T;
}
