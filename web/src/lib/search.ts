/**
 * Store search shared by the website and the Telegram bot.
 *
 * Uzbek is written in several ways at once: Cyrillic (Тошкент), the current
 * Latin alphabet with an apostrophe in many forms (o'/oʻ/o‘/o`), and the
 * 2026 reform letters (ō, ğ, ş, ç). People also skip apostrophes when typing.
 * `normalize` turns all of these into one plain Latin form, so a query and a
 * store name can be compared as simple strings.
 */

const CYRILLIC_TO_LATIN: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z",
  и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r",
  с: "s", т: "t", у: "u", ф: "f", х: "x", ц: "ts", ч: "ch", ш: "sh",
  щ: "sh", ъ: "", ы: "i", ь: "", э: "e", ю: "yu", я: "ya",
  // Uzbek-specific Cyrillic letters
  ў: "o", қ: "q", ғ: "g", ҳ: "h",
};

// 2026 Uzbek Latin reform letters → the spelling people type today (apostrophe dropped).
const REFORM_LATIN: Record<string, string> = { ō: "o", ğ: "g", ş: "sh", ç: "ch" };

// Every apostrophe-like character used in Uzbek Latin (oʻ, gʻ, tutuq belgisi).
const APOSTROPHES = /['`ʻʼ‘’´]/g;

export function normalize(input: string): string {
  const lower = input.toLowerCase().normalize("NFC");
  let out = "";
  for (const ch of lower) {
    out += CYRILLIC_TO_LATIN[ch] ?? REFORM_LATIN[ch] ?? ch;
  }
  return out
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // strip accents (é → e)
    .replace(APOSTROPHES, "") // o'yinchoq → oyinchoq
    .replace(/[^a-z0-9]+/g, " ") // punctuation and symbols → space
    .trim()
    .replace(/\s+/g, " ");
}

export type Searchable = {
  name: string;
  /** Extra words that should find this store: category, product types, other spellings ("найк"). */
  keywords: string[];
};

/**
 * Score how well a store matches a normalized query. 0 = no match.
 * Every word of the query must appear somewhere; name matches score higher.
 */
export function scoreMatch(item: Searchable, normalizedQuery: string): number {
  if (!normalizedQuery) return 0;
  const name = normalize(item.name);
  const haystack = `${name} ${item.keywords.map(normalize).join(" ")}`;
  const words = normalizedQuery.split(" ");

  if (!words.every((w) => haystack.includes(w))) return 0;

  if (name === normalizedQuery) return 100;
  if (name.startsWith(normalizedQuery)) return 80;
  if (words.every((w) => name.includes(w))) return 60;
  return 40;
}

/** Filter and sort items by relevance. An empty query returns everything unchanged. */
export function searchItems<T extends Searchable>(items: T[], query: string): T[] {
  const q = normalize(query);
  if (!q) return items;
  return items
    .map((item) => ({ item, score: scoreMatch(item, q) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
    .map((r) => r.item);
}
