import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Read the real tokens from globals.css, so the test can never drift from the design.
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");

function block(selector: string): Record<string, string> {
  const start = css.indexOf(selector);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  return Object.fromEntries([...body.matchAll(/--color-([a-z0-9-]+):\s*(#[0-9a-f]{6})/gi)].map(([, k, v]) => [k, v]));
}
const light = block("@theme");
const dark = { ...light, ...block(':root[data-theme="dark"]') };

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [text, background, minimum ratio]. 4.5 = WCAG AA for normal text, 3 = large text and UI parts.
const PAIRS: [string, string, number][] = [
  ["ink", "paper", 4.5],
  ["ink", "mist", 4.5],
  ["muted", "paper", 4.5],
  ["muted", "mist", 4.5],
  ["on-ink", "ink", 4.5],
  ["promo", "paper", 4.5],
  ["white", "floor-1", 4.5],
  ["white", "floor-2", 4.5],
  ["white", "floor-3", 4.5],
  ["floor-1", "paper", 3],
  ["floor-2", "paper", 3],
  ["floor-3", "paper", 3],
];

describe.each([
  ["light", light],
  ["dark", dark],
])("%s theme contrast (WCAG AA)", (_name, palette) => {
  const colour = (k: string) => (k === "white" ? "#ffffff" : palette[k]);
  it.each(PAIRS)("%s on %s ≥ %s", (fg, bg, min) => {
    expect(colour(fg), `missing token ${fg}`).toBeDefined();
    expect(contrast(colour(fg), colour(bg))).toBeGreaterThanOrEqual(min);
  });
});
