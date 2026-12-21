"use client";

import { useEffect, useState } from "react";
import { THEME_KEY, nextChoice, resolveTheme, type ThemeChoice } from "@/lib/theme";

const LABEL: Record<ThemeChoice, string> = { auto: "Avtomatik", light: "Yorug'", dark: "Qorong'i" };

function readChoice(): ThemeChoice {
  const v = localStorage.getItem(THEME_KEY);
  return v === "light" || v === "dark" ? v : "auto";
}

function apply(choice: ThemeChoice) {
  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = resolveTheme(choice, dark);
}

/** One button that cycles Auto → Light → Dark. "Auto" follows the device setting live. */
export function ThemeToggle() {
  const [choice, setChoice] = useState<ThemeChoice | null>(null); // null until mounted: avoids a hydration mismatch

  useEffect(() => {
    const initial = readChoice();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading localStorage is only possible after mount
    setChoice(initial);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (readChoice() === "auto") apply("auto");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const current = choice ?? "auto";
  const toggle = () => {
    const next = nextChoice(current);
    if (next === "auto") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, next);
    apply(next);
    setChoice(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Tema: ${LABEL[current]}. O'zgartirish uchun bosing`}
      title={`Tema: ${LABEL[current]}`}
      className="flex h-10 w-10 items-center justify-center rounded-full text-ink ring-1 ring-line hover:bg-mist sm:h-11 sm:w-11"
    >
      <Icon choice={choice} />
    </button>
  );
}

function Icon({ choice }: { choice: ThemeChoice | null }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (choice === "light")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    );
  if (choice === "dark")
    return (
      <svg {...common}>
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
      </svg>
    );
  // auto (and before mount): half-filled circle
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" stroke="none" />
    </svg>
  );
}
