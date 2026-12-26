"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { adminByUserId } from "@/lib/admin/auth";
import { clientIp } from "@/lib/client-ip";
import { rateLimit } from "@/lib/ratelimit";
import { authClient } from "@/lib/supabase/server";

export type LoginState = { error?: string; email?: string };

const WRONG = "Email yoki parol noto'g'ri.";
const TOO_MANY = "Juda ko'p urinish bo'ldi. Bir necha daqiqadan keyin qayta urinib ko'ring.";

const credentials = z.object({
  email: z.email().max(200),
  password: z.string().min(8).max(200),
});

/**
 * Sign in with email and password. Limited to 5 tries a minute per IP, and per 15 minutes
 * to 10 per email and IP together and 60 per email. The same message is shown for a wrong password and for an
 * unknown email, so the form cannot be used to find out who has an account.
 */
export async function signIn(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  const ip = clientIp(await headers());

  // The IP limit is checked first; only a well-formed email gets its own counter,
  // so junk input cannot fill the limiter with keys.
  const byIp = await rateLimit(`login:ip:${ip}`, 5, 60);
  if (!byIp.ok) return { email, error: TOO_MANY };

  const parsed = credentials.safeParse({ email, password: form.get("password") });
  if (!parsed.success) return { email, error: WRONG };

  // Strict per email *and* address; the wide cap per email only slows down many addresses at once.
  // A strict cap on the email alone would let anyone lock an admin out by typing wrong passwords.
  const byPair = await rateLimit(`login:pair:${parsed.data.email}:${ip}`, 10, 15 * 60);
  if (!byPair.ok) return { email, error: TOO_MANY }; // stop here, so one address cannot use up the wide cap
  const byEmail = await rateLimit(`login:email:${parsed.data.email}`, 60, 15 * 60);
  if (!byEmail.ok) return { email, error: TOO_MANY };

  const supabase = await authClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error || !data.user) return { email, error: WRONG };

  // A valid Supabase account is not enough: it must be listed in `admins` with a role.
  const admin = await adminByUserId(data.user.id);
  if (!admin) {
    await supabase.auth.signOut();
    return { email, error: "Bu hisobga admin panelga ruxsat berilmagan. Superadmin bilan bog'laning." };
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await authClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
