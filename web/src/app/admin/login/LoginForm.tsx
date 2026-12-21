"use client";

import { useActionState } from "react";
import { signIn, type LoginState } from "@/app/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(signIn, {});
  const field = "mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-base outline-none focus:border-floor-1 focus:ring-2 focus:ring-floor-1/25";
  return (
    <form action={action} className="space-y-5" noValidate>
      <div>
        <label htmlFor="email" className="font-medium">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="username" required defaultValue={state.email} className={field} />
      </div>
      <div>
        <label htmlFor="password" className="font-medium">
          Parol
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required minLength={8} className={field} />
      </div>
      {state.error && (
        <p role="alert" className="rounded-xl bg-[#b2304a]/10 px-4 py-3 font-medium text-promo">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-[#2350a8] px-5 py-3.5 font-semibold text-white transition-[filter] hover:brightness-110 disabled:opacity-60"
      >
        {pending ? "Tekshirilmoqda…" : "Kirish"}
      </button>
    </form>
  );
}
