import type { Metadata } from "next";
import Link from "next/link";
import { SOCIALS } from "@/lib/mall";

export const metadata: Metadata = {
  title: "Maxfiylik siyosati",
  description: "Infinity Mall sayti va Telegram boti qanday ma'lumot saqlaydi, qancha vaqt va uni qanday o'chirish mumkin.",
};

// Every sentence here describes what the code does. Change the code and this text together
// (lib/events.ts, lib/ratelimit.ts, migration 0004, bot/format.ts CONSENT).
const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "Saytda",
    items: [
      "Nima qidirilgani, qaysi do'kon va aksiya ochilgani, xarita ochilgani va aloqa tugmasi bosilgani sanaladi. Bu yozuvlarda ism, IP manzil yoki qurilma ma'lumoti yo'q, shuning uchun ularni kim qilganini biz bilmaymiz.",
      "Ko'p so'rov yuborib saytni ishdan chiqarishning oldini olish uchun manzilingizning shifrlangan belgisi 1 daqiqaga saqlanadi va o'zi o'chadi.",
      "Tanlagan temangiz (yorug' yoki qorong'i) va parkovkada belgilagan joyingiz faqat o'z qurilmangizda saqlanadi.",
      "Reklama va kuzatuv cookie'lari yo'q.",
    ],
  },
  {
    title: "Telegram botda",
    items: [
      "Yozgan qidiruv so'zlaringiz ham saytdagidek, sizga bog'lanmagan holda sanaladi.",
      "Kupon olsangiz, shifrlangan belgi, kupon kodi, u qachon berilgani va ishlatilgani saqlanadi. Belgi Telegram ID'ingizdan maxfiy kalit bilan hosil qilinadi va bir kishiga bitta kod berish uchun kerak. ID'ning o'zi, ismingiz va telefon raqamingiz saqlanmaydi.",
      "Bular faqat siz “Roziman” tugmasini bosganingizdan keyin saqlanadi.",
    ],
  },
  {
    title: "Qancha saqlanadi va qanday o'chiriladi",
    items: [
      "Kuponga oid hamma yozuv ko'pi bilan 12 oyda o'chiriladi. Buni har kecha avtomatik vazifa bajaradi.",
      "Oldinroq o'chirish uchun botga /ochirish buyrug'ini yuboring: rozilik va ishlatilmagan kodlar darrov o'chadi. Ishlatilgan kod yozuvi kupon muddati tugaganidan keyingi kecha o'chadi, chunki bitta kuponni ikki marta olib bo'lmaydi.",
    ],
  },
  {
    title: "Kim ko'radi",
    items: [
      "Savdo markazi xodimlari umumiy hisobotni ko'radi: qaysi so'zlar qidirilgan, nechta do'kon ochilgan, nechta kod berilgan va ishlatilgan. Bu so'zlar kimniki ekani hech qayerda yozilmagan.",
      "Kassir siz ko'rsatgan kodning chegirmasini va u avval ishlatilgan-ishlatilmaganini ko'radi.",
      "Ma'lumot sotilmaydi va reklama uchun berilmaydi. U Supabase (baza), Vercel (sayt) va Upstash (so'rovlar hisobi) serverlarida turadi. Bu xizmatlar texnik jurnalida IP manzilni qisqa muddat saqlashi mumkin.",
    ],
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
