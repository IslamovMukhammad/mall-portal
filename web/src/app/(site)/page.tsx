import Link from "next/link";
import { PromoRow } from "@/components/PromoRow";
import { getCatalog, getPromotions, getSettings } from "@/lib/data";

const FLOOR_BG: Record<number, string> = { 1: "bg-floor-1", 2: "bg-floor-2", 3: "bg-floor-3" };

export default async function HomePage() {
  const [settings, { categories, stores, floors }, promos] = await Promise.all([
    getSettings(),
    getCatalog(),
    getPromotions(),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 sm:pt-20">
      <h1 className="max-w-[18ch] font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
        Kerakli do'konni uydan turib toping
      </h1>
      <p className="mt-4 max-w-[52ch] text-lg text-muted">
        {settings.mall_name}da {stores.length} ta do'kon. Qidiring, qaysi qavatda ekanini ko'ring va borishdan oldin
        qo'ng'iroq qiling.
      </p>

      <form action="/stores" method="get" role="search" className="mt-8 flex max-w-xl gap-2">
        <label htmlFor="home-search" className="sr-only">
          Do'kon yoki mahsulotni qidirish
        </label>
        <input
          id="home-search"
          name="q"
          type="search"
          enterKeyHint="search"
          placeholder="Masalan: krossovka"
          className="min-w-0 flex-1 rounded-xl border border-line px-4 py-3.5 text-base outline-none focus:border-floor-1 focus:ring-2 focus:ring-floor-1/20"
        />
        <button type="submit" className="rounded-xl bg-ink px-5 py-3.5 font-medium text-on-ink hover:bg-floor-1 hover:text-white">
          Qidirish
        </button>
      </form>
      <ul className="mt-5 flex flex-wrap gap-2">
        {categories.map((c) => (
          <li key={c.id}>
            <Link
              href={`/stores?toifa=${c.slug}`}
              className="inline-flex gap-1.5 whitespace-nowrap rounded-full border border-line px-3.5 py-1.5 text-sm font-medium hover:border-ink"
            >
              <span aria-hidden>{c.icon}</span>
              {c.name_uz}
            </Link>
          </li>
        ))}
      </ul>

      {/* The directory board at the mall entrance: one coloured band per floor. */}
      <section aria-labelledby="floors" className="mt-16">
        <h2 id="floors" className="font-display text-2xl font-bold">
          Qavatlar bo'yicha
        </h2>
        <ul className="mt-5 flex flex-col gap-3">
          {[...floors].reverse().map((f) => {
            const count = stores.filter((s) => s.floor_id === f.id).length;
            const [, what] = f.name_uz.split(": ");
            return (
              <li key={f.id} className="flex items-stretch overflow-hidden rounded-2xl border border-line">
                <span
                  className={`${FLOOR_BG[f.level]} flex w-16 shrink-0 items-center justify-center font-display text-3xl font-bold text-white sm:w-24 sm:text-4xl`}
                  aria-hidden
                >
                  {f.level}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                  <div className="min-w-0">
                    <p className="font-semibold">
                      {f.level}-qavat <span className="font-normal text-muted">({count} ta do'kon)</span>
                    </p>
                    {what && <p className="mt-0.5 text-muted">{what[0].toUpperCase() + what.slice(1)}</p>}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Link
                      href={`/stores?qavat=${f.level}`}
                      className="rounded-lg border border-line px-3 py-2 text-sm font-medium hover:border-ink"
                    >
                      Do'konlar
                    </Link>
                    <Link
                      href={`/map?qavat=${f.level}`}
                      className="rounded-lg border border-line px-3 py-2 text-sm font-medium hover:border-ink"
                    >
                      Xarita
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="promos" className="mt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id="promos" className="font-display text-2xl font-bold">
            Hozirgi aksiyalar
          </h2>
          {promos.length > 3 && (
            <Link href="/promotions" className="whitespace-nowrap font-medium underline underline-offset-4">
              Hammasi ({promos.length})
            </Link>
          )}
        </div>
        {promos.length ? (
          <ul className="mt-3 divide-y divide-line border-t border-line">
            {promos.slice(0, 3).map((p) => (
              <PromoRow key={p.id} promo={p} />
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-muted">Hozir faol aksiya yo'q. Yangi aksiyalar shu yerda chiqadi.</p>
        )}
      </section>

      <section aria-labelledby="visit" className="mt-16 grid gap-6 rounded-2xl bg-mist p-6 sm:p-8 md:grid-cols-[auto_1fr_auto] md:gap-10">
        <h2 id="visit" className="sr-only">
          Tashrif ma'lumotlari
        </h2>
        <div>
          <p className="text-muted">Ish vaqti</p>
          <p className="mt-1 whitespace-nowrap text-lg font-semibold">{settings.hours_uz}</p>
        </div>
        <div>
          <p className="text-muted">Manzil</p>
          <p className="mt-1 text-lg font-semibold">{settings.address_uz}</p>
        </div>
        <div>
          <p className="text-muted">Ma'lumot uchun</p>
          {settings.phone ? (
            <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="mt-1 block whitespace-nowrap text-lg font-semibold underline-offset-4 hover:underline">
              {settings.phone}
            </a>
          ) : (
            <p className="mt-1 text-lg font-semibold">—</p>
          )}
        </div>
      </section>
    </div>
  );
}
