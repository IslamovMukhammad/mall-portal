"use client";

import Link from "next/link";
import { useState, type ComponentType } from "react";
import { IconBike, IconBus, IconCar, IconMetro, IconParking, IconRoute, IconTaxi, IconWalk } from "@/components/icons";
import { PARKING, TARIFF } from "@/lib/mall";

/**
 * "Qanday borish": a schematic map of the (invented) block around the mall with
 * one route per way of arriving. The mall is not a real place, so there is no
 * street map or A→B routing (decisions.md 2026-12-21); the routes are drawn on
 * the schematic instead, like the routes on a mall's own directions page.
 */
type Mode = "car" | "bus" | "walk" | "taxi" | "bike";
type Tab = "route" | "metro" | "parking";

type Route = {
  label: string;
  Icon: ComponentType<{ size?: number }>;
  path: string; // SVG path in the 1200 × 760 map
  badge: [number, number]; // where the distance badge sits
  distance: string;
  time: string;
  steps: string[];
};

const ROUTES: Record<Mode, Route> = {
  car: {
    label: "Mashina",
    Icon: IconCar,
    path: "M1010 0 V420 H905",
    badge: [1010, 250],
    distance: "Bog' ko'chasidan",
    time: "parkovkaga kirish",
    steps: [
      "Bog' ko'chasi bo'ylab janubga yuring.",
      '"P" belgisidan keyin o\'ngga, parkovka rampasiga buriling.',
      `P-1 va P-2: ${PARKING.spaces} o'rin, ish kunlari ${TARIFF.weekdayFreeHours} soat bepul.`,
    ],
  },
  bus: {
    label: "Avtobus",
    Icon: IconBus,
    path: "M560 575 V545 H640 V500",
    badge: [600, 545],
    distance: "60 m",
    time: "1 daqiqa",
    steps: ['"Infinity Mall" bekatida tushing.', "Markaziy kirish bekatning ro'parasida. Demo yo'nalishlar: 12, 34, 56."],
  },
  walk: {
    label: "Piyoda",
    Icon: IconWalk,
    path: "M175 655 V575 H290 V330 H410",
    badge: [290, 430],
    distance: "350 m",
    time: "5 daqiqa",
    steps: [
      "Bog'iston metro bekatidan 2-chiqishga chiqing.",
      "Piyodalar o'tish joyidan Markaziy ko'chani kesib o'ting.",
      "Xiyobon bo'ylab g'arbiy kirishgacha yuring.",
    ],
  },
  taxi: {
    label: "Taksi",
    Icon: IconTaxi,
    path: "M780 575 V545 H700 V500",
    badge: [740, 545],
    distance: "40 m",
    time: "1 daqiqadan kam",
    steps: ['Ilovada manzilga "Infinity Mall, markaziy kirish" deb yozing.', "To'xtash joyi markaziy kirish oldida."],
  },
  bike: {
    label: "Velosiped",
    Icon: IconBike,
    path: "M0 600 H330 V370 H385",
    badge: [160, 600],
    distance: "Velo yo'lak",
    time: "turargohgacha",
    steps: ["Markaziy ko'chadagi velo yo'lak bo'ylab yuring.", "Turargoh g'arbiy kirish yonida, kamera ostida."],
  },
};

const MODES: Mode[] = ["car", "bus", "walk", "taxi", "bike"];
const TABS: {
  id: Tab;
  label: string;
  Icon: ComponentType<{ size?: number }>;
}[] = [
  { id: "route", label: "Marshrut", Icon: IconRoute },
  { id: "metro", label: "Metro", Icon: IconMetro },
  { id: "parking", label: "Parkovka", Icon: IconParking },
];

export function Directions({
  address,
  hours,
  phone,
  mapUrl,
}: {
  address: string;
  hours: string;
  phone: string | null;
  mapUrl: string | null;
}) {
  const [tab, setTab] = useState<Tab>("route");
  const [mode, setMode] = useState<Mode>("car");
  const active: Mode = tab === "metro" ? "walk" : tab === "parking" ? "car" : mode;
  const r = ROUTES[active];

  return (
    <div className="lg:grid lg:min-h-[calc(100vh-7.5rem)] lg:grid-cols-[minmax(380px,440px)_minmax(0,1fr)]">
      <div className="order-2 border-line px-4 py-6 sm:px-6 lg:order-1 lg:border-r lg:px-8 lg:py-8">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Qanday borish</h1>

        <div role="tablist" aria-label="Yo'l turi" className="mt-6 grid grid-cols-3 overflow-hidden rounded-2xl ring-1 ring-line">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`flex flex-col items-center gap-1.5 px-2 py-3 text-sm font-medium transition-colors ${
                tab === id ? "band-solid" : "hover:bg-mist"
              }`}
            >
              <Icon size={22} />
              {label}
            </button>
          ))}
        </div>

        {tab === "route" && (
          <div role="group" aria-label="Transport" className="mt-4 flex justify-between gap-1 rounded-2xl p-1.5 ring-1 ring-line">
            {MODES.map((m) => {
              const { Icon, label } = ROUTES[m];
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  aria-label={label}
                  title={label}
                  onClick={() => setMode(m)}
                  className={`flex h-11 flex-1 items-center justify-center rounded-xl transition-colors ${
                    mode === m ? "bg-[#2350a8] text-white" : "hover:bg-mist"
                  }`}
                >
                  <Icon size={22} />
                </button>
              );
            })}
          </div>
        )}

        <div aria-live="polite" className="mt-5 rounded-2xl bg-mist p-5">
          <p className="text-sm text-muted">{tab === "metro" ? "Bog'iston metro bekatidan" : tab === "parking" ? "Parkovkaga" : r.label}</p>
          <p className="mt-1 font-display text-2xl font-bold">
            {r.distance} <span className="font-sans text-base font-normal text-muted">· {r.time}</span>
          </p>
          <ol className="mt-4 space-y-2">
            {r.steps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper text-xs font-semibold ring-1 ring-line">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          {tab === "parking" && (
            <Link href="/parking" className="mt-4 inline-block font-medium underline underline-offset-4">
              Tariflar va parkovka sxemasi
            </Link>
          )}
        </div>

        <div className="mt-6 space-y-4 rounded-2xl p-5 ring-1 ring-line">
          <dl className="space-y-4">
            <div>
              <dt className="text-sm text-muted">Manzil</dt>
              <dd className="font-semibold">{address}</dd>
            </div>
            {phone && (
              <div>
                <dt className="text-sm text-muted">Telefon</dt>
                <dd>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="font-semibold hover:underline">
                    {phone}
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-muted">Ish vaqti</dt>
              <dd className="font-semibold">{hours}</dd>
              <dd className="text-sm text-muted">Parkovka: {PARKING.hours}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Metro</dt>
              <dd className="flex items-center gap-2 font-semibold">
                <span
                  aria-hidden
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-[#b2304a] text-xs font-bold text-white"
                >
                  M
                </span>
                Bog'iston, piyoda 5 daqiqa
              </dd>
            </div>
          </dl>
          {mapUrl ? (
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl bg-ink px-4 py-3 text-center font-medium text-on-ink"
            >
              Navigatorda ochish
            </a>
          ) : (
            <p className="text-sm text-muted">Demo: manzil va metro bekati o&apos;ylab topilgan.</p>
          )}
        </div>
      </div>

      <div className="order-1 bg-mist lg:order-2 lg:sticky lg:top-0 lg:h-[calc(100vh-7.5rem)] lg:min-h-[640px]">
        <AreaMap route={r} active={active} />
      </div>
    </div>
  );
}

function AreaMap({ route, active }: { route: Route; active: Mode }) {
  const label = {
    fontSize: 17,
    fontWeight: 600,
    fill: "var(--color-muted)",
  } as const;
  const block = { fill: "var(--color-line)", rx: 14 } as const;
  return (
    <svg
      viewBox="0 0 1200 760"
      preserveAspectRatio="xMidYMid meet"
      className="h-full max-h-[80vh] w-full lg:max-h-none"
      role="img"
      aria-labelledby="area-title area-desc"
    >
      <title id="area-title">Infinity Mall atrofi sxemasi</title>
      <desc id="area-desc">{`Tanlangan yo'l: ${route.label}, ${route.distance}, ${route.time}. ${route.steps.join(" ")}`}</desc>

      {/* city blocks */}
      <rect x={20} y={20} width={230} height={200} {...block} />
      <rect x={20} y={640} width={110} height={110} {...block} />
      <rect x={240} y={640} width={260} height={110} {...block} />
      <rect x={540} y={640} width={420} height={110} {...block} />
      <rect x={1070} y={20} width={110} height={230} {...block} />
      <rect x={1070} y={290} width={110} height={250} {...block} />
      <rect x={1070} y={640} width={110} height={110} {...block} />
      <rect x={880} y={20} width={90} height={150} {...block} />

      {/* park */}
      <rect x={20} y={250} width={240} height={300} rx={18} fill="#7fae86" fillOpacity={0.28} />
      {[
        [70, 300],
        [140, 340],
        [200, 290],
        [90, 420],
        [170, 470],
        [220, 400],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={16} fill="#6c9d74" fillOpacity={0.45} />
      ))}
      <text x={140} y={530} textAnchor="middle" {...label}>
        Xiyobon
      </text>

      {/* streets */}
      <rect x={0} y={560} width={1200} height={64} fill="var(--color-paper)" />
      <rect x={985} y={0} width={64} height={760} fill="var(--color-paper)" />
      <rect x={275} y={250} width={30} height={310} fill="var(--color-paper)" opacity={0.85} />
      <line x1={0} y1={592} x2={1200} y2={592} stroke="var(--color-line)" strokeWidth={2} strokeDasharray="18 14" />
      <line x1={1017} y1={0} x2={1017} y2={760} stroke="var(--color-line)" strokeWidth={2} strokeDasharray="18 14" />
      {/* zebra crossing */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={160} y={566 + i * 9.5} width={30} height={5} fill="var(--color-line)" />
      ))}
      <text x={600} y={615} textAnchor="middle" {...label}>
        Markaziy ko&apos;cha
      </text>
      <text x={1017} y={710} textAnchor="middle" {...label} transform="rotate(-90 1017 710)">
        Bog&apos; ko&apos;chasi
      </text>

      {/* the mall */}
      <rect x={410} y={150} width={495} height={350} rx={28} fill="#2350a8" />
      <text x={657} y={315} textAnchor="middle" fontSize={34} fontWeight={800} fill="#ffffff">
        Infinity Mall
      </text>
      <text x={657} y={350} textAnchor="middle" fontSize={17} fill="#ffffff" opacity={0.85}>
        3 qavat · 30 do&apos;kon
      </text>
      {/* entrances */}
      <rect x={615} y={492} width={85} height={16} rx={5} fill="var(--color-ink)" />
      <text x={657} y={538} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--color-ink)">
        Markaziy kirish
      </text>
      <rect x={402} y={305} width={16} height={60} rx={5} fill="var(--color-ink)" />
      <text x={395} y={290} textAnchor="end" fontSize={14} fontWeight={700} fill="var(--color-ink)">
        G&apos;arbiy kirish
      </text>

      {/* stops */}
      <g aria-hidden>
        <circle cx={175} cy={680} r={26} fill="#b2304a" />
        <text x={175} y={688} textAnchor="middle" fontSize={24} fontWeight={800} fill="#fff">
          M
        </text>
        <text x={210} y={712} fontSize={15} fontWeight={700} fill="var(--color-ink)">
          Bog&apos;iston
        </text>

        <rect x={528} y={548} width={64} height={26} rx={8} fill="#975f0e" />
        <text x={560} y={566} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff">
          Avtobus
        </text>

        <rect x={750} y={548} width={60} height={26} rx={8} fill="var(--color-ink)" />
        <text x={780} y={566} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--color-paper)">
          Taksi
        </text>

        <rect x={850} y={398} width={46} height={46} rx={10} fill="var(--color-ink)" />
        <text x={873} y={430} textAnchor="middle" fontSize={26} fontWeight={800} fill="var(--color-paper)">
          P
        </text>

        <rect x={336} y={352} width={50} height={26} rx={8} fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth={2} />
        <text x={361} y={370} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--color-ink)">
          Velo
        </text>
      </g>

      {/* the chosen route: keyed so it redraws when the mode changes */}
      <g key={active}>
        <path d={route.path} fill="none" stroke="#ffffff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
        <path
          d={route.path}
          pathLength={1}
          fill="none"
          stroke="#c63d59"
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="route-draw"
        />
        <g transform={`translate(${route.badge[0]} ${route.badge[1]})`}>
          <rect x={-70} y={-20} width={140} height={34} rx={17} fill="var(--color-paper)" stroke="#c63d59" strokeWidth={2} />
          <text y={3} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--color-ink)">
            {route.distance}
          </text>
        </g>
      </g>
    </svg>
  );
}
