## Now
Stage 4 released as 0.4.0 (dark theme, clearer map; Lighthouse a11y 100 in both themes). No planned cuts; checkpoint 2026-12-25.
Next: Stage 5 — Telegram bot (0.5.0). Needs the developer's BotFather token and Upstash keys.

## Open
- [ ] Developer: fix Vercel NEXT_PUBLIC_SITE_URL to https://mall-portal-two.vercel.app (now points to someone else's mall-portal.vercel.app in sitemap, robots and og:image) and redeploy
- [ ] Developer: create the bot in BotFather; token into web/.env.local and Vercel (TELEGRAM_BOT_TOKEN)
- [ ] Developer: Upstash Redis (free); URL and token into web/.env.local and Vercel
- [ ] Stage 5: grammY bot at /api/telegram with the secret-token check
- [ ] Stage 5: menu (find a store, categories, promotions, map, address and hours, contact); search shares lib/search.ts
- [ ] Stage 5: store card with "Xaritada ko'rish" and "Saytda ochish"; /start store_<slug> deep link
- [ ] Stage 5: bot events (source = bot), rate limit per chat; handler tests
- [ ] Stage 5: bot:dev (polling) and bot:set-webhook scripts; release 0.5.0

## Phases
- [ ] 4. Build: stage by stage, VERSION + CHANGELOG + git tag per stage
- [ ] 5. Ship: live URL, docs/DEPLOY.md with rollback steps
- [ ] 6. Reflect: PORTFOLIO.md, ai-log/PROGRESS.md

## Done
- [x] Stage 4: dark theme (Auto/Light/Dark), clearer map X1–X7, mobile header (0.4.0)
- [x] Stage 3: home page, promotions, SEO, Lighthouse ≥ 84, CLS 0; soft 404 decided (0.3.0)
- [x] Stage 2: interactive floor map, deep links, keyboard access, map tests (0.2.0)
- [x] Stage 1: directory, store pages, search, schema + seed, analytics events, health, Vercel deploy (0.1.0)
- [x] Fork the template (0.0.0)
- [x] Choose a project: mall-portal (0.0.0)
- [x] Brainstorm: inputs analysis + voice Q&A, 13 open questions, priority list (0.0.0)
- [x] Phase 1. Brainstorm: docs/brainstorm/, OPEN_QUESTIONS.md, PRD.md v0.1 (0.0.0)
- [x] Phase 3. Planning: ARCHITECTURE, STAGES, 7 stack decisions, PRD v0.2, README (0.0.0)
- [x] Phase 2. Research: docs/RESEARCH.md, 20+ malls in 10+ countries, Gemini Deep Research (0.0.0)
