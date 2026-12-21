"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TransformComponent, TransformWrapper, type ReactZoomPanPinchRef } from "react-zoom-pan-pinch";
import { CategoryIcon, categoryPath } from "@/components/CategoryIcon";
import { FloorPlate } from "@/components/FloorPlate";
import { sendEvent } from "@/lib/events";
import { ATRIUM, FLOOR_PLANS, OUTLINE, VIEWBOX, type Amenity, type AmenityKind, type Unit } from "@/lib/floorplan";
import { countByLevel, floorForCategory, wrapLabel } from "@/lib/mapview";

export type MapStore = {
  id: string;
  slug: string;
  name: string;
  unit_code: string;
  level: number;
  category: string;
  categorySlug: string;
  short: string | null;
  closed: boolean;
};

export type MapCategory = { slug: string; name: string };

const FLOOR_FILL: Record<number, string> = { 1: "var(--color-floor-1)", 2: "var(--color-floor-2)", 3: "var(--color-floor-3)" };
const FLOOR_TAB_ACTIVE: Record<number, string> = {
  1: "bg-floor-1 border-floor-1",
  2: "bg-floor-2 border-floor-2",
  3: "bg-floor-3 border-floor-3",
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function mapUrl(slug?: string, category?: string) {
  const p = new URLSearchParams();
  if (slug) p.set("store", slug);
  if (category) p.set("toifa", category);
  const q = p.toString();
  return q ? `/map?${q}` : "/map";
}

export function FloorMap({
  stores,
  categories,
  initialSlug,
  initialLevel,
  initialCategory,
}: {
  stores: MapStore[];
  categories: MapCategory[];
  initialSlug?: string;
  initialLevel?: number;
  initialCategory?: string;
}) {
  const initial = stores.find((s) => s.slug === initialSlug);
  const validCategory = categories.some((c) => c.slug === initialCategory) ? initialCategory : undefined;
  const [category, setCategory] = useState<string | undefined>(validCategory);
  const counts = useMemo(() => (category ? countByLevel(stores, category) : {}), [stores, category]);
  const [level, setLevel] = useState(() => {
    if (initial) return initial.level;
    const start = FLOOR_PLANS.some((p) => p.level === initialLevel) ? initialLevel! : 1;
    return validCategory ? floorForCategory(start, countByLevel(stores, validCategory)) : start;
  });
  const [selectedSlug, setSelectedSlug] = useState<string | undefined>(initial?.slug);
  const zoomRef = useRef<ReactZoomPanPinchRef>(null);

  const byUnit = useMemo(() => new Map(stores.map((s) => [s.unit_code, s])), [stores]);
  const plan = FLOOR_PLANS.find((p) => p.level === level)!;
  const floorStores = useMemo(
    () =>
      stores
        .filter((s) => s.level === level && (!category || s.categorySlug === category))
        .sort((a, b) => a.unit_code.localeCompare(b.unit_code)),
    [stores, level, category],
  );
  const selected = stores.find((s) => s.slug === selectedSlug);
  const activeCategory = categories.find((c) => c.slug === category);

  const focusUnit = useCallback((code: string, zoomOnPhone = false) => {
    const time = prefersReducedMotion() ? 0 : 350;
    // On a phone the whole floor is small: zoom in on a chosen store so its popover is readable.
    const scale = zoomOnPhone && window.innerWidth < 640 ? 1.6 : 1;
    // Centre the zone without zooming (scale 1): on a wide screen the whole floor stays
    // visible; on a phone the map pans so the store is in view. Two frames: a floor
    // switch must render the target zone first.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => zoomRef.current?.zoomToElement(`unit-${code}`, scale, time)),
    );
  }, []);

  const select = useCallback(
    (store: MapStore) => {
      setSelectedSlug(store.slug);
      setLevel(store.level);
      focusUnit(store.unit_code, true);
      window.history.replaceState(null, "", mapUrl(store.slug, category));
      sendEvent({ type: "map_open", store_id: store.id });
    },
    [focusUnit, category],
  );

  const resetView = () => zoomRef.current?.resetTransform(prefersReducedMotion() ? 0 : 200);

  const switchFloor = (next: number) => {
    setLevel(next);
    if (selected && selected.level !== next) {
      setSelectedSlug(undefined);
      window.history.replaceState(null, "", mapUrl(undefined, category));
    }
    resetView();
  };

  /** On a phone the map is wider than the screen: slide to the first matching store. */
  const focusFirstMatch = useCallback(
    (slug: string, onLevel: number) => {
      const first = stores
        .filter((s) => s.level === onLevel && s.categorySlug === slug)
        .sort((a, b) => a.unit_code.localeCompare(b.unit_code))[0];
      if (first) focusUnit(first.unit_code);
    },
    [stores, focusUnit],
  );

  const chooseCategory = (slug: string | undefined) => {
    setCategory(slug);
    setSelectedSlug(undefined);
    window.history.replaceState(null, "", mapUrl(undefined, slug));
    if (slug) {
      const nextLevel = floorForCategory(level, countByLevel(stores, slug));
      setLevel(nextLevel);
      focusFirstMatch(slug, nextLevel);
    } else {
      resetView();
    }
  };

  // Deep links: /map?store=slug centres the store; /map?toifa=x slides to the first match.
  useEffect(() => {
    if (initial) focusUnit(initial.unit_code);
    else if (validCategory) focusFirstMatch(validCategory, level);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const zoomBtn =
    "flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-paper text-lg font-medium shadow-sm hover:border-ink";
  const anyFocus = Boolean(selected || category);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_17rem]">
      <div className="min-w-0">
        {/* X2: highlight every store of a category, on every floor */}
        {/* One toolbar row (TCM-style): category picker on the left, floors on the right.
            The zoom buttons live on the map itself, so nothing above the map wraps or scrolls. */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="block">
            <span className="sr-only">Toifa bo&apos;yicha belgilash</span>
          <select
              value={category ?? ""}
              onChange={(e) => chooseCategory(e.target.value || undefined)}
              className="w-full appearance-none sm:w-72 rounded-xl border border-line bg-paper bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2218%22%20height=%2218%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%238892a6%22%20stroke-width=%222%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat px-4 py-3 pr-10 font-medium"
            >
              <option value="">Barcha toifalar</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <div role="group" aria-label="Qavatni tanlash" className="flex flex-wrap gap-2">
            {FLOOR_PLANS.map((p) => {
              const active = p.level === level;
              const n = category ? (counts[p.level] ?? 0) : null;
              return (
                <button
                  key={p.level}
                  type="button"
                  onClick={() => switchFloor(p.level)}
                  aria-pressed={active}
                  aria-label={n === null ? `${p.level}-qavat` : `${p.level}-qavat, ${n} ta do'kon`}
                  className={`whitespace-nowrap rounded-full border px-3 py-2 text-sm font-medium sm:px-4 ${
                    active ? `${FLOOR_TAB_ACTIVE[p.level]} text-white` : "border-line hover:border-ink"
                  } ${n === 0 && !active ? "border-dashed text-muted" : ""}`}
                >
                  {p.level}-qavat{n !== null && <span className="ml-1.5 tabular-nums">· {n}</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mt-4 overflow-hidden rounded-2xl border border-line bg-paper">
          <TransformWrapper ref={zoomRef} minScale={1} maxScale={4} centerOnInit doubleClick={{ disabled: true }}>
            <TransformComponent wrapperClass="!w-full !h-[440px] sm:!h-auto" contentClass="!h-full sm:!w-full">
              <svg
                viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
                className="block h-[440px] w-auto sm:h-auto sm:w-full"
                role="group"
                aria-label={`${level}-qavat xaritasi`}
              >
                {/* X5: the corridor is a different colour from the shops; the outer wall is solid */}
                <rect x={OUTLINE.x} y={OUTLINE.y} width={OUTLINE.w} height={OUTLINE.h} rx={28} fill="var(--color-mist)" stroke="var(--color-muted)" strokeWidth={4} />
                <rect x={ATRIUM.x} y={ATRIUM.y} width={ATRIUM.w} height={ATRIUM.h} rx={18} fill="var(--color-paper)" stroke="var(--color-line)" strokeWidth={2} strokeDasharray="7 6" />
                <text x={ATRIUM.x + ATRIUM.w / 2} y={ATRIUM.y + 20} textAnchor="middle" fontSize={13} fill="var(--color-muted)">
                  Atrium
                </text>
                {/* X7: orientation on the upper floors */}
                {level > 1 && (
                  <text x={VIEWBOX.width / 2} y={ATRIUM.y + ATRIUM.h + 36} textAnchor="middle" fontSize={15} fontWeight={600} fill="var(--color-muted)">
                    Chiqish 1-qavatda: eskalator yoki lift orqali tushing
                  </text>
                )}
                {plan.amenities.map((a, i) => (
                  <AmenityShape key={i} a={a} />
                ))}
                {plan.units.map((u) => {
                  const store = byUnit.get(u.code);
                  const isSelected = !!store && store.slug === selectedSlug;
                  const matches = !!store && !!category && store.categorySlug === category;
                  return (
                    <UnitShape
                      key={u.code}
                      unit={u}
                      store={store}
                      level={level}
                      selected={isSelected}
                      matches={matches}
                      dimmed={anyFocus && !isSelected && !matches}
                      onSelect={store ? () => select(store) : undefined}
                    />
                  );
                })}
                {selected && selected.level === level && <Popover store={selected} unit={plan.units.find((u) => u.code === selected.unit_code)} level={level} onClose={() => { setSelectedSlug(undefined); window.history.replaceState(null, "", mapUrl(undefined, category)); }} />}
              </svg>
            </TransformComponent>
          </TransformWrapper>
          <div className="absolute bottom-3 right-3 flex flex-col gap-2">
            <button type="button" className={zoomBtn} aria-label="Yaqinlashtirish" onClick={() => zoomRef.current?.zoomIn()}>
              +
            </button>
            <button type="button" className={zoomBtn} aria-label="Uzoqlashtirish" onClick={() => zoomRef.current?.zoomOut()}>
              −
            </button>
            <button type="button" className={zoomBtn} aria-label="Butun qavat" title="Butun qavat" onClick={() => zoomRef.current?.resetTransform()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
              </svg>
            </button>
          </div>
        </div>

        <Legend level={level} hasEmpty={plan.units.some((u) => !byUnit.has(u.code))} kinds={plan.amenities.map((a) => a.kind)} />

        <div className="mt-4 min-h-[5.5rem] rounded-2xl border border-line p-4" aria-live="polite">
          {selected ? (
            <div className="flex flex-wrap items-start gap-4">
              <FloorPlate level={selected.level} code={selected.unit_code} />
              <div className="min-w-[10rem] flex-1">
                <p className="text-lg font-semibold">{selected.name}</p>
                <p className="text-muted">
                  {selected.level}-qavat, {selected.category}
                  {selected.closed ? ". Vaqtincha yopiq" : ""}
                </p>
              </div>
              <Link
                href={`/stores/${selected.slug}`}
                className="w-full shrink-0 rounded-xl bg-ink px-4 py-2.5 text-center font-medium text-on-ink hover:bg-floor-1 hover:text-white sm:w-auto"
              >
                Do'kon sahifasi
              </Link>
            </div>
          ) : activeCategory ? (
            <p className="text-muted">
              <span className="font-medium text-ink">
                <CategoryIcon slug={activeCategory.slug} size={18} className="mr-1.5 inline-block align-[-3px]" />
                {activeCategory.name}
              </span>
              : {Object.values(counts).reduce((a, b) => a + b, 0)} ta do'kon. Qavat tugmalaridagi son har qavatda nechtasi
              borligini ko'rsatadi; do'konni bossangiz, u alohida belgilanadi.
            </p>
          ) : (
            <p className="text-muted">Toifani tanlang yoki do'konni bosing: u rang bilan belgilanadi.</p>
          )}
        </div>
      </div>

      <section aria-labelledby="floor-list" className="lg:border-l lg:border-line lg:pl-6">
        <h2 id="floor-list" className="font-display text-lg font-bold">
          {level}-qavat: {activeCategory ? activeCategory.name.toLowerCase() : "do'konlar"}
        </h2>
        {floorStores.length ? (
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
                  <span className="min-w-0 flex-1 truncate">{s.name}</span>
                  <CategoryIcon slug={s.categorySlug} size={18} className="shrink-0 text-muted" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-muted">Bu qavatda bunday do'kon yo'q. Boshqa qavatni tanlang.</p>
        )}
      </section>
    </div>
  );
}

function UnitShape({
  unit,
  store,
  level,
  selected,
  matches,
  dimmed,
  onSelect,
}: {
  unit: Unit;
  store?: MapStore;
  level: number;
  selected: boolean;
  matches: boolean;
  dimmed: boolean;
  onSelect?: () => void;
}) {
  const colour = FLOOR_FILL[level];
  const textColour = selected ? "#ffffff" : store ? "var(--color-ink)" : "var(--color-muted)";
  // X6: up to two lines (≈10.5 px per character at 18 px), never cut mid-word unless unavoidable.
  const lines = store ? wrapLabel(store.name, Math.max(6, Math.floor((unit.w - 28) / 10.5))) : ["Bo'sh joy"];
  const interactive = !!onSelect;
  const lineHeight = 21;
  const firstLineY = unit.y + unit.h - 18 - (lines.length - 1) * lineHeight;

  return (
    <g
      id={`unit-${unit.code}`}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={store ? `${store.name}, ${store.category}, ${unit.code}-joy` : undefined}
      aria-pressed={interactive ? selected : undefined}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (onSelect && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelect();
        }
      }}
      // X3: when a store or a category is in focus, everything else steps back.
      opacity={dimmed ? 0.35 : 1}
      className={`transition-opacity duration-200 ${
        interactive
          ? "cursor-pointer outline-none [&:focus-visible>rect:first-child]:stroke-[var(--color-ink)] [&:focus-visible>rect:first-child]:[stroke-width:5]"
          : ""
      }`}
    >
      <rect
        x={unit.x}
        y={unit.y}
        width={unit.w}
        height={unit.h}
        rx={12}
        fill={selected ? colour : store ? "var(--color-paper)" : "var(--color-mist)"}
        stroke={selected || matches ? colour : "var(--color-line)"}
        strokeWidth={selected || matches ? 4 : 2}
        strokeDasharray={store ? undefined : "6 5"}
      />
      {matches && !selected && (
        <rect x={unit.x} y={unit.y} width={unit.w} height={unit.h} rx={12} fill={colour} fillOpacity={0.14} pointerEvents="none" />
      )}
      {selected && (
        // X3: a pulse around the chosen store (switched off for reduced motion in globals.css)
        <rect x={unit.x - 6} y={unit.y - 6} width={unit.w + 12} height={unit.h + 12} rx={16} fill="none" stroke={colour} strokeWidth={3} className="map-pulse" pointerEvents="none" />
      )}
      <text x={unit.x + 14} y={unit.y + 28} fontSize={16} fontWeight={700} fill={textColour} opacity={0.8}>
        {unit.code}
      </text>
      {/* X1: category icon — the same line icon as in the store directory */}
      {store && (
        <svg x={unit.x + unit.w - 40} y={unit.y + 12} width={26} height={26} viewBox="0 0 24 24" aria-hidden>
          <path d={categoryPath(store.categorySlug)} fill="none" stroke={textColour} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
        </svg>
      )}
      {lines.map((line, i) => (
        <text key={i} x={unit.x + 14} y={firstLineY + i * lineHeight} fontSize={18} fontWeight={600} fill={textColour}>
          {line}
        </text>
      ))}
    </g>
  );
}

/* X4: drawn pictograms instead of ⇅ / ⇗ glyphs, reused in the legend */
function AmenityIcon({ kind, x, y, size }: { kind: AmenityKind; x: number; y: number; size: number }) {
  const s = size / 24;
  const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden>
      {kind === "lift" && (
        <>
          <rect x={4} y={2} width={16} height={20} rx={2} {...line} />
          <path d="M9 9.5l3-3 3 3M9 14.5l3 3 3-3" {...line} />
        </>
      )}
      {kind === "escalator" && (
        <>
          <path d="M2 20h5l10-13h5" {...line} />
          <circle cx={13} cy={4} r={1.8} fill="currentColor" />
          <path d="M13 7v4" {...line} />
        </>
      )}
      {kind === "wc" && (
        <>
          <circle cx={7} cy={4} r={2} fill="currentColor" />
          <path d="M7 8v13M4 11h6" {...line} />
          <circle cx={17} cy={4} r={2} fill="currentColor" />
          <path d="M17 8l-3 8h6l-3-8zM17 16v5" {...line} />
        </>
      )}
      {kind === "entrance" && (
        <>
          <path d="M14 3h6v18h-6" {...line} />
          <path d="M3 12h11M10 8l4 4-4 4" {...line} />
        </>
      )}
      {kind === "info" && (
        <>
          <circle cx={12} cy={12} r={9} {...line} />
          <path d="M12 11v6" {...line} />
          <circle cx={12} cy={7.5} r={1.2} fill="currentColor" />
        </>
      )}
      {kind === "atm" && (
        <>
          <rect x={3} y={6} width={18} height={12} rx={2} {...line} />
          <circle cx={12} cy={12} r={2.5} {...line} />
          <path d="M6 9.5v5M18 9.5v5" {...line} />
        </>
      )}
      {kind === "baby" && (
        <>
          <path d="M4 10h13a3 3 0 0 1-3 6H8a4 4 0 0 1-4-4z" {...line} />
          <path d="M17 10l2-4h2" {...line} />
          <circle cx={8} cy={19} r={1.6} {...line} />
          <circle cx={14} cy={19} r={1.6} {...line} />
        </>
      )}
      {kind === "prayer" && (
        <>
          <path d="M5 21V11a7 7 0 0 1 14 0v10z" {...line} />
          <path d="M9 21v-6a3 3 0 0 1 6 0v6" {...line} />
        </>
      )}
      {kind === "kids" && (
        <>
          <circle cx={12} cy={8} r={5} {...line} />
          <path d="M12 13l-1.5 2h3zM12 15c0 3-2 4-2 6" {...line} />
        </>
      )}
      {kind === "food" && (
        <>
          <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10" {...line} />
          <path d="M17 21V3c-2 1-3 4-3 7h3" {...line} />
        </>
      )}
    </g>
  );
}

function AmenityShape({ a }: { a: Amenity }) {
  if (a.kind === "entrance") {
    const left = a.x < VIEWBOX.width / 2;
    return (
      <g aria-hidden color="var(--color-ink)">
        <rect x={a.x} y={a.y} width={a.w} height={a.h} rx={4} fill="var(--color-ink)" />
        <AmenityIcon kind="entrance" x={left ? a.x + a.w + 8 : a.x - 36} y={a.y + a.h / 2 - 14} size={28} />
        <text x={left ? a.x + a.w + 42 : a.x - 42} y={a.y + a.h / 2 + 6} textAnchor={left ? "start" : "end"} fontSize={16} fontWeight={700} fill="var(--color-ink)">
          {a.label}
        </text>
      </g>
    );
  }
  if (a.kind === "kids" || a.kind === "food") {
    return (
      <g aria-hidden color="var(--color-ink)">
        <rect x={a.x} y={a.y} width={a.w} height={a.h} rx={18} fill="var(--color-paper)" fillOpacity={0.6} stroke="var(--color-muted)" strokeWidth={1.5} strokeDasharray="5 5" />
        <AmenityIcon kind={a.kind} x={a.x + 16} y={a.y + a.h / 2 - 16} size={32} />
        <text x={a.x + 58} y={a.y + a.h / 2 + 6} fontSize={16} fontWeight={700} fill="var(--color-ink)">
          {a.label}
        </text>
      </g>
    );
  }
  const icon = 32;
  return (
    <g aria-hidden color="var(--color-ink)">
      <rect x={a.x} y={a.y} width={a.w} height={a.h} rx={10} fill="var(--color-paper)" stroke="var(--color-muted)" strokeWidth={1.5} />
      <AmenityIcon kind={a.kind} x={a.x + (a.w - icon) / 2} y={a.y + 12} size={icon} />
      <text x={a.x + a.w / 2} y={a.y + a.h - 12} textAnchor="middle" fontSize={13} fontWeight={600} fill="var(--color-ink)">
        {a.label}
      </text>
    </g>
  );
}

const LEGEND_LABEL: Record<AmenityKind, string> = {
  lift: "Lift",
  escalator: "Eskalator",
  wc: "Hojatxona",
  entrance: "Kirish",
  info: "Info-stoyka",
  atm: "Bankomat",
  baby: "Ona va bola xonasi",
  prayer: "Namozxona",
  kids: "Bolalar zonasi",
  food: "Foodcourt",
};

function Legend({ level, hasEmpty, kinds }: { level: number; hasEmpty: boolean; kinds: AmenityKind[] }) {
  const items = [...new Set(kinds)].map((kind) => ({ kind, label: LEGEND_LABEL[kind] }));
  return (
    <ul aria-label="Xarita belgilari" className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
      {items.map((i) => (
        <li key={i.kind} className="flex items-center gap-1.5">
          <svg width={20} height={20} viewBox="0 0 20 20" className="text-ink" aria-hidden>
            <AmenityIcon kind={i.kind} x={0} y={0} size={20} />
          </svg>
          {i.label}
        </li>
      ))}
      <li className="flex items-center gap-1.5">
        <span aria-hidden className="inline-block h-4 w-6 rounded" style={{ background: FLOOR_FILL[level] }} />
        Tanlangan do'kon
      </li>
      <li className="flex items-center gap-1.5">
        <span aria-hidden className="inline-block h-4 w-6 rounded border-2" style={{ borderColor: FLOOR_FILL[level] }} />
        Toifa bo'yicha
      </li>
      {hasEmpty && (
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="inline-block h-4 w-6 rounded border border-dashed border-muted bg-mist" />
          Bo'sh joy
        </li>
      )}
    </ul>
  );
}

/** A small card above (or below) the chosen store, drawn in map coordinates so it moves with zoom and pan. */
/** Desktop only: on phones the zoomed map is too narrow, so the card under the map shows the store instead. */
function Popover({ store, unit, level, onClose }: { store: MapStore; unit?: Unit; level: number; onClose: () => void }) {
  if (!unit) return null;
  const w = 290;
  const h = 104;
  const below = unit.y < VIEWBOX.height / 2; // top-row stores get the card below them
  const x = Math.min(Math.max(unit.x + unit.w / 2 - w / 2, 20), VIEWBOX.width - w - 20);
  const y = below ? unit.y + unit.h + 12 : unit.y - h - 12;
  const name = store.name.length > 24 ? `${store.name.slice(0, 23)}…` : store.name;
  return (
    <g className="map-popover max-sm:hidden" pointerEvents="all">
      <rect x={x} y={y} width={w} height={h} rx={14} fill="var(--color-paper)" stroke={FLOOR_FILL[level]} strokeWidth={2.5} filter="drop-shadow(0 6px 14px rgb(0 0 0 / 0.18))" />
      <text x={x + 18} y={y + 32} fontSize={19} fontWeight={700} fill="var(--color-ink)">
        {name}
      </text>
      <text x={x + 18} y={y + 56} fontSize={14} fill="var(--color-muted)">
        {store.level}-qavat, {store.unit_code}-joy, {store.category}
      </text>
      <a href={`/stores/${store.slug}`}>
        <text x={x + 18} y={y + 86} fontSize={15} fontWeight={700} fill={FLOOR_FILL[level]} textDecoration="underline">
          Do&apos;kon sahifasi
        </text>
      </a>
      <g
        role="button"
        tabIndex={0}
        aria-label="Yopish"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClose();
          }
        }}
        className="cursor-pointer"
      >
        <rect x={x + w - 40} y={y + 8} width={30} height={30} rx={8} fill="transparent" />
        <path d={`M${x + w - 31} ${y + 17}l12 12M${x + w - 19} ${y + 17}l-12 12`} stroke="var(--color-muted)" strokeWidth={2} strokeLinecap="round" />
      </g>
    </g>
  );
}
