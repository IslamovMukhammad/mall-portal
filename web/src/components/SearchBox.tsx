"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

/**
 * Search field that updates ?q= as the shopper types (debounced), keeping
 * the other filters. Inside a <form method="get"> so it also works without JS.
 */
export function SearchBox({ autoFocus = false }: { autoFocus?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [value, setValue] = useState(params.get("q") ?? "");
  const [pending, startTransition] = useTransition();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = setTimeout(() => {
      const next = new URLSearchParams(params.toString());
      if (value.trim()) next.set("q", value.trim());
      else next.delete("q");
      startTransition(() => router.replace(`${pathname}?${next.toString()}`, { scroll: false }));
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <form method="get" action={pathname} role="search" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="store-search" className="sr-only">
        Do'kon yoki mahsulotni qidirish
      </label>
      <div className="relative">
        <input
          id="store-search"
          name="q"
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoFocus={autoFocus}
          autoComplete="off"
          enterKeyHint="search"
          placeholder="Do'kon yoki mahsulot, masalan: atir"
          className="w-full rounded-xl border border-line bg-paper px-4 py-3.5 text-base text-ink outline-none placeholder:text-muted focus:border-floor-1 focus:ring-2 focus:ring-floor-1/20"
        />
        {pending && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted" aria-live="polite">
            Qidirilmoqda…
          </span>
        )}
      </div>
    </form>
  );
}
