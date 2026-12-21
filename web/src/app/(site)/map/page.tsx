import type { Metadata } from "next";
import { Suspense } from "react";
import { FloorMap, type MapStore } from "@/components/FloorMap";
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
        Do'konni bosing: u o'z qavatida rang bilan belgilanadi. Xaritani barmoq bilan surish va kattalashtirish mumkin.
      </p>
      <div className="mt-6">
        <Suspense fallback={<div className="h-[440px] rounded-2xl border border-line bg-mist" />}>
          {searchParams.then((sp) => (
            <MapContent slug={typeof sp.store === "string" ? sp.store : undefined} />
          ))}
        </Suspense>
      </div>
    </div>
  );
}

async function MapContent({ slug }: { slug?: string }) {
  const { stores } = await getCatalog();
  const mapStores: MapStore[] = stores.map((s) => ({
    id: s.id,
    slug: s.slug,
    name: s.name,
    unit_code: s.unit_code,
    level: s.floor.level,
    category: s.category.name_uz,
    short: s.short_description_uz,
    closed: s.is_temporarily_closed,
  }));
  // key: a new deep link remounts the map on the right floor and zoom.
  return <FloorMap key={slug ?? "none"} stores={mapStores} initialSlug={slug} />;
}
