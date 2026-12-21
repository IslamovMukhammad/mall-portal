import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, Stat, fmt } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { AMENITIES, FACTS, PARKING, TOTAL_AREA_M2 } from "@/lib/mall";

export const metadata: Metadata = {
  title: "Biz haqimizda",
  description: `Infinity Mall: ${FACTS.floors} qavat, ${FACTS.units} ta do'kon, ${fmt(FACTS.leasableM2)} m² savdo maydoni va ${PARKING.spaces} o'rinli parkovka.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/exterior.jpg"
        alt="Infinity Mall binosi kechqurun: ohaktosh va shisha fasad, bronza ustunlar"
        crumb="Biz haqimizda"
        title="Shahar markazidagi uch qavatli savdo markazi"
        lead="Infinity Mall — kundalik xarid, oilaviy dam olish va uchrashuvlar uchun joy. Har bir qavat o'z rangiga ega, shuning uchun adashmaysiz."
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <section aria-label="Raqamlarda" className="grid grid-cols-2 gap-8 border-b border-line py-12 lg:grid-cols-4">
          <Stat value={String(FACTS.floors)} label="savdo qavati" />
          <Stat value={String(FACTS.units)} label="do'kon va kafe" />
          <Stat value={`${fmt(FACTS.leasableM2)} m²`} label="savdo maydoni" />
          <Stat value={String(PARKING.spaces)} label="parkovka o'rni" />
        </section>

        <Reveal>
          <section className="grid gap-10 py-14 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight">Qavat ranglari — yo'l ko'rsatkich</h2>
              <p className="mt-4 max-w-[60ch] text-lg text-muted">
                1-qavat lojuvard, 2-qavat za'faron, 3-qavat anor rangida. Do'kon kodi (masalan, <b className="text-ink">2-05</b>) o'sha rangdagi
                belgida yoziladi: saytda, xaritada va yo'laklarda bir xil.
              </p>
              <ul className="mt-6 space-y-2">
                <li><b>1-qavat:</b> poyabzal, go'zallik, aksessuarlar, elektronika</li>
                <li><b>2-qavat:</b> ayollar va erkaklar kiyimi</li>
                <li><b>3-qavat:</b> bolalar, sport, uy-ro'zg'or, foodcourt va bolalar zonasi</li>
              </ul>
              <Link href="/map" className="mt-6 inline-block rounded-xl bg-ink px-5 py-3 font-medium text-on-ink hover:bg-floor-1 hover:text-white">
                Qavatlar xaritasini ochish
              </Link>
            </div>
            <Image src="/images/atrium.jpg" alt="Uch qavatli atrium: shisha gumbaz, eskalatorlar va yashil o'simliklar" width={1920} height={1080} sizes="(min-width: 768px) 480px, 100vw" className="rounded-2xl" />
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="facts" className="border-t border-line py-14">
            <h2 id="facts" className="font-display text-3xl font-bold tracking-tight">Asosiy ma'lumotlar</h2>
            <dl className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {[
                ["Ochilgan yili", String(FACTS.openedYear)],
                ["Umumiy maydon (parkovka bilan)", `≈ ${fmt(TOTAL_AREA_M2)} m²`],
                ["Savdo qavatlari maydoni", `${fmt(FACTS.retailFloorsM2)} m²`],
                ["Ijaraga beriladigan maydon", `${fmt(FACTS.leasableM2)} m²`],
                ["Bitta do'kon maydoni", `${FACTS.unitAreaMin}–${FACTS.unitAreaMax} m²`],
                ["Parkovka", `${PARKING.levels} yer osti qavati, ${PARKING.spaces} o'rin`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="amenities" className="grid gap-10 border-t border-line py-14 md:grid-cols-2">
            <div>
              <h2 id="amenities" className="font-display text-3xl font-bold tracking-tight">Qulayliklar</h2>
              <ul className="mt-6 divide-y divide-line">
                {AMENITIES.map((a) => (
                  <li key={a.name} className="flex justify-between gap-4 py-3">
                    <span className="font-medium">{a.name}</span>
                    <span className="text-right text-muted">{a.where}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4">
              <Image src="/images/food-court.jpg" alt="3-qavatdagi foodcourt terrasa kechqurun, shahar manzarasi" width={1920} height={1080} sizes="(min-width: 768px) 480px, 100vw" className="rounded-2xl" />
              <Image src="/images/kids-zone.jpg" alt="3-qavatdagi bolalar o'yin zonasi" width={1920} height={1080} sizes="(min-width: 768px) 480px, 100vw" className="rounded-2xl" />
            </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}
