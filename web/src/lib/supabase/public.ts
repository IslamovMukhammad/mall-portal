import { createClient } from "@supabase/supabase-js";

/**
 * Read-only client with the public (anon) key. No cookies, no session:
 * safe to use inside `'use cache'` functions. Row Level Security limits it
 * to public data (stores, categories, floors, active promotions).
 */
export function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error(
      "Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in web/.env.local",
    );
  }
  return createClient(url, key, { auth: { persistSession: false } });
}
