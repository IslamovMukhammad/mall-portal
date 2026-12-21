import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, Stat, fmt } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { FLOOR_PLANS } from "@/lib/floorplan";
import { CONTACTS, FACTS, PARKING, areaM2 } from "@/lib/mall";

export const metadata: Metadata = {
  title: "Ijara",
  description: `Infinity Mall'da do'kon ijarasi: ${FACTS.units} ta joy, ${FACTS.unitAreaMin}–${FACTS.unitAreaMax} m², ${fmt(FACTS.leasableM2)} m² savdo maydoni.`,
};

const FLOOR_PROFILE: Record<number, string> = {
  1: "Poyabzal, go'zallik, aksessuarlar, elektronika. Eng ko'p tashrif: kirishlar shu qavatda.",
  2: "Ayollar va erkaklar kiyimi. Moda va milliy brendlar uchun.",
  3: "Bolalar, sport, uy-ro'zg'or, foodcourt va bolalar zonasi. Oilaviy tashrif.",
};

export default function LeasingPage() {
  const leasing = CONTACTS.find((c) => c.label === "Ijara bo'limi")!;
  return (
    <>
      <PageHero
        image="/images/leasing.jpg"
        alt="Ijaraga bo'sh do'kon: shisha vitrina yo'lakka qaragan, oq devorlar"
        crumb="Ijara"
        title="Do'kon ijarasi"
        lead="Brendingiz uchun joy: uch qavat, aniq maydonlar va oilaviy oqim."
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <section aria-label="Raqamlarda" className="grid grid-cols-2 gap-8 border-b border-line py-12 lg:grid-cols-4">
          <Stat value={`${fmt(FACTS.leasableM2)} m²`} label="ijara maydoni" />
          <Stat value={String(FACTS.units)} label="do'kon joyi" />
          <Stat value={`${FACTS.unitAreaMin}–${FACTS.unitAreaMax}`} label="m², bitta joy" />
          <Stat value={String(PARKING.spaces)} label="parkovka o'rni" />
        </section>

        <Reveal>
          <section aria-labelledby="floors" className="py-12">
            <h2 id="floors" className="font-display text-3xl font-bold tracking-tight">Qavatlar va maydonlar</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {FLOOR_PLANS.map((p) => {
                const areas = p.units.map((u) => areaM2(u));
                return (
                  <div key={p.level} className="rounded-2xl border border-line p-5">
                    <p className="font-display text-2xl font-bold">{p.level}-qavat</p>
                    <p className="mt-2 text-muted">{FLOOR_PROFILE[p.level]}</p>
                    <p className="mt-4 font-semibold">
                      {p.units.length} joy, {Math.min(...areas)}–{Math.max(...areas)} m²
                    </p>
                    <Link href={`/map?qavat=${p.level}`} className="mt-3 inline-block text-sm font-medium underline underline-offset-4">
                      Xaritada ko'rish
                    </Link>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-muted">Maydonlar qavat rejasidan hisoblangan (demo). Hozir barcha joylar band: navbatga yozilish mumkin.</p>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid gap-8 border-t border-line py-12 md:grid-cols-2 md:items-center">
            <Image src="/images/leasing.jpg" alt="Bo'sh savdo maydoni ichkaridan" width={1920} height={1080} sizes="(min-width: 768px) 480px, 100vw" className="rounded-2xl" />
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight">Ijara bo'limi</h2>
              <p className="mt-3 text-muted">Maydon, shartlar va bo'sh joylar navbati haqida so'rang. Ariza formasi admin panel bilan birga ishga tushadi.</p>
              <a href={leasing.href} className="mt-5 block text-2xl font-semibold hover:underline">
                {leasing.value}
              </a>
              <a href="mailto:leasing@infinity-mall.example" className="mt-1 block font-medium hover:underline">
                leasing@infinity-mall.example
              </a>
              <p className="mt-3 text-sm text-muted">Demo kontaktlar.</p>
            </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}
