import Link from "next/link";

// Only pages that exist are linked. Map (Stage 2) and promotions (Stage 3) join later.
const NAV = [{ href: "/stores", label: "Do'konlar" }];

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="font-display text-lg font-bold tracking-tight">
          Infinity Mall
        </Link>
        <nav aria-label="Asosiy menyu">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="rounded-md px-3 py-2 font-medium hover:bg-mist">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
