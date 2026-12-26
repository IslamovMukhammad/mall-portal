import type { Metadata } from "next";
import Link from "next/link";
import { SOCIALS } from "@/lib/mall";

export const metadata: Metadata = {
  title: "Maxfiylik siyosati",
  description: "Infinity Mall sayti va Telegram boti qanday ma'lumot saqlaydi, qancha vaqt va uni qanday o'chirish mumkin.",
};

const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "Saytda",
    items: [
      "Qaysi so'zlar qidirilgani va qaysi do'kon sahifasi ochilgani sanaladi. Bunda ismingiz, IP manzilingiz yoki qurilmangiz yozilmaydi, shuning uchun kim qidirganini hech kim bila olmaydi.",
      "Tanlagan temangiz (yorug' yoki qorong'i) va parkovkada belgilagan joyingiz faqat o'z qurilmangizda saqlanadi.",
      "Reklama va kuzatuv cookie'lari yo'q.",
    ],
  },
  {
    title: "Telegram botda",
    items: [
      "Yozgan qidiruv so'zlaringiz ham xuddi saytdagidek, sizga bog'lanmagan holda sanaladi.",
      "Kupon olsangiz, bizda shifrlangan belgi va kupon kodi saqlanadi. Belgi Telegram ID'ingizdan maxfiy kalit bilan hosil qilinadi: u bir kishiga bitta kod berish uchun kerak. ID'ning o'zi, ismingiz va telefon raqamingiz saqlanmaydi.",
      "Belgi faqat siz “Roziman” tugmasini bosganingizdan keyin saqlanadi.",
    ],
  },
  {
    title: "Qancha saqlanadi",
    items: [
      "Kupon belgisi va kodi 12 oydan keyin o'chiriladi.",
      "Uni istalgan payt botga /ochirish buyrug'ini yuborib o'chirasiz. Ishlatilgan kupon yozuvi kupon muddati tugaguncha qoladi, chunki bitta kuponni ikki marta olib bo'lmaydi.",
    ],
  },
  {
    title: "Kim ko'radi",
    items: ["Savdo markazi xodimlari faqat umumiy sonlarni ko'radi: nechta qidiruv, nechta kod berilgan va ishlatilgan. Ma'lumot sotilmaydi va reklama uchun berilmaydi.", "Ma'lumotlar bazasi Supabase'da, sayt Vercel'da joylashgan."],
  },
];

export default function PrivacyPage() {
  return (
    <div className="shell py-10 sm:py-16">
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">Maxfiylik siyosati</h1>
      <p className="mt-5 max-w-[60ch] text-lg text-muted">Qisqasi: saytdan ro&apos;yxatdan o&apos;tmasdan foydalanasiz, kimligingizni saqlamaymiz.</p>
      <div className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-2">
        {SECTIONS.map((s) => (
          <section key={s.title}>
            <h2 className="font-display text-2xl font-bold">{s.title}</h2>
            <ul className="mt-4 max-w-[62ch] list-disc space-y-3 pl-5">
              {s.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-12 max-w-[62ch] text-muted">
        Oxirgi o&apos;zgarish: 2026-yil 26-dekabr. Infinity Mall demo loyiha: bu matn haqiqiy savdo markazida ishlatilishidan oldin yurist tekshiruvidan o&apos;tishi kerak. Savol bo&apos;lsa,{" "}
        <Link href="/contacts" className="font-medium text-ink underline underline-offset-4">
          bizga yozing
        </Link>{" "}
        yoki{" "}
        <a href={SOCIALS[0].href!} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
          botni oching
        </a>
        .
      </p>
    </div>
  );
}
