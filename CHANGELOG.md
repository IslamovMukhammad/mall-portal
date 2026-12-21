# Changelog

Notable changes to this project. Newest first. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versions: [SemVer](https://semver.org/).

<!--
Every release (end of a stage) gets one entry. The version in parentheses equals the VERSION file.

## YYYY-MM-DD — Short description (X.Y.Z)
Source: <who asked>, <date> (<their words or the reason>)

### Added
- One item per bullet; the first line stands alone.
### Changed
### Fixed
### Removed

Then: git tag -a vX.Y.Z -m "Short description" && git push --tags
-->

## 2026-12-21 — Telegram bot (0.5.0)
Source: Stage 5 of docs/STAGES.md (TZ: "Telegram bot — sayt bilan bir bazaga ulangan")

### Added
- Telegram bot @infinity_mall_app on the same database as the website: menu for finding a store, promotions, categories, floor map, address and hours, contact.
- Typing any word searches stores exactly like the website (Latin and Cyrillic, "норд" finds Nord Sport); one match opens the store card, several show a list.
- Store cards have "Xaritada ko'rish" and "Saytda ochish" buttons; `t.me/infinity_mall_app?start=store_<slug>` opens a store directly.
- The bot reads the database without a cache, so changes show up at once.
- Bot searches and store views appear in analytics with source "bot"; no Telegram user id is stored.
- Setup guide for the bot, Upstash and Vercel in docs/DEPLOY.md.

### Changed
- Requests to the bot's webhook without the right secret are refused (401) before any call to Telegram.

## 2026-12-21 — Dark theme and a clearer floor map (0.4.0)
Source: developer's proposal, 2026-12-21 (docs/brainstorm/03: "temный tema... xaritani tushunadigan va ajrata oladigan qilib")

### Added
- Dark theme: follows the device by default; a switch in the header cycles Auto / Light / Dark and remembers the choice. No white flash on load.
- Floor map shows each store's category icon, the same icons as the category chips.
- Highlight a category on the map: matching stores light up on every floor, the floor buttons show how many each floor has, and the link can be shared (`/map?toifa=poyabzal`).
- When a store or category is chosen, the rest of the floor fades back; the chosen store pulses.
- Drawn pictograms for lifts, escalators, toilets and entrances, with a legend under the map.
- Upper floors show the way out ("Chiqish 1-qavatda").

### Changed
- Corridors and shops have different colours; long store names wrap onto two lines instead of being cut.
- On phones the header uses two rows and the map slides to the first matching store.

### Fixed
- Floor buttons with no matching stores were too faint to read (contrast 3.2 → 4.5+).

## 2026-12-21 — Home page and promotions (0.3.0)
Source: Stage 3 of docs/STAGES.md (TZ: "Bosh sahifa", "Aksiyalar", "muddati o'tgan aksiya faol bo'lmaydi")

### Added
- Home page: search, categories, a floor directory board (one coloured band per floor), current promotions, opening hours, address and phone.
- Promotions page `/promotions` and a page for each promotion with its store, dates, conditions and "Xaritada ko'rish".
- Only running promotions are shown; ended and not-yet-started ones disappear on their own (database rule + tested app rule).
- Dates in Uzbek, in Tashkent time ("31-dekabrgacha").
- "Aksiyalar" in the main menu; the map opens on a floor from the home page (`/map?qavat=2`).
- Link previews for Telegram and social apps (Open Graph image), `sitemap.xml` and `robots.txt`.
- `promo_view` event; `map_open` is also logged when the map opens from a link.

### Fixed
- Pages no longer jump while results load (layout shift 0.32 → 0 on `/stores`).
- The mobile header and section headings no longer wrap at 360 px.

## 2026-12-21 — Interactive floor map (0.2.0)
Source: Stage 2 of docs/STAGES.md (TZ: "Interaktiv xarita", "noto'g'ri do'konni ko'rsatmaslik")

### Added
- Floor map `/map` for all 3 floors: store zones, lifts, escalators, toilets and entrances.
- "Xaritada ko'rish" on every store page opens the map on the right floor with the store highlighted (`/map?store=slug`).
- Tap a zone or pick a store from the floor's list to highlight it; the link is shareable.
- Zoom and pan with buttons, mouse or fingers; on phones the map slides to the chosen store.
- Map zones work with the keyboard and screen readers.
- `map_open` analytics event.
- "Xarita" in the main menu.

### Fixed
- A `NEXT_PUBLIC_SITE_URL` without `https://` now stops the build with a message that explains the fix, instead of "Invalid URL".

## 2026-12-21 — Store directory and store pages live (0.1.0)
Source: Stage 1 of docs/STAGES.md (TZ: "Do'konlar katalogi", "Do'kon kartochkasi", "Analitika")

### Added
- Live website at https://mall-portal-two.vercel.app with Infinity Mall demo data (3 floors, 30 invented stores).
- Store directory `/stores`: search by name, product or category; floor, category and "has a promotion" filters.
- Search understands Uzbek Latin with any apostrophe form, Cyrillic and the 2026 Latin reform letters ("норд" finds Nord Sport).
- Store page `/stores/[slug]`: what the store sells, floor and unit, hours, call button, similar stores.
- Anonymous analytics events (search, search with no results, store view, contact click) stored in Postgres.
- `GET /api/health` returns the running version.
- Database schema with Row Level Security on every table; expired and future promotions are hidden by the database itself.

### Changed
- Supabase env variables renamed to `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_SECRET_KEY`; the app refuses to start if a secret key is put in the public one.
