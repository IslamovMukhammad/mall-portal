# Decisions

Every decision someone could question later: a library, database, architecture,
hosting, data format, or an approach tried and rejected. Newest first.
Never edit an old entry: add a new one that supersedes it and say so.

<!--
## YYYY-MM-DD — <the decision, one line>
Why: <the reason, with the number or evidence that settled it>
Rejected: <alternatives and why not>
Revisit when: <the condition that would change it>
-->

## 2026-12-20 — Primary persona: the visitor planning a trip from home
Why: developer's call — a visitor already inside the mall can find a store by walking around; the site's main value is planning before the visit (which floor, which stores, current promotions).
Rejected: in-mall visitor first (QR wayfinding, "you are here") — it is Stage 2 in the client's TZ and needs real floor plans.
Revisit when: the client confirms QR wayfinding as an MVP priority, or analytics show most traffic comes from QR codes inside the mall.

## 2026-12-20 — Hard deadline 2026-12-27; MVP is the public website only
Why: developer's instruction — submission is due on 2026-12-27, 7 days from today. The client's TZ sizes the full scope at 8–13 weeks for a team, so only the visitor-facing site fits: home, store catalog with search, interactive floor map, store card, promotions.
Rejected: all 8 TZ modules in one week (bot, admin roles + 2FA, analytics would all end half-done); 1–2 weeks (developer moved the deadline).
Revisit when: the site MVP is deployed before 2026-12-26 — then add, in order, Russian language, a simple admin panel, the Telegram bot.

## 2026-12-20 — Telegram bot is in the MVP; phases 1–3 finish on day 1 (supersedes "MVP is the public website only")
Why: developer's override — the bot must ship within the week (deadline 2026-12-27 unchanged), and brainstorm, research and planning all close today (2026-12-20) to free build days. The TZ requires the bot to share one database with the site, so a real backend + database replaces the JSON-files idea.
Rejected: postponing the bot to a later stage (developer said no); spending 3 days on phases 1–3 (developer wants them in 1).
Revisit when: build falls more than one day behind the plan in docs/brainstorm/02-ovozli-suhbat.md — then cut the admin panel first, not the site or the bot.

## 2026-12-20 — Analytics is in the MVP, built incrementally
Why: developer's instruction ("analytics too, done properly"). The TZ acceptance criterion is a day/week/month report of searches, store-card views, phone/Telegram clicks and promotion views. Logging each event while its module is built (Dec 21–24) costs little; the report page ships with the admin panel on Dec 25.
Rejected: a third-party analytics script only (cannot join events to store IDs or feed the admin report); building analytics last as a separate stage (no events would exist to test the report).
Revisit when: build is more than a day behind — then the report shows totals only, without the week/month breakdown.
