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
