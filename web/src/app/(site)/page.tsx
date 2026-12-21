import Image from "next/image";
import Link from "next/link";
import { IconParking, IconPin, IconSend } from "@/components/icons";
import { PromoRow } from "@/components/PromoRow";
import { Reveal } from "@/components/Reveal";
import { PARKING, TARIFF } from "@/lib/mall";
import { getCatalog, getPromotions, getSettings } from "@/lib/data";

const FLOOR_BG: Record<number, string> = { 1: "bg-floor-1", 2: "bg-floor-2", 3: "bg-floor-3" };

export default async function HomePage() {
  const [settings, { categories, stores, floors }, promos] = await Promise.all([
    getSettings(),
    getCatalog(),
    getPromotions(),
  ]);

  return (
    <>
      {/* Hero: the building at blue hour, with search on top of it */}
      <section className="relative isolate overflow-hidden">
        <Image
          src="/images/exterior.jpg"
          alt="Infinity Mall binosi kechqurun: ohaktosh va shisha fasad, bronza ustunlar, maydonda odamlar"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0d1525]/90 via-[#0d1525]/40 to-[#0d1525]/5" />
        <div className="mx-auto flex min-h-[520px] max-w-5xl flex-col justify-end px-4 pb-12 pt-28 text-white sm:min-h-[620px] sm:px-6">
          <h1 className="max-w-[16ch] font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Kerakli do'konni uydan turib toping
          </h1>
          <p className="mt-4 max-w-[52ch] text-lg opacity-90">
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
              className="min-w-0 flex-1 rounded-xl border border-white/30 bg-white/95 px-4 py-3.5 text-base text-[#15233b] outline-none placeholder:text-[#5b6577] focus:ring-2 focus:ring-white/60"
            />
            <button type="submit" className="rounded-xl bg-floor-1 px-5 py-3.5 font-medium text-white hover:brightness-110">
              Qidirish
            </button>
          </form>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <ul className="mt-8 flex flex-wrap gap-2">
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

      {/* Before the visit: parking, directions, the bot */}
      <Reveal>
        <section aria-label="Tashrifdan oldin" className="mt-12 grid gap-3 sm:grid-cols-3">
          {[
            { href: "/parking", Icon: IconParking, title: "Parkovka", text: `${PARKING.spaces} o'rin, ish kunlari ${TARIFF.weekdayFreeHours} soat bepul` },
            { href: "/how-to-get-here", Icon: IconPin, title: "Qanday borish", text: "Metro, avtobus, taksi va mashinada" },
            { href: "https://t.me/infinity_mall_app", Icon: IconSend, title: "Telegram bot", text: "Do'kon va aksiyalarni Telegram'da toping" },
          ].map(({ href, Icon, title, text }) => (
            <Link
              key={title}
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-start gap-4 rounded-2xl border border-line p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-ink"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist">
                <Icon size={22} />
              </span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="mt-0.5 block text-sm text-muted">{text}</span>
              </span>
            </Link>
          ))}
        </section>
      </Reveal>

      {/* Inside the mall: three places, each with its photo */}
      <Reveal>
        <section aria-labelledby="inside" className="mt-16">
          <h2 id="inside" className="font-display text-2xl font-bold">
            Infinity Mall ichida
          </h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              { img: "/images/atrium.jpg", alt: "Uch qavatli atrium va eskalatorlar", title: "Atrium", text: "Uch qavat bitta yorug' maydon atrofida", href: "/map" },
              { img: "/images/food-court.jpg", alt: "Foodcourt terrasa kechqurun", title: "Foodcourt terrasa", text: "3-qavat, shaharga qaragan", href: "/map?qavat=3" },
              { img: "/images/kids-zone.jpg", alt: "Bolalar o'yin zonasi", title: "Bolalar zonasi", text: "3-qavat, atrium yonida", href: "/map?qavat=3" },
            ].map((p) => (
              <li key={p.title}>
                <Link href={p.href} className="group block overflow-hidden rounded-2xl border border-line">
                  <span className="block overflow-hidden">
                    <Image src={p.img} alt={p.alt} width={1920} height={1080} sizes="(min-width: 768px) 320px, 100vw" className="aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </span>
                  <span className="block p-4">
                    <span className="block font-semibold">{p.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">{p.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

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

      </div>
    </>
  );
}
