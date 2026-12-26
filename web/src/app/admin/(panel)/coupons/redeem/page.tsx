import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading, PageHead } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { RedeemForm } from "./RedeemForm";

export const metadata: Metadata = { title: "Kodni ishlatish" };

export default function RedeemPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <PageHead title="Kodni ishlatish" lead="Xaridor botdagi kodni ko'rsatadi. Avval tekshiring, chegirmani bergach kodni yoping." back={{ href: "/admin/coupons", label: "Kuponlar" }} />
      <Suspense fallback={<Loading />}>
        <Redeem />
      </Suspense>
    </div>
  );
}

async function Redeem() {
  await requireAdmin("coupon:redeem");
  return <RedeemForm />;
}
