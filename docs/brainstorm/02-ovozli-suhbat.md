# 02 — Ovozli brainstorm suhbati (dasturchi bilan)

**Sana:** 2026-12-20 · **Faza:** 1 · **Format:** ovozli rejim, savollar bittadan

## S1. Asosiy foydalanuvchi kim?

**Dasturchi javobi:** Birinchi o'rinda — **uyda o'tirib rejalashtirayotgan odam**. Savdo markazi ichidagi
odam do'konni o'zi ko'rib topib oladi, telefonga unchalik muhtoj emas.

**Qaror:** Asosiy persona — uydan rejalashtiruvchi ("qayerda nima bor, qaysi qavatda, aksiya bormi").
**Izoh (AI):** Uydagi odam ham ko'pincha telefonda bo'ladi, shuning uchun dizayn baribir mobile-first.
Savdo markazi ichidagi foydalanuvchi (QR navigatsiya, "Siz shu yerdasiz") TZ da 2-bosqich — keyinga qoladi.

## S2. 1–2 haftada nima qilinadi?

**Dasturchi javobi:** "Ikki haftada ulgursak kerak, bir olovda hammasini to'liq qilib turib ishlaydigan
darajada olib kelishimiz kerak." (transkripsiya; "bir olovda" ehtimol "bir yo'la" deb aytilgan)

**Holat:** aniqlashtirilmoqda — "hammasi" TZ ning barcha 8 moduli (bot, admin rollari, analitika bilan)
ma'nosidami yoki taklif qilingan 5 ta sayt modulimi. AI hajm xavfini aytdi va ustuvorlik tartibini taklif qildi.

**Yangilanish (dasturchi):** "Aniq plan qo'yginki, buni 27-kuni topshirishimiz kerak. Ikki hafta ham emas,
bir hafta bo'lishi kerak." → **Muddat: 2026-12-27 (7 kun).**

**AI taklifi (tasdiq kutilmoqda):** 7 kunga sayt MVP sig'adi; Telegram bot, admin panel, analitika,
ijarachi kabineti keyingi bosqichlar sifatida hujjatlarda qoladi. Admin panel o'rniga ma'lumot JSON fayllarda.

| Kun | Sana | Faza | Natija |
|---|---|---|---|
| 1 | 20-dek | 1. Brainstorm | Savollar tugaydi, PRD v0.1, commit |
| 2 | 21-dek | 2. Research | RESEARCH.md: o'xshash saytlar, xarita yondashuvi, stack, hosting |
| 3 | 22-dek | 3. Planning + Stage 0 | ARCHITECTURE, STAGES, decisions, README; demo ma'lumot; bo'sh sayt deploy |
| 4 | 23-dek | 4. Build — Stage 1 (0.1.0) | Katalog, qidiruv, filtr, do'kon kartochkasi |
| 5 | 24-dek | 4. Build — Stage 2 (0.2.0) | Interaktiv xarita: qavatlar, do'konni yoritish, mobil |
| 6 | 25-dek | 4. Build — Stage 3 (0.3.0) | Bosh sahifa, aksiyalar (muddat tugashi), dizayn |
| 7 | 26-dek | 5. Ship | Yakuniy deploy, DEPLOY.md, testlar, screenshotlar, xatolar uchun zaxira |
| 8 | 27-dek | 6. Reflect + topshirish | PORTFOLIO.md, PROGRESS.md, yakuniy tekshiruv |

Vaqt qolsa (tartib bilan): ikkinchi til (ru) → oddiy admin panel → Telegram bot.

**Qaror:** Telegram botni keyinga qoldirishga dasturchi ovozda "mhm" deb rozi bo'ldi. Reja shu holicha qabul qilindi.
Tillar: MVP da o'zbek (lotin), rus tili vaqt qolsa qo'shiladi.

**Tuzatish (dasturchi):** "Yo'q, yo'q. Keyingiga qoldirmaymiz, shu bir haftaning ichida tugatamiz. Shu bugunning
o'zida brainstorm savollarni tugatamiz va researchni ham, planningni ham bugun tugatishimiz kerak bo'ladi."
→ Oldingi "mhm" noto'g'ri tushunilgan edi. **Telegram bot MVP ga kiradi.** Faza 1–3 bugun (20-dek) tugaydi.

**Yangi reja (oldingisini almashtiradi):**

| Kun | Sana | Natija |
|---|---|---|
| 1 | 20-dek | Faza 1 + 2 + 3: PRD, RESEARCH, ARCHITECTURE, STAGES, decisions, README |
| 2 | 21-dek | Stage 0 + 1: loyiha, baza, demo ma'lumot, bo'sh sayt deploy; katalog, qidiruv, kartochka (0.1.0) |
| 3 | 22-dek | Stage 2: interaktiv xarita (0.2.0) |
| 4 | 23-dek | Stage 3: bosh sahifa, aksiyalar (0.3.0) |
| 5 | 24-dek | Stage 4: Telegram bot, sayt bilan bitta baza (0.4.0) |
| 6 | 25-dek | Stage 5: admin panel (do'kon/aksiya CRUD) (0.5.0) — dasturchi tasdig'i kutilmoqda |
| 7 | 26-dek | Faza 5: yakuniy deploy, DEPLOY.md, testlar, zaxira |
| 8 | 27-dek | Faza 6: PORTFOLIO, PROGRESS, topshirish |

**Oqibat:** bot sayt bilan bir bazaga ulanishi kerak (TZ) → JSON fayllar yetmaydi, haqiqiy backend va
ma'lumotlar bazasi kerak. Bu Faza 3 da hal qilinadi.

**Dasturchi (yakuniy yo'nalish):** "Bugungi planlar bo'yicha aniq plan tuzib olamiz. Keyin dushanba, seshanba,
keyingi 3 kun ichida harakat qilib ko'ramiz. Ish unumdorligiga qarab keyingi qo'shimchalarni qilamiz."
→ 21–23-dek: asosiy sayt (katalog+kartochka, xarita, bosh sahifa+aksiyalar). 24-dekdan: bot, keyin
admin panel / analitika — tezlikka qarab.

## Bugungi (20-dek) reja
1. Brainstorm: qolgan 2 savol (analitika, demo savdo markazi nomi/hajmi) → PRD v0.1 → commit
2. Research: o'xshash savdo markazi saytlari, interaktiv xarita yondashuvi, stack, hosting, Telegram bot kutubxonasi → RESEARCH.md
3. Planning: PRD batafsil, ARCHITECTURE.md, STAGES.md, decisions.md, README → commit
4. Sessiya yakuni: COSTS.md, TODOS.md, git status

## "Hech narsa qolib ketmayaptimi?" tekshiruvi
- Javobsiz: analitika (TZ da MVP), demo savdo markazi nomi va hajmi.
- Rejada yo'q edi, qo'shildi: uz/ru tillar va lotin/kirill qidiruvi (TZ) — hozircha "vaqt qolsa".
- Demo kontent: qavat SVG sxemalari, suratlar, dron video o'rniga rasm — o'zimiz tayyorlaymiz (22-dek xaritadan oldin).
- Dasturchi qiladigan ishlar (AI qila olmaydi): BotFather orqali bot yaratish va tokenni `.env` ga qo'yish; hosting va baza akkauntlarini ochish.
- Har stage: testlar, VERSION + CHANGELOG + git tag, `GET /health`, rate limiting (bot va admin), admin uchun login.
- Admin panel va bot ochiq endpoint → shipdan oldin mustaqil review (AGENTS.md 7-bo'lim).
- Nofunksional: 360 px mobil, Lighthouse mobil ≥80, SEO metateglar.
- Shaxsiy ma'lumot: MVP da xaridordan hech narsa yig'ilmaydi → maxfiylik siyosati keyinga (ASSUMPTION).

## S3. Analitika

**Dasturchi javobi:** "Analitikani ham qo'shib mukammal tarzda bo'lishi kerak."
**Qaror:** Analitika MVP ga kiradi. "Mukammal" = TZ qabul mezoni: qidiruvlar, kartochka ko'rishlar,
telefon/Telegram bosishlar, aksiya ko'rishlar; kun/hafta/oy kesimida hisobot.
**Qanday sig'diramiz:** hodisalar (events) har bir modul qurilayotganda birga yoziladi (21–24-dek),
hisobot sahifasi admin panel bilan birga 25-dek. Sayt ko'rishlari real tashrif deb hisoblanmaydi (TZ).

## S4. Demo savdo markazi

**Dasturchi javobi:** "Infinity Mall deb ataymiz. 3 qavat va 30 ta do'kondan iborat bo'ladi."
**Qaror:** Demo nomi — **Infinity Mall** (o'ylab topilgan), 3 qavat, 30 do'kon. Barcha demo ma'lumot
saytda va README da "demo" deb belgilanadi.

## Yakuniy ustuvorlik ro'yxati (boshidan oxirigacha)

**P0 — bo'lmasa topshirib bo'lmaydi**
1. PRD v0.1 → commit (20-dek)
2. Research → RESEARCH.md (20-dek)
3. Planning: ARCHITECTURE, STAGES, decisions, README → commit (20-dek)
4. Demo ma'lumot: Infinity Mall, 3 qavat SVG sxema, 30 do'kon, kategoriyalar, aksiyalar (21-dek)
5. Loyiha + baza + bo'sh sayt deploy + `GET /health` (21-dek)
6. Katalog, qidiruv/filtr, do'kon kartochkasi + hodisalar (21-dek, 0.1.0)
7. Interaktiv xarita: qavat tanlash, do'konni yoritish, mobil (22-dek, 0.2.0)
8. Bosh sahifa + aksiyalar (muddati o'tsa yopiladi) (23-dek, 0.3.0)
9. Telegram bot, saytga bitta baza (24-dek, 0.4.0)
10. Yakuniy deploy, DEPLOY.md (rollback), README da jonli havola va screenshotlar (26-dek)
11. PORTFOLIO.md, PROGRESS.md, topshirish (27-dek)

**P1 — dasturchi talab qilgan, kech qolsak shu tartibda qisqaradi**
12. Analitika hisoboti (kun/hafta/oy) — hodisalar P0 modullarida yig'iladi (25-dek)
13. Admin panel: login, do'kon va aksiya qo'shish/tahrirlash (25-dek, 0.5.0)

**Har bosqichda (ixtiyoriy emas)**
- Muhim mantiq uchun testlar; VERSION + CHANGELOG + git tag; kichik commitlar
- Rate limiting (bot, admin login), sirlar faqat `.env` da; admin va bot uchun mustaqil review

**P2 — vaqt qolsa**
14. Rus tili + lotin/kirill qidiruvi
15. Lighthouse mobil ≥80, SEO, accessibility sayqali
16. Ijarachi kabineti, moderatsiya, rollar

**P3 — keyingi bosqichlar (faqat hujjatda)**
QR navigatsiya, Telegram Mini App, mahsulot katalogi, marketplace, to'lov (Click/Payme), 2FA, CSV import.

**Dasturchining o'zi qiladi:** BotFather'da bot + token `.env` ga (24-dekgacha); hosting va baza akkauntlari (21-dekgacha).
