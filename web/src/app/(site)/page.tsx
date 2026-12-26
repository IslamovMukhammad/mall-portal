import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import { PromoCard } from "@/components/PromoCard";
import { IconBalloon, IconCup, IconInfo, IconStore } from "@/components/icons";
import { Stagger } from "@/components/Stagger";
import { StoreCard } from "@/components/StoreCard";
import { groupOf } from "@/lib/catalog";
import { getCatalog, getPromotions, getSettings } from "@/lib/data";
import { FACTS, PARKING } from "@/lib/mall";

const FLOOR_BG: Record<number, string> = { 1: "bg-floor-1", 2: "bg-floor-2", 3: "bg-floor-3" };
const FLOOR_HEX: Record<number, string> = { 1: "#2f62c8", 2: "#b7791a", 3: "#c63d59" };

export default async function HomePage() {
  const [settings, { stores, floors, promoStoreIds }, promos] = await Promise.all([
    getSettings(),
    getCatalog(),
    getPromotions(),
  ]);
  const promoSet = new Set(promoStoreIds);
  const cafes = stores.filter((s) => groupOf(s.category.slug).slug === "kafe").length;
  const kids = stores.filter((s) => s.category.slug === "bolalar").length;

  // Featured: Platinum tenants first, then stores with a running promotion, then one per category, up to eight.
  const featured = [
    ...stores.filter((s) => s.is_featured && !s.is_temporarily_closed),
    ...stores.filter((s) => promoSet.has(s.id)),
    ...stores.filter((s, i, all) => all.findIndex((x) => x.category_id === s.category_id) === i),
  ]
    .filter((s, i, all) => all.findIndex((x) => x.id === s.id) === i)
    .slice(0, 8);

  const sections: { href: string; title: string; text: string; Icon: ComponentType<{ size?: number }>; colour: string }[] = [
    { href: "/stores", title: "Do'konlar", text: `${stores.length} ta do'kon, ${FACTS.floors} qavat`, Icon: IconStore, colour: FLOOR_HEX[1] },
    { href: "/stores?guruh=kafe", title: "Kafe va taomlar", text: `${cafes} ta kafe, terrasa 3-qavatda`, Icon: IconCup, colour: FLOOR_HEX[2] },
    { href: "/stores?toifa=bolalar", title: "Bolalar uchun", text: `${kids} ta do'kon va o'yin zonasi`, Icon: IconBalloon, colour: FLOOR_HEX[3] },
    { href: "/about#amenities", title: "Xizmatlar", text: `Info-stoyka, bankomat, ${PARKING.spaces} o'rinli parkovka`, Icon: IconInfo, colour: "#5b7aa8" },
  ];

  return (
    <>
      {/* Hero: the building at blue hour. The mall introduces itself; search stays one field away. */}
      <section className="relative isolate overflow-hidden">
        <Image
          src="/images/exterior.jpg"
          alt="Infinity Mall binosi kechqurun: ohaktosh va shisha fasad, bronza ustunlar, maydonda odamlar"
          fill
          priority
          sizes="100vw"
          className="hero-settle -z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0d1525]/90 via-[#0d1525]/35 to-[#0d1525]/0" />
        <div className="shell flex min-h-[560px] flex-col justify-end pb-12 pt-28 text-white sm:min-h-[min(72vh,46rem)] sm:pb-16">
          <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            {settings.mall_name}
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg opacity-90 sm:text-xl">
            Toshkent markazidagi uch qavat: {stores.length} ta do&apos;kon, shaharga qaragan foodcourt terrasa va bolalar
            zonasi. {settings.hours_uz}.
          </p>
          <form action="/stores" method="get" role="search" className="mt-8 flex w-full max-w-xl gap-2">
            <label htmlFor="home-search" className="sr-only">
              Do&apos;kon yoki mahsulotni qidirish
            </label>
            <input
              id="home-search"
              name="q"
              type="search"
              enterKeyHint="search"
              placeholder="Do'kon yoki mahsulot, masalan: krossovka"
              className="min-w-0 flex-1 rounded-xl border border-white/30 bg-white/95 px-4 py-3.5 text-base text-[#15233b] outline-none placeholder:text-[#5b6577] focus:ring-2 focus:ring-white/60"
            />
            <button type="submit" className="rounded-xl bg-[#2350a8] px-5 py-3.5 font-medium text-white hover:brightness-110">
              Qidirish
            </button>
          </form>
        </div>
      </section>

      {/* What is inside: four big doors, like the mall's own directory signs. */}
      <section aria-label="Bo'limlar" className="shell py-10 sm:py-14">
        <Stagger className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {sections.map(({ href, title, text, Icon, colour }) => (
            <li key={title}>
              <Link
                href={href}
                className="band-solid group flex h-full min-h-[190px] flex-col justify-between rounded-3xl p-5 transition-transform duration-200 hover:-translate-y-1 sm:min-h-[250px] sm:p-7"
              >
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-[inset_0_-6px_12px_rgb(0_0_0/0.18)] transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20"
                  style={{ background: colour }}
                >
                  <Icon size={34} />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold sm:text-2xl">{title}</span>
                  <span className="mt-1 block text-sm text-white/85 sm:text-base">{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </Stagger>
      </section>

      {/* Featured stores on the night-lapis band. */}
      <section aria-labelledby="featured" className="band-ink py-14 sm:py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="featured" className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Tanlangan do&apos;konlar
              </h2>
              <p className="mt-3 max-w-[52ch] text-white/85">Yetakchi do&apos;konlar va hozir aksiyasi borlari.</p>
            </div>
            <Link
              href="/stores"
              className="rounded-full px-7 py-3 font-medium text-white ring-1 ring-white/50 transition-colors hover:bg-white hover:text-[#15233b]"
            >
              Barcha do&apos;konlar
            </Link>
          </div>
          <Stagger className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {featured.map((s) => (
              <StoreCard key={s.id} store={s} hasPromo={promoSet.has(s.id)} />
            ))}
          </Stagger>
        </div>
      </section>

      {/* Running promotions as cards. */}
      <section aria-labelledby="promos" className="shell py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="promos" className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Aksiyalar
          </h2>
          <Link href="/promotions" className="rounded-full px-7 py-3 font-medium ring-1 ring-line hover:bg-mist">
            Barcha aksiyalar
          </Link>
        </div>
        {promos.length ? (
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {promos.slice(0, 3).map((p) => (
              <PromoCard key={p.id} promo={p} mallName={settings.mall_name} />
            ))}
          </Stagger>
        ) : (
          <p className="mt-6 text-muted">Hozir faol aksiya yo&apos;q. Yangi aksiyalar shu yerda chiqadi.</p>
        )}
      </section>

      {/* The directory board at the entrance: one coloured column per floor. */}
      <section aria-labelledby="floors" className="bg-mist py-14 sm:py-20">
        <div className="shell">
          <h2 id="floors" className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Qavatlar
          </h2>
          <Stagger className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-3">
            {floors.map((f) => {
              const count = stores.filter((s) => s.floor_id === f.id).length;
              const [, what] = f.name_uz.split(": ");
              return (
                <li key={f.id} className="flex flex-col overflow-hidden rounded-3xl bg-paper ring-1 ring-line">
                  <span className={`${FLOOR_BG[f.level]} flex items-end justify-between px-6 pb-4 pt-8 text-white`}>
                    <span className="font-display text-6xl font-bold leading-none">{f.level}</span>
                    <span className="text-sm font-medium opacity-90">{count} ta do&apos;kon</span>
                  </span>
                  <span className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <span>
                      <span className="block font-semibold">{f.level}-qavat</span>
                      {what && <span className="mt-1 block text-muted">{what[0].toUpperCase() + what.slice(1)}</span>}
                    </span>
                    <span className="flex gap-2">
                      <Link href={`/stores?qavat=${f.level}`} className="rounded-full px-4 py-2 text-sm font-medium ring-1 ring-line hover:bg-mist">
                        Do&apos;konlar
                      </Link>
                      <Link href={`/map?qavat=${f.level}`} className="rounded-full px-4 py-2 text-sm font-medium ring-1 ring-line hover:bg-mist">
                        Xaritada
                      </Link>
                    </span>
                  </span>
                </li>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Inside the mall: three places, each with its photo. */}
      <section aria-labelledby="inside" className="shell py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="inside" className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
            {settings.mall_name} ichida
          </h2>
          <Link href="/about" className="rounded-full px-7 py-3 font-medium ring-1 ring-line hover:bg-mist">
            Biz haqimizda
          </Link>
        </div>
        <Stagger className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-3">
          {[
            { img: "/images/atrium.jpg", alt: "Uch qavatli atrium va eskalatorlar", title: "Atrium", text: "Uch qavat bitta yorug' maydon atrofida", href: "/map" },
            { img: "/images/food-court.jpg", alt: "Foodcourt terrasa kechqurun", title: "Foodcourt terrasa", text: "3-qavat, shaharga qaragan", href: "/map?qavat=3" },
            { img: "/images/kids-zone.jpg", alt: "Bolalar o'yin zonasi", title: "Bolalar zonasi", text: "3-qavat, atrium yonida", href: "/map?qavat=3" },
          ].map((p) => (
            <li key={p.title}>
              <Link href={p.href} className="group relative block overflow-hidden rounded-3xl">
                <Image
                  src={p.img}
                  alt={p.alt}
                  width={1920}
                  height={1080}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d1525]/85 to-transparent p-6 pt-16 text-white">
                  <span className="block font-display text-xl font-bold">{p.title}</span>
                  <span className="mt-1 block text-sm opacity-85">{p.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </Stagger>
      </section>
    </>
  );
}
