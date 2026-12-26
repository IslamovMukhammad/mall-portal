# Rivojlanish bosqichlari (Stages)

> Faza 3 da tuzildi (2026-12-21). Muddat: **2026-12-27**. Har bosqich 1 kunlik ish.
> Har bosqich oxirida: ishlashini tekshirish, testlar, VERSION + CHANGELOG, `python3 scripts/docs_check.py`, `git tag`, deploy.
> **2026-12-21 yangilandi** (`decisions.md`: "Scope grows"): admin panel, ijarachilar, kuponlar, Wi-Fi monitori qo'shildi; bosqichlar 4–8 qayta raqamlandi.
> **Qisqartirish yo'q** (dasturchi qarori, 2026-12-21): hamma bosqich to'liq va professional darajada. 1–2 kun qolganda (25-dek) holatni birga baholaymiz.

## Boshlashdan oldin — dasturchi o'zi qiladi
- [x] Vercel akkaunti (GitHub bilan) — 21-dek ertalab
- [x] Supabase akkaunti va bitta loyiha (region: eng yaqin Yevropa) — 21-dek ertalab
- [x] Upstash akkaunti va Redis baza — 24-dekgacha
- [x] BotFather'da bot yaratish, tokenni `web/.env.local` ga yozish — 24-dekgacha
- [x] Node.js 22 LTS o'rnatilgan (`node -v`)

AI bu akkauntlarni ochmaydi, parol va tokenlarni ko'rmaydi (AGENTS.md: sirlar faqat `.env` da).

## Stage 1 — Poydevor, katalog va do'kon kartochkasi · 0.1.0 · ✅ 21-dek
**Maqsad:** ishlab turgan sayt internetda. Do'konni qidirib, kartochkasini ochish mumkin.

**Vazifalar:**
- [x] `web/` da Next.js 16 + TypeScript + Tailwind loyihasi, ESLint, Vitest
- [x] Dizayn asoslari: ranglar, shrift, spacing (minimalistik premium), layout, header/footer, mobil menyu
- [x] Supabase migratsiyasi: barcha jadvallar, RLS, indekslar
- [x] `seed.sql`: Infinity Mall — 3 qavat, 10 toifa, 30 do'kon, 6 aksiya (demo, o'ylab topilgan)
- [x] `lib/search.ts`: normallashtirish (oʻ/o'/o‘, kirill→lotin) + unit testlar
- [x] `/stores`: qidiruv, toifa va qavat filtrlari, "Aksiya bor" filtri, serverda render
- [x] `/stores/[slug]`: rasmlar, tavsif, mahsulot turlari, qavat, ish vaqti, telefon, Telegram, Instagram, "O'xshash do'konlar"
- [x] `/api/events` + `lib/events.ts`: `search`, `search_zero`, `store_view`, `contact_click`
- [x] `/api/health` → `{ status: "ok", version }`
- [x] Vercel'ga deploy, env o'zgaruvchilar, jonli URL

**Definition of Done:**
- [x] Jonli URL da "nord" yoki "poyabzal" qidiruvi to'g'ri do'konlarni chiqaradi, kirillcha "норд" ham ishlaydi
- [x] Kartochka 360 px telefonda to'g'ri ko'rinadi
- [x] `events` jadvalida qidiruv va ko'rish hodisalari paydo bo'ladi
- [x] Testlar: search normallashtirish, events validatsiyasi — `npm test` yashil
- [x] VERSION = 0.1.0, CHANGELOG, `git tag -a v0.1.0`

## Stage 2 — Interaktiv qavat xaritasi · 0.2.0 · ✅ 21-dek
**Maqsad:** do'konni bossa, xarita kerakli qavatda ochilib, do'konni yoritadi.

**Vazifalar:**
- [x] 3 ta qavat SVG sxemasi (Figma/Inkscape o'rniga kodda, `lib/floorplan.ts`), har do'kon zonasi `id = unit_code`; kirish, lift, eskalator, hojatxona belgilari
- [x] `FloorMap` komponenti: qavat almashtirgich, zona yoritish, zoom/pan (`react-zoom-pan-pinch`), zonani bossa — do'kon nomi va kartochkaga havola
- [x] `/map?store=slug` deep link: kerakli qavat + yoritish + markazlash
- [x] Xarita yonida ro'yxat ko'rinishi (accessibility), zonalar klaviatura bilan fokuslanadi
- [x] Kartochkadagi "Xaritada ko'rish" ulanadi; `map_open` hodisasi
- [x] Test: har bir do'konning `unit_code` i o'z qavati SVG faylida bor ("noto'g'ri do'konni ko'rsatmaslik", TZ)

**Definition of Done:**
- [x] 30 do'konning har biri uchun "Xaritada ko'rish" to'g'ri zonani yoritadi (test + qo'lda 5 ta tekshiruv) (26-dek: 30 tasi ham brauzerda tekshirildi)
- [x] Telefonda pinch-zoom va bosish ishlaydi (26-dek: Pixel 7 emulyatsiyasida, haqiqiy telefonda emas)
- [x] VERSION = 0.2.0, CHANGELOG, tag, deploy

## Stage 3 — Bosh sahifa va aksiyalar · 0.3.0 · ✅ 21-dek
**Maqsad:** savdo markazining "vitrinasi" va aksiyalar bo'limi.

**Vazifalar:**
- [x] Bosh sahifa: hero (demo surat/video o'rniga rasm), qidiruv maydoni, toifa tugmalari, joriy aksiyalar, ish vaqti, manzil, kontaktlar (`settings`)
- [x] `/promotions` va `/promotions/[id]`: faqat faol aksiyalar, do'konga havola, muddat
- [x] `promo_view` hodisasi
- [x] SEO: metadata, Open Graph, `sitemap.xml`, `robots.txt`
- [x] Test: faol aksiya filtri (boshlanmagan / tugagan / faol)
- [x] Mobil sayqal: 360 px, Lighthouse mobil tekshiruvi

**Definition of Done:**
- [x] Muddati o'tgan aksiya ko'rinmaydi (test + qo'lda)
- [x] Asosiy ma'lumot 2–3 bosishda topiladi (TZ qabul mezoni)
- [x] Lighthouse mobil Performance ≥ 80 yoki sababi yozilgan
- [x] VERSION = 0.3.0, CHANGELOG, tag, deploy

## Stage 4 — UI: qorong'i tema va tushunarli xarita · 0.4.0 · ✅ 21-dek
**Maqsad:** sayt qorong'i temada ham chiroyli; xaritada do'kon turi, qulayliklar va yo'nalish bir qarashda tushuniladi (`docs/brainstorm/03`).

**Vazifalar:**
- [x] Rang tokenlari uchun qorong'i qiymatlar, `on-ink` tokeni, xaritadagi `#fff` → token
- [x] Tema almashtirgich (Avtomatik / Yorug' / Qorong'i), `localStorage`, ochilishda chaqnashsiz
- [x] X1 zonada toifa belgisi · X2 toifa bo'yicha belgilash + qavat tugmalarida son · X3 tanlanmaganlarni xiralashtirish + pin
- [x] X4 lift/eskalator/WC/kirish SVG piktogrammalari + afsona · X5 yo'lak va do'kon ranglari · X6 ikki qatorli nomlar · X7 har qavatda yo'nalish
- [x] Testlar: kontrast (tokenlar juftligi ≥ 4.5), toifa bo'yicha belgilash mantiqi

**Definition of Done:**
- [x] Ikkala temada Lighthouse Accessibility 100, Performance ≥ 80
- [x] 360 px va desktop'da tekshirildi; VERSION = 0.4.0, CHANGELOG, tag, deploy

## Stage 5 — Telegram bot · 0.5.0 · ✅ 21-dek
**Maqsad:** sayt bilan bitta bazadan ishlaydigan bot (kupon olish Stage 7 da qo'shiladi).

**Vazifalar:**
- [x] grammY bot, `/api/telegram` webhook, secret header tekshiruvi
- [x] Menyu: Do'kon topish, Toifalar, Aksiyalar, Qavatlar xaritasi, Manzil va ish vaqti, Bog'lanish
- [x] Qidiruv natijasi: do'kon kartochkasi + [Xaritada ko'rish] [Saytda ochish]; `/start store_<slug>`
- [x] Hodisalar `source = bot`; rate limiting (Upstash); `bot:dev`, `bot:set-webhook` skriptlari; testlar

**Definition of Done:**
- [x] Botdagi qidiruv saytdagi bilan bir xil; noto'g'ri secret → 401; VERSION = 0.5.0, tag, deploy

## Stage 6 — Mehmonlar uchun: parkovka, qanday borish, biz haqimizda, ijara · 0.6.0 · ✅ 21-dek
**Maqsad:** tashrifni uydan rejalashtirish uchun hamma ma'lumot bitta saytda (namuna: tcmall.uz, `docs/research/tcmall-teardown-2026-12-21.md`, reja: `docs/brainstorm/05-tcm-asosida-yangi-bolimlar.md`).

**Vazifalar:**
- [x] Faktlar moduli (`web/src/lib/mall.ts`): maydonlar xarita geometriyasidan, parkovka va tariflar, kontaktlar; testlar
- [x] Header 2.0 (info-satr, to'liq menyu), Footer 2.0
- [x] `/parking` (kalkulyator, zonalar sxemasi), `/how-to-get-here` (sxematik xarita), `/about`, `/leasing`, `/contacts`, `/careers`
- [x] Bosh sahifa: rasmli hero, tashrif havolalari, "Infinity Mall ichida"
- [x] Xarita: yangi xizmat belgilari, kompyuterda popover, telefonda pastdagi karta
- [x] 7 ta rasm (Gemini), faktlarga mosligi tekshirildi

**Definition of Done:**
- [x] 360 px da gorizontal skroll yo'q, ikkala temada Lighthouse a11y/BP/SEO 100, CLS 0; VERSION = 0.6.0, tag

## Stage 7 — Keng layout va mall uslubidagi tuzilma · 0.7.0 · ✅ 21-dek
**Maqsad:** dasturchi ko'rsatgan kamchiliklarni TCM tuzilmasi bo'yicha tuzatish (`docs/brainstorm/06-tcm-tuzilmasi-boyicha-qayta-dizayn.md`).

**Vazifalar:**
- [x] Keng `shell` konteyner (max 1600 px), bo'limlarni fon bilan ajratish
- [x] Bosh sahifa mall haqida: 4 ta bo'lim kartasi, tanlangan do'konlar bandi, aksiya kartalari, qavatlar
- [x] Do'konlar: guruhlangan toifalar (chapda), kartalar to'ri, telefonda "Toifalar" tugmasi
- [x] Qanday borish: tablar, 5 ta transport turi, sxemada yo'l
- [x] Header 3 qismli, xaritada zoom tugmalari xarita ustida

**Definition of Done:**
- [x] 360 px da yon skroll yo'q; Lighthouse a11y/BP/SEO 100; VERSION = 0.7.0, tag

## Stage 8 — Admin yadrosi, rollar, hisobotlar · 0.10.0 (8–10-bosqichlar birga) · ✅ 26-dek
**Maqsad:** xodimlar kontentni boshqaradi, rahbariyat hisobot oladi.

**Vazifalar:**
- [x] Bitta SQL fayl: 0002–0004 migratsiyalari, PGlite'da sinalgan (`web/supabase/run-once/`)
- [x] `/admin` login (Supabase Auth), rollar: superadmin, kontent-menejer, ijarachi, analitik; rate limit
- [x] Do'konlar va aksiyalar CRUD, rasm yuklash, `audit_log` (trigger), ijarachi aksiyasini tasdiqlash
- [x] Dashboard: bugungi KPI va e'tibor talab qiladigan ishlar
- [x] Analitika: kun/hafta/oy, manba (sayt/bot), top va "0 natija" qidiruvlar, do'kon voronkasi; CSV va Excel eksport; chop etiladigan hisobot
- [x] Mustaqil review, ikki bosqichda: 17 ta topilma, critical/high yo'q, hammasi tuzatildi yoki asoslandi

**Definition of Done:**
- [x] Rolsiz foydalanuvchi `/admin` ga kira olmaydi, ijarachi faqat o'z do'konini ko'radi (unit va brauzer testlari); eksport fayli ochiladi
- [x] Dasturchi haqiqiy bazada SQL'ni ishga tushirib, panelga kirdi

## Stage 9 — Ijarachilar, kuponlar, savdo · 0.10.0 · ✅ 26-dek
**Vazifalar:**
- [x] Ijarachi profili: kompaniya, mas'ul shaxs, shartnoma muddati (60 kun qolganda belgilanadi), tier va aksiya limiti; do'kon holati
- [x] Kuponlar: xodim yoki ijarachi yaratadi, bot orqali beriladi (rozilik so'raladi), do'konda kod bilan yopiladi
- [x] Savdo (demo): qo'lda yoki CSV; oy va tier bo'yicha grafik
- [x] Maxfiylik siyosati sahifasi va botda `/ochirish` — ASSUMPTION, yurist ko'rigi kerak

**Definition of Done:**
- [x] Kupon limiti va muddati testlangan; bir kupon ikki marta ishlatilmaydi

## Stage 10 — Wi-Fi va tarmoq monitori (simulyatsiya) · 0.10.0 · ✅ 26-dek
**Vazifalar:**
- [x] Ma'lumot modeli: access point'lar (qavat, joy, sig'im, holat), soatlik yuklama (`web/src/lib/wifi/`)
- [x] Simulyator: kunlik yuklama, dam olish kunlari, ba'zan nosozlik; bazaga yozilmaydi, ekranda "Simulyatsiya" belgisi
- [x] Admin: xaritada AP'lar (yashil/sariq/qizil), onlayn foydalanuvchilar grafigi, nosozliklar jurnali
- [x] Captive portal demo sahifasi `/wifi` (telefon + ekrandagi test kodi + rozilik)
- [x] Haqiqiy kontroller uchun `WifiProvider` interfeysi

**Definition of Done:**
- [x] Simulyatsiya deterministik testlangan; VERSION = 0.10.0

## Ship — yakuniy reliz · 1.0.0 · ✅ 26-dek (Faza 5)
- [x] `docs/DEPLOY.md`: noldan deploy, env ro'yxati, webhook o'rnatish, **rollback**
- [x] Playwright smoke: qidiruv → kartochka → xarita (`web/e2e/site.spec.ts`), admin login
- [x] README: jonli havola, screenshotlar; `GET /api/health`; VERSION = 1.0.0, tag
- [x] Dasturchi jonli panelga kirdi va bitta kuponni botdan kassagacha sinadi

## Demo kontent va dizayn sahifasi · 1.1.0 · ✅ 26-dek
- [x] 30 do'kon surati, Telegram tugmasi, uzoq muddatli aksiya va kuponlar (`0005_demo_content.sql`)
- [x] `docs/design/`, testlardan o'tmagan versiya deploy bo'lmaydi

## Reflect · ✅ 26-dek (Faza 6)
- [x] `PORTFOLIO.md` (dasturchi o'z so'zlari bilan), `ai-log/PROGRESS.md`, topshirish

## Keyingi bosqichlar (hujjatda)
- Haqiqiy Wi-Fi kontroller va SMS provayder integratsiyasi, POS/fiskal savdo integratsiyasi
- TZ ning MVP qismidan qolganlar: rus tili, 2FA, adminlar va sozlamalar sahifasi, tashriflar soni, do'konlar importi, zaxira nusxa (to'liq ro'yxat: `PRD.md`, 7-bo'lim)
