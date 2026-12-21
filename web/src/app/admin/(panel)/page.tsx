import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { navFor, ROLE_LABEL } from "@/lib/admin/roles";

export const metadata: Metadata = { title: "Bosh panel" };

export default function AdminHome({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<p className="text-muted">Yuklanmoqda…</p>}>
      {searchParams.then((sp) => (
        <Home denied={sp.xato === "ruxsat"} />
      ))}
    </Suspense>
  );
}

async function Home({ denied }: { denied: boolean }) {
  const admin = await requireAdmin();
  const sections = navFor(admin).filter((i) => i.href !== "/admin");
  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Bosh panel</h1>
      <p className="mt-2 text-muted">
        {admin.email} · {ROLE_LABEL[admin.role]}
      </p>
      {denied && (
        <p role="alert" className="mt-6 rounded-xl bg-[#b2304a]/10 px-4 py-3 font-medium text-promo">
          Bu bo&apos;limga sizning rolingiz bilan kirib bo&apos;lmaydi.
        </p>
      )}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="block rounded-2xl bg-paper p-6 ring-1 ring-line hover:ring-ink">
              <span className="font-display text-xl font-bold">{s.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
