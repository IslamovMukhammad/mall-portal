import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV = [
  { href: "/stores", label: "Do'konlar" },
  { href: "/map", label: "Xarita" },
  { href: "/promotions", label: "Aksiyalar" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-4 sm:gap-4 sm:px-6">
        <Link href="/" className="whitespace-nowrap font-display text-base font-bold tracking-tight sm:text-lg">
          Infinity Mall
        </Link>
        <nav aria-label="Asosiy menyu">
          <ul className="flex items-center gap-0.5 sm:gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="rounded-md px-1.5 py-2 text-[15px] font-medium hover:bg-mist sm:px-3 sm:text-base">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
