# Rivojlanish bosqichlari (Stages)

> Faza 3 da tuzildi (2026-12-21). Muddat: **2026-12-27**. Har bosqich 1 kunlik ish.
> Har bosqich oxirida: ishlashini tekshirish, testlar, VERSION + CHANGELOG, `python3 scripts/docs_check.py`, `git tag`, deploy.
> Kech qolsak: avval Stage 5 dagi analitika hisoboti qisqaradi (faqat jami sonlar), keyin admin panel. Sayt va bot qisqarmaydi (`decisions.md`).

## Boshlashdan oldin — dasturchi o'zi qiladi
- [ ] Vercel akkaunti (GitHub bilan) — 21-dek ertalab
- [ ] Supabase akkaunti va bitta loyiha (region: eng yaqin Yevropa) — 21-dek ertalab
- [ ] Upstash akkaunti va Redis baza — 24-dekgacha
- [ ] BotFather'da bot yaratish, tokenni `web/.env.local` ga yozish — 24-dekgacha
- [ ] Node.js 22 LTS o'rnatilgan (`node -v`)

AI bu akkauntlarni ochmaydi, parol va tokenlarni ko'rmaydi (AGENTS.md: sirlar faqat `.env` da).

## Stage 1 — Poydevor, katalog va do'kon kartochkasi · 0.1.0 · 21-dek
**Maqsad:** ishlab turgan sayt internetda. Do'konni qidirib, kartochkasini ochish mumkin.

**Vazifalar:**
- [ ] `web/` da Next.js 16 + TypeScript + Tailwind loyihasi, ESLint, Vitest
- [ ] Dizayn asoslari: ranglar, shrift, spacing (minimalistik premium), layout, header/footer, mobil menyu
- [ ] Supabase migratsiyasi: barcha jadvallar, RLS, `pg_trgm` indeksi
- [ ] `seed.sql`: Infinity Mall — 3 qavat, 10 toifa, 30 do'kon, 6 aksiya (demo, o'ylab topilgan)
- [ ] `lib/search.ts`: normallashtirish (oʻ/o'/o‘, kirill→lotin) + unit testlar
- [ ] `/stores`: qidiruv, toifa va qavat filtrlari, "Aksiya bor" filtri, serverda render
- [ ] `/stores/[slug]`: rasmlar, tavsif, mahsulot turlari, qavat, ish vaqti, telefon, Telegram, Instagram, "O'xshash do'konlar"
- [ ] `/api/events` + `lib/events.ts`: `search`, `search_zero`, `store_view`, `contact_click`
- [ ] `/api/health` → `{ status: "ok", version }`
- [ ] Vercel'ga deploy, env o'zgaruvchilar, jonli URL

**Definition of Done:**
- [ ] Jonli URL da "nike" yoki "poyabzal" qidiruvi to'g'ri do'konlarni chiqaradi, kirillcha "найк" ham ishlaydi
- [ ] Kartochka 360 px telefonda to'g'ri ko'rinadi
- [ ] `events` jadvalida qidiruv va ko'rish hodisalari paydo bo'ladi
- [ ] Testlar: search normallashtirish, events validatsiyasi — `npm test` yashil
- [ ] VERSION = 0.1.0, CHANGELOG, `git tag -a v0.1.0`

## Stage 2 — Interaktiv qavat xaritasi · 0.2.0 · 22-dek
**Maqsad:** do'konni bossa, xarita kerakli qavatda ochilib, do'konni yoritadi.

**Vazifalar:**
- [ ] 3 ta qavat SVG sxemasi (Figma/Inkscape), har do'kon zonasi `id = unit_code`; kirish, lift, eskalator, hojatxona belgilari
- [ ] `FloorMap` komponenti: qavat almashtirgich, zona yoritish, zoom/pan (`react-zoom-pan-pinch`), zonani bossa — do'kon nomi va kartochkaga havola
- [ ] `/map?store=slug` deep link: kerakli qavat + yoritish + markazlash
- [ ] Xarita yonida ro'yxat ko'rinishi (accessibility), zonalar klaviatura bilan fokuslanadi
- [ ] Kartochkadagi "Xaritada ko'rish" ulanadi; `map_open` hodisasi
- [ ] Test: har bir do'konning `unit_code` i o'z qavati SVG faylida bor ("noto'g'ri do'konni ko'rsatmaslik", TZ)

**Definition of Done:**
- [ ] 30 do'konning har biri uchun "Xaritada ko'rish" to'g'ri zonani yoritadi (test + qo'lda 5 ta tekshiruv)
- [ ] Telefonda pinch-zoom va bosish ishlaydi
- [ ] VERSION = 0.2.0, CHANGELOG, tag, deploy

## Stage 3 — Bosh sahifa va aksiyalar · 0.3.0 · 23-dek
**Maqsad:** savdo markazining "vitrinasi" va aksiyalar bo'limi.

**Vazifalar:**
- [ ] Bosh sahifa: hero (demo surat/video o'rniga rasm), qidiruv maydoni, toifa tugmalari, joriy aksiyalar, ish vaqti, manzil, kontaktlar (`settings`)
- [ ] `/promotions` va `/promotions/[id]`: faqat faol aksiyalar, do'konga havola, muddat
- [ ] `promo_view` hodisasi
- [ ] SEO: metadata, Open Graph, `sitemap.xml`, `robots.txt`
- [ ] Test: faol aksiya filtri (boshlanmagan / tugagan / faol)
- [ ] Mobil sayqal: 360 px, Lighthouse mobil tekshiruvi

**Definition of Done:**
- [ ] Muddati o'tgan aksiya ko'rinmaydi (test + qo'lda)
- [ ] Asosiy ma'lumot 2–3 bosishda topiladi (TZ qabul mezoni)
- [ ] Lighthouse mobil Performance ≥ 80 yoki sababi yozilgan
- [ ] VERSION = 0.3.0, CHANGELOG, tag, deploy

## Stage 4 — Telegram bot · 0.4.0 · 24-dek
**Maqsad:** sayt bilan bitta bazadan ishlaydigan bot.

**Vazifalar:**
- [ ] grammY bot, `/api/telegram` webhook, secret header tekshiruvi
- [ ] Menyu: Do'kon topish, Toifalar, Aksiyalar, Qavatlar xaritasi, Manzil va ish vaqti, Bog'lanish
- [ ] Qidiruv natijasi: do'kon kartochkasi + [Xaritada ko'rish] [Saytda ochish] tugmalari
- [ ] `/start store_<slug>` deep link; saytdagi kartochkada "Telegram'da ochish"
- [ ] Hodisalar `source = bot`; rate limiting (Upstash)
- [ ] `npm run bot:dev` (lokal polling) va `npm run bot:set-webhook` skriptlari
- [ ] Testlar: handlerlar (qidiruv, aksiyalar) mock bilan

**Definition of Done:**
- [ ] Botda "nike" qidiruvi saytdagi bilan bir xil natija beradi
- [ ] Admin bazada aksiyani o'zgartirsa, bot darrov yangisini ko'rsatadi
- [ ] Noto'g'ri secret bilan so'rov 401 oladi
- [ ] VERSION = 0.4.0, CHANGELOG, tag, deploy

## Stage 5 — Admin panel va analitika · 0.5.0 · 25-dek
**Maqsad:** marketing xodimi kontentni boshqaradi, rahbariyat hisobot ko'radi.

**Vazifalar:**
- [ ] `/admin/login` (Supabase Auth), `admins` tekshiruvi, login rate limit
- [ ] Do'konlar: ro'yxat, qo'shish, tahrirlash, o'chirish, rasm yuklash (Storage), zod validatsiya
- [ ] Aksiyalar: qo'shish, tahrirlash, muddat, nashr qilish
- [ ] `/admin/analytics`: davr (kun/hafta/oy); qidiruvlar, eng ko'p qidirilganlar, "0 natija" qidiruvlar, kartochka ko'rishlar, kontakt bosishlar, aksiya ko'rishlar; sayt/bot bo'yicha
- [ ] Izoh: "Sayt ko'rishlari savdo markaziga tashrif emas" (TZ)
- [ ] `audit_log` (vaqt qolsa)
- [ ] **Mustaqil review** (yangi sessiya): admin auth, RLS, webhook, rate limit — topilganlari `decisions.md` / `lessons.md` ga

**Definition of Done:**
- [ ] Admin bo'lmagan foydalanuvchi `/admin` ga kira olmaydi (test)
- [ ] Yangi aksiya saytda va botda paydo bo'ladi
- [ ] Hisobot kun/hafta/oy bo'yicha to'g'ri sonlarni ko'rsatadi (test: SQL agregatsiya)
- [ ] VERSION = 0.5.0, CHANGELOG, tag, deploy

## Ship — yakuniy reliz · 1.0.0 · 26-dek (Faza 5)
- [ ] `docs/DEPLOY.md`: noldan deploy, env ro'yxati, webhook o'rnatish, **rollback**
- [ ] Playwright smoke: qidiruv → kartochka → xarita
- [ ] README: jonli havola, screenshotlar (demo ma'lumot bilan)
- [ ] Deploydan keyin `GET /api/health` tekshiruvi
- [ ] VERSION = 1.0.0, CHANGELOG, `git tag -a v1.0.0`
- [ ] Zaxira vaqt: xatolarni tuzatish

## Reflect · 27-dek (Faza 6)
- [ ] `PORTFOLIO.md` (dasturchi o'z so'zlari bilan), `ai-log/PROGRESS.md`, topshirish

## Vaqt qolsa (P2)
- Rus tili (`/ru`), kirillcha A–Z indeks
- Ijarachi kabineti va moderatsiya
- Supabase'ni uxlatmaslik uchun kunlik ping (Vercel Cron)
