import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Server-only client with the secret (service role) key. It bypasses Row Level
 * Security, so it must never reach the browser (the `server-only` import
 * makes the build fail if a client component imports this file).
 * Returns null when the key is not configured, so callers can degrade.
 */
export function serviceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
