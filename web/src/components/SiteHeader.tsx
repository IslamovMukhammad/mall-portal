import Link from "next/link";
import { InfoTicker } from "@/components/InfoTicker";
import { IconParking, IconPin } from "@/components/icons";
import { SiteMenu } from "@/components/SiteMenu";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV = [
  { href: "/stores", label: "Do'konlar" },
  { href: "/map", label: "Xarita" },
  { href: "/promotions", label: "Aksiyalar" },
];

const iconLink = "flex h-9 w-9 items-center justify-center rounded-md hover:bg-mist";

/**
 * Announcement bar on top. Phones (< 640 px): logo + quick icons + menu on the first row,
 * the three main links as a full-width second row. Wider screens: one row.
 */
export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <InfoTicker />
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:flex-nowrap sm:px-6 sm:py-4">
        <Link href="/" className="whitespace-nowrap font-display text-base font-bold tracking-tight sm:text-lg">
          Infinity Mall
        </Link>
        <nav aria-label="Asosiy menyu" className="order-last w-full sm:order-none sm:ml-auto sm:w-auto">
          <ul className="flex items-center justify-between sm:justify-end sm:gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-md px-2 py-2 font-medium hover:bg-mist sm:px-3">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-0.5 sm:ml-0">
          <Link href="/parking" className={iconLink} aria-label="Parkovka" title="Parkovka">
            <IconParking />
          </Link>
          <Link href="/how-to-get-here" className={iconLink} aria-label="Qanday borish" title="Qanday borish">
            <IconPin />
          </Link>
          <ThemeToggle />
          <SiteMenu />
        </div>
      </div>
    </header>
  );
}
