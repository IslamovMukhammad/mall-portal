# Lessons

One line per mistake that was corrected or gotcha that was found, plus the rule
that prevents it next time. Newest first.

<!--
- YYYY-MM-DD — <what happened> → Rule: <what we do from now on>
  e.g. 2026-12-20 — Deploy failed because .env was missing on the server → Rule: every new env var goes into .env.example in the same commit.
-->
- 2026-12-21 — Lighthouse "light" runs were really dark: headless Chrome follows the macOS dark setting, and a 0-count floor tab at opacity-50 (3.17:1) slipped through → Rule: run Lighthouse with --blink-settings=preferredColorScheme=1 (light) and --force-dark-mode (dark); dim with the muted token, never with opacity on text.
- 2026-12-21 — Vercel build failed: NEXT_PUBLIC_SITE_URL was saved without https:// and `new URL()` threw "Invalid URL"; the developer found it via the GitHub ❌ → Vercel build log → Rule: URL env values always include the protocol; siteUrl() now fails with a message that says how to fix it.
- 2026-12-21 — The Supabase secret key was pasted into NEXT_PUBLIC_SUPABASE_ANON_KEY (new key names "publishable"/"secret" no longer match "anon"/"service_role"); caught before any build → Rule: env names follow the provider's current names (NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY) and publicClient() refuses to start with a secret key.
- 2026-12-21 — decisions.md entries were appended oldest-first, but the format says newest first → Rule: insert new entries right under the header comment, not at the end.
- 2026-12-20 — Treated a voice "mhm" as approval to postpone the bot; it was not → Rule: a bare "mhm"/"ok" to a yes/no scope question is not a decision; repeat the choice and get an explicit answer.
