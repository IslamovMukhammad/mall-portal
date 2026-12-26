import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FloorPlate } from "@/components/FloorPlate";
import { Track } from "@/components/Track";
import { getPromotions } from "@/lib/data";
import { formatDateUz, lastDayUz, promoPicture, untilLabel } from "@/lib/promotions";

export async function generateStaticParams() {
  return (await getPromotions()).map((p) => ({ id: p.id }));
}

async function findPromo(id: string) {
  return (await getPromotions()).find((p) => p.id === id) ?? null;
}

export async function generateMetadata({ params }: PageProps<"/promotions/[id]">): Promise<Metadata> {
  const promo = await findPromo((await params).id);
  if (!promo) return { title: "Aksiya topilmadi" };
  const who = promo.store?.name ?? "Infinity Mall";
  return { title: promo.title_uz, description: `${who}: ${promo.title_uz}. ${untilLabel(promo)}.` };
}

export default function PromotionPage({ params }: PageProps<"/promotions/[id]">) {
  return (
    <Suspense fallback={<div className="shell min-h-screen pt-10 text-muted">Yuklanmoqda…</div>}>
      {params.then(({ id }) => (
        <PromotionContent id={id} />
      ))}
    </Suspense>
  );
}

async function PromotionContent({ id }: { id: string }) {
  const promo = await findPromo(id);
  if (!promo) notFound();
  const store = promo.store;
  const picture = promoPicture(promo, store);

  return (
    <article className="shell pt-6 sm:pt-10">
      <Track type="promo_view" promotion_id={promo.id} store_id={store?.id} />
      <Link href="/promotions" className="text-sm font-medium text-muted hover:text-ink">
        Barcha aksiyalar
      </Link>
      <h1 className="mt-6 max-w-[24ch] font-display text-3xl font-bold tracking-tight sm:text-5xl">{promo.title_uz}</h1>
      <p className="mt-4 text-lg text-muted">
        {formatDateUz(promo.starts_at)} – {lastDayUz(promo)}
      </p>

      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_18rem]">
        <div className="max-w-[65ch]">
          {picture && (
            <Image src={picture} alt="" width={1200} height={800} sizes="(min-width: 768px) 65ch, 100vw" className="mb-8 h-auto w-full rounded-2xl" />
          )}
          {promo.description_uz && <p className="text-lg">{promo.description_uz}</p>}
          {promo.conditions_uz && (
            <section aria-labelledby="conditions" className="mt-8">
              <h2 id="conditions" className="font-display text-lg font-bold">
                Shartlar
              </h2>
              <p className="mt-2">{promo.conditions_uz}</p>
            </section>
          )}
        </div>
        <aside className="md:border-l md:border-line md:pl-8">
          {store ? (
            <>
              <div className="flex items-center gap-3">
                <FloorPlate level={store.floor.level} code={store.unit_code} />
                <span className="text-lg font-semibold">{store.name}</span>
              </div>
              <p className="mt-2 text-muted">
                {store.floor.level}-qavat, {store.category.name_uz}
              </p>
              <div className="mt-6 flex flex-col gap-2">
                <Link
                  href={`/map?store=${store.slug}`}
                  className="rounded-xl bg-ink px-4 py-3 text-center font-medium text-on-ink hover:bg-floor-1 hover:text-white"
                >
                  Xaritada ko'rish
                </Link>
                <Link
                  href={`/stores/${store.slug}`}
                  className="rounded-xl border border-line px-4 py-3 text-center font-medium hover:border-ink"
                >
                  Do'kon sahifasi
                </Link>
              </div>
            </>
          ) : (
            <p className="text-muted">Bu Infinity Mall'ning umumiy aksiyasi: savdo markazining o'zi o'tkazadi.</p>
          )}
        </aside>
      </div>
    </article>
  );
}
