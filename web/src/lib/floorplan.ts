/**
 * Floor plans of Infinity Mall (demo) as data. The map component draws SVG
 * from this, so every store zone can be a real, focusable button and tests
 * can check that each store in the database has a zone on its floor.
 *
 * Coordinates are in a 1000 × 600 viewBox. All three floors share the same
 * footprint (they are stacked): 5 units along the top wall, 5 along the
 * bottom wall, an atrium with escalators in the middle, lifts on the west
 * side and toilets on the east side.
 *
 * When real DWG/PDF plans arrive, convert them into this same shape
 * (unit code → polygon) and the rest of the app keeps working.
 */

export type Rect = { x: number; y: number; w: number; h: number };
export type Unit = Rect & { code: string };
export type AmenityKind = "lift" | "escalator" | "wc" | "entrance" | "info" | "atm" | "baby" | "prayer" | "kids" | "food";
export type Amenity = Rect & { kind: AmenityKind; label: string };
export type FloorPlan = { level: number; units: Unit[]; amenities: Amenity[] };

export const VIEWBOX = { width: 1000, height: 600 } as const;
export const OUTLINE: Rect = { x: 10, y: 10, w: 980, h: 580 };
export const ATRIUM: Rect = { x: 360, y: 245, w: 280, h: 110 };

// Unequal widths on purpose: real malls have anchor stores and small kiosks.
const TOP_WIDTHS = [190, 170, 210, 170, 160];
const BOTTOM_WIDTHS = [160, 190, 170, 210, 170];
const UNIT_GAP = 8;
const ROW_START_X = 30;
const TOP_Y = 30;
const BOTTOM_Y = 410;
const UNIT_H = 160;

function row(level: number, firstNumber: number, widths: number[], y: number, reverse: boolean): Unit[] {
  const units: Unit[] = [];
  let x = ROW_START_X;
  widths.forEach((w, i) => {
    const n = reverse ? firstNumber + widths.length - 1 - i : firstNumber + i;
    units.push({ code: `${level}-${String(n).padStart(2, "0")}`, x, y, w, h: UNIT_H });
    x += w + UNIT_GAP;
  });
  return units;
}

function floor(level: number): FloorPlan {
  // Units are numbered clockwise: 01–05 along the top (west → east), 06–10 along the bottom (east → west).
  const units = [...row(level, 1, TOP_WIDTHS, TOP_Y, false), ...row(level, 6, BOTTOM_WIDTHS, BOTTOM_Y, true)];
  const amenities: Amenity[] = [
    { kind: "lift", label: "Lift", x: 30, y: 255, w: 70, h: 90 },
    { kind: "wc", label: "Hojatxona", x: 900, y: 255, w: 70, h: 90 },
    { kind: "escalator", label: "Eskalator", x: 385, y: 272, w: 100, h: 76 },
    { kind: "escalator", label: "Eskalator", x: 515, y: 272, w: 100, h: 76 },
  ];
  // Small services sit in the corridor; "kids" and "food" are open areas drawn as zones.
  if (level === 1) {
    amenities.push(
      { kind: "entrance", label: "Kirish", x: 10, y: 200, w: 14, h: 45 },
      { kind: "entrance", label: "Kirish", x: 976, y: 355, w: 14, h: 45 },
      { kind: "info", label: "Info", x: 150, y: 262, w: 80, h: 76 },
      { kind: "atm", label: "Bankomat", x: 770, y: 262, w: 80, h: 76 },
    );
  }
  if (level === 2) {
    amenities.push({ kind: "baby", label: "Ona va bola", x: 770, y: 262, w: 90, h: 76 });
  }
  if (level === 3) {
    amenities.push(
      { kind: "kids", label: "Bolalar zonasi", x: 120, y: 250, w: 225, h: 100 },
      { kind: "food", label: "Foodcourt", x: 655, y: 250, w: 155, h: 100 },
      { kind: "prayer", label: "Namozxona", x: 820, y: 262, w: 70, h: 76 },
    );
  }
  return { level, units, amenities };
}

export const FLOOR_PLANS: FloorPlan[] = [floor(1), floor(2), floor(3)];

export function planForLevel(level: number): FloorPlan | undefined {
  return FLOOR_PLANS.find((f) => f.level === level);
}

export function findUnit(code: string): { plan: FloorPlan; unit: Unit } | undefined {
  for (const plan of FLOOR_PLANS) {
    const unit = plan.units.find((u) => u.code === code);
    if (unit) return { plan, unit };
  }
  return undefined;
}
