import Image from "next/image";
import Link from "next/link";
import { CategoryIcon } from "@/components/CategoryIcon";
import { FloorPlate } from "@/components/FloorPlate";
import type { CatalogStore } from "@/lib/types";

/**
 * The tile shows the store's logo, else its first photo, else its name set as a wordmark.
 * Each store always gets the same treatment (picked from its slug), so the grid
 * reads like a wall of different brands instead of thirty identical labels.
 */
const WORDMARKS = [
  "font-display text-base sm:text-2xl font-bold tracking-tight",
  "font-sans text-sm sm:text-xl font-light uppercase tracking-[0.18em] sm:tracking-[0.22em]",
  "font-display text-sm sm:text-xl font-black uppercase tracking-wide",
  "font-display text-base sm:text-2xl font-medium lowercase",
  "font-sans text-sm sm:text-lg font-semibold uppercase tracking-[0.14em] border-y-2 border-current py-1",
  "font-sans text-base sm:text-2xl font-extrabold tracking-tight",
];

/** The tile takes a light wash of the store's floor colour: the floor is readable before the plate. */
const TILE: Record<number, string> = {
  1: "bg-[color-mix(in_srgb,var(--color-floor-1)_13%,var(--color-paper))]",
  2: "bg-[color-mix(in_srgb,var(--color-floor-2)_13%,var(--color-paper))]",
  3: "bg-[color-mix(in_srgb,var(--color-floor-3)_13%,var(--color-paper))]",
};
const GLYPH: Record<number, string> = { 1: "text-floor-1", 2: "text-floor-2", 3: "text-floor-3" };

export function wordmarkClass(slug: string): string {
  // FNV-1a: spreads similar slugs evenly (a plain sum-of-codes hash put most stores in one style).
  let h = 0x811c9dc5;
  for (const ch of slug) h = Math.imul(h ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  return WORDMARKS[h % WORDMARKS.length];
}

export function StoreCard({ store, hasPromo }: { store: CatalogStore; hasPromo: boolean }) {
  return (
    <li className="flex flex-col rounded-2xl bg-paper p-2 text-ink ring-1 ring-line transition-transform duration-200 hover:-translate-y-0.5 sm:p-3">
      <Link href={`/stores/${store.slug}`} className="group block flex-1 rounded-xl focus-visible:outline-offset-4">
        <span
          className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl px-3 text-center sm:aspect-[16/10] sm:px-5 ${TILE[store.floor.level] ?? "bg-mist"}`}
        >
          {store.logo_url ? (
            <Image src={store.logo_url} alt="" fill sizes="(min-width: 1280px) 20vw, (min-width: 640px) 33vw, 50vw" className="bg-white object-contain p-4" />
          ) : store.photos[0] ? (
            <Image src={store.photos[0]} alt="" fill sizes="(min-width: 1280px) 20vw, (min-width: 640px) 33vw, 50vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]" />
          ) : (
            <span className={`${wordmarkClass(store.slug)} line-clamp-2 break-words`} aria-hidden>
              {store.name}
            </span>
          )}
          <span className={`absolute bottom-2 right-2 sm:bottom-3 sm:right-3 ${GLYPH[store.floor.level] ?? ""} ${!store.logo_url && store.photos[0] ? "rounded-full bg-paper p-1.5" : "opacity-80"}`}>
            <CategoryIcon slug={store.category.slug} size={20} />
          </span>
          {hasPromo && (
            <span className="absolute left-2 top-2 rounded-full bg-[#b2304a] px-2 py-0.5 text-xs font-semibold text-white sm:left-3 sm:top-3">Aksiya</span>
          )}
          {store.is_temporarily_closed && (
            <span className="absolute right-2 top-2 rounded-full bg-paper px-2 py-0.5 text-xs font-medium text-muted sm:right-3 sm:top-3">Yopiq</span>
          )}
        </span>
        <span className="mt-3 block px-1 font-semibold leading-snug group-hover:underline sm:mt-4 sm:text-lg">{store.name}</span>
        <span className="mt-0.5 block px-1 text-sm text-muted sm:text-base">{store.category.name_uz}</span>
      </Link>
      <span className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pb-1 sm:mt-4">
        <span className="inline-flex items-center gap-2 text-sm text-muted sm:text-base">
          <FloorPlate level={store.floor.level} code={store.unit_code} />
          <span className="hidden sm:inline">{store.floor.level}-qavat</span>
        </span>
        <Link href={`/map?store=${store.slug}`} className="rounded-md px-1 text-sm font-medium underline underline-offset-4 hover:text-floor-1 sm:text-base">
          Xaritada
        </Link>
      </span>
    </li>
  );
}
