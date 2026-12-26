import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Empty, Loading, PageHead, Tabs } from "@/components/admin/ui";
import { ACTION, changes, ENTITY, type AuditRow } from "@/lib/admin/audit";
import { requireAdmin } from "@/lib/admin/auth";
import { showTime } from "@/lib/admin/dates";
import { adminDb } from "@/lib/admin/db";

export const metadata: Metadata = { title: "O'zgarishlar jurnali" };
const PAGE = 30;

export default function AuditPage({ searchParams }: PageProps<"/admin/audit">) {
  return <Suspense fallback={<Loading />}>{searchParams.then((sp) => <Audit entity={typeof sp.tur === "string" && sp.tur in ENTITY ? sp.tur : undefined} page={Math.max(1, Math.min(1000, Number(sp.bet) || 1))} />)}</Suspense>;
}

async function Audit({ entity, page }: { entity?: string; page: number }) {
  const admin = await requireAdmin("audit:view");
  let q = adminDb(admin).from("audit_log").select("*", { count: "exact" }).order("id", { ascending: false }).range((page - 1) * PAGE, page * PAGE - 1);
  if (entity) q = q.eq("entity", entity);
  const [{ data, count, error }, names] = await Promise.all([q, adminDb(admin).from("stores").select("id, name")]);
  if (error) throw new Error(error.message);
  const stores = new Map((names.data ?? []).map((s) => [s.id as string, s.name as string]));
  const rows = data as AuditRow[];
  const href = (tur?: string, bet?: number) => `/admin/audit?${new URLSearchParams({ ...(tur ? { tur } : {}), ...(bet && bet > 1 ? { bet: String(bet) } : {}) })}`;

  return (
    <div className="max-w-5xl space-y-6">
      <PageHead title="O'zgarishlar jurnali" lead="Kim, qachon va nimani o'zgartirgani. Jurnalni baza o'zi yozadi, uni panel orqali o'chirib yoki o'zgartirib bo'lmaydi." />
      <Tabs label="Turi" items={[{ href: href(), label: "Hammasi", active: !entity }, ...Object.entries(ENTITY).map(([k, label]) => ({ href: href(k), label, active: entity === k }))]} />
      {rows.length ? (
        <ol className="overflow-hidden rounded-2xl bg-paper ring-1 ring-line">
          {rows.map((r) => (
            <li key={r.id} className="border-b border-line px-4 py-4 last:border-0 sm:px-6">
              <p className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <span>
                  {ENTITY[r.entity] ?? r.entity} <b>{r.label ?? ""}</b> {ACTION[r.action]}
                </span>
                <span className="text-sm tabular-nums text-muted">
                  {r.user_email ?? "SQL orqali"}, {showTime(r.created_at)}
                </span>
              </p>
              {changes(r, stores).length > 0 && (
                <dl className="mt-3 space-y-1.5 text-sm">
                  {changes(r, stores).map((c) => (
                    <div key={c.field} className="flex flex-wrap gap-x-2">
                      <dt className="font-medium">{c.field}:</dt>
                      <dd className="min-w-0 break-words text-muted">
                        <del className="no-underline">{c.from}</del> <span aria-label="o'rniga">→</span> <ins className="text-ink no-underline">{c.to}</ins>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <Empty>Hali o&apos;zgarish yo&apos;q.</Empty>
      )}
      <nav aria-label="Sahifalar" className="flex justify-between font-medium">
        {page > 1 ? <Link href={href(entity, page - 1)} className="underline underline-offset-4">Yangiroqlari</Link> : <span />}
        {page * PAGE < (count ?? 0) && <Link href={href(entity, page + 1)} className="underline underline-offset-4">Eskiroqlari</Link>}
      </nav>
    </div>
  );
}
