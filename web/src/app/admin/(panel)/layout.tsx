import Link from "next/link";
import { Suspense } from "react";
import { signOut } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { navFor, ROLE_LABEL } from "@/lib/admin/roles";
import { AdminNav } from "./AdminNav";

/** Panel frame: a dark side bar with the menu this role may see, and the page. */
export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[260px_minmax(0,1fr)] print:block">
      <aside className="band-solid flex flex-col gap-4 px-4 py-4 print:hidden lg:sticky lg:gap-6 lg:top-0 lg:h-dvh lg:px-5 lg:py-6">
        <div className="flex items-center justify-between gap-3">
          <Link href="/admin" className="font-display text-lg font-bold tracking-tight">
            Infinity Mall
          </Link>
          <Link href="/" className="text-sm text-white/70 underline underline-offset-4 hover:text-white">
            Saytga
          </Link>
        </div>
        <Suspense fallback={<div className="h-10" />}>
          <PanelMenu />
        </Suspense>
      </aside>
      <main className="min-w-0 px-4 py-6 sm:px-8 lg:py-10">{children}</main>
    </div>
  );
}

async function PanelMenu() {
  const admin = await requireAdmin();
  return (
    <>
      <AdminNav items={navFor(admin)} />
      <div className="mt-auto hidden rounded-xl bg-white/10 p-4 text-sm lg:block">
        <p className="truncate font-medium">{admin.email}</p>
        <p className="mt-0.5 text-white/70">{ROLE_LABEL[admin.role]}</p>
        <form action={signOut} className="mt-3">
          <button type="submit" className="font-medium underline underline-offset-4">
            Chiqish
          </button>
        </form>
      </div>
      <form action={signOut} className="lg:hidden">
        <button type="submit" className="text-sm font-medium text-white/80 underline underline-offset-4">
          Chiqish ({admin.email})
        </button>
      </form>
    </>
  );
}
