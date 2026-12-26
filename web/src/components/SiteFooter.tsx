import Link from "next/link";
import { getSettings } from "@/lib/data";
import { CONTACTS, PAYMENT_METHODS, SOCIALS } from "@/lib/mall";

const COLUMNS = [
  {
    title: "Xaridorlarga",
    links: [
      { href: "/stores", label: "Do'konlar" },
      { href: "/map", label: "Qavatlar xaritasi" },
      { href: "/promotions", label: "Aksiyalar" },
      { href: "/parking", label: "Parkovka" },
      { href: "/how-to-get-here", label: "Qanday borish" },
    ],
  },
  {
    title: "Infinity Mall",
    links: [
      { href: "/about", label: "Biz haqimizda" },
      { href: "/leasing", label: "Ijara" },
      { href: "/careers", label: "Karyera" },
      { href: "/contacts", label: "Kontaktlar" },
      { href: "/privacy", label: "Maxfiylik siyosati" },
    ],
  },
];

export async function SiteFooter() {
  const s = await getSettings();
  const callCenter = CONTACTS[0];
  return (
    <footer className="mt-20 bg-ink text-on-ink">
      <div className="shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p className="font-display text-xl font-bold">{s.mall_name}</p>
          <p className="mt-3 opacity-80">{s.address_uz}</p>
          <p className="mt-1 opacity-80">{s.hours_uz}</p>
          <p className="mt-6 text-sm opacity-60">Bu demo loyiha: savdo markazi, do'konlar va kontaktlar o'ylab topilgan.</p>
        </div>
        {COLUMNS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-sm opacity-60">{c.title}</p>
            <ul className="mt-3 space-y-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <p className="text-sm opacity-60">Bog'lanish</p>
          <a href={callCenter.href} className="mt-3 block text-lg font-semibold hover:underline">
            {callCenter.value}
          </a>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SOCIALS.map((x) =>
              x.href ? (
                <li key={x.name}>
                  <a href={x.href} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full border border-current/30 px-3 py-1 text-sm hover:border-current">
                    {x.name}
                  </a>
                </li>
              ) : (
                <li key={x.name} className="inline-flex rounded-full border border-dashed border-current/30 px-3 py-1 text-sm opacity-60" title="Tez orada">
                  {x.name}
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-current/15">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-5 text-sm">
          <p className="opacity-70">© 2026 Infinity Mall (demo)</p>
          <ul aria-label="To'lov usullari" className="flex flex-wrap gap-x-4 gap-y-1 opacity-70">
            {PAYMENT_METHODS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
