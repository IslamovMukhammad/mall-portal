"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TransformComponent, TransformWrapper, type ReactZoomPanPinchRef } from "react-zoom-pan-pinch";
import { FloorPlate } from "@/components/FloorPlate";
import { sendEvent } from "@/lib/events";
import { ATRIUM, FLOOR_PLANS, OUTLINE, VIEWBOX, type Amenity, type Unit } from "@/lib/floorplan";

export type MapStore = {
  id: string;
  slug: string;
  name: string;
  unit_code: string;
  level: number;
  category: string;
  short: string | null;
  closed: boolean;
};

const FLOOR_FILL: Record<number, string> = { 1: "var(--color-floor-1)", 2: "var(--color-floor-2)", 3: "var(--color-floor-3)" };
const FLOOR_TAB_ACTIVE: Record<number, string> = {
  1: "bg-floor-1 border-floor-1",
  2: "bg-floor-2 border-floor-2",
  3: "bg-floor-3 border-floor-3",
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Shorten a store name so it fits its zone (≈10 px per character at the label size). */
function fit(name: string, width: number) {
  const max = Math.max(4, Math.floor((width - 24) / 10));
  return name.length > max ? `${name.slice(0, max - 1)}…` : name;
}

export function FloorMap({
  stores,
  initialSlug,
  initialLevel,
}: {
  stores: MapStore[];
  initialSlug?: string;
  initialLevel?: number;
}) {
  const initial = stores.find((s) => s.slug === initialSlug);
  const [level, setLevel] = useState(
    initial?.level ?? (FLOOR_PLANS.some((p) => p.level === initialLevel) ? initialLevel! : 1),
  );
  const [selectedSlug, setSelectedSlug] = useState<string | undefined>(initial?.slug);
  const zoomRef = useRef<ReactZoomPanPinchRef>(null);

  const byUnit = useMemo(() => new Map(stores.map((s) => [s.unit_code, s])), [stores]);
  const plan = FLOOR_PLANS.find((p) => p.level === level)!;
  const floorStores = useMemo(
    () => stores.filter((s) => s.level === level).sort((a, b) => a.unit_code.localeCompare(b.unit_code)),
    [stores, level],
  );
  const selected = stores.find((s) => s.slug === selectedSlug);

  const focusUnit = useCallback((code: string) => {
    const time = prefersReducedMotion() ? 0 : 350;
    // Centre the zone without zooming (scale 1): on a wide screen the whole floor
    // stays visible; on a phone the map pans so the store is in view.
    // Two frames: a floor switch must render the target zone first.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => zoomRef.current?.zoomToElement(`unit-${code}`, 1, time)),
    );
  }, []);

  const select = useCallback(
    (store: MapStore) => {
      setSelectedSlug(store.slug);
      setLevel(store.level);
      focusUnit(store.unit_code);
      // Keep the URL shareable (/map?store=slug) without a server round trip.
      window.history.replaceState(null, "", `/map?store=${store.slug}`);
      sendEvent({ type: "map_open", store_id: store.id });
    },
    [focusUnit],
  );

  const switchFloor = (next: number) => {
    setLevel(next);
    if (selected && selected.level !== next) {
      setSelectedSlug(undefined);
      window.history.replaceState(null, "", "/map");
    }
    zoomRef.current?.resetTransform(prefersReducedMotion() ? 0 : 200);
  };

  // Deep link: /map?store=slug opens on the store's floor, zoomed to its zone.
  useEffect(() => {
    if (initial) focusUnit(initial.unit_code);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const zoomBtn =
    "flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-paper text-lg font-medium hover:border-ink";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_17rem]">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Qavatni tanlash" className="flex flex-wrap gap-2">
            {FLOOR_PLANS.map((p) => {
              const active = p.level === level;
              return (
                <button
                  key={p.level}
                  type="button"
                  onClick={() => switchFloor(p.level)}
                  aria-pressed={active}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium ${
                    active ? `${FLOOR_TAB_ACTIVE[p.level]} text-white` : "border-line hover:border-ink"
                  }`}
                >
                  {p.level}-qavat
                </button>
              );
            })}
          </div>
          <div className="flex gap-2">
            <button type="button" className={zoomBtn} aria-label="Yaqinlashtirish" onClick={() => zoomRef.current?.zoomIn()}>
              +
            </button>
            <button type="button" className={zoomBtn} aria-label="Uzoqlashtirish" onClick={() => zoomRef.current?.zoomOut()}>
              −
            </button>
            <button
              type="button"
              className={`${zoomBtn} w-auto px-3 text-sm`}
              onClick={() => zoomRef.current?.resetTransform()}
            >
              Butun qavat
            </button>
          </div>
        </div>

        <div className="relative mt-4 overflow-hidden rounded-2xl border border-line bg-mist">
          <TransformWrapper ref={zoomRef} minScale={1} maxScale={4} centerOnInit doubleClick={{ disabled: true }}>
            <TransformComponent wrapperClass="!w-full !h-[440px] sm:!h-auto" contentClass="!h-full sm:!w-full">
              <svg
                viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
                className="block h-[440px] w-auto sm:h-auto sm:w-full"
                role="group"
                aria-label={`${level}-qavat xaritasi`}
              >
                <rect x={OUTLINE.x} y={OUTLINE.y} width={OUTLINE.w} height={OUTLINE.h} rx={28} fill="var(--color-paper)" stroke="var(--color-line)" strokeWidth={3} />
                <rect x={ATRIUM.x} y={ATRIUM.y} width={ATRIUM.w} height={ATRIUM.h} rx={18} fill="none" stroke="var(--color-line)" strokeWidth={2} strokeDasharray="6 6" />
                <text x={ATRIUM.x + ATRIUM.w / 2} y={ATRIUM.y + ATRIUM.h - 12} textAnchor="middle" fontSize={14} fill="var(--color-muted)">
                  Atrium
                </text>
                {plan.amenities.map((a, i) => (
                  <AmenityShape key={i} a={a} />
                ))}
                {plan.units.map((u) => {
                  const store = byUnit.get(u.code);
                  return (
                    <UnitShape
                      key={u.code}
                      unit={u}
                      store={store}
                      level={level}
                      selected={!!store && store.slug === selectedSlug}
                      onSelect={store ? () => select(store) : undefined}
                    />
                  );
                })}
              </svg>
            </TransformComponent>
          </TransformWrapper>
        </div>

        <div className="mt-4 min-h-[5.5rem] rounded-2xl border border-line p-4" aria-live="polite">
          {selected ? (
            <div className="flex items-start gap-4">
              <FloorPlate level={selected.level} code={selected.unit_code} />
              <div className="min-w-0 flex-1">
                <p className="text-lg font-semibold">{selected.name}</p>
                <p className="text-muted">
                  {selected.level}-qavat, {selected.category}
                  {selected.closed ? ". Vaqtincha yopiq" : ""}
                </p>
              </div>
              <Link
                href={`/stores/${selected.slug}`}
                className="shrink-0 rounded-xl bg-ink px-4 py-2.5 font-medium text-on-ink hover:bg-floor-1 hover:text-white"
              >
                Do'kon sahifasi
              </Link>
            </div>
          ) : (
            <p className="text-muted">Xaritada yoki ro'yxatda do'konni tanlang: u rang bilan belgilanadi.</p>
          )}
        </div>
      </div>

      <section aria-labelledby="floor-list" className="lg:border-l lg:border-line lg:pl-6">
        <h2 id="floor-list" className="font-display text-lg font-bold">
          {level}-qavatdagi do'konlar
        </h2>
        <ul className="mt-3 divide-y divide-line">
          {floorStores.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => select(s)}
                aria-pressed={s.slug === selectedSlug}
                className={`flex w-full items-center gap-3 px-1 py-2.5 text-left hover:bg-mist ${
                  s.slug === selectedSlug ? "font-semibold" : ""
                }`}
              >
                <FloorPlate level={s.level} code={s.unit_code} />
                <span className="min-w-0 truncate">{s.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function UnitShape({
  unit,
  store,
  level,
  selected,
  onSelect,
}: {
  unit: Unit;
  store?: MapStore;
  level: number;
  selected: boolean;
  onSelect?: () => void;
}) {
  const fill = selected ? FLOOR_FILL[level] : store ? "var(--color-paper)" : "var(--color-mist)";
  const text = selected ? "#ffffff" : store ? "var(--color-ink)" : "var(--color-muted)";
  const label = store ? fit(store.name, unit.w) : "Bo'sh";
  const interactive = !!onSelect;
  return (
    <g
      id={`unit-${unit.code}`}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={store ? `${store.name}, ${unit.code}-joy` : undefined}
      aria-pressed={interactive ? selected : undefined}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (onSelect && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelect();
        }
      }}
      className={interactive ? "cursor-pointer outline-none [&:focus-visible>rect]:stroke-[var(--color-ink)] [&:focus-visible>rect]:[stroke-width:5]" : undefined}
    >
      <rect
        x={unit.x}
        y={unit.y}
        width={unit.w}
        height={unit.h}
        rx={12}
        fill={fill}
        stroke={selected ? FLOOR_FILL[level] : "var(--color-line)"}
        strokeWidth={selected ? 4 : 2}
        className="transition-[fill] duration-200"
      />
      <text x={unit.x + 14} y={unit.y + 28} fontSize={15} fontWeight={700} fill={text} opacity={0.75}>
        {unit.code}
      </text>
      <text x={unit.x + 14} y={unit.y + unit.h - 22} fontSize={19} fontWeight={600} fill={text}>
        {label}
      </text>
    </g>
  );
}

const AMENITY_ICON: Record<Amenity["kind"], string> = { lift: "⇅", escalator: "⇗", wc: "WC", entrance: "" };

function AmenityShape({ a }: { a: Amenity }) {
  if (a.kind === "entrance") {
    return (
      <g aria-hidden>
        <rect x={a.x} y={a.y} width={a.w} height={a.h} rx={4} fill="var(--color-ink)" />
        <text
          x={a.x < 500 ? a.x + a.w + 8 : a.x - 8}
          y={a.y + a.h / 2 + 5}
          textAnchor={a.x < 500 ? "start" : "end"}
          fontSize={14}
          fontWeight={600}
          fill="var(--color-ink)"
        >
          {a.label}
        </text>
      </g>
    );
  }
  return (
    <g aria-hidden>
      <rect x={a.x} y={a.y} width={a.w} height={a.h} rx={10} fill="var(--color-mist)" stroke="var(--color-line)" strokeWidth={2} />
      <text x={a.x + a.w / 2} y={a.y + a.h / 2 + 2} textAnchor="middle" fontSize={20} fontWeight={700} fill="var(--color-muted)">
        {AMENITY_ICON[a.kind]}
      </text>
      <text x={a.x + a.w / 2} y={a.y + a.h - 10} textAnchor="middle" fontSize={11} fill="var(--color-muted)">
        {a.label}
      </text>
    </g>
  );
}
