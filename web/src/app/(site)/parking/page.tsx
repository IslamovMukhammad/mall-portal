import type { Metadata } from "next";
import { PageHero, Stat } from "@/components/PageHero";
import { ParkingCalculator, ParkingZones } from "@/components/ParkingTools";
import { Reveal } from "@/components/Reveal";
import { PARKING, TARIFF, formatSum } from "@/lib/mall";

export const metadata: Metadata = {
  title: "Parkovka",
  description: `Infinity Mall parkovkasi: ${PARKING.levels} yer osti qavati, ${PARKING.spaces} o'rin. Ish kunlari birinchi ${TARIFF.weekdayFreeHours} soat bepul.`,
};

const ROWS: [string, string, string][] = [
  ["Birinchi soatlar", `${TARIFF.weekdayFreeHours} soat bepul`, `${TARIFF.weekendFreeHours} soat bepul`],
  ["Keyingi birinchi soat", formatSum(TARIFF.firstPaidHour), formatSum(TARIFF.firstPaidHour)],
  ["Har keyingi soat", `+ ${formatSum(TARIFF.nextHour)}`, `+ ${formatSum(TARIFF.nextHour)}`],
  ["Tungi vaqt, 22:00–08:00", `${formatSum(TARIFF.nightFlat)} (qat'iy)`, `${formatSum(TARIFF.nightFlat)} (qat'iy)`],
];

export default function ParkingPage() {
  return (
    <>
      <PageHero
        image="/images/parking.jpg"
        alt="Ikki qavatli yer osti parkovkasi: lojuvard, za'faron va anor rangli ustunlar, elektromobil quvvatlash joyi"
        crumb="Parkovka"
        title="Parkovka"
        lead="Ikki yer osti qavati, uchta rangli zona va to'g'ridan-to'g'ri lift. Mashinangizni qayerga qo'yganingizni shu sahifada eslab qoling."
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <section aria-label="Raqamlarda" className="grid grid-cols-2 gap-8 border-b border-line py-12 lg:grid-cols-4">
          <Stat value={String(PARKING.spaces)} label="parkovka o'rni" />
          <Stat value={String(PARKING.levels)} label="yer osti qavati" />
          <Stat value={String(PARKING.accessible)} label="nogironligi bo'lganlar uchun" />
          <Stat value={String(PARKING.evChargers)} label="elektromobil quvvatlash" />
        </section>

        <Reveal>
          <section aria-labelledby="tariffs" className="grid gap-8 py-14 lg:grid-cols-[1.3fr_1fr]">
            <div className="min-w-0">
              <h2 id="tariffs" className="font-display text-3xl font-bold tracking-tight">Tariflar</h2>
              <p className="mt-2 text-muted">Parkovka {PARKING.hours} ochiq. To'lov chiqishda: Click, Payme, Uzcard, Humo yoki bank kartasi.</p>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[420px] text-left">
                  <thead>
                    <tr className="border-b border-line text-sm text-muted">
                      <th scope="col" className="py-3 font-medium"> </th>
                      <th scope="col" className="py-3 font-medium">Ish kunlari</th>
                      <th scope="col" className="py-3 font-medium">Dam olish va bayram kunlari</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map(([k, a, b]) => (
                      <tr key={k} className="border-b border-line">
                        <th scope="row" className="py-3 pr-4 font-medium">{k}</th>
                        <td className="py-3 pr-4">{a}</td>
                        <td className="py-3">{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-muted">Boshlangan soat to'liq soat hisoblanadi. Demo tariflar.</p>
            </div>
            <ParkingCalculator />
          </section>
        </Reveal>

        <Reveal>
          <section className="pb-4">
            <ParkingZones />
          </section>
        </Reveal>
      </div>
    </>
  );
}
