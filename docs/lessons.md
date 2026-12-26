# Lessons

One line per mistake that was corrected or gotcha that was found, plus the rule
that prevents it next time. Newest first.

<!--
- YYYY-MM-DD — <what happened> → Rule: <what we do from now on>
  e.g. 2026-12-20 — Deploy failed because .env was missing on the server → Rule: every new env var goes into .env.example in the same commit.
-->
- 2026-12-26 — Automated review found two half-checks: CSV text was made safe only at its start, and a picture's address was checked only by its beginning (so `stores/mine/../other/x.jpg` passed) → Rule: validate the whole shape of a value against what our own code produces, not a prefix; quote every CSV text cell.
- 2026-12-26 — `date - bigint` does not exist in Postgres (row_number() returns bigint); it would have failed in the live SQL editor in front of the developer → Rule: every migration runs in `npm test` (tests/db, PGlite) before it is handed over.
- 2026-12-21 — Automated security review of the login: the first X-Forwarded-For entry is set by the client (spoofable), and the in-memory limiter cleared all counters past 10 000 keys (resettable by flooding junk emails) → Rule: take the client IP from the platform (`x-real-ip`, else the right-most XFF entry, lib/client-ip.ts); validate input before it becomes a limiter key; evict expired/oldest keys, never clear all.
- 2026-12-21 — The design inspector reported "0 elements move" even after the motion layer was built: this Mac has Reduce Motion on, headless Chrome inherits it, and the site correctly switches motion off → Rule: measure motion with `--force-prefers-no-reduced-motion` (a CHROME_PATH wrapper for the taste inspector), and keep one run with reduced motion to check nothing stays hidden.
- 2026-12-21 — Ran `npx prettier --write` on a file in a repo that has no Prettier config; it rewrapped the file at 80 columns (330 → 594 lines) → Rule: only run the formatters the project already uses (here: ESLint); never introduce a formatter by running it.
- 2026-12-21 — Outlined pill buttons were placed on a patterned dark band; the pattern showed through and the buttons were hard to read (developer spotted it) → Rule: buttons and small text sit on a plain surface; give outlined buttons on dark backgrounds their own translucent fill.
- 2026-12-21 — /parking scrolled sideways on a 360 px phone (436 px): a grid item's default min-width:auto let the wide tariff table push the whole column, even inside overflow-x-auto → Rule: a grid or flex child that holds a scrollable table gets min-w-0; check document.scrollWidth on every new page at 360 px.
- 2026-12-21 — The map popover lived inside the zoomed SVG, so on a phone at 1.6× zoom its close button sat off-screen → Rule: on small screens show the selected item in an HTML card outside the zoomable area; keep in-map cards for wide screens.
- 2026-12-21 — An icon-only menu button on phones had no accessible name (its text was hidden with `hidden sm:inline`) → Rule: every button that can lose its visible text gets an aria-label.
- 2026-12-21 — Lighthouse "light" runs were really dark: headless Chrome follows the macOS dark setting, and a 0-count floor tab at opacity-50 (3.17:1) slipped through → Rule: run Lighthouse with --blink-settings=preferredColorScheme=1 (light) and --force-dark-mode (dark); dim with the muted token, never with opacity on text.
- 2026-12-21 — Vercel build failed: NEXT_PUBLIC_SITE_URL was saved without https:// and `new URL()` threw "Invalid URL"; the developer found it via the GitHub ❌ → Vercel build log → Rule: URL env values always include the protocol; siteUrl() now fails with a message that says how to fix it.
- 2026-12-21 — The Supabase secret key was pasted into NEXT_PUBLIC_SUPABASE_ANON_KEY (new key names "publishable"/"secret" no longer match "anon"/"service_role"); caught before any build → Rule: env names follow the provider's current names (NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY) and publicClient() refuses to start with a secret key.
- 2026-12-21 — decisions.md entries were appended oldest-first, but the format says newest first → Rule: insert new entries right under the header comment, not at the end.
- 2026-12-20 — Treated a voice "mhm" as approval to postpone the bot; it was not → Rule: a bare "mhm"/"ok" to a yes/no scope question is not a decision; repeat the choice and get an explicit answer.
