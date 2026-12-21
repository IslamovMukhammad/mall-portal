/**
 * The unit code of a store ("2-05") shown as a small wayfinding plate in its
 * floor's colour — the same sign a shopper would see in the corridor.
 */
const FLOOR_BG: Record<number, string> = {
  1: "bg-floor-1",
  2: "bg-floor-2",
  3: "bg-floor-3",
};

export function FloorPlate({ level, code, size = "md" }: { level: number; code: string; size?: "md" | "lg" }) {
  const sizing = size === "lg" ? "text-lg px-3 py-1.5 rounded-lg" : "text-sm px-2 py-1 rounded-md";
  return (
    <span
      className={`${FLOOR_BG[level] ?? "bg-floor-1"} ${sizing} inline-flex shrink-0 items-center font-display font-bold tabular-nums text-white`}
      aria-label={`${level}-qavat, ${code}-joy`}
    >
      {code}
    </span>
  );
}
