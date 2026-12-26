import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContactLink } from "@/components/ContactLink";
import { CouponCard } from "@/components/CouponCard";
import { FloorPlate } from "@/components/FloorPlate";
import { StoreRow } from "@/components/StoreRow";
import { Track } from "@/components/Track";
import { getCatalog, getCoupons } from "@/lib/data";

export async function generateStaticParams() {
  const { stores } = await getCatalog();
  return stores.map((s) => ({ slug: s.slug }));
}

async function findStore(slug: string) {
  const catalog = await getCatalog();
  const store = catalog.stores.find((s) => s.slug === slug);
  return store ? { store, catalog } : null;
}

export async function generateMetadata({ params }: PageProps<"/stores/[slug]">): Promise<Metadata> {
  const found = await findStore((await params).slug);
  if (!found) return { title: "Do'kon topilmadi" };
  const { store } = found;
  return {
    title: store.name,
    description: `${store.name}: ${store.short_description_uz ?? store.category.name_uz}. Infinity Mall, ${store.floor.level}-qavat.`,
  };
}

// An unknown slug shows the not-found page with a noindex tag. With Cache Components the
// status stays 200 because the page shell is already sent (docs: loading.md "Status codes");
// see decisions.md 2026-12-21 "soft 404".
export default function StorePage({ params }: PageProps<"/stores/[slug]">) {
  return (
    <Suspense fallback={<div className="shell min-h-screen pt-10 text-muted">Yuklanmoqda…</div>}>
      {params.then(({ slug }) => (
        <StoreContent slug={slug} />
      ))}
    </Suspense>
  );
}

async function StoreContent({ slug }: { slug: string }) {
  const found = await findStore(slug);
  if (!found) notFound();
  const { store, catalog } = found;
  const coupons = (await getCoupons()).filter((c) => c.store_id === store.id);
  const promoSet = new Set(catalog.promoStoreIds);
  const similar = catalog.stores
    .filter((s) => s.category_id === store.category_id && s.id !== store.id)
    .slice(0, 4);

  const facts: [string, string][] = [
    ["Qavat", `${store.floor.level}-qavat`],
    ["Joy", store.unit_code],
    ["Toifa", store.category.name_uz],
    ["Ish vaqti", store.hours ?? "Savdo markazi ish vaqtida"],
  ];
  if (store.origin) facts.push(["Tovarlar", store.origin]);

  return (
    <article className="shell pt-6 sm:pt-10">
      <Track type="store_view" store_id={store.id} />
      <Link href="/stores" className="text-sm font-medium text-muted hover:text-ink">
        Barcha do'konlar
      </Link>

      <header className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">{store.name}</h1>
          {store.short_description_uz && (
            <p className="mt-3 max-w-[60ch] text-lg text-muted">{store.short_description_uz}</p>
          )}
          {store.is_temporarily_closed && (
            <p className="mt-3 inline-block rounded-md bg-mist px-3 py-1.5 font-medium">
              Do'kon vaqtincha yopiq
            </p>
          )}
        </div>
        <div className="self-start">
          <FloorPlate level={store.floor.level} code={store.unit_code} size="lg" />
        </div>
      </header>

      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_18rem]">
        <div>
          {store.photos.length > 0 && (
            <ul className={`mb-10 grid gap-4 ${store.photos.length > 1 ? "sm:grid-cols-2" : ""}`} aria-label="Do'kon suratlari">
              {store.photos.map((src, i) => (
                <li key={src} className={`relative overflow-hidden rounded-2xl bg-mist ${store.photos.length > 1 ? "aspect-[4/3]" : "aspect-[4/3] sm:aspect-[2/1]"}`}>
                  <Image src={src} alt={`${store.name}, ${i + 1}-surat`} fill priority={i === 0} sizes={store.photos.length > 1 ? "(min-width: 640px) 40vw, 100vw" : "(min-width: 768px) 75vw, 100vw"} className="object-cover" />
                </li>
              ))}
            </ul>
          )}
          {store.product_types.length > 0 && (
            <section aria-labelledby="products">
              <h2 id="products" className="font-display text-lg font-bold">
                Nima sotiladi
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {store.product_types.map((p) => (
                  <li key={p} className="rounded-full bg-mist px-3.5 py-1.5">
                    {p}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {store.description_uz && <p className="mt-8 max-w-[65ch]">{store.description_uz}</p>}
          {coupons.length > 0 && (
            <ul className="mt-10 grid gap-4 xl:grid-cols-2" aria-label="Kuponlar">
              {coupons.map((c) => (
                <li key={c.id}>
                  <CouponCard coupon={c} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className="md:border-l md:border-line md:pl-8">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
            {facts.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-muted">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-col gap-2">
            <Link
              href={`/map?store=${store.slug}`}
              className="rounded-xl border border-ink px-4 py-3 text-center font-medium hover:bg-mist"
            >
              Xaritada ko'rish
            </Link>
            {store.phone && (
              <ContactLink
                kind="phone"
                href={`tel:${store.phone.replace(/\s/g, "")}`}
                storeId={store.id}
                className="rounded-xl bg-ink px-4 py-3 text-center font-medium text-on-ink hover:bg-floor-1 hover:text-white"
              >
                Qo'ng'iroq qilish: {store.phone}
              </ContactLink>
            )}
            {store.telegram && (
              <ContactLink
                kind="telegram"
                href={`https://t.me/${store.telegram}`}
                storeId={store.id}
                className="rounded-xl border border-line px-4 py-3 text-center font-medium hover:border-ink"
              >
                Telegram'da yozish
              </ContactLink>
            )}
            {store.instagram && (
              <ContactLink
                kind="instagram"
                href={`https://instagram.com/${store.instagram}`}
                storeId={store.id}
                className="rounded-xl border border-line px-4 py-3 text-center font-medium hover:border-ink"
              >
                Instagram
              </ContactLink>
            )}
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section aria-labelledby="similar" className="mt-14">
          <h2 id="similar" className="font-display text-lg font-bold">
            {store.category.name_uz}: boshqa do'konlar
          </h2>
          <ul className="mt-2 divide-y divide-line border-t border-line">
            {similar.map((s) => (
              <StoreRow key={s.id} store={s} hasPromo={promoSet.has(s.id)} />
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
