import type { Metadata } from "next";
import { Suspense } from "react";
import { FloorMap, type MapCategory, type MapStore } from "@/components/FloorMap";
import { Track } from "@/components/Track";
import { getCatalog } from "@/lib/data";

export const metadata: Metadata = {
  title: "Qavatlar xaritasi",
  description: "Infinity Mall qavatlar xaritasi: do'konni tanlang va qaysi qavatda, qayerda ekanini ko'ring.",
};

export default function MapPage({ searchParams }: PageProps<"/map">) {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 sm:pt-12">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Qavatlar xaritasi</h1>
      <p className="mt-2 max-w-[60ch] text-muted">
        Toifani tanlang yoki do'konni bosing: u o'z qavatida rang bilan belgilanadi. Xaritani barmoq bilan surish va kattalashtirish mumkin.
      </p>
      <div className="mt-6">
        <Suspense fallback={<div className="min-h-screen"><div className="h-[440px] rounded-2xl border border-line bg-mist" /></div>}>
          {searchParams.then((sp) => (
            <MapContent
              slug={typeof sp.store === "string" ? sp.store : undefined}
              level={typeof sp.qavat === "string" ? Number(sp.qavat) : undefined}
              category={typeof sp.toifa === "string" ? sp.toifa : undefined}
            />
          ))}
        </Suspense>
      </div>
    </div>
  );
}

async function MapContent({ slug, level, category }: { slug?: string; level?: number; category?: string }) {
  const { stores, categories } = await getCatalog();
  const mapStores: MapStore[] = stores.map((s) => ({
    id: s.id,
    slug: s.slug,
    name: s.name,
    unit_code: s.unit_code,
    level: s.floor.level,
    category: s.category.name_uz,
    categorySlug: s.category.slug,
    categoryIcon: s.category.icon,
    short: s.short_description_uz,
    closed: s.is_temporarily_closed,
  }));
  // Only categories that have a store on the map.
  const used = new Set(stores.map((s) => s.category.slug));
  const mapCategories: MapCategory[] = categories
    .filter((c) => used.has(c.slug))
    .map((c) => ({ slug: c.slug, name: c.name_uz, icon: c.icon }));
  const opened = slug ? stores.find((s) => s.slug === slug) : undefined;
  // key: a new deep link remounts the map on the right floor and zoom.
  return (
    <>
      <Track type="map_open" store_id={opened?.id} />
      <FloorMap
        key={`${slug ?? ""}:${level ?? ""}:${category ?? ""}`}
        stores={mapStores}
        categories={mapCategories}
        initialSlug={slug}
        initialLevel={level}
        initialCategory={category}
      />
    </>
  );
}
