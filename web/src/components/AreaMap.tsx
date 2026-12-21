/**
 * Schematic map of the area around the (invented) mall: streets, metro, bus stop,
 * taxi drop-off, car park entrance and bike racks. Not a real place on purpose
 * (decisions.md 2026-12-21, "How to get here uses a schematic map").
 */
export function AreaMap() {
  const label = { fontSize: 15, fontWeight: 600, fill: "var(--color-ink)" } as const;
  return (
    <svg viewBox="0 0 800 460" className="w-full rounded-2xl border border-line bg-mist" role="img" aria-labelledby="area-map-title area-map-desc">
      <title id="area-map-title">Infinity Mall atrofi sxemasi</title>
      <desc id="area-map-desc">
        Savdo markazi ikki ko'cha kesishmasida. Metro bekati g'arbda, piyoda 5 daqiqa. Avtobus bekati va taksi to'xtash joyi
        markaziy kirish oldida. Parkovkaga kirish sharqiy ko'chadan. Velosiped turargohi g'arbiy kirishda.
      </desc>
      {/* streets */}
      <rect x={0} y={360} width={800} height={46} fill="var(--color-paper)" />
      <rect x={640} y={0} width={46} height={460} fill="var(--color-paper)" />
      <line x1={0} y1={383} x2={800} y2={383} stroke="var(--color-line)" strokeWidth={2} strokeDasharray="14 12" />
      <line x1={663} y1={0} x2={663} y2={460} stroke="var(--color-line)" strokeWidth={2} strokeDasharray="14 12" />
      <text x={24} y={430} {...label} fill="var(--color-muted)">Markaziy ko'cha</text>
      <text x={700} y={40} {...label} fill="var(--color-muted)">Bog' ko'chasi</text>

      {/* park */}
      <rect x={24} y={30} width={170} height={150} rx={16} fill="var(--color-floor-3)" fillOpacity={0.12} />
      <text x={109} y={110} textAnchor="middle" {...label} fill="var(--color-muted)">Xiyobon</text>

      {/* the mall */}
      <rect x={250} y={110} width={340} height={220} rx={22} fill="var(--color-floor-1)" />
      <text x={420} y={212} textAnchor="middle" fontSize={26} fontWeight={800} fill="#ffffff">Infinity Mall</text>
      <text x={420} y={240} textAnchor="middle" fontSize={15} fill="#ffffff" opacity={0.9}>3 qavat · 30 do'kon</text>

      {/* entrances */}
      <rect x={395} y={322} width={50} height={14} rx={4} fill="var(--color-ink)" />
      <text x={420} y={352} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--color-ink)">Markaziy kirish</text>
      <rect x={242} y={190} width={14} height={46} rx={4} fill="var(--color-ink)" />

      {/* metro */}
      <path d="M90 440 C 90 300, 160 250, 240 214" fill="none" stroke="var(--color-floor-3)" strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" />
      <circle cx={90} cy={300} r={22} fill="var(--color-floor-3)" />
      <text x={90} y={307} textAnchor="middle" fontSize={20} fontWeight={800} fill="#ffffff">M</text>
      <text x={124} y={286} {...label}>Metro · 5 daqiqa</text>

      {/* bus + taxi */}
      <rect x={300} y={346} width={70} height={26} rx={8} fill="var(--color-floor-2)" />
      <text x={335} y={364} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">Avtobus</text>
      <rect x={470} y={346} width={70} height={26} rx={8} fill="var(--color-ink)" />
      <text x={505} y={364} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--color-paper)">Taksi</text>

      {/* parking entrance */}
      <path d="M686 286 H 600" stroke="var(--color-ink)" strokeWidth={4} markerEnd="url(#arrow)" />
      <rect x={700} y={266} width={40} height={40} rx={8} fill="var(--color-ink)" />
      <text x={720} y={294} textAnchor="middle" fontSize={22} fontWeight={800} fill="var(--color-paper)">P</text>
      <text x={612} y={262} textAnchor="end" {...label}>Parkovkaga kirish</text>

      {/* bikes */}
      <text x={210} y={262} textAnchor="end" fontSize={13} fontWeight={700} fill="var(--color-ink)">Velosiped</text>

      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--color-ink)" />
        </marker>
      </defs>
    </svg>
  );
}
