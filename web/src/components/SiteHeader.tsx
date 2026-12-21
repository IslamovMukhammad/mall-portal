import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV = [
  { href: "/stores", label: "Do'konlar" },
  { href: "/map", label: "Xarita" },
  { href: "/promotions", label: "Aksiyalar" },
];

/**
 * Phones (< 640 px): logo and theme switch on the first row, the menu as a full-width
 * second row, so nothing overflows at 360 px. Wider screens: one row.
 */
export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:flex-nowrap sm:py-4 sm:px-6">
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
        <div className="ml-auto sm:ml-0">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
