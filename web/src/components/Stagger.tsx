"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A list whose items rise in one after another (70 ms apart) the first time the
 * list scrolls into view. Lists already on screen at load are left alone, so
 * nothing flashes; without JavaScript, or with reduced motion, items simply show.
 */
export function Stagger({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return;
    const items = [...el.children] as HTMLElement[];
    items.forEach((item, i) => item.style.setProperty("--i", String(i)));
    el.dataset.stagger = "wait";
    let done: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        el.dataset.stagger = "in";
        // Drop the delays afterwards so hover feedback is instant.
        done = setTimeout(() => delete el.dataset.stagger, 600 + items.length * 70);
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(done);
    };
  }, []);

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
