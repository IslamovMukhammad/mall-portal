import { getSettings } from "@/lib/data";

export async function SiteFooter() {
  const s = await getSettings();
  return (
    <footer className="mt-16 border-t border-line bg-mist">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-10 text-sm text-muted sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-display text-base font-bold text-ink">{s.mall_name}</p>
          <p className="mt-1">{s.address_uz}</p>
        </div>
        <div>
          <p className="font-medium text-ink">Ish vaqti</p>
          <p className="mt-1">{s.hours_uz}</p>
        </div>
        <div>
          <p className="font-medium text-ink">Bu demo loyiha</p>
          <p className="mt-1">Savdo markazi, do'konlar va kontaktlar o'ylab topilgan.</p>
        </div>
      </div>
    </footer>
  );
}
