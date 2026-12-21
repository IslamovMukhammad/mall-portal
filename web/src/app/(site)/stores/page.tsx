import type { Metadata } from "next";
import Link from "next/link";
import { Stagger } from "@/components/Stagger";
import { Suspense } from "react";
import { CategoryIcon } from "@/components/CategoryIcon";
import { SearchBox } from "@/components/SearchBox";
import { StoreCard } from "@/components/StoreCard";
import { Track } from "@/components/Track";
import { filterCatalog, groupCategories, groupOf, parseFilters, type CatalogFilters } from "@/lib/catalog";
import { getCatalog } from "@/lib/data";
import type { CatalogStore, Category } from "@/lib/types";

export const metadata: Metadata = {
  title: "Do'konlar",
  description: "Infinity Mall do'konlari: nom yoki mahsulot bo'yicha qidiring, toifa va qavat bo'yicha saralang.",
};

export default function StoresPage({ searchParams }: PageProps<"/stores">) {
  return (
    <>
      <div className="bg-mist">
        <div className="shell pb-8 pt-8 sm:pb-10 sm:pt-12">
          <nav aria-label="Yo'l" className="text-sm text-muted">
            <Link href="/" className="hover:underline">
              Bosh sahifa
            </Link>{" "}
            / Do'konlar
          </nav>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-6xl">Do'konlar</h1>
          <div className="band-solid mt-6 grid gap-3 rounded-2xl p-3 sm:p-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <Suspense fallback={<div className="h-[54px] rounded-xl bg-paper" />}>
              <SearchBox />
            </Suspense>
            <Suspense fallback={<div className="h-[46px]" />}>
              {searchParams.then((sp) => (
                <Toolbar filters={parseFilters(sp)} />
              ))}
            </Suspense>
          </div>
        </div>
      </div>
      <Suspense fallback={<p className="shell min-h-screen py-10 text-muted">Do'konlar yuklanmoqda…</p>}>
        {searchParams.then((sp) => (
          <Results filters={parseFilters(sp)} />
        ))}
      </Suspense>
    </>
  );
}

function hrefWith(f: CatalogFilters, change: Partial<CatalogFilters>) {
  const next = { ...f, ...change };
  const p = new URLSearchParams();
  if (next.q) p.set("q", next.q);
  if (next.group) p.set("guruh", next.group);
  if (next.category) p.set("toifa", next.category);
  if (next.floor) p.set("qavat", String(next.floor));
  if (next.promo) p.set("aksiya", "1");
  const s = p.toString();
  return s ? `/stores?${s}` : "/stores";
}

const FLOOR_ACTIVE: Record<number, string> = { 1: "bg-[#2350a8]", 2: "bg-[#975f0e]", 3: "bg-[#b2304a]" };

/** Floor and "has a promotion" switches on the dark toolbar (fixed colours: the bar is dark in both themes). */
async function Toolbar({ filters }: { filters: CatalogFilters }) {
  const { floors } = await getCatalog();
  const pill = "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors";
  const idle = "bg-white/10 text-white ring-1 ring-white/40 hover:bg-white/20";
  return (
    <nav aria-label="Qavat va aksiya" className="flex flex-wrap items-center gap-2">
      <Link
        href={hrefWith(filters, { floor: undefined })}
        aria-current={!filters.floor ? "true" : undefined}
        className={`${pill} ${!filters.floor ? "bg-white text-[#15233b]" : idle}`}
      >
        Barcha qavatlar
      </Link>
      {floors.map((f) => {
        const active = filters.floor === f.level;
        return (
          <Link
            key={f.id}
            href={hrefWith(filters, { floor: active ? undefined : f.level })}
            aria-current={active ? "true" : undefined}
            className={`${pill} ${active ? `${FLOOR_ACTIVE[f.level]} text-white ring-1 ring-white/40` : idle}`}
          >
            {f.level}-qavat
          </Link>
        );
      })}
      <Link
        href={hrefWith(filters, { promo: !filters.promo })}
        aria-current={filters.promo ? "true" : undefined}
        className={`${pill} ${filters.promo ? "bg-white text-[#15233b]" : idle}`}
      >
        Aksiya bor
      </Link>
    </nav>
  );
}

/** Groups of categories, each a dark header with its categories below (TCM-style accordion, native <details>). */
function CategoryNav({ filters, categories, stores }: { filters: CatalogFilters; categories: Category[]; stores: CatalogStore[] }) {
  const count = (slug: string) => stores.filter((s) => s.category.slug === slug).length;
  const item = "flex items-center justify-between gap-3 rounded-lg px-3 py-2 hover:bg-mist aria-[current=true]:bg-mist aria-[current=true]:font-semibold";
  return (
    <div className="space-y-3">
      <Link
        href={hrefWith(filters, { group: undefined, category: undefined })}
        aria-current={!filters.group && !filters.category ? "true" : undefined}
        className="flex items-center justify-between rounded-xl px-4 py-3 font-semibold ring-1 ring-line hover:bg-mist aria-[current=true]:bg-ink aria-[current=true]:text-on-ink"
      >
        Barcha do'konlar <span className="tabular-nums">{stores.length}</span>
      </Link>
      {groupCategories(categories).map(({ group, categories: cats }) => {
        const activeGroup = filters.group === group.slug || (filters.category ? groupOf(filters.category).slug === group.slug : false);
        return (
          <details key={group.slug} open className="group/acc overflow-hidden rounded-xl ring-1 ring-line">
            <summary
              className={`flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden ${
                activeGroup ? "bg-[#2350a8] text-white" : "band-solid"
              }`}
            >
              {group.name}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="transition-transform group-open/acc:rotate-180">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <ul className="bg-paper p-2">
              {cats.length > 1 && (
                <li>
                  <Link
                    href={hrefWith(filters, { group: group.slug, category: undefined })}
                    aria-current={filters.group === group.slug && !filters.category ? "true" : undefined}
                    className={item}
                  >
                    Hammasi
                    <span className="text-sm tabular-nums text-muted">{cats.reduce((n, c) => n + count(c.slug), 0)}</span>
                  </Link>
                </li>
              )}
              {cats.map((c) => (
                <li key={c.id}>
                  <Link
                    href={hrefWith(filters, { group: undefined, category: filters.category === c.slug ? undefined : c.slug })}
                    aria-current={filters.category === c.slug ? "true" : undefined}
                    className={item}
                  >
                    <span className="inline-flex items-center gap-2">
                      <CategoryIcon slug={c.slug} size={18} className="shrink-0 text-muted" />
                      {c.name_uz}
                    </span>
                    <span className="text-sm tabular-nums text-muted">{count(c.slug)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}

async function Results({ filters }: { filters: CatalogFilters }) {
  const { stores, categories, promoStoreIds } = await getCatalog();
  const results = filterCatalog(stores, filters, promoStoreIds);
  const promoSet = new Set(promoStoreIds);
  const hasFilters = Boolean(filters.q || filters.group || filters.category || filters.floor || filters.promo);
  const activeLabel = filters.category
    ? categories.find((c) => c.slug === filters.category)?.name_uz
    : filters.group
      ? groupCategories(categories).find((g) => g.group.slug === filters.group)?.group.name
      : undefined;

  return (
    <div className="shell grid gap-8 py-8 sm:py-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10">
      {filters.q && (
        <Track type={results.length ? "search" : "search_zero"} query={filters.q} results_count={results.length} />
      )}

      <aside aria-label="Toifalar" className="hidden lg:block">
        <div className="sticky top-6">
          <CategoryNav filters={filters} categories={categories} stores={stores} />
        </div>
      </aside>

      <div>
        {/* Phones and tablets: one button opens the same category list, no sideways scrolling. */}
        <details className="group/f mb-6 rounded-2xl ring-1 ring-line lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 font-semibold [&::-webkit-details-marker]:hidden">
            <span>
              Toifalar{activeLabel ? <span className="font-normal text-muted">: {activeLabel}</span> : null}
            </span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="transition-transform group-open/f:rotate-180">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>
          <div className="border-t border-line p-3">
            <CategoryNav filters={filters} categories={categories} stores={stores} />
          </div>
        </details>

        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-muted" aria-live="polite">
            {activeLabel ? <span className="font-semibold text-ink">{activeLabel}: </span> : null}
            {results.length} ta do'kon
          </p>
          {hasFilters && (
            <Link href="/stores" className="text-sm font-medium underline underline-offset-4">
              Filtrlarni tozalash
            </Link>
          )}
        </div>

        {results.length ? (
          <Stagger className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3 2xl:grid-cols-4">
            {results.map((s) => (
              <StoreCard key={s.id} store={s} hasPromo={promoSet.has(s.id)} />
            ))}
          </Stagger>
        ) : (
          <div className="rounded-2xl bg-mist px-6 py-12">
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
      </div>
    </div>
  );
}
