import { couponBotLink, type PublicCoupon } from "@/lib/coupons";
import { SOCIALS } from "@/lib/mall";
import { untilLabel } from "@/lib/promotions";

/** A running coupon. The code itself is given in the Telegram bot, one per person. */
export function CouponCard({ coupon, storeName }: { coupon: PublicCoupon; storeName?: string }) {
  return (
    <div className="band-solid flex h-full flex-col justify-between gap-6 rounded-3xl p-6 sm:p-7">
      <div>
        <p className="font-display text-5xl font-bold tracking-tight">−{coupon.percent}%</p>
        <p className="mt-3 text-lg font-semibold">{coupon.title}</p>
        {storeName && <p className="text-white/85">{storeName}</p>}
        {coupon.conditions && <p className="mt-3 text-white/85">{coupon.conditions}</p>}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="text-white/85">{untilLabel(coupon)}</span>
        <a href={couponBotLink(SOCIALS[0].href!, coupon.id)} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-white px-5 py-3 font-semibold text-[#15233b] hover:bg-white/90">
          Kodni Telegramda olish
        </a>
      </div>
    </div>
  );
}
