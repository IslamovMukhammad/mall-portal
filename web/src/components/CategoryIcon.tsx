/**
 * Line icons for the store categories, drawn in the same 24×24, 1.8px-stroke style
 * as the rest of the site's icons. They replace the emoji from the database, which
 * every phone draws differently and which did not match the line icons around them.
 * A category without its own icon gets the tag.
 */
const PATHS: Record<string, string> = {
  "erkaklar-kiyimi": "M9 3h6l-1.2 3 1.7 9L12 19.5 8.5 15l1.7-9zM9 3l3 3 3-3",
  "ayollar-kiyimi": "M9.5 3h5l-.8 4 4.3 13H6l4.3-13zM10.3 7h3.4",
  bolalar: "M12 20.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM7.6 8.7A2.3 2.3 0 1 1 9.8 6M16.4 8.7A2.3 2.3 0 1 0 14.2 6M10 13h.01M14 13h.01M10.5 16c1 .8 2 .8 3 0",
  poyabzal: "M3 17.5v-5l3-1 2.5-4 3.5 2.5c1 .9 2 1.6 3.5 1.8l4 .7a2 2 0 0 1 1.5 2v3zM3 15h18",
  kosmetika: "M9 21h6V11H9zM10 11V6.5L14 3v8M9 15h6",
  aksessuarlar: "M7 9.5 9 5h6l2 4.5-5 7zM7 9.5h10M9 5l3 4.5L15 5",
  sport: "M6.5 7.5v9M17.5 7.5v9M3.5 10v4M20.5 10v4M6.5 12h11",
  elektronika: "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2",
  "uy-rozgor": "M4 11.5 12 4.5l8 7M6 10v10h12V10M10 20v-5h4v5",
  kafe: "M4 9h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V9zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3",
};
const FALLBACK = "M3 12V4h8l10 10-8 8L3 12zM7.5 8.5h.01";

export function categoryPath(slug: string): string {
  return PATHS[slug] ?? FALLBACK;
}

export function CategoryIcon({ slug, size = 20, className }: { slug: string; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d={categoryPath(slug)} />
    </svg>
  );
}
