# Decisions

Every decision someone could question later: a library, database, architecture,
hosting, data format, or an approach tried and rejected. Newest first.
Never edit an old entry: add a new one that supersedes it and say so.

<!--
## YYYY-MM-DD — <the decision, one line>
Why: <the reason, with the number or evidence that settled it>
Rejected: <alternatives and why not>
Revisit when: <the condition that would change it>
-->

## 2026-12-26 — A deploy builds only if lint and tests pass
Why: a push to main goes live by itself, and nothing stopped a broken one. The Vercel build command now runs `npm run check` first (lint and 181 tests, about 10 seconds) with an empty environment, so tests can never touch the live database or Redis.
Rejected: GitHub Actions alone (Vercel does not wait for it); Playwright in the build (needs Chrome and a running stand, stays a manual step before a push).
Revisit when: more than one person pushes: add a pull-request check.

## 2026-12-26 — Stages 8, 9 and 10 ship as one release, 0.10.0
Why: one SQL file serves them, they touch the same roles, menu, dashboard and change log, and the developer runs the setup once. Splitting afterwards would have produced versions that never ran on their own.
Rejected: 0.8.0 and 0.9.0 tags on commits that do not build by themselves.
Revisit when: never; next stages get their own versions again.

## 2026-12-26 — The Wi-Fi simulation is a pure function of time, nothing is stored
Why: there is no real network (OPEN_QUESTIONS #15). Computing people online and outages from the time and the access point's name gives the same picture for the same moment, needs no table or cron job, and can be tested. The page reads a `WifiProvider`, so a real controller replaces one file.
Rejected: a table filled by a cron job with random samples (untestable, and fake data next to real data).
Revisit when: the mall names its controller.

## 2026-12-26 — Only the mall decides whether issued coupon codes work (`codes_valid`)
Why: the first fix let codes work while a coupon was "waiting for approval". A tenant could then revive a coupon the mall had stopped, or raise the discount before anyone approved it. The commit security review found it. The state is now its own column, set by a database trigger, and a tenant cannot change the terms of a coupon that has issued codes.
Rejected: a check only in the server action (a code issued between the check and the save would slip through); a separate table of proposed edits (more than this project needs).
Revisit when: tenants need to propose changes to a running coupon.

## 2026-12-26 — A tenant sees its own tier and contract end date (ASSUMPTION)
Why: a tenant plans its promotions by its tier's limit and should not be surprised by the end of its contract. It sees only its own row; contacts and other tenants stay hidden. The second independent review asked whether this was intended.
Rejected: hiding it, which would only turn into phone calls to the mall.
Revisit when: the mall says contract terms may not be shown in the panel.

## 2026-12-26 — A coupon's holder is tied to its own secret, and a nightly job deletes
Why: the independent review showed that a hash keyed with the bot token breaks when the token is revoked, and that "deleted after 12 months" was true only if someone asked for a coupon. COUPON_HOLDER_SECRET is separate and stable; Vercel Cron calls /api/cron/daily every night.
Rejected: pg_cron (another extension to enable by hand); deleting only when a coupon is issued.
Revisit when: the lawyer answers OPEN_QUESTIONS #20, or Vercel retires Cron Jobs (its docs already call them legacy and point to Schedules, checked 2026-12-26).

## 2026-12-26 — What a tenant writes is public only after approval
Why: OPEN_QUESTIONS #9 assumes the mall approves content. The rule is also a database constraint (a row cannot be both published and waiting), so a coding mistake cannot publish it.
Rejected: publishing at once with checks later (a wrong discount is a promise to shoppers).
Revisit when: the stakeholder answers #9.

## 2026-12-26 — A save is refused if the record changed after the form was opened
Why: found by the independent review: an old tab could undo a colleague's edit and even delete the picture in use. Each form carries `updated_at` and the update applies only while it is the same (optimistic locking).
Rejected: locking a record while someone edits it (people leave tabs open for days); last save wins.
Revisit when: conflicts become frequent: then show both versions side by side.

## 2026-12-26 — Deleting a store is for the superadmin only
Why: it also erases the contract and sales history. Staff mark a store "Ko'chib ketgan" instead: it leaves the site, frees the unit and keeps its history.
Rejected: soft delete for everything (more states to explain, no gain over "vacant").
Revisit when: an accountant asks for a retention period.

## 2026-12-26 — Scope stays whole; what is not finished by the evening is decided then
Why: the developer's choice (2026-12-26). Stages 8 → 9 → 10 are built in order, each releasable on its own, so stopping at any point leaves a working product.
Rejected: moving stages 9 and 10 to "later" now (recommended by the assistant, declined).
Revisit when: this evening, with what is done on the table.

## 2026-12-26 — The change log is written by a database trigger, not by the app
Why: the row is logged in the same transaction as the change, with old and new values, so no code path can forget it. The server passes the admin's id in an `x-admin-id` request header that the trigger reads.
Rejected: a second insert from each server action (not atomic, easy to forget); an `updated_by` column (publicly readable on stores, and useless for deletes).
Revisit when: something other than the server gets write access: then the header must not be trusted.

## 2026-12-26 — Reports are counted in SQL (analytics_report)
Why: the Supabase API returns at most 1000 rows per request, so counting in the app would be wrong without an error. One function returns the whole report; tests count 2500 events.
Rejected: paging through events in the app (slow); a paid analytics product (the brief asks for one database).
Revisit when: events pass about a million rows: add a daily summary table.

## 2026-12-26 — Coupon rules live in Postgres functions that lock the row
Why: "one per person", "no more than N" and "used once" must hold when two people press at the same moment; checking first and writing later in the app cannot promise that. Holders are stored as a keyed hash of the Telegram id and forgotten after 12 months.
Rejected: checks in the bot code; storing the Telegram id.
Revisit when: the lawyer answers OPEN_QUESTIONS #20.

## 2026-12-26 — SQL is tested on PGlite (Postgres inside Node)
Why: no Docker on this Mac, and the only real database is the live one. The same migration files run in about a second in `npm test`; the first run already caught a type error.
Rejected: trying migrations on the live project; mocking the database (would not test the SQL at all).
Revisit when: the team has a separate staging Supabase project.

## 2026-12-26 — Excel files are written with write-excel-file
Why: write-only, so it never parses untrusted files; MIT, updated this month, 0 known vulnerabilities (npm audit, 2026-12-26).
Rejected: `xlsx` from npm (known vulnerabilities in the npm build); `exceljs` (nine dependencies, no release for a long time); CSV only (the developer asked for real Excel).
Revisit when: the package stops being maintained.

## 2026-12-21 — Admin roles are checked in server code; the admin tables stay closed by RLS
Why: one pure function `can(admin, action, target)` decides every page and action, with a test for each role (tests/admin-roles.test.ts); the `admins` row is read fresh on each request, so removing a role works at once. Writes go through the server with the secret key after that check, as ARCHITECTURE §5 planned.
Rejected: RLS policies per role (stronger at the database, but harder to test and to explain for 4 roles in this stage); caching the admin with `use cache: private` (a removed admin would keep access for up to 5 minutes).
Revisit when: tenants get direct database access (e.g. a tenant mobile app), then RLS per store becomes necessary.

## 2026-12-21 — Admin login: email + password, no public sign-up, limited tries
Why: the developer chose it (2026-12-21); 5 tries a minute per IP and 10 per 15 minutes per email, one message for every failure so the form does not reveal accounts. Accounts are created by a superadmin in Supabase.
Rejected: magic link (needs email delivery set up; must not log in just by opening the link).
Revisit when: real staff use it: add 2FA (Supabase MFA) for superadmins.

## 2026-12-21 — Rate limit falls back to memory when Redis does not answer
Why: it used to "fail open" (allow everything) on a Redis error; for the login form that would remove the protection exactly when Redis is down.
Rejected: failing closed (a Redis outage would lock every admin out).
Revisit when: never for login; the per-instance memory counter is weaker but never zero.

## 2026-12-21 — Take tcmall.uz's page structure, keep Infinity Mall's own look
Why: the developer showed that 0.6.0 read like a list (chips, quick links, a 1024 px column) next to TCM's sectioned pages (1672 px wide, big section cards, a dark band of store cards, a grouped category list). Structure is what made it read clearly; TCM's copper, cream and serif are its brand.
Rejected: copying TCM's style (another brand's identity; bad for a portfolio piece); keeping chips with wrapping (still 11 buttons above every list).
Revisit when: the stakeholder supplies a real brand book.

## 2026-12-21 — Category groups live in code, not in the database
Why: 10 categories map to 4 groups that change rarely; a constant with a test ("every seeded category is in exactly one group", unknown ones go to "Boshqa") is enough for the demo and needs no migration.
Rejected: a `category_groups` table now (migration and admin UI before anyone needs to edit groups).
Revisit when: the admin panel (0.8.0) needs staff to edit groups.

## 2026-12-21 — The infinity pattern only on large dark bands, never behind buttons or small text
Why: the developer found the floor and "Aksiya bor" buttons hard to read on the patterned toolbar; outlined buttons had no fill of their own. A plain gradient (`band-solid`) plus a translucent fill on each button fixed it without blur.
Rejected: backdrop blur under each button (costs paint time and still mixes with the pattern); removing the pattern everywhere (the featured-stores band loses its identity).
Revisit when: never, unless the band design changes.

## 2026-12-21 — On phones the selected store is shown in a card under the map, not in a popover on it
Why: at 360 px the map is zoomed to 1.6× on select, and a 290-unit SVG popover ran past the right edge with its close button off-screen; the card under the map already existed and reads at full width.
Rejected: zooming out to fit store + popover (the store becomes too small to tap); a bottom sheet (more code and focus handling for the same information).
Revisit when: user testing shows people miss the card under the map.

## 2026-12-21 — Visitor pages release 0.6.0 (about, parking, how to get here, contacts, careers, leasing, new header/footer, map popover); admin moves to 0.7.0, tenants/coupons to 0.8.0, Wi-Fi to 0.9.0
Why: developer's request after comparing with Tashkent City Mall (docs/research/tcmall-teardown-2026-12-21.md): the site looked too simple next to real malls. Visitor-facing gaps (parking, directions, about, contacts) are cheaper and more visible than admin work, and the bot's links already lead here.
Rejected: copying TCM's look (cream, copper, serif) — we keep our own wayfinding identity and take only the solutions.
Revisit when: the 2026-12-25 checkpoint.

## 2026-12-21 — Infinity Mall facts are computed from the floor-plan geometry (1 map unit = 0.1 m); parking is 2 underground levels with 600 spaces to match the generated image
Why: one source of truth — unit areas, leasable area and floor area come from web/src/lib/floorplan.ts, so the about page, leasing page and map cannot disagree; a test checks it. Images were checked against the facts (docs/brainstorm/05 §3): the parking image shows two levels, so the facts say two levels; a kids' zone is added on floor 3 because an image shows one.
Rejected: hand-typed numbers (drift); regenerating images to fit invented numbers.
Revisit when: real floor plans arrive.

## 2026-12-21 — "How to get here" uses a schematic map, not a real location
Why: Infinity Mall is invented; pinning a real Tashkent address would show someone else's building. The developer did not object to this recommended option (docs/brainstorm/05 §5). A real map link appears once settings.map_url is filled.
Rejected: a Yandex/Google map embed on a made-up spot.
Revisit when: the mall has a real address.

## 2026-12-21 — Generated images are shown without an "AI-generated" label (developer override)
Why: developer's decision — the whole site is a demo (invented mall, stores and contacts are already labelled as demo in the footer and README), so a per-image label adds nothing and hurts the look. Images contain no real brands, logos or text.
Rejected: a caption under every image (the AI's original proposal).
Revisit when: the site is used for a real mall — real photos replace the generated ones.

## 2026-12-21 — Two Telegram bots (prod on the webhook, dev on local polling); webhook secret checked before grammY
Why: Telegram delivers a bot's updates either to a webhook or to polling, not both, so testing on a laptop would break the live bot. The secret header is compared in constant time before grammY runs, because grammY calls Telegram's getMe before its own secret check — measured: unauthenticated requests caused an outbound call and a 500 with a bad token; now they get 401 with no call.
Rejected: one bot for both (local tests break production); relying only on grammY's secret check.
Revisit when: a staging environment exists — then a third (staging) bot.

## 2026-12-21 — Dark theme via a data-theme attribute set by an inline boot script, choice kept in localStorage
Why: the theme must be known before the first paint (no white flash) without reading cookies on the server — reading cookies would make every page dynamic and lose the prerendered store pages (Cache Components). All colours already come from 7 tokens, so the dark theme is one CSS block of token values; every text pair is contrast-tested in both themes (tests/theme.test.ts, 24 cases).
Rejected: a cookie read in the root layout (dynamic rendering everywhere); a theme library such as next-themes (one more dependency for ~30 lines); following only prefers-color-scheme without a switch (no user choice).
Revisit when: user accounts exist — then the choice can be stored on the account.

## 2026-12-21 — No planned cuts: the full ~8-day scope stays, deadline 2026-12-27, checkpoint when 1–2 days are left (supersedes the "cut in this order" part of "Scope grows")
Why: developer's decision — everything must work fully, smoothly and at a professional level; progress will decide, not a cut list made in advance.
Rejected: a fixed cut order now (developer wants to see the real pace first).
Revisit when: 2026-12-25, or as soon as 2 days remain — developer and AI review what is done, what is left and what quality bar each part meets.

## 2026-12-21 — Scope grows: full UI refresh, tenants and tiers, coupons via the bot, sales demo, Wi-Fi/network monitor and captive-portal demo, all before 2026-12-27
Why: developer's decision after the admin-panel brainstorm (docs/brainstorm/04). The TZ already asks for roles, analytics, KPIs and separate footfall measurement; Wi-Fi is that measurement. Real Wi-Fi controllers, SMS and POS are not available, so those parts use simulated data, clearly labelled on screen, behind an adapter that a real API can replace. The estimate is ~8 days of work for 6 days; stages 1–3 finished two days early.
Rejected: keeping the original MVP (developer wants a stronger admin); building real integrations now (no hardware, no SMS provider, legal review needed).
Revisit when: any stage runs more than half a day late — cut in this order: captive-portal demo, sales demo, 2FA, Wi-Fi monitor details. Site, bot, admin core and ship are not cut.

## 2026-12-21 — Unknown store and promotion URLs return a "soft 404" (not-found page + noindex, HTTP 200)
Why: with Cache Components the prerendered shell is sent first, so a not-found check inside the page cannot change the status; `instant = false` does not help either (Next 16 docs, file-conventions/loading.md "Status codes"). Next adds `<meta name="robots" content="noindex">`, so search engines skip these URLs. Tried and measured on a local production build: still 200.
Rejected: checking every slug in Proxy (one database call per request, before every page); turning off Cache Components (loses prerendered store pages and instant navigation).
Revisit when: analytics or an SEO audit needs real 404 codes — then keep a small cached slug list and check it in Proxy.

## 2026-12-21 — Floor plans are stored as data (unit code → rectangle) and drawn as SVG by React (supersedes the "one SVG file per floor" part of "Floor map: hand-drawn inline SVG")
Why: each zone becomes a real focusable button with an aria-label (keyboard and screen-reader access), and a test can prove that all 30 seeded stores have a zone on their own floor and that zones do not overlap (tests/floorplan.test.ts, 4 cases). Static SVG files would need parsing for both.
Rejected: SVG files in public/maps/ injected with dangerouslySetInnerHTML (no React handlers, harder to test); an <img> SVG (not interactive).
Revisit when: real DWG/PDF plans arrive — convert them to the same unit-code → polygon data (rectangles become polygons).

## 2026-12-21 — Store search runs in TypeScript over a cached store list, not with pg_trgm (supersedes the pg_trgm part of "Database, auth and file storage: Supabase")
Why: the mall has 30 demo stores (a real one has a few hundred). Filtering a cached list in memory takes well under a millisecond, and one normalize() function in web/src/lib/search.ts gives the website and the bot exactly the same results — tested in tests/search.test.ts (12 cases: apostrophe forms, Cyrillic, 2026 reform letters). Cross-script brand names ("найк" for Nike) are handled by a stores.aliases column.
Rejected: pg_trgm in Postgres (the same normalisation would have to be written twice, in SQL and in TS); Supabase full-text search (no Uzbek dictionary).
Revisit when: there are more than ~5,000 searchable items, or product search arrives — then move search into Postgres (pg_trgm on a normalised column).

## 2026-12-21 — Tests: Vitest for logic, Playwright for one end-to-end smoke path
Why: the risky logic is pure functions (search normalisation, active-promo filter, report aggregation, bot handlers) — fast unit tests protect them. One Playwright path (search → store → map) checks the whole site before release.
Rejected: full E2E coverage (no time in 7 days); no tests (AGENTS.md requires tests for important logic).
Revisit when: a bug escapes to production — add a test for it first.

## 2026-12-21 — Repository layout: the app lives in web/, docs stay at the root
Why: the template's docs, ai-log and scripts stay untouched; Vercel builds only web/ (Root Directory = web).
Rejected: Next.js at the repo root (mixes app config with mentor files; Next's app/ folder would clash with the template's names).
Revisit when: a second app (e.g. a Mini App or a separate bot worker) appears — then consider a monorepo tool.

## 2026-12-21 — Floor map: hand-drawn inline SVG, one file per floor, store zone id = stores.unit_code
Why: Infinity Mall is invented, so 2GIS/Yandex indoor plans do not exist for it; vendors (Mappedin, MapsPeople, Pointr) are paid or need hardware; inline SVG needs no library, renders on the server and is highlighted with CSS. MEGA Kazakhstan uses the same approach (RESEARCH.md §2.1).
Rejected: Mapplic (paid), Leaflet CRS.Simple (overkill for 3 floors), PNG + image map (blurry, poor on mobile — Keruen), vendor SDKs.
Revisit when: real DWG plans or A-to-B routing are needed — move the data to GeoJSON/IMDF or a vendor.

## 2026-12-21 — Telegram bot: grammY with a webhook route in the same app
Why: grammY is maintained (1.48.0, 2026-11-22) and has a Next.js webhook adapter; a webhook needs no always-on server. Requests without the correct X-Telegram-Bot-Api-Secret-Token are rejected.
Rejected: Telegraf (last release 2024-02-29), aiogram/python-telegram-bot (second language), long polling in production (needs an always-on process).
Revisit when: a Telegram Mini App is added (Stage 2 of the TZ) — then validate initData on the server.

## 2026-12-21 — Hosting: Vercel Hobby for the demo
Why: zero-config for Next.js, preview deploys per branch, 300 s functions are enough for the bot webhook; rollback = promote a previous deployment.
Rejected: Cloudflare Workers (10 ms CPU on free, Next.js through an adapter), Render/Railway free (services sleep, the bot's first reply would wait ~1 min).
Revisit when: the portal is used commercially — Vercel Hobby is non-commercial only; the client needs Vercel Pro ($20/mo) or another host (OPEN_QUESTIONS #14).

## 2026-12-21 — Database, auth and file storage: Supabase (Postgres)
Why: one Postgres for site + bot (TZ requirement), built-in auth for the admin login, storage for photos, pg_trgm for search, SQL date_trunc for day/week/month reports. Free tier: 500 MB DB, 1 GB storage (supabase.com/pricing, 2026-12-20).
Rejected: Neon (no auth/storage), Turso/SQLite (no pg_trgm), Firebase (NoSQL makes reports and search hard; functions need a paid plan), PocketBase (pre-1.0, needs an always-on server).
Revisit when: the free project pauses (7 idle days) during review — add a daily ping; for a real client, Supabase Pro ($25/mo).

## 2026-12-21 — Stack: one Next.js 16 app (TypeScript, Tailwind) holds the site, admin panel and bot webhook
Why: one language, one deploy and one codebase for 5 build days; the bot and the site share types and the search function. Next.js renders on the server (SEO) and is what the strongest local competitor (Tashkent City Mall) and big mall groups (Westfield, Mall of the Emirates, ICONSIAM) use (RESEARCH.md §1, §3).
Rejected: Astro + separate API (more wiring); Python aiogram + FastAPI + Astro (second language and second deploy); Payload/Directus CMS (too heavy to learn in 5 days; Directus licence limits).
Revisit when: the bot needs long jobs (mass broadcasts) that do not fit a 10 s webhook — then move the bot to its own worker.

## 2026-12-20 — Analytics is in the MVP, built incrementally
Why: developer's instruction ("analytics too, done properly"). The TZ acceptance criterion is a day/week/month report of searches, store-card views, phone/Telegram clicks and promotion views. Logging each event while its module is built (Dec 21–24) costs little; the report page ships with the admin panel on Dec 25.
Rejected: a third-party analytics script only (cannot join events to store IDs or feed the admin report); building analytics last as a separate stage (no events would exist to test the report).
Revisit when: build is more than a day behind — then the report shows totals only, without the week/month breakdown.

## 2026-12-20 — Telegram bot is in the MVP; phases 1–3 finish on day 1 (supersedes "MVP is the public website only")
Why: developer's override — the bot must ship within the week (deadline 2026-12-27 unchanged), and brainstorm, research and planning all close today (2026-12-20) to free build days. The TZ requires the bot to share one database with the site, so a real backend + database replaces the JSON-files idea.
Rejected: postponing the bot to a later stage (developer said no); spending 3 days on phases 1–3 (developer wants them in 1).
Revisit when: build falls more than one day behind the plan in docs/brainstorm/02-ovozli-suhbat.md — then cut the admin panel first, not the site or the bot.

## 2026-12-20 — Hard deadline 2026-12-27; MVP is the public website only
Why: developer's instruction — submission is due on 2026-12-27, 7 days from today. The client's TZ sizes the full scope at 8–13 weeks for a team, so only the visitor-facing site fits: home, store catalog with search, interactive floor map, store card, promotions.
Rejected: all 8 TZ modules in one week (bot, admin roles + 2FA, analytics would all end half-done); 1–2 weeks (developer moved the deadline).
Revisit when: the site MVP is deployed before 2026-12-26 — then add, in order, Russian language, a simple admin panel, the Telegram bot.

## 2026-12-20 — Primary persona: the visitor planning a trip from home
Why: developer's call — a visitor already inside the mall can find a store by walking around; the site's main value is planning before the visit (which floor, which stores, current promotions).
Rejected: in-mall visitor first (QR wayfinding, "you are here") — it is Stage 2 in the client's TZ and needs real floor plans.
Revisit when: the client confirms QR wayfinding as an MVP priority, or analytics show most traffic comes from QR codes inside the mall.
