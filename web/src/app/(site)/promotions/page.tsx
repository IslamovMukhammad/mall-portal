import type { Metadata } from "next";
import Link from "next/link";
import { Stagger } from "@/components/Stagger";
import { CouponCard } from "@/components/CouponCard";
import { PromoCard } from "@/components/PromoCard";
import { getCatalog, getCoupons, getPromotions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Aksiyalar",
  description: "Infinity Mall do'konlaridagi joriy aksiyalar va chegirmalar: qaysi do'konda, qachongacha.",
};

export default async function PromotionsPage() {
  const [promos, coupons, { stores }] = await Promise.all([getPromotions(), getCoupons(), getCatalog()]);
  const names = new Map(stores.map((s) => [s.id, s.name]));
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
      {coupons.length > 0 && (
        <section aria-labelledby="coupons" className="mt-14 sm:mt-20">
          <h2 id="coupons" className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Kuponlar
          </h2>
          <p className="mt-3 max-w-[60ch] text-muted">Kodni Telegram botda oling va kassada ko&apos;rsating. Bir kishiga bitta kod beriladi.</p>
          <Stagger className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
            {coupons.map((c) => (
              <li key={c.id}>
                <CouponCard coupon={c} storeName={names.get(c.store_id)} />
              </li>
            ))}
          </Stagger>
        </section>
      )}
    </div>
  );
}
