"use client";

import Link from "next/link";
import { useState } from "react";

const PHONE = /^\+998\d{9}$/;
const clean = (v: string) => v.replace(/[^\d+]/g, "");

/**
 * The guest login as a walkthrough: phone → code → online. The identification step exists
 * because open Wi-Fi must know its users (OPEN_QUESTIONS #16). In this demo the number never
 * leaves the page: no request is made, and the code is shown on the screen instead of an SMS.
 */
export function CaptivePortal() {
  const [step, setStep] = useState<"phone" | "code" | "done">("phone");
  const [phone, setPhone] = useState("+998 ");
  const [agreed, setAgreed] = useState(false);
  const [typed, setTyped] = useState("");
  const [sent, setSent] = useState("");
  const [error, setError] = useState("");
  const field = "mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-lg outline-none focus:border-floor-1 focus:ring-2 focus:ring-floor-1/25";
  const button = "w-full rounded-xl bg-[#2350a8] px-6 py-3.5 text-lg font-semibold text-white hover:brightness-110";

  return (
    <div className="w-full max-w-md rounded-3xl bg-paper p-6 text-ink sm:p-8">
      <p className="rounded-xl bg-[#975f0e]/12 px-4 py-3 font-medium text-[#7a4c0a] in-data-[theme=dark]:text-[#e8b765]">Demo: raqam hech qayerga yuborilmaydi va saqlanmaydi, SMS kelmaydi.</p>
      <h1 className="mt-6 font-display text-3xl font-bold tracking-tight">Infinity Mall Wi-Fi</h1>

      {step === "phone" && (
        <form
          noValidate
          className="mt-6 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (!PHONE.test(clean(phone))) return setError("Raqamni to'liq yozing: +998 90 123 45 67");
            if (!agreed) return setError("Davom etish uchun shartlarga rozilik kerak.");
            setSent(String(1000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 9000)));
            setTyped("");
            setError("");
            setStep("code");
          }}
        >
          <div>
            <label htmlFor="wifi-phone" className="font-medium">
              Telefon raqamingiz
            </label>
            <input id="wifi-phone" type="tel" inputMode="tel" autoComplete="off" value={phone} onChange={(e) => setPhone(e.target.value)} className={field} />
          </div>
          <label className="flex items-start gap-3">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#2350a8]" />
            <span>
              Foydalanish shartlari va{" "}
              <Link href="/privacy" className="font-medium underline underline-offset-4">
                maxfiylik siyosati
              </Link>
              ga roziman.
            </span>
          </label>
          <button className={button}>Kod olish</button>
        </form>
      )}

      {step === "code" && (
        <form
          noValidate
          className="mt-6 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (typed.trim() !== sent) return setError("Kod mos kelmadi. Qayta yozing.");
            setError("");
            setStep("done");
          }}
        >
          <p>
            Haqiqiy tarmoqda kod SMS orqali keladi. Demo kod: <b className="font-display text-xl tabular-nums">{sent}</b>
          </p>
          <div>
            <label htmlFor="wifi-code" className="font-medium">
              4 xonali kod
            </label>
            <input id="wifi-code" inputMode="numeric" autoComplete="off" maxLength={4} autoFocus value={typed} onChange={(e) => setTyped(e.target.value)} className={`${field} tracking-[0.3em]`} />
          </div>
          <button className={button}>Ulanish</button>
          <button type="button" onClick={() => { setStep("phone"); setError(""); }} className="w-full font-medium underline underline-offset-4">
            Raqamni o&apos;zgartirish
          </button>
        </form>
      )}

      {step === "done" && (
        <div className="mt-6 space-y-5">
          <p className="rounded-xl bg-[#1f7a4d]/12 px-4 py-3 text-lg font-semibold">Internetga ulandingiz. Vaqt: 2 soat.</p>
          <Link href="/" className={`${button} block text-center`}>
            Do&apos;kon va aksiyalarni ko&apos;rish
          </Link>
          <Link href="/map" className="block text-center font-medium underline underline-offset-4">
            Qavatlar xaritasi
          </Link>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-5 font-medium text-promo">
          {error}
        </p>
      )}
    </div>
  );
}
