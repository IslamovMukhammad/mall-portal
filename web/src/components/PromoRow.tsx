import Link from "next/link";
import { FloorPlate } from "@/components/FloorPlate";
import { untilLabel, type Promotion } from "@/lib/promotions";
import type { CatalogStore } from "@/lib/types";

/** One promotion in a list: who runs it, what it is, until when. */
export function PromoRow({ promo }: { promo: Promotion & { store: CatalogStore | null } }) {
  return (
    <li>
      <Link href={`/promotions/${promo.id}`} className="group flex items-start gap-4 px-1 py-4 hover:bg-mist sm:px-3">
        {promo.store ? (
          <FloorPlate level={promo.store.floor.level} code={promo.store.unit_code} />
        ) : (
          <span className="inline-flex min-w-[3.4rem] shrink-0 items-center justify-center rounded-md bg-ink px-2 py-1 font-display text-sm font-bold text-on-ink">
            IM
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-semibold group-hover:underline">{promo.title_uz}</span>
          <span className="mt-0.5 block text-muted">
            {promo.store ? promo.store.name : "Infinity Mall"}, {untilLabel(promo)}
          </span>
        </span>
      </Link>
    </li>
  );
}
