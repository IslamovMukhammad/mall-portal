import Link from "next/link";
import { getCatalog, getSettings } from "@/lib/data";

// Stage 1 home: a direct way into the directory. The full home page arrives in Stage 3.
export default async function HomePage() {
  const [settings, { categories, stores }] = await Promise.all([getSettings(), getCatalog()]);
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 sm:pt-20">
      <h1 className="max-w-[18ch] font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
        Kerakli do'konni uydan turib toping
      </h1>
      <p className="mt-4 max-w-[52ch] text-lg text-muted">
        {settings.mall_name}da {stores.length} ta do'kon. Qidiring, qaysi qavatda ekanini ko'ring va
        borishdan oldin qo'ng'iroq qiling.
      </p>
      <form action="/stores" method="get" role="search" className="mt-8 flex max-w-xl gap-2">
        <label htmlFor="home-search" className="sr-only">
          Do'kon yoki mahsulotni qidirish
        </label>
        <input
          id="home-search"
          name="q"
          type="search"
          enterKeyHint="search"
          placeholder="Masalan: krossovka"
          className="min-w-0 flex-1 rounded-xl border border-line px-4 py-3.5 text-base outline-none focus:border-floor-1 focus:ring-2 focus:ring-floor-1/20"
        />
        <button type="submit" className="rounded-xl bg-ink px-5 py-3.5 font-medium text-white hover:bg-floor-1">
          Qidirish
        </button>
      </form>
      <ul className="mt-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <li key={c.id}>
            <Link
              href={`/stores?toifa=${c.slug}`}
              className="inline-flex gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm font-medium hover:border-ink"
            >
              <span aria-hidden>{c.icon}</span>
              {c.name_uz}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
