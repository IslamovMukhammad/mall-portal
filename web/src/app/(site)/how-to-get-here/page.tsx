import type { Metadata } from "next";
import Link from "next/link";
import { AreaMap } from "@/components/AreaMap";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getSettings } from "@/lib/data";
import { PARKING, TARIFF } from "@/lib/mall";

export const metadata: Metadata = {
  title: "Qanday borish",
  description: "Infinity Mall'ga metro, avtobus, taksi, mashina yoki velosipedda qanday borish mumkin.",
};

const WAYS = [
  { title: "Metro", text: "Eng yaqin bekatdan piyoda 5 daqiqa: xiyobon bo'ylab g'arbiy kirishgacha." },
  { title: "Avtobus", text: "\"Infinity Mall\" bekati markaziy kirish oldida. Demo yo'nalishlar: 12, 34, 56." },
  { title: "Taksi", text: "Markaziy kirish oldidagi to'xtash joyi. Ilovada manzilni \"Infinity Mall, markaziy kirish\" deb yozing." },
  {
    title: "Mashina",
    text: `Parkovkaga kirish Bog' ko'chasidan. ${PARKING.spaces} o'rin, ish kunlari birinchi ${TARIFF.weekdayFreeHours} soat bepul.`,
    href: "/parking",
    link: "Parkovka va tariflar",
  },
  { title: "Velosiped", text: "Turargoh g'arbiy kirish yonida, kuzatuv kamerasi ostida." },
];

export default async function HowToGetHerePage() {
  const s = await getSettings();
  return (
    <>
      <PageHero
        image="/images/lobby.jpg"
        alt="Markaziy kirish va info-stoyka: dumaloq stoyka, raqamli yo'l ko'rsatkich ekran"
        crumb="Qanday borish"
        title="Qanday borish"
        lead="Infinity Mall ikki ko'cha kesishmasida. Metro, avtobus, taksi yoki mashinada qulay."
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <section className="grid gap-8 py-12 lg:grid-cols-[1.5fr_1fr]">
          <AreaMap />
          <div className="rounded-2xl border border-line p-6">
            <h2 className="font-display text-xl font-bold">Manzil va ish vaqti</h2>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="text-sm text-muted">Manzil</dt>
                <dd className="font-semibold">{s.address_uz}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Savdo markazi</dt>
                <dd className="font-semibold">{s.hours_uz}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Parkovka</dt>
                <dd className="font-semibold">{PARKING.hours}</dd>
              </div>
              {s.phone && (
                <div>
                  <dt className="text-sm text-muted">Telefon</dt>
                  <dd>
                    <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="font-semibold hover:underline">
                      {s.phone}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            {s.map_url ? (
              <a href={s.map_url} target="_blank" rel="noopener noreferrer" className="mt-6 block rounded-xl bg-ink px-4 py-3 text-center font-medium text-on-ink hover:bg-floor-1 hover:text-white">
                Xaritada ochish
              </a>
            ) : (
              <p className="mt-6 text-sm text-muted">Demo: haqiqiy manzil kiritilganda bu yerda Yandex yoki Google xaritasi tugmasi chiqadi.</p>
            )}
          </div>
        </section>

        <Reveal>
          <section aria-labelledby="ways" className="border-t border-line py-12">
            <h2 id="ways" className="font-display text-3xl font-bold tracking-tight">Transport</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WAYS.map((w) => (
                <li key={w.title} className="rounded-2xl border border-line p-5">
                  <p className="text-lg font-semibold">{w.title}</p>
                  <p className="mt-2 text-muted">{w.text}</p>
                  {w.href && (
                    <Link href={w.href} className="mt-3 inline-block font-medium underline underline-offset-4">
                      {w.link}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>
    </>
  );
}
