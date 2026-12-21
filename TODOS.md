## Now
Phases 1–3 done (PRD v0.2, RESEARCH, ARCHITECTURE, STAGES, decisions, README). Stack: Next.js 16 + Supabase + Vercel + grammY.
Phase 4 starts today (2026-12-21): Stage 1 — foundation, catalog, store page (0.1.0). Developer first opens Vercel and Supabase accounts.

## Open
- [ ] Developer: create Vercel account (GitHub login)
- [ ] Developer: create Supabase account and project; keys go only into web/.env.local
- [ ] Developer: confirm Node.js 22 LTS (node -v)
- [ ] Stage 1: scaffold web/ (Next.js 16, TypeScript, Tailwind, ESLint, Vitest)
- [ ] Stage 1: design basics (colors, type, layout, header/footer, mobile menu)
- [ ] Stage 1: Supabase migration (tables, RLS, pg_trgm) and seed (Infinity Mall: 3 floors, 10 categories, 30 stores, 6 promotions)
- [ ] Stage 1: lib/search.ts normalisation (Latin/Cyrillic) with unit tests
- [ ] Stage 1: /stores with search and filters, /stores/[slug] store page
- [ ] Stage 1: /api/events (search, search_zero, store_view, contact_click) and /api/health
- [ ] Stage 1: deploy to Vercel, release 0.1.0 (VERSION, CHANGELOG, tag)
- [ ] Developer by 2026-12-24: Upstash account; BotFather bot token in web/.env.local

## Phases
- [ ] 4. Build: stage by stage, VERSION + CHANGELOG + git tag per stage
- [ ] 5. Ship: live URL, docs/DEPLOY.md with rollback steps
- [ ] 6. Reflect: PORTFOLIO.md, ai-log/PROGRESS.md

## Done
- [x] Fork the template (0.0.0)
- [x] Choose a project: mall-portal (0.0.0)
- [x] Brainstorm: inputs analysis + voice Q&A, 13 open questions, priority list (0.0.0)
- [x] Phase 1. Brainstorm: docs/brainstorm/, OPEN_QUESTIONS.md, PRD.md v0.1 (0.0.0)
- [x] Phase 3. Planning: ARCHITECTURE, STAGES, 7 stack decisions, PRD v0.2, README (0.0.0)
- [x] Phase 2. Research: docs/RESEARCH.md, 20+ malls in 10+ countries, Gemini Deep Research (0.0.0)
