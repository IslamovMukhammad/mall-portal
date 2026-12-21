## Now
Scope grew (decisions.md 2026-12-21): Stage 4 UI refresh 0.4.0 → bot 0.5.0 → admin core 0.6.0 → tenants/coupons/sales 0.7.0 → Wi-Fi monitor 0.8.0 → ship 1.0.0 on 2026-12-26.
Now: Stage 4 — dark theme and a clearer floor map. No planned cuts; checkpoint with the developer on 2026-12-25.

## Open
- [ ] Developer: fix Vercel NEXT_PUBLIC_SITE_URL to https://mall-portal-two.vercel.app (now points to someone else's mall-portal.vercel.app in sitemap, robots and og:image) and redeploy
- [ ] Developer: create the bot in BotFather; token into web/.env.local and Vercel (TELEGRAM_BOT_TOKEN)
- [ ] Developer: Upstash Redis (free); URL and token into web/.env.local and Vercel
- [ ] Stage 4: dark values for colour tokens, on-ink token, map colours via tokens
- [ ] Stage 4: theme switch (Auto / Light / Dark) without a flash on load
- [ ] Stage 4: map X1–X3 (category icons, highlight by category with counts, dim others + pin)
- [ ] Stage 4: map X4–X7 (amenity icons + legend, corridor colour, two-line names, directions on every floor)
- [ ] Stage 4: tests (contrast pairs, category highlight), 360 px + Lighthouse in both themes, release 0.4.0

## Phases
- [ ] 4. Build: stage by stage, VERSION + CHANGELOG + git tag per stage
- [ ] 5. Ship: live URL, docs/DEPLOY.md with rollback steps
- [ ] 6. Reflect: PORTFOLIO.md, ai-log/PROGRESS.md

## Done
- [x] Stage 3: home page, promotions, SEO, Lighthouse ≥ 84, CLS 0; soft 404 decided (0.3.0)
- [x] Stage 2: interactive floor map, deep links, keyboard access, map tests (0.2.0)
- [x] Stage 1: directory, store pages, search, schema + seed, analytics events, health, Vercel deploy (0.1.0)
- [x] Fork the template (0.0.0)
- [x] Choose a project: mall-portal (0.0.0)
- [x] Brainstorm: inputs analysis + voice Q&A, 13 open questions, priority list (0.0.0)
- [x] Phase 1. Brainstorm: docs/brainstorm/, OPEN_QUESTIONS.md, PRD.md v0.1 (0.0.0)
- [x] Phase 3. Planning: ARCHITECTURE, STAGES, 7 stack decisions, PRD v0.2, README (0.0.0)
- [x] Phase 2. Research: docs/RESEARCH.md, 20+ malls in 10+ countries, Gemini Deep Research (0.0.0)
