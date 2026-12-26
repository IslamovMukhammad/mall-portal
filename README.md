<h1 align="center">Infinity Mall Portal</h1>

<p align="center">
  A website and Telegram bot that help shoppers in Tashkent find a store, see it on the floor map and catch current promotions before they visit.<br>
  <sub>Version 1.1.1 · web + Telegram bot · Next.js · Supabase · grammY</sub>
</p>

<p align="center"><a href="https://mall-portal-two.vercel.app"><b>Live demo</b></a> · <a href="https://youtu.be/phpTnw60TZ0"><b>90-second video</b></a> · <a href="#part-2-for-engineers">For engineers</a></p>

> **Demo project.** "Infinity Mall" is an invented name. The idea comes from a real brief by a Tashkent shopping mall. Its 3 floors, 30 stores and promotions are demo data.

---

<p align="center"><a href="https://youtu.be/phpTnw60TZ0"><img src="docs/readme/video.jpg" alt="Demo video: the website, the Telegram bot and the admin panel side by side" width="80%"></a><br>
<sub>Watch the 90-second demo (in Uzbek, with captions): the store search and map, a coupon from the bot, approval in the admin panel, analytics.</sub></p>

# Part 1: the product

## Shoppers can't plan a mall visit from home

A shopper in Tashkent who wants shoes, cosmetics or a kids' clothing store can't easily find out from home which stores a mall has, on which floor, or whether there is a discount this week. Many Uzbek mall websites are down, have broken directories, or use Telegram only as a one-way news channel ([research](docs/RESEARCH.md)).

Infinity Mall Portal gives the mall one digital front door: a fast, mobile-first website and a Telegram bot. Both read from the same database. Marketing staff update stores and promotions in one admin panel, and management sees what shoppers search for.

## The mall's front door, on the phone

<img src="docs/readme/home.png" alt="Home page: a photo of Infinity Mall at dusk with its name and a search box, four big dark cards for stores, cafés, kids and services, and the featured stores band starting below" width="100%">

The home page introduces the mall the way a mall's own site does: its photo and name, then four big doors (stores, cafés, kids, services), featured stores on a dark band, running promotions, the three floors side by side and photos from inside. The header keeps the menu and map on the left and parking, directions and search on the right; a line above it rotates the opening hours, parking, the bot and the info desk.

## Find a store in two taps

<img src="docs/readme/stores-search.png" alt="Store directory: a dark toolbar with search and floor buttons, grouped categories on the left, and a grid of store cards, each with a photo, name, category, floor plate and a map link" width="100%">

Type a store name or what you need ("krossovka", "atir") and the cards narrow as you type. Categories sit in four groups on the left (on a phone, behind one "Toifalar" button), and the toolbar filters by floor or "has a promotion". Each card carries the store's unit code on a plate in its floor's colour, like the signs in the corridor, and a link straight to the map. Uzbek Latin, Cyrillic and every apostrophe form work, so "норд" finds Nord Sport.

## Know where it is and what it sells before you go

<img src="docs/readme/store-page.png" alt="Nord Sport store page: a photo of the shop with a pomegranate wall, what it sells, floor 3 unit 3-04, opening hours, and buttons for the map, a call and Telegram" width="100%">

A store page shows the shop, what it sells, its floor and unit, opening hours, a running coupon, and buttons to see it on the map or call before you go. Similar stores on the same page help when the first choice is closed.

## See exactly where it is

<img src="docs/readme/floor-map.png" alt="Floor map of floor 1 with the shoe category highlighted: two shoe stores outlined, the floor buttons showing 2, 0 and 0 matches, and a legend under the map" width="100%">

Pick a category and every matching store lights up; the floor buttons say how many each floor has. Each zone carries its category icon, lifts, escalators, toilets and entrances have their own pictograms, and a legend explains them. "Show on map" from a store page opens the right floor with that store pulsing in the floor's colour. On a phone the map slides to the store; the list beside it does the same job for keyboard and screen-reader users.

<img src="docs/readme/floor-map-dark.png" alt="The same floor map in the dark theme with Nord Sport selected on floor 3" width="100%">

The whole site has a dark theme. It follows the phone's setting, and the switch in the header lets a visitor choose for themselves.

## Plan the visit: parking, directions, the mall

<img src="docs/readme/parking.png" alt="Parking page: 600 spaces on two levels, a tariff table for weekdays and weekends, a 'how much will I pay' calculator showing 10 000 so'm for 3 hours, and a plan of zones A, B and C in the floor colours" width="100%">

The parking page says how many spaces there are, what the first hours cost on a weekday or a weekend, and works out the price for the hours you plan to stay. Its zones use the same three colours as the floors, and "Mashinamni shu yerga qo'ydim" remembers the zone on your phone so you find the car later. "Qanday borish" shows the metro, bus stop, taxi drop-off and car park entrance on a simple map. "Biz haqimizda", "Ijara", "Kontaktlar" and "Karyera" give the mall in numbers, shop sizes per floor, every department's contact and a place for job openings.

## Find the way there

<img src="docs/readme/directions.png" alt="Directions page: tabs for route, metro and parking, five ways to arrive with the car selected, the steps to the car park entrance, the address card, and a schematic map with the route drawn to the parking entrance" width="100%">

Pick how you are coming (car, bus, on foot, taxi or bike) or the metro and parking tabs, and the route is drawn on a map of the block around the mall with its distance, time and steps. The mall is invented, so the map is a schematic, not a street map.

## Never miss a running promotion

<img src="docs/readme/promotions.png" alt="Promotions page: cards with a photo of each store, its floor plate, the offer and its last day" width="100%">

Every promotion names its store, its floor and its last day ("31-dekabrgacha"), with a button to the store on the map. Ended promotions disappear by themselves: the database only returns the ones running now.

## Ask in Telegram

The same search and promotions live in the Telegram bot [@infinity_mall_app](https://t.me/infinity_mall_app). Type "krossovka" or "норд" and the bot answers with the store card and buttons that open the store on the website's floor map. The bot and the website read the same database.

## Take a coupon, show it at the till

<img src="docs/readme/coupons.png" alt="Three coupons: 10% off leather shoes, 15% off sportswear, 20% off any drink, each with its store, conditions, last day and a button to get the code in Telegram" width="100%">

Coupons are shown on the promotions page and on the store's page. The bot gives the code: one per person, after they agree to what is stored. The cashier types the code into the admin panel, sees the discount and whether the code was already used, and closes it. A code works once. The [privacy page](https://mall-portal-two.vercel.app/privacy) says in plain Uzbek what is kept and for how long, and `/ochirish` in the bot deletes it.

## Run the mall from one panel

<img src="docs/readme/admin-stores.png" alt="Admin panel, stores list: every unit with its store, status and category, a search box and filters by status" width="100%">

Staff sign in at `/admin` with an e-mail and a password. There are four roles, and each sees only its own part:

| Role | What it does |
|---|---|
| Superadmin | Everything, including tenants, sales and the change log |
| Content manager | Stores, promotions, coupons; approves what tenants propose |
| Tenant | Its own store only; its promotions and coupons wait for approval |
| Analyst | Reports, sales and the Wi-Fi monitor, read only |

A store can be open, under renovation, closed for now or moved out. Tenants have a contract, with a warning 60 days before it ends, and a Silver, Gold or Platinum tier that sets how many promotions they may run. Every change is written to a log that the panel itself cannot edit or delete.

## See what shoppers look for, and don't find

<img src="docs/readme/admin-analytics.png" alt="Analytics for December: searches, store views, contact taps and promotion views compared with the same part of the previous month, daily charts, top searches and searches that found nothing" width="100%">

Reports by day, week or month, for the website, the bot or both, with Excel, CSV and print. "Searched but not found" is the list the leasing team needs: it names the shops and goods people wanted and the mall doesn't have. The numbers in this screenshot are generated test data.

## Watch the network (simulation)

<img src="docs/readme/admin-wifi.png" alt="Wi-Fi monitor for floor 2: people online, access points on the floor map with the number of people on each, and a list with their load; a banner says the data is simulated" width="100%">

The mall is invented, so this page runs on a simulation and says so. It shows people online, access points on the floor map and a list of outages. [`/wifi`](https://mall-portal-two.vercel.app/wifi) is a demo of the guest login page; it sends nothing.

---

# Part 2: for engineers

## How it fits together

- **Web app** (`web/`, Next.js 16, App Router): public pages, the analytics endpoint (`/api/events`) and the health check (`/api/health`). 
- **Admin panel** (`web/src/app/admin`): server actions check the role on every call (`web/src/lib/admin/roles.ts`), and database triggers write the change log.
- **Telegram bot** (`web/src/bot`, grammY): runs as a webhook route (`/api/telegram`) in the same app, protected by a secret header.
- **Database** (Supabase Postgres): stores, floors, categories, promotions, tenants, coupons, sales and anonymous events. Row Level Security is on. Giving out and closing a coupon are SQL functions that lock the row, so two requests at once cannot break a limit. Admin login uses Supabase Auth.
- **Floor map** (`web/src/lib/floorplan.ts`, `web/src/components/FloorMap.tsx`): floor plans stored as data (unit code → rectangle) and drawn as SVG; each zone is a button linked to `stores.unit_code`.
- **Wi-Fi monitor** (`web/src/lib/wifi`): a `WifiProvider` interface with a simulator behind it; a real controller would replace one file.
- **Nightly job** (`/api/cron/daily`, Vercel Cron): deletes personal records past their time and unused pictures.
- **Mall facts** (`web/src/lib/mall.ts`): shop areas are computed from the floor plan, so the about and leasing pages can't disagree with the map; parking tariffs and the price calculator live here too, with tests.

Details: [Architecture](docs/ARCHITECTURE.md).

## Run it locally

You need Node.js 22+. The quickest way needs no accounts: a local stand runs the real migrations on an in-memory Postgres.

```bash
git clone https://github.com/IslamovMukhammad/mall-portal.git
cd mall-portal/web
npm install
npm run dev:local            # http://localhost:3200, admin at /admin
```

Nothing is saved after you stop it. Sign in as `superadmin@local.test`, `content@local.test`, `tenant@local.test` or `analyst@local.test` with the password `local-test-1234`.

To use your own free [Supabase](https://supabase.com) project instead:

1. In the SQL editor run `web/supabase/migrations/0001_init.sql`, then `web/supabase/seed.sql`.
2. Create your user and run `web/supabase/run-once/0002-0004.sql`, as [docs/DEPLOY.md](docs/DEPLOY.md) describes under "Admin panel".
3. `cp .env.example .env.local`, fill it in, then `npm run dev` (http://localhost:3000).

Tests:

```bash
npm test                     # unit tests, and the migrations on a real Postgres (PGlite)
npm run test:e2e             # browser tests against the local stand; needs Chrome
```

## Deploy

See [docs/DEPLOY.md](docs/DEPLOY.md) (environment variables, bot, admin panel, rollback).

## Docs

[PRD](docs/PRD.md) · [Design](docs/design/README.md) · [Research](docs/RESEARCH.md) · [Architecture](docs/ARCHITECTURE.md) · [Stages](docs/STAGES.md) · [Decisions](docs/decisions.md) · [Open questions](docs/OPEN_QUESTIONS.md) · [Changelog](CHANGELOG.md) · [What I learned](PORTFOLIO.md)

<sub>Built with the Mohirdev end-to-end template, see <a href="guide/README.md">guide/README.md</a>.</sub>
