<h1 align="center">Infinity Mall Portal</h1>

<p align="center">
  A website and Telegram bot that help shoppers in Tashkent find a store, see it on the floor map and catch current promotions before they visit.<br>
  <sub>Version 0.7.0 · web + Telegram bot · Next.js · Supabase · grammY</sub>
</p>

<p align="center"><a href="https://mall-portal-two.vercel.app"><b>Live demo</b></a> · <a href="#part-2-for-engineers">For engineers</a></p>

> **Demo project.** "Infinity Mall" is an invented name. The idea comes from a real brief by a Tashkent shopping mall. Its 3 floors, 30 stores and promotions are demo data.

---

# Part 1: the product

## Shoppers can't plan a mall visit from home

A shopper in Tashkent who wants shoes, cosmetics or a kids' clothing store can't easily find out from home which stores a mall has, on which floor, or whether there is a discount this week. Many Uzbek mall websites are down, have broken directories, or use Telegram only as a one-way news channel ([research](docs/RESEARCH.md)).

Infinity Mall Portal gives the mall one digital front door: a fast, mobile-first website and a Telegram bot. Both read from the same database. Marketing staff update stores and promotions in one admin panel, and management sees what shoppers search for.

## The mall's front door, on the phone

<img src="docs/readme/home.png" alt="Home page: a photo of Infinity Mall at dusk with its name and a search box, four big dark cards for stores, cafés, kids and services, and the featured stores band starting below" width="100%">

The home page introduces the mall the way a mall's own site does: its photo and name, then four big doors (stores, cafés, kids, services), featured stores on a dark band, running promotions, the three floors side by side and photos from inside. The header keeps the menu and map on the left and parking, directions and search on the right; a line above it rotates the opening hours, parking, the bot and the info desk.

## Find a store in two taps

<img src="docs/readme/stores-search.png" alt="Store directory: a dark toolbar with search and floor buttons, grouped categories on the left with 'Kiyim va poyabzal' selected, and a grid of store cards with name, category, floor plate and a map link" width="100%">

Type a store name or what you need ("krossovka", "atir") and the cards narrow as you type. Categories sit in four groups on the left (on a phone, behind one "Toifalar" button), and the toolbar filters by floor or "has a promotion". Each card carries the store's unit code on a plate in its floor's colour, like the signs in the corridor, and a link straight to the map. Uzbek Latin, Cyrillic and every apostrophe form work, so "норд" finds Nord Sport.

## Know where it is and what it sells before you go

<img src="docs/readme/store-page.png" alt="Nord Sport store page with products, floor 3 unit 3-04, opening hours and a call button" width="100%">

A store page shows what the store sells, its floor and unit, opening hours, and a button to call before you go. Similar stores on the same page help when the first choice is closed.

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

Every promotion names its store, its floor and its last day ("31-dekabrgacha"), with a button to the store on the map. Ended promotions disappear by themselves: the database only returns the ones running now.

## Ask in Telegram

The same search and promotions live in the Telegram bot [@infinity_mall_app](https://t.me/infinity_mall_app). Type "krossovka" or "норд" and the bot answers with the store card and buttons that open the store on the website's floor map. The bot and the website read the same database.

## Coming next (in build)

- **Admin panel, roles and analytics reports with CSV/Excel export** (0.7.0).
- **Tenant profiles, coupons and sales demo** (0.8.0), **Wi-Fi monitor simulation** (0.9.0).

---

# Part 2: for engineers

## How it fits together

- **Web app** (`web/`, Next.js 16, App Router): public pages, the analytics endpoint (`/api/events`) and the health check (`/api/health`). The admin panel (`/admin`) arrives in Stage 7.
- **Telegram bot** (`web/src/bot`, grammY): runs as a webhook route (`/api/telegram`) in the same app, protected by a secret header.
- **Database** (Supabase Postgres): stores, floors, categories, promotions and anonymous events. Row Level Security is on. Admin login uses Supabase Auth.
- **Floor map** (`web/src/lib/floorplan.ts`, `web/src/components/FloorMap.tsx`): floor plans stored as data (unit code → rectangle) and drawn as SVG; each zone is a button linked to `stores.unit_code`.
- **Mall facts** (`web/src/lib/mall.ts`): shop areas are computed from the floor plan, so the about and leasing pages can't disagree with the map; parking tariffs and the price calculator live here too, with tests.

Details: [Architecture](docs/ARCHITECTURE.md).

## Run it locally

You need Node.js 22+ and a free [Supabase](https://supabase.com) project.

1. In the Supabase SQL editor, run `web/supabase/migrations/0001_init.sql`, then `web/supabase/seed.sql`.
2. Then:

```bash
git clone https://github.com/IslamovMukhammad/mall-portal.git
cd mall-portal/web
cp .env.example .env.local   # fill in your Supabase URL, publishable key and secret key
npm install
npm run dev                  # http://localhost:3000
npm test                     # unit tests
```

## Deploy

See [docs/DEPLOY.md](docs/DEPLOY.md) (written in Phase 5, includes rollback).

## Docs

[PRD](docs/PRD.md) · [Research](docs/RESEARCH.md) · [Architecture](docs/ARCHITECTURE.md) · [Stages](docs/STAGES.md) · [Decisions](docs/decisions.md) · [Open questions](docs/OPEN_QUESTIONS.md) · [Changelog](CHANGELOG.md) · [What I learned](PORTFOLIO.md)

<sub>Built with the Mohirdev end-to-end template, see <a href="guide/README.md">guide/README.md</a>.</sub>
