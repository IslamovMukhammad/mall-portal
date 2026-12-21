import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Karyera",
  description: "Infinity Mall jamoasidagi vakansiyalar.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        image="/images/atrium.jpg"
        alt="Infinity Mall atriumi"
        crumb="Karyera"
        title="Karyera"
        lead="Biz mehmonlarga g'amxo'rlik qiladigan, savdo markazini har kuni yaxshilaydigan odamlarni izlaymiz."
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-dashed border-line p-8">
          <h2 className="font-display text-2xl font-bold">Hozircha ochiq vakansiya yo'q</h2>
          <p className="mt-3 max-w-[60ch] text-muted">
            Yangi vakansiyalar shu yerda e'lon qilinadi. Rezyumeni oldindan yuborishingiz mumkin, mos o'rin ochilganda siz bilan bog'lanamiz.
          </p>
          <a href="mailto:hr@infinity-mall.example" className="mt-6 inline-block rounded-xl bg-ink px-5 py-3 font-medium text-on-ink hover:bg-floor-1 hover:text-white">
            Rezyume yuborish
          </a>
          <p className="mt-3 text-sm text-muted">Demo manzil: xat yetib bormaydi.</p>
        </div>
      </div>
    </>
  );
}
