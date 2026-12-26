## Now
Phase 4. Stages 8–10 are built and tested as 0.10.0 (admin, tenants, coupons, sales, Wi-Fi simulation); pushed to GitHub on 2026-12-26, Vercel deploys it. Deadline: 2026-12-27.
Setup is done: SQL, superadmin, sign-up closed, CRON_SECRET, bot commands (checked read-only). Next: hand test of login and one coupon, then Phase 5 Ship (1.0.0), then PORTFOLIO.md.

## Open
- [ ] Test the dev bot locally (npm --prefix web run bot:dev) by hand
- [ ] Developer: take one coupon in the live bot and close it in the live admin panel
- [ ] Log in to the live admin panel as superadmin after the setup
- [ ] Ship 1.0.0: check the live site after the push (docs/DEPLOY.md, "Har deploydan keyin"), tag v1.0.0
- [ ] Vercel calls Cron Jobs legacy: look at Schedules before it is retired
- [ ] Reflect: PORTFOLIO.md in the developer's words, ai-log/PROGRESS.md

## Phases
- [ ] 4. Build: stage by stage, VERSION + CHANGELOG + git tag per stage
- [ ] 5. Ship: live URL, docs/DEPLOY.md with rollback steps
- [ ] 6. Reflect: PORTFOLIO.md, ai-log/PROGRESS.md

## Done
- [x] Developer: one-time setup of the live admin panel and bot (0.10.0)
- [x] Pushed v0.10.0; live /api/health shows 0.10.0 (0.10.0)
- [x] Deploy guide from scratch, rollback steps, public smoke test (0.10.0)
- [x] Stage 10: Wi-Fi monitor on a deterministic simulation, guest login demo (0.10.0)
- [x] Stage 9: tenants, tiers, coupons through the bot, cash desk, sales, privacy policy (0.10.0)
- [x] Stage 8: admin panel with roles, content, pictures, analytics, export, change log; two independent reviews (0.10.0)
- [x] Pushed v0.7.1 and the admin login (0.7.1)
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
