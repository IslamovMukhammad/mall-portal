## Now
Phase 4, Stage 8 (admin, 0.8.0): step 1 of 5 done and live (/admin login, 4 roles, rate limit). Live site: 0.7.1. Deadline: 2026-12-27.
Blocked on the developer: migration 0002 is not applied yet (checked 2026-12-26), so nobody can log in. Next: decide the scope for the last two days, then stores and promotions CRUD.

## Open
- [ ] Test the dev bot locally (npm --prefix web run bot:dev) by hand
- [ ] Developer: run 0002_admin_roles.sql, disable sign-up, create the first superadmin
- [ ] Stage 8: admin login, roles, CRUD, analytics reports, CSV/Excel export (0.8.0)

## Phases
- [ ] 4. Build: stage by stage, VERSION + CHANGELOG + git tag per stage
- [ ] 5. Ship: live URL, docs/DEPLOY.md with rollback steps
- [ ] 6. Reflect: PORTFOLIO.md, ai-log/PROGRESS.md

## Done
- [x] Design-taste review and its six real fixes (0.7.1)
- [x] Pushed v0.6.0 and v0.7.0; live /api/health shows 0.7.0 (0.7.0)
- [x] Stage 7: wide layout, mall-style home, grouped directory, directions with routes, new header (0.7.0)
- [x] Stage 6: visitor pages — parking, how to get here, about, leasing, contacts, careers; header/footer 2.0; home hero; 7 photos (0.6.0)
- [x] Tashkent City Mall teardown (desktop + mobile) and new-pages plan (0.6.0)
- [x] Stage 5: Telegram bot live, webhook with secret, two bots, setup guide (0.5.0)
- [x] Developer: Vercel NEXT_PUBLIC_SITE_URL fixed to mall-portal-two (0.4.0)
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
