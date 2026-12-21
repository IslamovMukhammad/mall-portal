"use client";

import { useEffect, useState } from "react";
import { PARKING, formatSum, parkingPrice } from "@/lib/mall";

/** "How much will I pay?" — the tariff rules as a calculator. */
export function ParkingCalculator() {
  const [hours, setHours] = useState(3);
  const [weekend, setWeekend] = useState(false);
  const price = parkingPrice(hours, weekend);
  return (
    <div className="rounded-2xl border border-line p-6">
      <h3 className="font-display text-xl font-bold">Qancha to'layman?</h3>
      <div role="group" aria-label="Kun turi" className="mt-4 inline-flex rounded-full border border-line p-1">
        {[
          { v: false, label: "Ish kuni" },
          { v: true, label: "Dam olish kuni" },
        ].map((o) => (
          <button
            key={o.label}
            type="button"
            aria-pressed={weekend === o.v}
            onClick={() => setWeekend(o.v)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${weekend === o.v ? "bg-ink text-on-ink" : "hover:bg-mist"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
      <label htmlFor="hours" className="mt-6 block font-medium">
        Qancha turasiz: <span className="tabular-nums">{hours} soat</span>
      </label>
      <input
        id="hours"
        type="range"
        min={1}
        max={12}
        value={hours}
        onChange={(e) => setHours(Number(e.target.value))}
        className="mt-3 w-full accent-[var(--color-floor-1)]"
      />
      <p className="mt-5 text-muted">To'lov (kunduzi, 08:00–22:00):</p>
      <p className="font-display text-4xl font-bold tabular-nums" aria-live="polite">
        {formatSum(price)}
      </p>
    </div>
  );
}

type Spot = { level: number; zone: string; at: number };
const KEY = "parked-at";
/** Called only from a click handler. */
const nowMs = () => Date.now();

/** Two parking levels with three colour zones. "I parked here" is kept on this phone only. */
export function ParkingZones() {
  const [level, setLevel] = useState(1);
  const [spot, setSpot] = useState<Spot | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
      if (raw) setSpot(JSON.parse(raw) as Spot);
    } catch {
      /* ignore broken data */
    }
  }, []);

  const save = (zone: string) => {
    const s = { level, zone, at: nowMs() };
    localStorage.setItem(KEY, JSON.stringify(s));
    setSpot(s);
  };
  const clear = () => {
    localStorage.removeItem(KEY);
    setSpot(null);
  };

  // Zone rectangles on a 600 × 300 plan (same for both levels).
  const areas = [
    { id: "A", x: 20, y: 20, w: 220, h: 260 },
    { id: "B", x: 250, y: 20, w: 170, h: 260 },
    { id: "C", x: 430, y: 20, w: 150, h: 260 },
  ];

  return (
    <div className="rounded-2xl border border-line p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-xl font-bold">Parkovka sxemasi</h3>
        <div role="group" aria-label="Parkovka qavati" className="inline-flex rounded-full border border-line p-1">
          {[1, 2].map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={level === l}
              onClick={() => setLevel(l)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${level === l ? "bg-ink text-on-ink" : "hover:bg-mist"}`}
            >
              P-{l}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 600 300" className="mt-5 w-full" role="img" aria-label={`P-${level} qavat: A, B, C zonalari`}>
        <rect x={4} y={4} width={592} height={292} rx={16} fill="var(--color-mist)" stroke="var(--color-muted)" strokeWidth={2} />
        {areas.map((a) => {
          const z = PARKING.zones.find((x) => x.id === a.id)!;
          const mine = spot?.level === level && spot.zone === a.id;
          return (
            <g key={a.id}>
              <rect x={a.x} y={a.y} width={a.w} height={a.h} rx={10} fill={z.colour} fillOpacity={mine ? 0.9 : 0.22} stroke={z.colour} strokeWidth={mine ? 4 : 2} />
              {/* parking bays */}
              {Array.from({ length: Math.floor(a.w / 34) }).map((_, i) => (
                <g key={i} stroke={z.colour} strokeOpacity={0.5}>
                  <line x1={a.x + 12 + i * 34} y1={a.y + 12} x2={a.x + 12 + i * 34} y2={a.y + 70} />
                  <line x1={a.x + 12 + i * 34} y1={a.y + a.h - 70} x2={a.x + 12 + i * 34} y2={a.y + a.h - 12} />
                </g>
              ))}
              <text x={a.x + a.w / 2} y={a.y + a.h / 2 + 2} textAnchor="middle" fontSize={44} fontWeight={800} fill={mine ? "#ffffff" : "var(--color-ink)"}>
                {a.id}
              </text>
              <text x={a.x + a.w / 2} y={a.y + a.h / 2 + 30} textAnchor="middle" fontSize={15} fontWeight={600} fill={mine ? "#ffffff" : "var(--color-ink)"}>
                {z.name}
              </text>
            </g>
          );
        })}
      </svg>

      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        {PARKING.zones.map((z) => (
          <li key={z.id} className="rounded-xl border border-line p-4">
            <p className="flex items-center gap-2 font-semibold">
              <span aria-hidden className="inline-block h-3.5 w-3.5 rounded-sm" style={{ background: z.colour }} />
              {z.id} — {z.name}
            </p>
            <p className="mt-1 text-sm text-muted">
              {z.spaces} o'rin. {z.note}
            </p>
            <button type="button" onClick={() => save(z.id)} className="mt-3 text-sm font-medium underline underline-offset-4">
              Mashinamni shu yerga qo'ydim
            </button>
          </li>
        ))}
      </ul>

      <div aria-live="polite" className="mt-5">
        {spot && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-mist p-4">
            <p>
              Mashinangiz: <b>P-{spot.level}</b>, <b>{spot.zone}</b> zona ({PARKING.zones.find((z) => z.id === spot.zone)?.name}),{" "}
              {new Date(spot.at).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })} da qo'yilgan.
            </p>
            <button type="button" onClick={clear} className="text-sm font-medium underline underline-offset-4">
              O'chirish
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
