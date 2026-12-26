import { ATRIUM, FLOOR_PLANS, OUTLINE, VIEWBOX } from "@/lib/floorplan";
import type { ApSnapshot, ApState } from "@/lib/wifi/types";

export const AP_STATE: Record<ApState, { label: string; colour: string }> = {
  ok: { label: "Ishlayapti", colour: "#1f7a4d" },
  busy: { label: "To'lib qolgan", colour: "#975f0e" },
  down: { label: "Uzilgan", colour: "#b2304a" },
};

/** The floor with its access points. State is told by colour, by shape and in words below the map. */
export function ApMap({ level, points }: { level: number; points: ApSnapshot[] }) {
  const plan = FLOOR_PLANS.find((p) => p.level === level)!;
  return (
    <svg viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`} className="h-auto w-full" role="img" aria-label={`${level}-qavat: ${points.map((p) => `${p.id} ${AP_STATE[p.state].label}, ${p.clients} kishi`).join("; ")}`}>
      <rect {...rect(OUTLINE)} rx={28} fill="var(--color-mist)" stroke="var(--color-line)" strokeWidth={3} />
      <rect {...rect(ATRIUM)} rx={18} fill="var(--color-paper)" stroke="var(--color-line)" strokeWidth={2} strokeDasharray="7 6" />
      {plan.units.map((u) => (
        <g key={u.code}>
          <rect {...rect(u)} rx={12} fill="var(--color-paper)" stroke="var(--color-line)" strokeWidth={2} />
          <text x={u.x + 14} y={u.y + 28} fontSize={16} fill="var(--color-muted)">
            {u.code}
          </text>
        </g>
      ))}
      {points.map((p) => {
        const { colour } = AP_STATE[p.state];
        return (
          <g key={p.id} transform={`translate(${p.x} ${p.y})`}>
            {p.state !== "down" && <circle r={38 + 34 * (p.clients / p.capacity)} fill={colour} opacity={0.16} />}
            {p.state === "down" ? <rect x={-25} y={-25} width={50} height={50} rx={10} fill={colour} /> : <circle r={27} fill={colour} />}
            <text textAnchor="middle" y={8} fontSize={p.state === "down" ? 30 : 22} fontWeight={700} fill="#ffffff">
              {p.state === "down" ? "×" : p.clients}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const rect = (r: { x: number; y: number; w: number; h: number }) => ({ x: r.x, y: r.y, width: r.w, height: r.h });
