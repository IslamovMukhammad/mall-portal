import type { Metadata } from "next";
import Link from "next/link";
import { Stagger } from "@/components/Stagger";
import { PromoCard } from "@/components/PromoCard";
import { getPromotions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Aksiyalar",
  description: "Infinity Mall do'konlaridagi joriy aksiyalar va chegirmalar: qaysi do'konda, qachongacha.",
};

export default async function PromotionsPage() {
  const promos = await getPromotions();
  return (
    <div className="shell pt-8 sm:pt-12">
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">Aksiyalar</h1>
      <p className="mt-3 max-w-[60ch] text-muted">
        Hozir amal qilayotgan chegirmalar. Muddati tugagan aksiyalar bu yerdan o'zi olib tashlanadi.
      </p>
      {promos.length ? (
        <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 2xl:grid-cols-4">
          {promos.map((p) => (
            <PromoCard key={p.id} promo={p} />
          ))}
        </Stagger>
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
