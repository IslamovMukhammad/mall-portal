"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { adminByUserId } from "@/lib/admin/auth";
import { rateLimit } from "@/lib/ratelimit";
import { authClient } from "@/lib/supabase/server";

export type LoginState = { error?: string; email?: string };

const credentials = z.object({
  email: z.email().max(200),
  password: z.string().min(8).max(200),
});

/**
 * Sign in with email and password. Limited to 5 tries a minute per IP and 10 per
 * 15 minutes per email. The same message is shown for a wrong password and for an
 * unknown email, so the form cannot be used to find out who has an account.
 */
export async function signIn(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  const byIp = await rateLimit(`login:ip:${ip}`, 5, 60);
  const byEmail = await rateLimit(`login:email:${email}`, 10, 15 * 60);
  if (!byIp.ok || !byEmail.ok) {
    return { email, error: "Juda ko'p urinish bo'ldi. Bir necha daqiqadan keyin qayta urinib ko'ring." };
  }

  const parsed = credentials.safeParse({ email, password: form.get("password") });
  if (!parsed.success) return { email, error: "Email yoki parol noto'g'ri." };

  const supabase = await authClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error || !data.user) return { email, error: "Email yoki parol noto'g'ri." };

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
