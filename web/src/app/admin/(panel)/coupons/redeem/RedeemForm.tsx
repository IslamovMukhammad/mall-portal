"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { inputClass } from "@/components/admin/styles";
import { showTime } from "@/lib/admin/dates";
import { redeemCoupon, type RedeemState } from "../actions";

const REFUSED: Record<string, string> = {
  not_found: "Bunday kod yo'q. Xaridordan kodni qayta so'rang.",
  used: "Bu kod avval ishlatilgan.",
  expired: "Kupon muddati tugagan yoki to'xtatilgan.",
};

/** For the cash desk: one big field, then what the code gives, then one press to mark it used. */
export function RedeemForm() {
  const [state, dispatch, pending] = useActionState<RedeemState, FormData>(redeemCoupon, {});
  const input = useRef<HTMLInputElement>(null);
  const ready = state.status === "ready";
  const done = state.status === "ok";

  useEffect(() => {
    if (done && input.current) {
      input.current.value = "";
      input.current.focus();
    }
  }, [done, state]);

  const send = (code: string, commit: boolean) => {
    const f = new FormData();
    f.set("code", code);
    if (commit) f.set("commit", "1");
    startTransition(() => dispatch(f));
  };

  return (
    <div className="space-y-6">
      <form
        className="flex flex-wrap gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          send(input.current!.value, false);
        }}
      >
        <input
          ref={input}
          aria-label="Kupon kodi"
          placeholder="AB2C D3EF"
          autoFocus
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={12}
          className={`${inputClass} w-auto! min-w-0 flex-1 basis-56 text-2xl! font-semibold uppercase tracking-[0.12em]`}
        />
        <button disabled={pending} className="rounded-xl bg-[#2350a8] px-8 py-3 text-lg font-semibold text-white hover:brightness-110 disabled:opacity-60">
          Tekshirish
        </button>
      </form>

      <div aria-live="assertive">
        {state.error && <p className="rounded-2xl bg-[#b2304a]/10 p-6 text-lg font-medium text-promo">{state.error}</p>}
        {state.status && REFUSED[state.status] && (
          <div className="rounded-2xl bg-[#b2304a]/10 p-6">
            <p className="text-lg font-semibold text-promo">{REFUSED[state.status]}</p>
            {state.title && (
              <p className="mt-2 text-muted">
                {state.title}, {state.store}
                {state.redeemed_at && `. Ishlatilgan vaqti: ${showTime(state.redeemed_at)}`}
              </p>
            )}
          </div>
        )}
        {(ready || done) && (
          <div className="rounded-2xl bg-paper p-6 ring-1 ring-line sm:p-8">
            <p className="font-display text-6xl font-bold tracking-tight">−{state.percent}%</p>
            <p className="mt-3 text-xl font-semibold">{state.title}</p>
            <p className="text-muted">{state.store}</p>
            {state.conditions && <p className="mt-3">{state.conditions}</p>}
            {ready ? (
              <button type="button" disabled={pending} onClick={() => send(state.code!, true)} className="mt-6 w-full rounded-xl bg-[#1f7a4d] px-8 py-4 text-lg font-semibold text-white hover:brightness-110 disabled:opacity-60 sm:w-auto">
                Chegirma berildi, kodni yopish
              </button>
            ) : (
              <p className="mt-6 rounded-xl bg-[#1f7a4d]/12 px-4 py-3 font-semibold">Kod ishlatildi: {state.code}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
