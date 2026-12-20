# Research

> Faza 2. Har bir fakt manba havolasi va tekshirilgan sana bilan. Faktlar va fikrlar alohida.

- **Sana:** 2026-12-20 (barcha manbalar shu kuni tekshirildi)
- **Belgilar:** **[F]** — fakt: sahifa manbasida, rasmiy sahifada yoki registry'da ko'rilgan. **[V]** — vendor yoki uchinchi tomon da'vosi. **[O]** — bizning fikrimiz.
- **Qanday qilindi:**
  - 3 ta parallel AI research: (1) O'zbekiston va MDH, (2) Osiyo, Yaqin Sharq, Yevropa, AQSh hamda xarita vendorlari, (3) texnik stack.
  - Saytlarning HTML kodi `curl` va brauzer bilan ochildi. Framework va vendor izlari qidirildi: `/_next/`, `/wp-content/`, `mapplic`, `2gis`.
  - Versiyalar npm/PyPI registry'dan olindi, narxlar rasmiy pricing sahifalaridan.
  - Gemini Deep Research (umumiy, hududlar bo'yicha keng): natijasi **6-bo'limda**, belgisi **[G]**.

## 1. O'xshash loyihalar

### 1.1 O'zbekiston

| Savdo markazi | Havola | Nimasi yaxshi | Nimasi yomon |
|---|---|---|---|
| **Tashkent City Mall** | [tcmall.uz/ru](https://tcmall.uz/ru) | **[F]** Qidiruv, 14 toifa chipi, qavat filtri, "Aksiya bor", "Sodiqlik dasturi", "Vaqtincha yopiq" filtrlari. **[F]** Xarita: **Mapplic** (SVG, 6 qavat, har qavatga alohida SVG). Kartochkadagi "Показать на схеме" `/ru/scheme?location=s250` ga o'tib, do'konni belgilaydi. Tillar: uz/ru/en | **[F]** Stack: Next.js + Strapi CMS (GraphQL). **[O]** Katalog faqat brauzerda (client-side) chiziladi: qidiruv tizimlari va havola previewlari bo'sh ro'yxat ko'radi. Telegram faqat kanal (7 058 obunachi) |
| **Samarqand Darvoza** | [sdmall.uz](https://sdmall.uz) | **[F]** Qidiruv, toifa, qavat (1–5), saralash, "Действуют акции" filtri, kartochkada "O'xshash do'konlar". **[F]** "Spot Shop" ilovasi: ilovadagi QR kod bilan chiqishda **bepul parking** | **[F]** O'z xaritasi yo'q: Yandex Maps indoor'ga havola beradi. WordPress. Telegram kanali 1 123 obunachi |
| **Riviera Mall** | [riviera-mall.uz](https://riviera-mall.uz) | **[F]** Mapplic 7.0.1 (WordPress plagini), 3 qavat | **[F]** Telegram kanali "КАНАЛ ПЕРЕЕХАЛ" (o'lik). Sayt faqat ruscha. "Сайт обновляется!" banneri turibdi |
| **Compass Mall** | [compassmall.uz](https://compassmall.uz) | Har brendga alohida sahifa | **[F]** `/all-stores/` **buzuq**: faqat "Добавить комментарий" bloklari chiqadi. `/navigation/` bo'sh. WordPress + Elementor |
| **Magic City** | [magiccity.uz](https://magiccity.uz) | uz/ru/en | **[F]** Do'konlar katalogi yo'q (`/shopping` — faqat matn). `viewport` meta tegi yo'q, ya'ni mobil uchun moslashmagan |
| Next, Mega Planet, Parus | nextmall.uz, megaplanet.uz, parus.uz | — | **[F]** Saytlar javob bermaydi yoki faqat hosting sahifasi chiqadi |

**[F] Yandex Maps indoor** (Afisha.uz, 2026-09-14): Toshkentda qavatlar orasida marshrut (zinapoya, lift, eskalator bilan) TCM, Samarqand Darvoza, Riviera, Compass va Atlas Chimgan uchun ishlaydi. Samarqandda: Family Park, Makon Mall, M. Baraka. [Afisha](https://www.afisha.uz/ru/gorod/2026/09/14/yandex-maps)

**[O] Xulosa:** O'zbekistondagi 7 ta nomzoddan 3 tasining sayti ishlamaydi, 1 tasining katalogi buzuq. Eng kuchlisi TCM. Telegram hamma joyda faqat **bir tomonlama kanal**, interaktiv bot hech qayerda topilmadi. Bu — bo'sh nisha. Yandex marshrutni bepul beradi. Shuning uchun biz marshrutda emas, **dolzarblik, aksiyalar, bot va Telegram'ga bog'liqlikda** ustun bo'lishimiz kerak.

### 1.2 MDH

| Savdo markazi | Havola | Nimasi yaxshi | Nimasi yomon |
|---|---|---|---|
| **MEGA Qozog'iston** | [mega.kz/en](https://mega.kz/en) | **[F]** **Inline SVG xarita** (~834 shakl), qidiruv bilan. Bitta backend bir nechta savdo markaziga xizmat qiladi (`?mega_name=`). MEGA Family ilovasi: parking to'lovi, aksiyalar | **[F]** Nuxt 3, accessiBe vidjeti. **[O]** Og'ir sahifa |
| **MEGA Rossiya** | [mega.ru](https://mega.ru) | **[F]** **Bot @mega_rus_bot** ("MEGA Friends"): chek skanerlab ball yig'iladi. Bu topilgan **yagona interaktiv bot** | **[F]** 1C-Bitrix, bot-himoya cookie tekshiruvi |
| **Dostyk Plaza** (Almati) | [dostykplaza.kz](https://dostykplaza.kz) | **[F]** **2GIS Floors Widget** embed qilingan: `widget.showFirm(firmId)` do'konni belgilaydi | **[F]** 1C-Bitrix |
| **Keruen** (Astana) | [keruen.kz/karta](https://keruen.kz/karta) | Toifalar, aksiyalar | **[F]** Har qavat **PNG rasm + HTML `<map>`** hotspotlari. **[O]** Masshtabda xira, mobilda noqulay |
| **Aviapark** (Moskva) | [aviapark.com](https://aviapark.com) | **[F]** ~30 toifa, qidiruv, navigatsiya terminallari, "Mashinam qayerda?" xizmati, AVIAPARK Club | **[F]** Veb-xarita topilmadi |
| **Evropeisky** (Moskva) | [europe-tc.ru](https://europe-tc.ru) | **[F]** Mapplic, qavat almashtirgich; Telegram kanali 11 562 obunachi | **[F]** `user-scalable=no` (accessibility'ga zarar) |
| **Galeria** (Sankt-Peterburg) | [galeria.spb.ru](https://galeria.spb.ru) | **[F]** Har kartochkada qavat; **lotin va kirill harflarida A–Z indeks** | **[F]** `user-scalable=no` |

### 1.3 Osiyo, Yaqin Sharq, Yevropa, AQSh

| Savdo markazi | Havola | Nimasi yaxshi | Nimasi yomon / stack |
|---|---|---|---|
| **The Dubai Mall** | [thedubaimall.com/en/map](https://thedubaimall.com/en/map) | **[F]** Veb-xarita: **Abuzz** iframe, A→B marshrut bilan. Ilovada 1300+ do'konga turn-by-turn navigatsiya. **[V]** Mappedin case study: 2,8 mln navigatsiya sessiyasi | **[F]** jQuery 3.7, server-rendered. Ilova faqat EN (sharhlarda shikoyat bor) |
| **Mall of the Emirates** | [malloftheemirates.com/en/stores](https://malloftheemirates.com/en/stores) | **[F]** Har kartochkada **qavat va "eng yaqin parking"**. SHARE Rewards: chekni 14 kungacha skanerlash mumkin | **[F]** Next.js, Segment, Akamai |
| **ICONSIAM** (Bangkok) | [iconsiam.com/en/directory](https://iconsiam.com/en/directory) | **[F]** Do'kon ma'lumotida LINE, WeChat, Weibo maydonlari. EN/TH/ZH. ONESIAM super-ilovasi (ball, e-vaucher, eParking) | **[F]** Next.js |
| **Siam Paragon** | [siamparagon.co.th/directory](https://siamparagon.co.th/directory) | **[F]** Qavat bo'yicha do'konlar va **xizmatlar katalogi** (parking to'lov kiosklari, powerbank ijarasi) | **[F]** Next.js, GraphQL |
| **Starfield** (Koreya) | [starfield.co.kr](https://starfield.co.kr) | **[V]** Ilovada qavat bo'yicha bo'sh parking joylari va mashinani topish | **[F]** jQuery, Java (.do). Asosan faqat koreyscha |
| **Westfield London / Mall of Scandinavia** | [westfield.com/…/london/map](https://www.westfield.com/en/united-kingdom/london/map) | **[F]** Xaritada qidiruv, o'z wayfinding'i, Westfield Club | **[F]** Next.js + **Contentful CMS** + URW API, OneTrust, Segment |
| **Mall of America** | [mallofamerica.com/directory](https://mallofamerica.com/directory) | **[F]** **Mappedin Web** embed; do'konlar xaritaga `externalId` orqali bog'langan. Accessibility va parking ma'lumoti | **[F]** Drupal |
| **Simon** (AQShda ~200 ta savdo markazi) | [App Store](https://apps.apple.com/us/app/simon-malls-mills-outlets/id395128180) | **[F]** Mappedin React Native SDK, 3D xarita. Simon+: cashback, chek yuklash, "Mall Walk" qadam mukofotlari | **[F]** Sayt bot-himoya bilan yopiq. Faqat EN |
| **Xitoy (WeChat mini-dasturlari)** | [Tencent Map](https://www.tencent.com/products/tencent-map/) | **[V]** 2000+ indoor xarita, a'zolik, kuponlar, avtomobil raqami orqali parking to'lovi. **Telegram Mini App'ning analogi** | — |

**[O] Umumiy naqsh:** katta mall guruhlari **Next.js + headless CMS** (Contentful, Strapi) ishlatadi. Xarita yo vendordan (Mappedin, Abuzz, 2GIS), yo o'zi chizgan SVG'dan olinadi. Bitta xarita ma'lumoti veb, ilova va kiosklar uchun umumiy.

## 2. Qiyin qismlar va ularni hal qilish usullari

### 2.1 Interaktiv qavat xaritasi

| Usul | Kim ishlatadi | Afzalligi | Kamchiligi | 1 haftalik MVP'ga mosmi [O] |
|---|---|---|---|---|
| **O'zimiz chizgan inline SVG** (`<path id="store-slug">`) | MEGA KZ **[F]** | Bog'liqlik yo'q; belgilash CSS bilan qilinadi; serverda render bo'ladi; SEO | SVG'ni qo'lda chizish kerak (Figma/Inkscape) | **Ha, eng oddiy** |
| Mapplic (tijoriy SVG komponent) | TCM, Riviera, Evropeisky **[F]** | Tayyor zoom va qidiruv | Pullik litsenziya, jQuery merosi | Yo'q (pullik) |
| 2GIS Floors Widget | Dostyk Plaza **[F]** | Bepul embed, qavatlar tayyor | Faqat 2GIS'da bor binolar uchun; dizaynni boshqarib bo'lmaydi | Yo'q (Infinity Mall o'ylab topilgan) |
| Leaflet `CRS.Simple` + rasm | LINE ofis xaritalari **[F]** | Juda katta rejalar uchun yaxshi | **[F]** Barqaror versiya 1.9.4 (2023), 2.0 hali beta; koordinatalar `[y, x]` | **[O]** 3 qavat uchun ortiqcha |
| PNG + `<map>` hotspot | Keruen **[F]** | Juda oddiy | Masshtabda xiralashadi, mobil va accessibility yomon | Yo'q |
| Vendor (Mappedin, Pointr, MapsPeople, Situm, Navigine, 22Miles, Abuzz) | Dubai Mall, MOA, Simon **[F/V]** | Marshrut, 3D, kiosk, ko'k nuqta | **[F/V]** Asosan "contact sales"; MapsIndoors $12k–80k/yil **[V]**; Pointr BLE uskunasini talab qiladi | Yo'q |

- **[F]** Zoom uchun kutubxonalar: `react-zoom-pan-pinch` 4.4.0, `@panzoom/panzoom` 4.6.2 ([npm](https://registry.npmjs.org/react-zoom-pan-pinch)).
- **[F] Accessibility:** SVG elementi faqat havola bo'lsa yoki `tabindex` berilsa fokuslanadi ([W3C SVG-AAM](https://www.w3.org/TR/svg-aam/)). Xarita yonida ro'yxat ko'rinishidagi muqobil ham bo'lishi kerak ([MN.gov](https://mn.gov/mnit/about-mnit/accessibility/maps/web.jsp)).
- **[F] Ma'lumot modeli standarti:** Apple **IMDF**, OGC Community Standard 20-094. U GeoJSON asosida qurilgan: venue, level, unit, opening, amenity ([OGC](https://docs.ogc.org/cs/20-094/)).
- **Haqiqiy DWG/PDF rejadan interaktiv xaritaga** (keyingi bosqich uchun):
  1. Rejadan faqat devorlar va birliklar qatlamlarini olib qolamiz.
  2. Inkscape/QGIS'da SVG yoki GeoJSON qilib chizamiz.
  3. Har bir birlikka bazadagi `store_id` ga teng ID beramiz.
  4. Lift va eskalatorlarni qo'shamiz. Marshrut kerak bo'lsa, yo'laklar grafini ham qo'shamiz (Dijkstra/A*).

### 2.2 Telegram bot

- **[F]** Bot API'ning oxirgi versiyasi 10.5 (2026-11-22). Webhook va polling bir vaqtda ishlamaydi. Webhook faqat 443/80/88/8443 portlarida ishlaydi. `X-Telegram-Bot-Api-Secret-Token` sarlavhasini tekshirish kerak. [core.telegram.org/bots/api](https://core.telegram.org/bots/api)
- **[F]** Deep link: `t.me/<bot>?start=<payload>`, payload 64 belgigacha (`A-Z a-z 0-9 _ -`). [features](https://core.telegram.org/bots/features)
- **[F]** Mini App (keyingi bosqich): `initData` serverda HMAC-SHA256 bilan tekshiriladi. `initDataUnsafe` ga ishonib bo'lmaydi. [webapps](https://core.telegram.org/bots/webapps)
- **[F]** O'zbekistonda Telegram: ~25 mln foydalanuvchi (Wunder Digital, 2026-07) ([Kursiv](https://uz.kursiv.media/2026-07-07/v-kakih-soczsetyah-zalipayut-uzbekistanczy-analiz-digital-rynka/)). 2024 yilda 37 mln aholining "70% dan ortig'i" ([Daryo](https://daryo.uz/2024/06/30/over-70-of-uzbekistans-37-mn-population-utilizes-telegram-pavel-durov/)). Rasmiy statistika yo'q, bular taxmin.
- **[O]** Ko'rilgan savdo markazlarida bot hech narsa qilmaydi, faqat kanal bor. Bot do'kon qidirib, aksiyalarni ko'rsatib, "Xaritada ko'rish" deep link'ini bersa, bu raqobatchilarda yo'q imkoniyat bo'ladi.

### 2.3 Qidiruv: o'zbek lotin ↔ kirill

- **[F]** npm `alifbo` 0.6.1 kirill, eski lotin va **2026 yilgi yangi lotin** alifbosi orasida o'giradi ([npm](https://registry.npmjs.org/alifbo)). npm `lotin-kirill` 1.2.0. PyPI `UzTransliterator` 2.0.2.
- **[F]** Postgres `pg_trgm`: `%` operatori, `similarity()`, GIN indeks ([Postgres docs](https://www.postgresql.org/docs/current/pgtrgm.html)). Supabase'da bu kengaytma bor.
- **[O]** Bazada `search_text` ustuni saqlaymiz: lotin nom + kirilldan lotinga o'girilgan ruscha nom + teglar. Bunda oʻ/o'/o\` kabi variantlar bir xil ko'rinishga keltiriladi. So'rov ham avval lotinga o'giriladi.

### 2.4 Analitika

- **[O]** Postgres'dagi o'zimizning `events` jadvali yetarli. Qidiruv, kartochka, kontakt va aksiya hodisalari yoziladi. Hisobot bitta SQL bilan chiqadi: `date_trunc('day'|'week'|'month')`. Sayt va bot bitta joyda bo'ladi, cookie kerak emas.
- **[F]** Muqobillar: PostHog bepul 1 mln event/oy; Plausible'da bepul tarif yo'q ($9/oy); Vercel Web Analytics Hobby'da 50k event/oy, 1 oy saqlanadi. [PostHog](https://posthog.com/pricing), [Plausible](https://plausible.io/), [Vercel Hobby](https://vercel.com/docs/plans/hobby)
- **[F]** Toshkent saytlarining deyarli hammasida Yandex Metrika, ba'zilarida GA4.

## 3. Stack va vositalar

| Variant | Afzalligi | Kamchiligi | Narx / bepul limit | Manba |
|---|---|---|---|---|
| **Next.js 16.5.3** (App Router) | SSR/SSG, metadata va sitemap, API route'lar bitta repoda; TCM, MOE, ICONSIAM, Westfield ishlatadi | **[O]** Kesh modeli junior uchun murakkab; har oy xavfsizlik relizlari | Bepul (MIT) | [npm](https://registry.npmjs.org/next), [blog](https://nextjs.org/blog) |
| Astro 7.5.2 | Eng yengil statik chiqish | Admin, bot va API uchun qo'shimcha ulash kerak | Bepul | [npm](https://registry.npmjs.org/astro) |
| Nuxt 4.7.1 / SvelteKit | SSR teng darajada kuchli | Kam o'quv resurs | Bepul | [npm](https://registry.npmjs.org/nuxt) |
| **Supabase** (Postgres + Auth + Storage) | Sayt va bot bitta bazada; admin login tayyor; RLS; pg_trgm | **[F]** Bepul loyiha **7 kun harakatsiz qolsa pauza qilinadi**; `service_role` kaliti RLS'ni chetlab o'tadi (faqat serverda saqlanadi) | **[F]** 500 MB DB, 1 GB storage, 5 GB egress, 2 loyiha; Pro $25/oy | [pricing](https://supabase.com/pricing) |
| Neon Postgres | 5 daqiqada nolga tushadi, tez uyg'onadi | Auth va storage yo'q | **[F]** 1 GB, 100 CU-soat/oy | [pricing](https://neon.com/pricing) |
| Turso / PocketBase / Firebase | Katta limitlar / bitta fayl / realtime | SQLite'da pg_trgm yo'q / v0.43 (1.0 gacha) / Functions pullik, NoSQL hisobotni qiyinlashtiradi | Turli | [Turso](https://turso.tech/pricing), [PocketBase](https://pocketbase.io/), [Firebase](https://firebase.google.com/pricing) |
| **Vercel Hobby** | Next.js uchun sozlashsiz; bot webhook'i route handler'da ishlaydi | **[F]** "Personal, non-commercial use"; limitdan oshsa 30 kunga pauza | **[F]** 1 mln function chaqiruvi, 100 GB trafik, funksiya 300 s gacha; Pro $20/oy | [hobby](https://vercel.com/docs/plans/hobby), [terms](https://vercel.com/terms) |
| Cloudflare Workers | 100k so'rov/kun | **[F]** So'rovga 10 ms CPU; Next.js OpenNext orqali | Bepul | [pricing](https://developers.cloudflare.com/workers/platform/pricing/) |
| Render / Railway (bepul) | Doimiy server uslubi | **[F]** 15 daqiqa yoki 5–10 daqiqada uxlaydi, ~1 daqiqada uyg'onadi (webhook uchun yomon); Render Postgres 30 kunda o'chadi | 750 soat / $5 kredit | [Render](https://render.com/docs/free), [Railway](https://railway.com/pricing) |
| **grammY** 1.48.0 (TS) | `webhookCallback` Next.js adapteri; faol (2026-11-22) | Standart timeout 10 s | Bepul | [npm](https://registry.npmjs.org/grammy), [deploy](https://grammy.dev/guide/deployment-types) |
| Telegraf | Mashhur | **[F]** Oxirgi relizi 2024-02-29, eskirgan | Bepul | [npm](https://registry.npmjs.org/telegraf) |
| aiogram 3.34.0 (Python) | UZ/MDHda mashhur | Ikkinchi til va ikkinchi deploy | Bepul | [PyPI](https://pypi.org/pypi/aiogram/json) |
| Payload CMS 3.97 / Directus | Tayyor admin panel | Payload 5 kunda o'rganish uchun og'ir; **[F]** Directus self-host faqat <$5M daromadda bepul, Cloud $89/oy dan | — | [Payload](https://payloadcms.com/docs/getting-started/what-is-payload), [Directus](https://directus.com/pricing) |
| @upstash/ratelimit 2.2.4 | Serverless'da rate limiting | Yana bitta akkaunt | **[F]** 500k komanda/oy | [pricing](https://upstash.com/pricing/redis) |

## 4. AI modellar / API lar

MVP'da AI kerak emas. **[V]** Dostyk Plaza saytida uchinchi tomon "AI-assistent" vidjetiga o'xshash narsa yuklanadi (tasdiqlanmagan). **[O]** Bu keyingi bosqich uchun g'oya: botda "Menga sport poyabzali kerak" degan erkin so'rovni tushunish.

## 5. Tavsiya (fikr, fakt emas)

**[O] Stack:** bitta repoda **Next.js 16** (App Router, TypeScript, Tailwind) + **Supabase** (Postgres, Auth, Storage) + **Vercel**.
- **Bot:** **grammY**, Next.js'ning `/api/telegram` webhook route'ida.
- **Xarita:** **o'zimiz chizgan inline SVG** (`react-zoom-pan-pinch` bilan).
- **Analitika:** o'zimizning **`events` jadvali**.
- **Qidiruv:** **pg_trgm** + transliteratsiya qilingan `search_text`.
- **Rate limiting:** **Upstash**.

**Nega:**
- Bitta til (TypeScript), bitta deploy va bitta baza. Har bir qismning rasmiy bepul tarifi bor.
- Bot va sayt kodni (turlar, so'rovlar) umumiy ishlatadi. Bu TZ'dagi "sayt bilan bir bazaga ulangan" talabini bevosita bajaradi.
- O'zbekistondagi eng kuchli sayt (TCM) va dunyodagi katta guruhlar ham Next.js ishlatadi.

**Asosiy muqobil:** Python **aiogram 3** bot + FastAPI (Railway, $5/oy) + Astro sayt, umumiy Supabase. Dasturchi Python'da kuchliroq bo'lsa yoki bot keyinchalik og'ir ishlarni bajarsa (minglab odamga xabar tarqatish) bu yaxshiroq.

**Raqobatchilardan olinadigan g'oyalar (PRD'ga taklif sifatida, buyurtmachi talabi emas):**
1. Do'kondan xaritaga deep link: `/map?store=slug` (TCM).
2. "Aksiya bor" va "Vaqtincha yopiq" filtrlari (TCM, Samarqand Darvoza).
3. Kartochkada "O'xshash do'konlar" (Samarqand Darvoza).
4. Kartochkada eng yaqin kirish yoki parking (MOE).
5. Xizmatlar ham qidiriladi: hojatxona, namozxona, bankomat (Siam Paragon).
6. Lotin va kirill A–Z indeksi (Galeria).
7. Bot haqiqiy ish qilsin: qidiruv va aksiyalar (MEGA Friends bot kanaldan ko'ra ko'proq foydali).
8. Xarita yonida doim ro'yxat ko'rinishi turadi (accessibility).
9. Katalog serverda render qilinadi (TCM xatosini takrorlamaymiz).

**Xavflar:**
1. **[F]** Vercel Hobby tijoriy bo'lmagan foydalanish uchun. Portfolio demo uchun bu mos. Haqiqiy savdo markazi uchun Pro ($20/oy) yoki boshqa hosting kerak. → `OPEN_QUESTIONS.md` (byudjet, savol #10).
2. **[F]** Supabase'ning bepul loyihasi 7 kun harakatsiz qolsa pauza qilinadi. Demo uchun kunlik ping, prod uchun Pro ($25/oy).

## 6. Gemini Deep Research natijalari

- **To'liq hisobot:** [docs/research/gemini-deep-research-2026-12-20.md](research/gemini-deep-research-2026-12-20.md). Gemini chati: [gemini.google.com](https://gemini.google.com/app/8d19b7d090e0e302).
- **Jarayon:** Gemini 3 marta ishga tushirildi. Birinchi ikki brief (biri MVP'ga bog'langan, biri juda uzun) "Generating research plan" bosqichida 10 daqiqadan ortiq qotib qoldi. Uchinchi, qisqa va umumiy brief 8 daqiqada tugadi.
- **Qamrov:** O'rta Osiyo (UZ, KZ, KG, TM; TJ bo'yicha ma'lumot topilmadi), Rossiya, Turkiya, Yevropa, Yaqin Sharq, Osiyo.
- **Ishonchlilik:** Gemini manbalarning bir qismi vendor marketingi ekanini o'zi ham aytadi. Quyidagilar Gemini da'volari: belgisi **[G]**. Biz ularni alohida tekshirmadik.

### 6.1 Bizning research'da yo'q edi, Gemini qo'shdi

| Topilma | Hudud | Bizga nima beradi [O] |
|---|---|---|
| **[G]** Asia Mall (Bishkek): MBank ilovasidagi QR bilan parking to'lovi; 400 KGS dan ortiq chekni skanerlasa, bepul parking kuponi beriladi ([asiamall.kg](https://www.asiamall.kg/en/parking-space)) | Qirg'iziston | Bank ilovasi orqali "ilovasiz" to'lov. Bizda Click/Payme bilan keyingi bosqich |
| **[G]** Smart Plaza super-ilovasi (Dostyk Plaza + Shymkent Plaza): aksiyalar, kino, bonus bilan parking. Sharhlarda **ortiqcha shaxsiy ma'lumot so'rash** va QR to'lovda ilovaning qulashi tanqid qilingan | Qozog'iston | **Anti-pattern:** ro'yxatdan o'tmasdan ishlash. Bu bizning A5 taxminimizni tasdiqlaydi |
| **[G]** Dostyk Plaza: AUSS (Watcom) ijarachilar savdosini avtomatik yig'adi, VCS (Watcom) tashrif buyuruvchilarni sanaydi; har bir kirish bo'yicha trafik ulushi ochiq e'lon qilingan ([indicators](https://dostykplaza.kz/en/indicators/)) | Qozog'iston | TZ'dagi "haqiqiy tashrifni alohida hisoblagich bilan o'lchash" talabining real misoli |
| **[G]** Afimall City: AFI CLUB, chekdagi QR bilan ball, parkingni 100% gacha to'lash mumkin. Hello Park: Telegram bot **va** MAX chatbot orqali cashback | Rossiya | Bot sodiqlik kanali sifatida (MEGA Friends bilan birga) |
| **[G]** Zorlu World: Bluetooth bilan jonli navigatsiya, "Mashinamni top", avtomobil raqami bo'yicha parking, valet chaqirish | Turkiya | Premium segmentning standart xizmatlari (keyingi bosqich) |
| **[G]** Ijarachilar portallari: **Kinexio** (sobiq Mallcomm), **Chainels**, **Properlex** — savdo hisobotlari, texnik so'rovlar, xodimlarga takliflar | Yevropa | TZ'dagi "ijarachi kabineti" (P2) uchun tayyor namunalar |
| **[G]** Xarita vendorlari: **Visioglobe** (Westfield), **Mapwise** (ilovasiz QR brauzer xaritasi), **Mapxus** | Yevropa/Osiyo | QR "Siz shu yerdasiz" ilova o'rnatmasdan ishlaydi: bizning yondashuvimizni tasdiqlaydi |
| **[G]** **Westfield OneMarket** (mall marketplace + click-and-collect, 150 hamkor): 2019 yilda URW sinergiyasidan chiqarilgan, kompaniya 2021-02 da tugatilgan. Täby Centrum'dagi **ko'p tashuvchili pickup hub** esa ishlab turibdi | Yevropa | **Muhim:** savdo markazi o'zi qurgan marketplace muvaffaqiyatsiz bo'lgan. Buyurtmachining marketplace g'oyasi uchun ogohlantirish (savol #8) |
| **[G]** Ariadne: **natija bermagan qidiruvlar** — ijara signali, ya'ni odamlar qidirgan, lekin savdo markazida yo'q toifa | Yevropa | **Analitikaga qo'shamiz:** "0 natija" qidiruvlarini alohida sanaymiz (taklif) |
| **[G]** Westfield Rise: AI bilan retail media, Azerion bilan in-mall audio reklama (2026-06-25) | Yevropa | Kelajakdagi daromad modeli (doiradan tashqari) |
| **[G]** Jewel Changi: Telegram va WhatsApp kanallari; Changi Rewards ↔ CapitaStar ballari bog'langan | Singapur | Telegram'ni xalqaro premium savdo markazi ham ishlatadi |

### 6.2 Bizning research bilan farqlar

| Masala | Gemini | Bizning tekshiruv (sahifa kodi) | Qaysi biriga ishonamiz |
|---|---|---|---|
| O'rta Osiyoda xarita vendori | "Hech bir savdo markazida tasdiqlanmagan" | TCM, Riviera: **Mapplic** **[F]**; Dostyk Plaza: **2GIS Floors** **[F]** | **Bizniki.** Sahifa kodida ko'rilgan. Gemini faqat matnli manbalarni o'qigan |
| TCM tillari | RU/EN | uz/ru/en **[F]** | Bizniki (bugungi sahifa) |
| Samarqand Darvoza xaritasi | 2gis.uz orqali marshrut | Yandex Maps indoor'ga havola **[F]** | Ikkalasi ham bo'lishi mumkin. Bizniki bugungi kod bo'yicha |

**[O] Xulosa:** Gemini bizning 5-bo'limdagi tavsiyamizni o'zgartirmaydi, aksincha 3 ta joyda kuchaytiradi:
1. Ro'yxatdan o'tishsiz, "ilovasiz" foydalanish (bot va sayt) to'g'ri yo'l.
2. Telegram bot faqat kanal emas, haqiqiy vosita bo'lishi kerak.
3. Marketplace MVP'ga kirmasligi to'g'ri (OneMarket tajribasi).

Yangi taklif: analitikada **"0 natija" qidiruvlarini** sanash.

## Manbalar

Hammasi 2026-12-20 da tekshirildi. Asosiylari yuqoridagi jadvallarda havola sifatida berilgan. Qo'shimcha:
- Savdo markazlari ro'yxati: [afisha.uz](https://www.afisha.uz/ru/catalog/shops/shoppingcentres)
- Yandex indoor yordami: [yandex.ru/support/maps](https://yandex.ru/support/maps/ru/concept/indoor.md)
- 2GIS Floors: [help.2gis.com](https://help.2gis.com/question/how-to-navigate-in-a-big-shopping-center)
- Mappedin: [pricing](https://www.mappedin.com/pricing), [Maker](https://www.mappedin.com/maker), [Simon case](https://www.mappedin.com/resources/case-study/simon-delivering-a-high-end-mobile-shopping-experience/), [Dubai Mall case](https://www.mappedin.com/resources/case-study/navigating-5m-sqft-of-premium-retail-space-at-the-dubai-mall/)
- Pointr: [Reem Mall](https://www.pointr.tech/blog/pointr-launches-ips-reem-mall)
- MapsPeople narxi: [blog](https://blog.mapspeople.com/how-much-does-an-indoor-navigation-solution-cost)
- Navigine: [pricing](https://navigine.com/pricing/)
- 22Miles: [pricing](https://www.22miles.com/pricing/)
- Esri IPS: [blog](https://www.esri.com/arcgis-blog/products/arcgis-ips/announcements/simplifying-indoor-positioning-in-arcgis)
- Leaflet CRS.Simple: [leafletjs.com](https://leafletjs.com/examples/crs-simple/crs-simple.html); LINE: [engineering blog](https://engineering.linecorp.com/en/blog/floor-map-management-system-on-web-with-leaflet)
- Azure Maps DWG: [learn.microsoft.com](https://learn.microsoft.com/en-au/azure/azure-maps/drawing-package-guide)
- OSM Simple Indoor Tagging: [wiki](https://wiki.openstreetmap.org/wiki/Simple_Indoor_Tagging)
- WeChat a'zolik kartasi: [developers.weixin.qq.com](https://developers.weixin.qq.com/miniprogram/dev/platform-capabilities/en/business-capabilities/card/membership-card.html)
- Westfield Club: [westfield.com](https://www.westfield.com/en/united-kingdom/london/loyaltyprogram); SHARE: [malloftheemirates.com](https://malloftheemirates.com/en/share-rewards)
- Starfield ilovasi: [Stripes Korea](https://korea.stripes.com/travel/starfield-app-offers-great-shopping-experience-in-korea.html)
- Neon unaccent: [neon.com](https://neon.com/docs/extensions/unaccent)
- Supabase RLS: [docs](https://supabase.com/docs/guides/database/postgres/row-level-security)
- Telegram: [Bot API](https://core.telegram.org/bots/api), [Mini Apps](https://core.telegram.org/bots/webapps); statistika: [DataReportal](https://datareportal.com/reports/digital-2026-uzbekistan)

**Tekshirilmagan:** Instagram obunachilari soni, savdo markazlari ilovalarining qanchalik ishlashi, Umami bepul limitlari (rasmiy sahifa ochilmadi), simon.com (bot-himoya).
