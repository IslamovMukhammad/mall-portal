import type { Metadata } from "next";
import Link from "next/link";
import { PromoRow } from "@/components/PromoRow";
import { getPromotions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Aksiyalar",
  description: "Infinity Mall do'konlaridagi joriy aksiyalar va chegirmalar: qaysi do'konda, qachongacha.",
};

export default async function PromotionsPage() {
  const promos = await getPromotions();
  return (
    <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 sm:pt-12">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Aksiyalar</h1>
      <p className="mt-2 max-w-[60ch] text-muted">
        Hozir amal qilayotgan chegirmalar. Muddati tugagan aksiyalar bu yerdan o'zi olib tashlanadi.
      </p>
      {promos.length ? (
        <ul className="mt-6 divide-y divide-line border-t border-line">
          {promos.map((p) => (
            <PromoRow key={p.id} promo={p} />
          ))}
        </ul>
      ) : (
        <div className="py-12">
          <p className="text-lg font-medium">Hozir faol aksiya yo'q.</p>
          <p className="mt-2 text-muted">
            Yangi aksiyalar shu yerda chiqadi. Hozircha{" "}
            <Link href="/stores" className="font-medium text-ink underline underline-offset-4">
              do'konlarni ko'ring
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}
