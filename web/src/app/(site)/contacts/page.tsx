import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getSettings } from "@/lib/data";
import { CONTACTS, SOCIALS } from "@/lib/mall";

export const metadata: Metadata = {
  title: "Kontaktlar",
  description: "Infinity Mall bilan bog'lanish: call-markaz, ijara, qo'riqlash, marketing, ekspluatatsiya.",
};

export default async function ContactsPage() {
  const s = await getSettings();
  return (
    <>
      <PageHero
        image="/images/lobby.jpg"
        alt="Infinity Mall info-stoykasi"
        crumb="Kontaktlar"
        title="Kontaktlar"
        lead="Savolingiz bo'lsa, 1-qavatdagi info-stoykaga keling yoki kerakli bo'limga yozing."
      />
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="departments">
          <h2 id="departments" className="font-display text-3xl font-bold tracking-tight">Bo'limlar</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {CONTACTS.map((c) => (
              <li key={c.label} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                <span className="text-muted">{c.label}</span>
                <a href={c.href} className="font-semibold hover:underline">
                  {c.value}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">Demo kontaktlar: telefon raqamlari va e-mail manzillari ishlamaydi.</p>
        </section>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-line p-6">
            <p className="text-sm text-muted">Manzil</p>
            <p className="mt-1 font-semibold">{s.address_uz}</p>
            <p className="mt-4 text-sm text-muted">Ish vaqti</p>
            <p className="mt-1 font-semibold">{s.hours_uz}</p>
            <Link href="/how-to-get-here" className="mt-5 inline-block font-medium underline underline-offset-4">
              Qanday borish
            </Link>
          </div>
          <div className="rounded-2xl bg-ink p-6 text-on-ink">
            <p className="font-display text-lg font-bold">Telegram bot</p>
            <p className="mt-2 opacity-85">Do'kon, aksiya va qavatni Telegram'da toping.</p>
            <a href={SOCIALS[0].href ?? "#"} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-xl bg-paper px-4 py-2.5 font-medium text-ink">
              @infinity_mall_app
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
