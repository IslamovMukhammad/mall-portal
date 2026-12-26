import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CONTRACT_TONE, STATUS_TONE, TIER_TONE } from "@/components/admin/styles";
import { Badge, Empty, Loading, PageHead, Tabs } from "@/components/admin/ui";
import { FloorPlate } from "@/components/FloorPlate";
import { requireAdmin } from "@/lib/admin/auth";
import { loadTenants } from "@/lib/admin/business";
import { contractState, ENDING_DAYS, TIERS, type Tier } from "@/lib/admin/commerce";
import { adminCatalog, todayInTashkent } from "@/lib/admin/content";
import { showDay } from "@/lib/admin/dates";
import { STORE_STATUS } from "@/lib/admin/validate";

export const metadata: Metadata = { title: "Ijarachilar" };

export default function TenantsPage({ searchParams }: PageProps<"/admin/tenants">) {
  return <Suspense fallback={<Loading />}>{searchParams.then((sp) => <Tenants filter={typeof sp.filtr === "string" ? sp.filtr : ""} />)}</Suspense>;
}

async function Tenants({ filter }: { filter: string }) {
  const admin = await requireAdmin("tenants:view");
  const [{ all }, tenants] = await Promise.all([adminCatalog(admin), loadTenants(admin)]);
  const today = todayInTashkent();
  const byStore = new Map(tenants.map((t) => [t.store_id, t]));
  const rows = [...all]
    .sort((a, b) => a.unit_code.localeCompare(b.unit_code))
    .map((store) => {
      const tenant = byStore.get(store.id);
      return { store, tenant, contract: contractState(tenant?.contract_end ?? null, today) };
    });
  const tests: Record<string, (r: (typeof rows)[number]) => boolean> = {
    tugaydi: (r) => r.contract.state === "ending" || r.contract.state === "over",
    ...Object.fromEntries((Object.keys(TIERS) as Tier[]).map((t) => [t, (r: (typeof rows)[number]) => r.tenant?.tier === t])),
  };
  const shown = rows.filter(tests[filter] ?? (() => true));

  return (
    <div className="max-w-6xl space-y-6">
      <PageHead title="Ijarachilar" lead="Shartnoma, mas'ul shaxs va daraja. Bu ma'lumot saytda chiqmaydi." />
      <Tabs
        label="Saralash"
        items={[
          { href: "/admin/tenants", label: "Hammasi", active: !(filter in tests), count: rows.length },
          { href: "/admin/tenants?filtr=tugaydi", label: "Shartnoma tugayapti", active: filter === "tugaydi", count: rows.filter(tests.tugaydi).length },
          ...(Object.keys(TIERS) as Tier[]).map((t) => ({ href: `/admin/tenants?filtr=${t}`, label: TIERS[t].label, active: filter === t, count: rows.filter(tests[t]).length })),
        ]}
      />
      {shown.length ? (
        <ul className="overflow-hidden rounded-2xl bg-paper ring-1 ring-line">
          {shown.map(({ store, tenant, contract }) => (
            <li key={store.id} className="border-b border-line last:border-0">
              <Link href={`/admin/tenants/${store.id}`} className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-x-4 gap-y-2 px-4 py-4 hover:bg-mist sm:px-6 lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,14rem)_7rem]">
                <span className="self-start lg:self-center">
                  <FloorPlate level={store.floor.level} code={store.unit_code} />
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-semibold">{store.name}</span>
                    {store.status !== "active" && <Badge tone={STATUS_TONE[store.status]}>{STORE_STATUS[store.status]}</Badge>}
                  </span>
                  <span className="block text-muted">{tenant ? [tenant.company_name, tenant.contact_name].filter(Boolean).join(", ") : "Ma'lumot kiritilmagan"}</span>
                </span>
                <span className="col-start-2 lg:col-start-3">
                  {contract.state === "running" ? (
                    <span className="text-muted">{showDay(tenant!.contract_end!)} gacha</span>
                  ) : (
                    <Badge tone={CONTRACT_TONE[contract.state]}>
                      {contract.state === "none" ? "Shartnoma muddati yo'q" : contract.state === "over" ? `Muddati o'tgan: ${showDay(tenant!.contract_end!)}` : contract.days === 0 ? "Bugun tugaydi" : `${contract.days} kunda tugaydi`}
                    </Badge>
                  )}
                </span>
                <span className="col-start-2 lg:col-start-4 lg:text-right">{tenant && <Badge tone={TIER_TONE[tenant.tier]}>{TIERS[tenant.tier].label}</Badge>}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>{filter === "tugaydi" ? `Yaqin ${ENDING_DAYS} kunda tugaydigan shartnoma yo'q.` : "Bunday ijarachi yo'q."}</Empty>
      )}
    </div>
  );
}
