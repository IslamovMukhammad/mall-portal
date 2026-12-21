import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SearchBox } from "@/components/SearchBox";
import { StoreRow } from "@/components/StoreRow";
import { Track } from "@/components/Track";
import { filterCatalog, parseFilters, type CatalogFilters } from "@/lib/catalog";
import { getCatalog } from "@/lib/data";

export const metadata: Metadata = {
  title: "Do'konlar",
  description: "Infinity Mall do'konlari: nom yoki mahsulot bo'yicha qidiring, toifa va qavat bo'yicha saralang.",
};

export default function StoresPage({ searchParams }: PageProps<"/stores">) {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 sm:pt-12">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Do'konlar</h1>
      <div className="mt-6">
        <Suspense fallback={<div className="h-[54px] rounded-xl border border-line" />}>
          <SearchBox />
        </Suspense>
      </div>
      <Suspense fallback={<p className="mt-8 min-h-screen text-muted">Do'konlar yuklanmoqda…</p>}>
        {searchParams.then((sp) => (
          <Results filters={parseFilters(sp)} />
        ))}
      </Suspense>
    </div>
  );
}

function hrefWith(f: CatalogFilters, change: Partial<CatalogFilters>) {
  const next = { ...f, ...change };
  const p = new URLSearchParams();
  if (next.q) p.set("q", next.q);
  if (next.category) p.set("toifa", next.category);
  if (next.floor) p.set("qavat", String(next.floor));
  if (next.promo) p.set("aksiya", "1");
  const s = p.toString();
  return s ? `/stores?${s}` : "/stores";
}

const FLOOR_ACTIVE: Record<number, string> = {
  1: "bg-floor-1 border-floor-1",
  2: "bg-floor-2 border-floor-2",
  3: "bg-floor-3 border-floor-3",
};

async function Results({ filters }: { filters: CatalogFilters }) {
  const { stores, categories, floors, promoStoreIds } = await getCatalog();
  const results = filterCatalog(stores, filters, promoStoreIds);
  const promoSet = new Set(promoStoreIds);
  const hasFilters = Boolean(filters.q || filters.category || filters.floor || filters.promo);
  const chip = "shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium";

  return (
    <>
      {filters.q && (
        <Track
          type={results.length ? "search" : "search_zero"}
          query={filters.q}
          results_count={results.length}
        />
      )}

      <nav aria-label="Qavat" className="mt-5 flex flex-wrap items-center gap-2">
        {floors.map((f) => {
          const active = filters.floor === f.level;
          return (
            <Link
              key={f.id}
              href={hrefWith(filters, { floor: active ? undefined : f.level })}
              aria-current={active ? "true" : undefined}
              className={`${chip} ${active ? `${FLOOR_ACTIVE[f.level]} text-white` : "border-line hover:border-ink"}`}
            >
              {f.level}-qavat
            </Link>
          );
        })}
        <Link
          href={hrefWith(filters, { promo: !filters.promo })}
          aria-current={filters.promo ? "true" : undefined}
          className={`${chip} ${filters.promo ? "border-ink bg-ink text-on-ink" : "border-line hover:border-ink"}`}
        >
          Aksiya bor
        </Link>
      </nav>

      <nav aria-label="Toifa" className="-mx-4 mt-3 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <ul className="flex gap-2 pb-1 sm:flex-wrap">
          {categories.map((c) => {
            const active = filters.category === c.slug;
            return (
              <li key={c.id}>
                <Link
                  href={hrefWith(filters, { category: active ? undefined : c.slug })}
                  aria-current={active ? "true" : undefined}
                  className={`${chip} inline-flex gap-1.5 ${active ? "border-ink bg-ink text-on-ink" : "border-line hover:border-ink"}`}
                >
                  <span aria-hidden>{c.icon}</span>
                  {c.name_uz}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-line pb-3">
        <p className="text-muted" aria-live="polite">
          {results.length} ta do'kon
        </p>
        {hasFilters && (
          <Link href="/stores" className="text-sm font-medium underline underline-offset-4">
            Filtrlarni tozalash
          </Link>
        )}
      </div>

      {results.length ? (
        <ul className="divide-y divide-line">
          {results.map((s) => (
            <StoreRow key={s.id} store={s} hasPromo={promoSet.has(s.id)} />
          ))}
        </ul>
      ) : (
        <div className="py-12">
          <p className="text-lg font-medium">
            {filters.q ? `«${filters.q}» bo'yicha do'kon topilmadi.` : "Bu filtrlar bo'yicha do'kon yo'q."}
          </p>
          <p className="mt-2 text-muted">
            Boshqa so'z bilan qidiring, masalan mahsulot nomi bilan, yoki{" "}
            <Link href="/stores" className="font-medium text-ink underline underline-offset-4">
              barcha do'konlarni ko'ring
            </Link>
            .
          </p>
        </div>
      )}
    </>
  );
}
