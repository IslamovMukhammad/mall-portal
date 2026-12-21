"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IconClock, IconInfo, IconParking, IconSend } from "@/components/icons";

const MESSAGES = [
  { Icon: IconClock, label: "Ish vaqti", text: "Har kuni 10:00–22:00", href: "/contacts" },
  { Icon: IconParking, label: "Parkovka", text: "Ish kunlari birinchi 2 soat bepul", href: "/parking" },
  { Icon: IconSend, label: "Telegram", text: "Do'konni @infinity_mall_app botida toping", href: "https://t.me/infinity_mall_app" },
  { Icon: IconInfo, label: "Info-stoyka", text: "1-qavat, markaziy kirish yonida", href: "/about" },
];

/** The thin announcement bar: one message at a time, every 4 s. Pauses on hover/focus; static with reduced motion. */
export function InfoTicker() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % MESSAGES.length), 4000);
    return () => clearInterval(t);
  }, [paused]);

  const m = MESSAGES[i];
  const external = m.href.startsWith("http");
  return (
    <div
      role="region"
      aria-label="E'lonlar"
      className="bg-ink text-on-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto flex h-9 max-w-5xl items-center justify-center px-4 text-[13px] sm:px-6">
        <Link
          key={i}
          href={m.href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="ticker-in flex min-w-0 items-center gap-2 hover:underline"
        >
          <m.Icon size={15} className="shrink-0 opacity-80" />
          <span className="shrink-0 font-semibold">{m.label}:</span>
          <span className="truncate opacity-90">{m.text}</span>
        </Link>
      </div>
    </div>
  );
}
