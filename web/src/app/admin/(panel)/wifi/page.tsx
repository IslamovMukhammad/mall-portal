import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Columns } from "@/components/admin/Columns";
import { Badge, Card, Loading, Notice, PageHead, Tabs, type Tone } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { showDay, showTime } from "@/lib/admin/dates";
import { loadWifi } from "@/lib/wifi/load";
import type { ApState } from "@/lib/wifi/types";
import { ApMap, AP_STATE } from "./ApMap";
import { AutoRefresh } from "./AutoRefresh";

export const metadata: Metadata = { title: "Wi-Fi" };

const TONE: Record<ApState, Tone> = { ok: "good", busy: "wait", down: "bad" };

export default function WifiPage({ searchParams }: PageProps<"/admin/wifi">) {
  return <Suspense fallback={<Loading />}>{searchParams.then((sp) => <Wifi asked={Number(sp.qavat)} />)}</Suspense>;
}

async function Wifi({ asked }: { asked: number }) {
  await requireAdmin("wifi:view");
  const { now, today, points, hourly, incidents, simulated } = await loadWifi();
  const level = [1, 2, 3].includes(asked) ? asked : 1;
  const floor = points.filter((p) => p.level === level);
  const count = (s: ApState) => points.filter((p) => p.state === s).length;
  const online = points.reduce((n, p) => n + p.clients, 0);
  const capacity = points.reduce((n, p) => n + p.capacity, 0);

  return (
    <div className="max-w-6xl space-y-6">
      <AutoRefresh />
      <PageHead title="Wi-Fi" lead={`Holat ${showTime(now)}. Sahifa har daqiqada yangilanadi.`}>
        <Link href="/wifi" className="rounded-xl bg-paper px-5 py-3 font-medium ring-1 ring-line hover:ring-ink">
          Mehmon kirish sahifasi
        </Link>
      </PageHead>
      {simulated && <Notice tone="wait">Simulyatsiya: savdo markazi o&apos;ylab topilgan, bu raqamlar haqiqiy tarmoqdan emas. Haqiqiy kontroller (UniFi, Meraki, MikroTik) shu sahifaga ulanadi.</Notice>}

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Tile value={online} label="Hozir onlayn" note={`Sig'im ${capacity} kishi`} />
        <Tile value={points.length - count("down")} label="Ishlayotgan nuqta" note={`Jami ${points.length} ta`} />
        <Tile value={count("busy")} label="To'lib qolgan" note="Sig'imining 85% dan ko'pi band" />
        <Tile value={count("down")} label="Uzilgan" note={count("down") ? points.filter((p) => p.state === "down").map((p) => p.id).join(", ") : "Hammasi aloqada"} />
      </ul>

      <Card title="Qavat xaritasi">
        <Tabs label="Qavat" items={[1, 2, 3].map((l) => ({ href: `/admin/wifi?qavat=${l}`, label: `${l}-qavat`, active: l === level, count: points.filter((p) => p.level === l).reduce((n, p) => n + p.clients, 0) }))} />
        <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_20rem]">
          <ApMap level={level} points={floor} />
          <ul className="self-start">
            {floor.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-4 border-b border-line py-3 last:border-0">
                <span>
                  <span className="block font-semibold">{p.id}</span>
                  <span className="block text-muted">{p.place.split(", ")[1]}</span>
                </span>
                <span className="text-right">
                  <Badge tone={TONE[p.state]}>{AP_STATE[p.state].label}</Badge>
                  <span className="mt-1 block text-sm tabular-nums text-muted">
                    {p.clients} / {p.capacity} kishi
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Card>

      <Card title="Bugun onlayn bo'lganlar">
        <Columns title={showDay(today)} unit="kishi" summary="peak" data={hourly.map((n, h) => ({ key: String(h), label: `${h}:00`, tick: h % 3 === 0 ? `${h}:00` : undefined, value: n ?? 0 }))} />
      </Card>

      <Card title="Nosozliklar, oxirgi 14 kun">
        {incidents.length ? (
          <ul>
            {incidents.map((i) => (
              <li key={`${i.apId}-${i.from}`} className="grid gap-x-6 gap-y-1 border-b border-line py-3 last:border-0 sm:grid-cols-[6rem_minmax(0,1fr)_11rem_8rem] sm:items-center">
                <span className="font-semibold">{i.apId}</span>
                <span>
                  {i.reason}
                  <span className="block text-muted">{i.place}</span>
                </span>
                <span className="tabular-nums text-muted">{showTime(i.from)}</span>
                <span className="sm:text-right">{i.ongoing ? <Badge tone="bad">Hozir uzilgan</Badge> : `${i.minutes} daqiqa`}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">Nosozlik bo&apos;lmagan.</p>
        )}
      </Card>
    </div>
  );
}

function Tile({ value, label, note }: { value: number; label: string; note: string }) {
  return (
    <li className="rounded-2xl bg-paper p-5 ring-1 ring-line">
      <p className="font-medium">{label}</p>
      <p className="mt-2 font-display text-4xl font-bold tracking-tight tabular-nums">{value}</p>
      <p className="mt-2 text-sm text-muted">{note}</p>
    </li>
  );
}
