import Link from "next/link";
import { InfoTicker } from "@/components/InfoTicker";
import { IconMap, IconParking, IconPin, IconSearch } from "@/components/icons";
import { SiteMenu } from "@/components/SiteMenu";
import { ThemeToggle } from "@/components/ThemeToggle";

const circle = "flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-line hover:bg-mist sm:h-11 sm:w-11";

/**
 * Three zones, like a mall's own site: menu and map on the left, the name in the
 * middle, visit shortcuts on the right. On phones parking and directions move
 * into the menu, so the row never gets crowded.
 */
export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <InfoTicker />
      <div className="shell grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-3 sm:py-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <SiteMenu />
          <Link href="/map" className={circle} aria-label="Qavatlar xaritasi" title="Qavatlar xaritasi">
            <IconMap />
          </Link>
          <nav aria-label="Asosiy menyu" className="ml-2 hidden xl:block">
            <ul className="flex items-center gap-1">
              {[
                { href: "/stores", label: "Do'konlar" },
                { href: "/promotions", label: "Aksiyalar" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-full px-3 py-2 font-medium hover:bg-mist">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link href="/" className="justify-self-center whitespace-nowrap font-display text-base font-bold tracking-tight sm:text-xl">
          Infinity Mall
        </Link>

        <div className="flex items-center justify-end gap-2 sm:gap-3">
          <Link href="/parking" className={`${circle} hidden sm:flex`} aria-label="Parkovka" title="Parkovka">
            <IconParking />
          </Link>
          <Link href="/how-to-get-here" className={`${circle} hidden sm:flex`} aria-label="Qanday borish" title="Qanday borish">
            <IconPin />
          </Link>
          <Link href="/stores" className={circle} aria-label="Do'kon qidirish" title="Qidirish">
            <IconSearch />
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
