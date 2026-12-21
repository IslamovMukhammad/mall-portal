import Link from "next/link";
import { FloorPlate } from "@/components/FloorPlate";
import type { CatalogStore } from "@/lib/types";

/**
 * Our demo stores have no logos, so the tile sets the store's name as a wordmark.
 * Each store always gets the same treatment (picked from its slug), so the grid
 * reads like a wall of different brands instead of thirty identical labels.
 */
const WORDMARKS = [
  "font-display text-2xl font-bold tracking-tight",
  "font-sans text-xl font-light uppercase tracking-[0.22em]",
  "font-display text-xl font-black uppercase tracking-wide",
  "font-display text-2xl font-medium lowercase",
  "font-sans text-lg font-semibold uppercase tracking-[0.14em] border-y-2 border-current py-1",
  "font-sans text-2xl font-extrabold tracking-tight",
];

export function wordmarkClass(slug: string): string {
  // FNV-1a: spreads similar slugs evenly (a plain sum-of-codes hash put most stores in one style).
  let h = 0x811c9dc5;
  for (const ch of slug) h = Math.imul(h ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  return WORDMARKS[h % WORDMARKS.length];
}

export function StoreCard({ store, hasPromo }: { store: CatalogStore; hasPromo: boolean }) {
  return (
    <li className="flex flex-col rounded-2xl bg-paper p-3 text-ink ring-1 ring-line transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-12px_rgb(13_21_37/0.35)]">
      <Link href={`/stores/${store.slug}`} className="group block flex-1 rounded-xl focus-visible:outline-offset-4">
        <span className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-mist px-5 text-center">
          <span className={`${wordmarkClass(store.slug)} line-clamp-2 break-words`} aria-hidden>
            {store.name}
          </span>
          {hasPromo && (
            <span className="absolute left-3 top-3 rounded-full bg-[#b2304a] px-2.5 py-0.5 text-xs font-semibold text-white">Aksiya</span>
          )}
          {store.is_temporarily_closed && (
            <span className="absolute right-3 top-3 rounded-full bg-paper px-2.5 py-0.5 text-xs font-medium text-muted">Vaqtincha yopiq</span>
          )}
        </span>
        <span className="mt-4 block px-1 text-lg font-semibold leading-snug group-hover:underline">{store.name}</span>
        <span className="mt-0.5 block px-1 text-sm text-muted">{store.category.name_uz}</span>
      </Link>
      <span className="mt-4 flex items-center justify-between gap-3 px-1 pb-1">
        <span className="inline-flex items-center gap-2 text-sm text-muted">
          <FloorPlate level={store.floor.level} code={store.unit_code} />
          {store.floor.level}-qavat
        </span>
        <Link href={`/map?store=${store.slug}`} className="rounded-md px-1 text-sm font-medium underline underline-offset-4 hover:text-floor-1">
          Xaritada
        </Link>
      </span>
    </li>
  );
}
