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

## 2026-12-26 — Visible search text (1.1.1)
Source: found on 2026-12-26 while filming the demo video.

### Fixed
- Text typed into the search field on the stores page was white on white in the light theme, so it could not be seen. The search itself worked. It had been so since 0.7.0.

## 2026-12-26 — Store photos and demo content that lasts (1.1.0)
Source: an audit against the client's brief on 2026-12-26: it asks for store photos and a Telegram contact, and the demo had none. Run web/supabase/run-once/0005.sql once (docs/DEPLOY.md).

### Added
- A photo for each of the 30 stores, on the store page, the store cards and the offers. The accent wall in the photo has the colour of the store's floor.
- A "Write in Telegram" button on store pages (the mall's own bot in the demo).
- Four more offers, and demo coupons that run for half a year, so the pages do not empty in January.
- A design page with the idea, colours, rules and screens (docs/design).

### Changed
- An offer without its own banner shows the store's photo; an offer of the whole mall shows the atrium.
- A new version goes live only if lint and tests pass.

## 2026-12-26 — First complete release (1.0.0)
Source: developer, 2026-12-26 ("Ishladi, 1.0.0 ga"), after signing in to the live admin panel and using a live coupon from the bot to the cash desk.

### Added
- A guide to deploy the project from scratch, a checklist for after each deploy, and steps to roll back (docs/DEPLOY.md).
- A browser test of the shopper's main path: search in Cyrillic, open the store, see it on the map.

### Changed
- README shows the site as it is now: new screenshots of the home page, store page, dark map, parking, directions and coupons.

## 2026-12-26 — Admin panel, tenants, coupons and Wi-Fi monitor (0.10.0)
Source: developer, 2026-12-26 ("hammasi plan bo'yicha davom ettiramiz"); stages 8, 9 and 10 of docs/STAGES.md. Needs the one-time setup in docs/DEPLOY.md, "Admin panel".

### Added
- Admin panel at /admin with e-mail and password and four roles: superadmin, content manager, tenant, analyst. Each sees only what its role allows.
- Stores and promotions can be added, edited and removed, with a logo and photos. Changes show on the site and in the bot at once. Phone photos are made smaller before upload.
- A store has a status: working, under renovation, closed for now, or moved out. A store that moved out leaves the site, frees its unit and keeps its history.
- A tenant edits its own store and proposes promotions and coupons; they go public after the mall approves them.
- Analytics by day, week and month: searches, searches that found nothing, store views, contact taps and promotions, compared with the same part of the previous period, with Excel, CSV and print.
- Tenant contracts with a warning 60 days before the end, and Silver, Gold and Platinum tiers that set how many promotions a store may run. Platinum stores come first on the home page.
- Coupons: shown on the site, given out by the Telegram bot (one per person, after consent), checked and closed at the cash desk. A code works once.
- Monthly sales by tier and store, typed in or uploaded as CSV (demo figures).
- Wi-Fi monitor: access points on the floor map, people online, a list of outages, marked as a simulation; and a demo of the guest login page at /wifi.
- Change log: who changed what and when, with the old and the new value. The panel cannot edit or delete it.
- Privacy policy at /privacy and the bot command /ochirish, which deletes a person's data.
- A nightly job deletes records past their time and pictures nobody uses.

### Changed
- A search counts in the reports once the visitor stops typing, not on every letter.
- If two people edit the same record, the second is told instead of silently overwriting the first.

### Fixed
- The shared request limit (Upstash) never worked: its reply was read in the wrong shape and the error was hidden, so each server counted on its own.
- A promotion that ends at midnight shows its last day, not the day after.
- An error on any page now shows a message in Uzbek with a retry button.
- The store counts on the home page's floor cards are easier to read.

## 2026-12-21 — Design review fixes (0.7.1)
Source: developer, 2026-12-21 ("o'zing kerakli bo'lgan haqiqiy muammolarni tuzatish"), after the design-taste review (docs/research/taste-review-2026-12-21.md)

### Changed
- Store categories use line icons drawn in the site's own style instead of emoji, in the store list, on the map zones, in the map list and in the map's category note.
- Store cards: the tile takes a light wash of the store's floor colour with its category icon in the corner; phones show two cards per row instead of one card per screen.
- Store cards read at 16px on wider screens, and so does the secondary text on the directions panel.
- The "Biz haqimizda" title is short enough to fit two lines on a phone.
- The information line above the header stays dark in both themes.

### Added
- Card lists rise in one after another as they scroll into view, and page photographs settle into place on load; nothing moves when the visitor's device asks for reduced motion.

## 2026-12-21 — Wider pages and a mall-style layout (0.7.0)
Source: developer, 2026-12-21 (screenshots of tcmall.uz: "bosh qismini yaxshilab e'tibor bersang… kartochkalar bilan ajratib qo'yilgan… keng kompyuterni u ekrandan bu ekrangacha sig'adigan darajada")

### Changed
- Pages use the full width of a computer screen (up to 1600 px) instead of a narrow column in the middle.
- The home page introduces the mall: a photo with its name, four big cards (stores, cafés, kids, services), featured stores on a dark band, promotion cards, the three floors side by side and photos from inside.
- Category chips and the quick-link cards are gone from the home page; parking and directions stay in the header and the menu.
- The store directory shows store cards in a grid, with categories grouped in a list on the left (Kiyim va poyabzal, Go'zallik va aksessuarlar, Uy va texnika, Kafe va taomlar) and a dark toolbar for search, floor and "Aksiya bor".
- On phones the store categories open from one "Toifalar" button, and the map uses one category picker, so nothing scrolls sideways.
- The header has three parts: menu and map on the left, the name in the middle, parking, directions, search and theme as round buttons on the right. The menu opens from the left.
- On the floor map the zoom buttons sit on the map itself, and the category picker and floors share one row.
- Promotions are shown as cards on the home page and on the promotions page.
- Toolbars, tabs and group headers use a plain dark background so their buttons and text stay easy to read; the infinity pattern is kept for large dark bands.

### Added
- "Qanday borish" works like a directions page: tabs for route, metro and parking, five ways to arrive (car, bus, on foot, taxi, bike), and the chosen route drawn on the map with its distance, time and steps.
- `?guruh=` filter for a group of categories, with tests.

## 2026-12-21 — Pages for visitors: parking, directions, about, leasing (0.6.0)
Source: developer, 2026-12-21 ("parkovka xizmati… как добраться bo'lsin va karyerani shunchaki yozib qo'y… Infinity Mall haqida… to'liq ma'lumot bo'lishi kerak"), after a teardown of tcmall.uz

### Added
- Parking page: 600 spaces on two underground levels, weekday and weekend tariffs, a "Qancha to'layman?" calculator and a colour-zone plan where a visitor marks "Mashinamni shu yerga qo'ydim" (kept on the phone only).
- "Qanday borish" page: a schematic map of the area (metro, bus, taxi, car park entrance, bikes), transport cards, address and hours.
- "Biz haqimizda" page: the mall in numbers (floors, stores, 8 640 m² of shop space, parking), floor colours, services and photos.
- Leasing page: shop space per floor with unit sizes computed from the floor plan, and the leasing contact.
- Contacts page with six departments and the Telegram bot; Careers page that says there are no open jobs yet and takes a CV by e-mail.
- Header with a rotating info line (hours, parking, bot, info desk), parking and directions shortcuts, and a full menu with every page.
- Dark footer with all sections, contacts, social links and payment methods.
- Home page opens with a photo of the mall and the search on top of it, shortcuts to parking, directions and the bot, and photos of the atrium, food court terrace and kids' zone.
- Floor map: info desk, ATM, baby room, prayer room, kids' zone and food court are drawn with their own icons; on wide screens a selected store shows a card on the map itself.
- Seven generated photos of the invented mall (exterior, atrium, parking, food court, lobby, empty shop, kids' zone).

### Fixed
- On phones the selected store's card under the map no longer squeezes its text into a narrow column.
- The menu button has a name for screen readers on phones, and the current page in the menu is marked by weight and background, not by colour alone.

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
