"use client";

import { useState } from "react";

/**
 * One measure as columns, one hue. Each measure gets its own chart, because searches and
 * phone taps differ ten times in size and would flatten each other on one scale.
 * Hover, touch or the arrow keys read out a column; the page also has the numbers as a table.
 */
export function Columns({ title, data, unit, summary = "total", scaleTo }: { /** the largest value among charts shown side by side, so they share one scale */ scaleTo?: number; title: string; data: { key: string; label: string; tick?: string; value: number }[]; unit: string; /** "peak" for levels, such as people online, which do not add up */ summary?: "total" | "peak" }) {
  const [at, setAt] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.value));
  const reach = Math.max(max, scaleTo ?? 0);
  const step = niceStep(reach);
  const top = Math.ceil(reach / step) * step;
  const W = 600, H = 170, slot = W / data.length;
  const gap = Math.min(6, slot * 0.25);
  const total = data.reduce((n, d) => n + d.value, 0);
  const shown = at === null ? null : data[at];
  const highest = total === 0 ? 0 : max;
  const caption = summary === "peak" ? `Eng ko'pi ${show(highest)} ${unit}` : `Jami ${show(total)} ${unit}`;

  return (
    <figure className="min-w-0">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4">
        <span className="font-semibold">{title}</span>
        <span className="tabular-nums text-muted" aria-live="polite">
          {shown ? `${shown.label}: ${show(shown.value)} ${unit}` : caption}
        </span>
      </figcaption>
      <div className="mt-3 grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2">
        <div className="relative text-right text-xs tabular-nums text-muted" aria-hidden>
          {[top, top / 2, 0].map((v) => (
            <span key={v} className="absolute right-0 -translate-y-1/2" style={{ top: `${(1 - v / top) * 100}%` }}>
              {Number.isInteger(v) ? show(v) : ""}
            </span>
          ))}
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="h-40 w-full touch-pan-y rounded outline-none focus-visible:ring-2 focus-visible:ring-floor-1"
          role="img"
          aria-label={summary === "peak" ? `${title}: eng ko'pi ${highest} ${unit}` : `${title}: jami ${total} ${unit}, eng ko'pi ${highest}`}
          tabIndex={0}
          onKeyDown={(e) => {
            const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (d) {
              e.preventDefault();
              setAt((i) => Math.max(0, Math.min(data.length - 1, (i ?? (d > 0 ? -1 : data.length)) + d)));
            }
          }}
          onBlur={() => setAt(null)}
          onPointerLeave={() => setAt(null)}
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            setAt(Math.max(0, Math.min(data.length - 1, Math.floor(((e.clientX - box.left) / box.width) * data.length))));
          }}
        >
          {[0, 0.5, 1].map((y) => (
            <line key={y} x1={0} x2={W} y1={y * H} y2={y * H} stroke="var(--color-line)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
          ))}
          {data.map((d, i) => {
            const h = (d.value / top) * H;
            return d.value > 0 && <rect key={d.key} x={i * slot + gap / 2} y={H - h} width={slot - gap} height={h} fill="var(--color-floor-1)" opacity={at === null || at === i ? 1 : 0.45} />;
          })}
        </svg>
        <span />
        <div className="mt-2 flex text-xs tabular-nums text-muted" aria-hidden>
          {data.map((d) => (
            <span key={d.key} className="min-w-0 flex-1 overflow-visible whitespace-nowrap text-center">
              {d.tick ?? ""}
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}

const show = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0");

/** 1, 2, 5, 10, 20… so the axis shows round numbers; even, so the middle line is whole too. */
function niceStep(max: number): number {
  const p = 10 ** Math.floor(Math.log10(max));
  return Math.max(2, max / p <= 2 ? p / 2 : max / p <= 5 ? p : p * 2);
}
