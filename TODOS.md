## Now
Stage 1 released as 0.1.0 and live at https://mall-portal-two.vercel.app (directory, store pages, analytics events).
Next: Stage 2 — interactive floor map (0.2.0), 2026-12-22.

## Open
- [ ] Stage 2: draw 3 floor SVGs (zone id = unit_code; entrances, lifts, escalators, toilets)
- [ ] Stage 2: FloorMap component (floor switch, highlight, zoom/pan, zone → store link)
- [ ] Stage 2: /map?store=slug deep link and "Xaritada ko'rish" on the store page
- [ ] Stage 2: list alternative next to the map, keyboard focus on zones
- [ ] Stage 2: map_open event; test that every unit_code exists in its floor SVG
- [ ] Stage 2: release 0.2.0 (VERSION, CHANGELOG, tag, deploy)
- [ ] Developer by 2026-12-24: Upstash account; BotFather bot token in web/.env.local and Vercel
- [ ] Known: an unknown store URL shows the 404 page with HTTP 200 (streaming); revisit in Stage 3

## Phases
- [ ] 4. Build: stage by stage, VERSION + CHANGELOG + git tag per stage
- [ ] 5. Ship: live URL, docs/DEPLOY.md with rollback steps
- [ ] 6. Reflect: PORTFOLIO.md, ai-log/PROGRESS.md

## Done
- [x] Stage 1: directory, store pages, search, schema + seed, analytics events, health, Vercel deploy (0.1.0)
- [x] Fork the template (0.0.0)
- [x] Choose a project: mall-portal (0.0.0)
- [x] Brainstorm: inputs analysis + voice Q&A, 13 open questions, priority list (0.0.0)
- [x] Phase 1. Brainstorm: docs/brainstorm/, OPEN_QUESTIONS.md, PRD.md v0.1 (0.0.0)
- [x] Phase 3. Planning: ARCHITECTURE, STAGES, 7 stack decisions, PRD v0.2, README (0.0.0)
- [x] Phase 2. Research: docs/RESEARCH.md, 20+ malls in 10+ countries, Gemini Deep Research (0.0.0)
