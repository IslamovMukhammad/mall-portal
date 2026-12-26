import Link from "next/link";
import type { ReactNode } from "react";

/** Shared pieces of the admin panel: calm white cards on a grey page. */

export function PageHead({ title, lead, back, children }: { title: string; lead?: ReactNode; back?: { href: string; label: string }; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="min-w-0">
        {back && (
          <Link href={back.href} className="text-sm font-medium text-muted underline underline-offset-4 hover:text-ink">
            {back.label}
          </Link>
        )}
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {lead && <p className="mt-2 max-w-[65ch] text-muted">{lead}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}

export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="rounded-xl bg-[#2350a8] px-5 py-3 font-semibold text-white hover:brightness-110">
      {children}
    </Link>
  );
}

export function Card({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl bg-paper p-5 ring-1 ring-line sm:p-7 ${className}`}>
      {title && <h2 className="mb-5 font-display text-lg font-bold">{title}</h2>}
      {children}
    </section>
  );
}

const TONES = {
  good: "bg-[#1f7a4d]/12 text-[#17613c] in-data-[theme=dark]:text-[#7fd8a8]",
  wait: "bg-[#975f0e]/12 text-[#7a4c0a] in-data-[theme=dark]:text-[#e8b765]",
  bad: "bg-[#b2304a]/10 text-promo",
  idle: "bg-mist text-muted",
  strong: "bg-ink text-on-ink",
} as const;
export type Tone = keyof typeof TONES;

export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium ${TONES[tone]}`}>{children}</span>;
}

/** Filter links on one line that wrap instead of scrolling sideways. */
export function Tabs({ label, items }: { label: string; items: { href: string; label: string; active: boolean; count?: number }[] }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              aria-current={i.active ? "true" : undefined}
              className="inline-block rounded-full bg-paper px-4 py-2 font-medium ring-1 ring-line hover:ring-ink aria-[current=true]:bg-ink aria-[current=true]:text-on-ink aria-[current=true]:ring-ink"
            >
              {i.label}
              {i.count !== undefined && <span className="ml-2 tabular-nums opacity-70">{i.count}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Notice({ tone = "good", children }: { tone?: Tone; children: ReactNode }) {
  return <p className={`rounded-xl px-4 py-3 font-medium ${TONES[tone]}`}>{children}</p>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl bg-paper px-6 py-10 text-center text-muted ring-1 ring-line">{children}</p>;
}

export const Loading = () => <p className="text-muted">Yuklanmoqda…</p>;
