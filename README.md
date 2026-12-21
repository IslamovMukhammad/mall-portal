<h1 align="center">Infinity Mall Portal</h1>

<p align="center">
  A website and Telegram bot that help shoppers in Tashkent find a store, see it on the floor map and catch current promotions before they visit.<br>
  <sub>Version 0.3.0 · web + Telegram bot · Next.js · Supabase · grammY</sub>
</p>

<p align="center"><a href="https://mall-portal-two.vercel.app"><b>Live demo</b></a> · <a href="#part-2-for-engineers">For engineers</a></p>

> **Demo project.** "Infinity Mall" is an invented name. The idea comes from a real brief by a Tashkent shopping mall. Its 3 floors, 30 stores and promotions are demo data.

---

# Part 1: the product

## Shoppers can't plan a mall visit from home

A shopper in Tashkent who wants shoes, cosmetics or a kids' clothing store can't easily find out from home which stores a mall has, on which floor, or whether there is a discount this week. Many Uzbek mall websites are down, have broken directories, or use Telegram only as a one-way news channel ([research](docs/RESEARCH.md)).

Infinity Mall Portal gives the mall one digital front door: a fast, mobile-first website and a Telegram bot. Both read from the same database. Marketing staff update stores and promotions in one admin panel, and management sees what shoppers search for.

## The mall's front door, on the phone

<img src="docs/readme/home.png" alt="Home page with a search box, category chips, a board of three coloured floor bands and the current promotions" width="100%">

The home page answers the three questions people ask before a visit: is there a store for what I need, which floor is it on, and is there a discount right now. The floor board works like the sign at the mall entrance; each band opens that floor's stores or map.

## Find a store in two taps

<img src="docs/readme/stores-search.png" alt="Store directory with the search 'krossovka' showing three stores, each with a coloured floor-and-unit plate" width="100%">

Type a store name or what you need ("krossovka", "atir") and the list narrows as you type. Each store carries its unit code on a plate in its floor's colour, like the signs in the corridor. Uzbek Latin, Cyrillic and every apostrophe form work, so "норд" finds Nord Sport. Filters narrow by floor, category or "has a promotion".

## Know where it is and what it sells before you go

<img src="docs/readme/store-page.png" alt="Nord Sport store page with products, floor 3 unit 3-04, opening hours and a call button" width="100%">

A store page shows what the store sells, its floor and unit, opening hours, and a button to call before you go. Similar stores on the same page help when the first choice is closed.

## See exactly where it is

<img src="docs/readme/floor-map.png" alt="Floor map of floor 3 with Nord Sport highlighted in the floor colour and a list of the floor's stores beside it" width="100%">

"Show on map" opens the right floor with the store lit up in that floor's colour. Lifts, escalators, toilets and entrances are marked. On a phone you can pinch and drag; the map slides to the store you picked. The list beside the map does the same job for keyboard and screen-reader users.

## Never miss a running promotion

Every promotion names its store, its floor and its last day ("31-dekabrgacha"), with a button to the store on the map. Ended promotions disappear by themselves: the database only returns the ones running now.

## Coming next (in build)

- **Telegram bot** (0.4.0): the same search and promotions inside Telegram.
- **Admin panel and analytics reports** (0.5.0).

---

# Part 2: for engineers

## How it fits together

- **Web app** (`web/`, Next.js 16, App Router): public pages, the analytics endpoint (`/api/events`) and the health check (`/api/health`). The admin panel (`/admin`) arrives in Stage 5.
- **Telegram bot** (Stage 4, `web/src/bot`, grammY): will run as a webhook route (`/api/telegram`) in the same app.
- **Database** (Supabase Postgres): stores, floors, categories, promotions and anonymous events. Row Level Security is on. Admin login uses Supabase Auth.
- **Floor map** (`web/src/lib/floorplan.ts`, `web/src/components/FloorMap.tsx`): floor plans stored as data (unit code → rectangle) and drawn as SVG; each zone is a button linked to `stores.unit_code`.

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
