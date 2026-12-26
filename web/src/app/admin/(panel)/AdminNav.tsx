"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { NavItem } from "@/lib/admin/roles";

const isActive = (path: string, href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));

/** A side list on wide screens; on phones one button that opens the same list, so nothing scrolls sideways. */
export function AdminNav({ items }: { items: NavItem[] }) {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path; // going to another page closes it
  const current = items.find((i) => isActive(path, i.href));

  return (
    <nav aria-label="Admin menyu">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpenOn(open ? null : path)}
        className="flex w-full items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-left font-medium ring-1 ring-white/40 lg:hidden"
      >
        <span>{current?.label ?? "Menyu"}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className={open ? "rotate-180" : ""}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <ul className={`${open ? "mt-2" : "hidden"} space-y-1 lg:mt-0 lg:block`}>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(path, item.href) ? "page" : undefined}
              className="block rounded-lg px-3 py-2.5 font-medium text-white/85 hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-[#15233b]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
