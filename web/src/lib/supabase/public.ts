import { createClient } from "@supabase/supabase-js";

/**
 * Read-only client with the publishable key. No cookies, no session:
 * safe to use inside `'use cache'` functions. Row Level Security limits it
 * to public data (stores, categories, floors, active promotions).
 */
export function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in web/.env.local",
    );
  }
  assertPublishable(key);
  return createClient(url, key, { auth: { persistSession: false } });
}

/**
 * NEXT_PUBLIC_ values are copied into the browser bundle. A secret key there
 * would hand the whole database to anyone who opens DevTools, so refuse to run.
 */
export function assertPublishable(key: string) {
  const looksSecret =
    key.startsWith("sb_secret_") || /"role"\s*:\s*"service_role"/.test(decodeJwtPayload(key));
  if (looksSecret) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY holds a SECRET key. Use the publishable (sb_publishable_…) key; the secret key belongs only in SUPABASE_SECRET_KEY.",
    );
  }
}

function decodeJwtPayload(key: string): string {
  const part = key.split(".")[1];
  if (!part) return "";
  try {
    return atob(part.replace(/-/g, "+").replace(/_/g, "/"));
  } catch {
    return "";
  }
}
