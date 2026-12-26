import Image from "next/image";
import Link from "next/link";
import { FloorPlate } from "@/components/FloorPlate";
import { promoPicture, untilLabel, type Promotion } from "@/lib/promotions";
import type { CatalogStore } from "@/lib/types";

/** One promotion as a card: who runs it, what it is, until when. */
export function PromoCard({ promo, mallName = "Infinity Mall" }: { promo: Promotion & { store: CatalogStore | null }; mallName?: string }) {
  const picture = promoPicture(promo, promo.store);
  return (
    <li>
      <Link
        href={`/promotions/${promo.id}`}
        className="group flex h-full flex-col justify-between gap-8 rounded-3xl bg-mist p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
      >
        <span>
          {picture && (
            <span className="relative mb-5 block aspect-[16/9] overflow-hidden rounded-2xl">
              <Image src={picture} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            </span>
          )}
          <span className="flex items-center gap-2 text-sm text-muted">
            {promo.store ? <FloorPlate level={promo.store.floor.level} code={promo.store.unit_code} /> : null}
            {promo.store ? promo.store.name : mallName}
          </span>
          <span className="mt-4 block font-display text-xl font-bold leading-snug group-hover:underline sm:text-2xl">
            {promo.title_uz}
          </span>
        </span>
        <span className="text-sm font-medium text-promo">{untilLabel(promo)}</span>
      </Link>
    </li>
  );
}
