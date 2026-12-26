import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { inputClass, STATUS_TONE } from "@/components/admin/styles";
import { Badge, Empty, Loading, Notice, PageHead, PrimaryLink, Tabs } from "@/components/admin/ui";
import { FloorPlate } from "@/components/FloorPlate";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCatalog, type AdminStore } from "@/lib/admin/content";
import { can } from "@/lib/admin/roles";
import { STORE_STATUS, type StoreStatus } from "@/lib/admin/validate";
import { filterCatalog, parseFilters } from "@/lib/catalog";

export const metadata: Metadata = { title: "Do'konlar" };

export default function StoresPage({ searchParams }: PageProps<"/admin/stores">) {
  return <Suspense fallback={<Loading />}>{searchParams.then((sp) => <Stores sp={sp} />)}</Suspense>;
}

async function Stores({ sp }: { sp: Record<string, string | string[] | undefined> }) {
  const admin = await requireAdmin("stores:list");
  const { stores } = await adminCatalog(admin);
  const { q } = parseFilters(sp);
  const status = typeof sp.holat === "string" && sp.holat in STORE_STATUS ? (sp.holat as StoreStatus) : undefined;
  const shown = (filterCatalog(stores, { q }) as AdminStore[]).filter((s) => !status || s.status === status);
  const href = (h?: string) => `/admin/stores?${new URLSearchParams({ ...(q ? { q } : {}), ...(h ? { holat: h } : {}) })}`;

  return (
    <div className="max-w-6xl space-y-6">
      <PageHead title={admin.role === "tenant" ? "Mening do'konim" : "Do'konlar"}>
        {can(admin, "store:create") && <PrimaryLink href="/admin/stores/new">Do&apos;kon qo&apos;shish</PrimaryLink>}
      </PageHead>
      {sp.ochirildi && <Notice>Do&apos;kon o&apos;chirildi.</Notice>}
      {admin.role !== "tenant" && (
        <>
          <form role="search" className="flex max-w-xl gap-3">
            <input type="search" name="q" defaultValue={q} aria-label="Do'kon qidirish" placeholder="Nomi, joyi yoki mahsulot" className={inputClass} />
            <button className="rounded-xl bg-paper px-5 font-medium ring-1 ring-line hover:ring-ink">Qidirish</button>
          </form>
          <Tabs
            label="Holati"
            items={[
              { href: href(), label: "Hammasi", active: !status, count: stores.length },
              ...(Object.keys(STORE_STATUS) as StoreStatus[]).map((k) => ({ href: href(k), label: STORE_STATUS[k], active: status === k, count: stores.filter((s) => s.status === k).length })),
            ]}
          />
        </>
      )}
      {shown.length ? (
        <ul className="overflow-hidden rounded-2xl bg-paper ring-1 ring-line">
          {shown.map((s) => (
            <li key={s.id} className="border-b border-line last:border-0">
              <Link href={`/admin/stores/${s.id}`} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 px-4 py-4 hover:bg-mist sm:grid-cols-[4.5rem_minmax(0,1fr)_auto] sm:px-6">
                <span className="self-start sm:self-center">
                  <FloorPlate level={s.floor.level} code={s.unit_code} />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{s.name}</span>
                  <span className="block text-muted">{s.category.name_uz}</span>
                </span>
                <span className="col-start-2 sm:col-start-3">
                  <Badge tone={STATUS_TONE[s.status]}>{STORE_STATUS[s.status]}</Badge>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>{admin.role === "tenant" ? "Hisobingizga do'kon bog'lanmagan. Superadmin bilan bog'laning." : "Bunday do'kon topilmadi."}</Empty>
      )}
    </div>
  );
}
