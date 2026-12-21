import Link from "next/link";
import { FloorPlate } from "@/components/FloorPlate";
import type { CatalogStore } from "@/lib/types";

/** One line of the store directory board: plate, name, what they sell. */
export function StoreRow({ store, hasPromo }: { store: CatalogStore; hasPromo: boolean }) {
  return (
    <li>
      <Link
        href={`/stores/${store.slug}`}
        className="group flex items-start gap-4 px-1 py-4 hover:bg-mist sm:px-3"
      >
        <FloorPlate level={store.floor.level} code={store.unit_code} />
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-lg font-semibold group-hover:underline">{store.name}</span>
            {hasPromo && <span className="text-sm font-medium text-floor-3">Aksiya bor</span>}
            {store.is_temporarily_closed && <span className="text-sm text-muted">Vaqtincha yopiq</span>}
          </span>
          {store.short_description_uz && (
            <span className="mt-0.5 block text-muted">{store.short_description_uz}</span>
          )}
        </span>
        <span className="hidden shrink-0 pt-1 text-sm text-muted sm:block">{store.category.name_uz}</span>
      </Link>
    </li>
  );
}
