<h1 align="center">Infinity Mall Portal</h1>

<p align="center">
  A website and Telegram bot that help shoppers in Tashkent find a store, see it on the floor map and catch current promotions before they visit.<br>
  <sub>Version 0.0.0 · web + Telegram bot · Next.js · Supabase · grammY</sub>
</p>

<p align="center"><b>Status: planning done, build starts 2026-12-21 · live demo by 2026-12-27</b> · <a href="#part-2-for-engineers">For engineers</a></p>

> **Demo project.** "Infinity Mall" is an invented name. The idea comes from a real brief by a Tashkent shopping mall. Its 3 floors, 30 stores and promotions are demo data.

---

# Part 1: the product

## Shoppers can't plan a mall visit from home

A shopper in Tashkent who wants shoes, cosmetics or a kids' clothing store can't easily find out from home which stores a mall has, on which floor, or whether there is a discount this week. Many Uzbek mall websites are down, have broken directories, or use Telegram only as a one-way news channel ([research](docs/RESEARCH.md)).

Infinity Mall Portal gives the mall one digital front door: a fast, mobile-first website and a Telegram bot. Both read from the same database. Marketing staff update stores and promotions in one admin panel, and management sees what shoppers search for.

## What it will do (MVP, in build)

- **Find a store in 2–3 taps:** search by name or product, filter by category and floor. Uzbek Latin and Cyrillic spellings both work.
- **See it on the floor map:** an interactive map of 3 floors that switches to the right floor and highlights the store.
- **Store page:** what the store sells, photos, opening hours, and one tap to call or open the store's Telegram.
- **Promotions:** current offers with their store and dates. Expired offers disappear on their own.
- **Telegram bot:** the same search, promotions, address and hours inside Telegram, with "Show on map" buttons.
- **Admin and analytics:** staff manage stores and promotions. Day/week/month reports show searches (including searches with no results), store views and contact clicks.

Screenshots will be added when the first screens ship (Stage 1, version 0.1.0).

---

# Part 2: for engineers

## How it fits together

- **Web app** (`web/`, Next.js 16, App Router): public pages, admin panel (`/admin`), the analytics endpoint (`/api/events`) and the health check (`/api/health`).
- **Telegram bot** (`web/src/bot`, grammY): runs as a webhook route (`/api/telegram`) in the same app.
- **Database** (Supabase Postgres): stores, floors, categories, promotions and anonymous events. Row Level Security is on. Admin login uses Supabase Auth.
- **Floor map** (`web/public/maps/floor-*.svg`): hand-drawn SVG. Each store zone's `id` equals `stores.unit_code`.

Details: [Architecture](docs/ARCHITECTURE.md).

## Run it locally

Coming in Stage 1 (0.1.0). The app does not exist yet. The steps will be:

```bash
git clone https://github.com/IslamovMukhammad/mall-portal.git
cd mall-portal/web
cp .env.example .env.local   # fill in your own Supabase and Telegram values
npm install
npm run dev
```

## Deploy

See [docs/DEPLOY.md](docs/DEPLOY.md) (written in Phase 5, includes rollback).

## Docs

[PRD](docs/PRD.md) · [Research](docs/RESEARCH.md) · [Architecture](docs/ARCHITECTURE.md) · [Stages](docs/STAGES.md) · [Decisions](docs/decisions.md) · [Open questions](docs/OPEN_QUESTIONS.md) · [Changelog](CHANGELOG.md) · [What I learned](PORTFOLIO.md)

<sub>Built with the Mohirdev end-to-end template, see <a href="guide/README.md">guide/README.md</a>.</sub>
