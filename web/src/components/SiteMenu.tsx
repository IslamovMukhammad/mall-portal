"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  IconBriefcase,
  IconClose,
  IconInfo,
  IconKey,
  IconMap,
  IconMenu,
  IconParking,
  IconPhone,
  IconPin,
  IconStore,
  IconTag,
} from "@/components/icons";
import { SOCIALS } from "@/lib/mall";

const GROUPS = [
  {
    title: "Xaridorlarga",
    items: [
      { href: "/stores", label: "Do'konlar", Icon: IconStore },
      { href: "/map", label: "Qavatlar xaritasi", Icon: IconMap },
      { href: "/promotions", label: "Aksiyalar", Icon: IconTag },
      { href: "/parking", label: "Parkovka", Icon: IconParking },
      { href: "/how-to-get-here", label: "Qanday borish", Icon: IconPin },
    ],
  },
  {
    title: "Infinity Mall",
    items: [
      { href: "/about", label: "Biz haqimizda", Icon: IconInfo },
      { href: "/leasing", label: "Ijara", Icon: IconKey },
      { href: "/careers", label: "Karyera", Icon: IconBriefcase },
      { href: "/contacts", label: "Kontaktlar", Icon: IconPhone },
    ],
  },
];

/** Full menu in a native <dialog>: focus stays inside, Esc and the backdrop close it. */
export function SiteMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  // Close after navigating.
  useEffect(() => {
    ref.current?.close();
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="flex h-10 items-center gap-2 rounded-full bg-[#2350a8] px-2.5 font-medium text-white transition-[filter] hover:brightness-110 sm:h-11 sm:px-5"
        aria-haspopup="dialog"
        aria-label="Menyu"
      >
        <IconMenu />
        <span aria-hidden className="hidden sm:inline">Menyu</span>
      </button>
      <dialog
        ref={ref}
        aria-label="Menyu"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close(); // click on the backdrop
        }}
        className="site-menu m-0 mr-auto h-dvh max-h-none w-full max-w-md bg-paper p-0 text-ink backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col overflow-y-auto p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <p className="font-display text-2xl font-bold">Menyu</p>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Menyuni yopish" className="rounded-md p-2 hover:bg-mist">
              <IconClose size={24} />
            </button>
          </div>
          <nav aria-label="To'liq menyu" className="mt-8 grid gap-8 sm:grid-cols-2">
            {GROUPS.map((g) => (
              <div key={g.title}>
                <p className="text-sm text-muted">{g.title}</p>
                <ul className="mt-3 space-y-1">
                  {g.items.map(({ href, label, Icon }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={pathname === href ? "page" : undefined}
                        className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 font-medium hover:bg-mist aria-[current=page]:bg-mist aria-[current=page]:font-semibold"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line">
                          <Icon size={18} />
                        </span>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="mt-auto pt-10">
            <p className="text-sm text-muted">Bizni kuzating</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full border border-line px-3.5 py-1.5 text-sm font-medium hover:border-ink">
                      {s.name}
                    </a>
                  ) : (
                    <span className="inline-flex rounded-full border border-dashed border-line px-3.5 py-1.5 text-sm text-muted" title="Tez orada">
                      {s.name} · tez orada
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
}
