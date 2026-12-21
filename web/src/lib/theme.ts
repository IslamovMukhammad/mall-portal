/** Theme choice shared by the inline boot script and the toggle. */
export type ThemeChoice = "auto" | "light" | "dark";
export const THEME_KEY = "theme";
export const THEME_ORDER: ThemeChoice[] = ["auto", "light", "dark"];

export function nextChoice(current: ThemeChoice): ThemeChoice {
  return THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length];
}

/** Which theme to paint for a choice, given whether the device prefers dark. */
export function resolveTheme(choice: ThemeChoice, systemPrefersDark: boolean): "light" | "dark" {
  return choice === "auto" ? (systemPrefersDark ? "dark" : "light") : choice;
}

/**
 * Runs in <head> before the first paint, so the page never flashes white in dark mode.
 * Kept tiny and dependency-free; it mirrors resolveTheme().
 */
export const THEME_BOOT_SCRIPT = `(function(){try{var c=localStorage.getItem("${THEME_KEY}");var d=c==="dark"||(c!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light"}catch(e){}})();`;
