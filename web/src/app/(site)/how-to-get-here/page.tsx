import type { Metadata } from "next";
import { Directions } from "@/components/Directions";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Qanday borish",
  description: "Infinity Mall'ga mashina, avtobus, metro, taksi yoki velosipedda qanday borish: yo'l sxemasi, manzil va ish vaqti.",
};

export default async function HowToGetHerePage() {
  const s = await getSettings();
  return <Directions address={s.address_uz} hours={s.hours_uz} phone={s.phone} mapUrl={s.map_url} />;
}
