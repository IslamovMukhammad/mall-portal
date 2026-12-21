# Arxitektura

> Faza 3 (2026-12-21), `RESEARCH.md` asosida. Har bir muhim tanlov `decisions.md` ga yozilgan.
> Loyiha: Infinity Mall portali — sayt + Telegram bot + admin panel + analitika, **bitta baza**.

## 1. Umumiy ko'rinish

```mermaid
flowchart LR
  V[Xaridor<br/>brauzer, mobil] -->|HTTPS| WEB
  T[Telegram foydalanuvchi] --> TG[Telegram Bot API]
  TG -->|webhook POST + secret header| BOT
  A[Admin / marketing] -->|login| ADM

  subgraph VERCEL[Vercel: bitta Next.js loyiha]
    WEB[Sayt sahifalari<br/>SSR / SSG]
    BOT[/api/telegram<br/>grammY/]
    ADM[/admin<br/>server actions/]
    EV[/api/events<br/>analitika/]
    H[/api/health/]
  end

  WEB --> DB
  BOT --> DB
  ADM --> DB
  EV --> DB
  WEB -. rate limit .-> R[(Upstash Redis)]
  BOT -. rate limit .-> R
  EV -. rate limit .-> R

  subgraph SUPA[Supabase]
    DB[(Postgres<br/>stores, promotions,<br/>events ...)]
    AUTH[Auth: admin login]
    ST[Storage: rasmlar]
  end
  ADM --> AUTH
  ADM --> ST
```

**Asosiy g'oya:** sayt, bot va admin panel bitta Next.js loyihasida yashaydi va bitta Postgres bazasidan
foydalanadi. Bot alohida server emas, balki Telegram chaqiradigan bitta API route (webhook).
Shuning uchun TZ dagi "bot sayt bilan bir bazaga ulangan" talabi o'z-o'zidan bajariladi.

## 2. Stack

| Qatlam | Texnologiya | Qaror (decisions.md) |
|---|---|---|
| Frontend | Next.js 16 (App Router), TypeScript, Tailwind CSS | 2026-12-21 — stack |
| Backend | Next.js route handlers + server actions (alohida server yo'q) | 2026-12-21 — stack |
| Database | Supabase Postgres | 2026-12-21 — database |
| Hosting | Vercel (Hobby, demo uchun) | 2026-12-21 — hosting |
| Auth | Supabase Auth (email + parol), faqat adminlar; `admins` jadvali bilan ruxsat | 2026-12-21 — database |
| Rasmlar | Supabase Storage (`public` bucket), `next/image` | 2026-12-21 — database |
| Telegram bot | grammY, webhook `/api/telegram` | 2026-12-21 — bot |
| Xarita | Qavat rejasi ma'lumot sifatida (`floorplan.ts`), React SVG chizadi + `react-zoom-pan-pinch` | 2026-12-21 — map, floor plans as data |
| Analitika | O'zimizning `events` jadvali + SQL hisobotlar | 2026-12-20 — analytics |
| Rate limiting | `@upstash/ratelimit` + Upstash Redis | 2026-12-21 — stack |
| Testlar | Vitest (mantiq), Playwright (1–2 ta asosiy ssenariy) | 2026-12-21 — tests |

## 3. Ma'lumotlar modeli

```mermaid
erDiagram
  floors ||--o{ stores : "joylashgan"
  categories ||--o{ stores : "toifasi"
  stores ||--o{ promotions : "aksiyasi"
  stores ||--o{ events : "haqida"
  promotions ||--o{ events : "haqida"
  admins ||--o{ audit_log : "o'zgartirdi"
```

| Jadval | Asosiy ustunlar | Izoh |
|---|---|---|
| `settings` | `mall_name`, `address`, `hours`, `phone`, `telegram`, `instagram`, `map_url` | Bitta qator. Bosh sahifa va bot uchun |
| `floors` | `id`, `level` (1–3), `name_uz`, `name_ru` | Qavat rejasi (zonalar): `web/src/lib/floorplan.ts` |
| `categories` | `id`, `slug`, `name_uz`, `name_ru`, `icon`, `sort` | Erkaklar, ayollar, bolalar kiyimi, poyabzal, kosmetika, ... |
| `stores` | `id`, `slug` (unikal), `name`, `category_id`, `floor_id`, `unit_code` (SVG dagi `id`, unikal), `short_description_uz/ru`, `description_uz/ru`, `product_types` (text[]), `origin` (masalan "Turkiya"), `aliases` (text[], boshqa yozilishlar: "норд"), `logo_url`, `photos` (text[]), `phone`, `telegram`, `instagram`, `hours`, `is_temporarily_closed`, `search_text`, `updated_at` | `unit_code` xarita bilan bog'lovchi kalit |
| `promotions` | `id`, `store_id` (null = savdo markazi aksiyasi), `title_uz/ru`, `description_uz/ru`, `conditions_uz/ru`, `image_url`, `starts_at`, `ends_at`, `is_published` | **Faol** = `is_published` va `now()` `starts_at`–`ends_at` orasida |
| `events` | `id`, `type`, `source` (`web` / `bot`), `store_id`, `promotion_id`, `query`, `results_count`, `created_at` | Shaxsiy ma'lumot **yo'q** (IP, Telegram ID yozilmaydi) |
| `admins` | `user_id` (Supabase Auth), `email`, `created_at` | Kim admin panelga kira oladi |
| `audit_log` | `id`, `user_id`, `action`, `entity`, `entity_id`, `diff` (jsonb), `created_at` | Could (F12) |

**`events.type` qiymatlari:** `search`, `search_zero` (0 natija), `store_view`, `contact_click`
(`phone` / `telegram` / `instagram` — `query` da), `promo_view`, `map_open`.

**Hisobot:** `date_trunc('day' | 'week' | 'month', created_at)` bo'yicha guruhlash. Masalan, kunlik
kartochka ko'rishlar va eng ko'p bosilgan 10 ta do'kon.

**Qidiruv** (`decisions.md` 2026-12-21 — search):
- Barcha do'konlar ro'yxati keshlanadi (`'use cache'`). Qidiruv shu ro'yxat ustida TypeScript'da, `web/src/lib/search.ts` orqali bajariladi.
- `normalize()` hamma yozuv turini bitta ko'rinishga keltiradi: kirill → lotin, oʻ/o'/o‘ → o, 2026 yilgi yangi harflar (ō, ğ, ş, ç) → bugungi yozilish.
- Har bir so'z do'kon nomida yoki kalit so'zlarda (toifa, `product_types`, `aliases`) bo'lishi kerak.
- Nomga mos kelgan natija yuqoriroq turadi.
- Sayt ham, bot ham shu bitta funksiyani ishlatadi, shuning uchun natijalar bir xil chiqadi.

## 4. Asosiy oqimlar (flows)

**4.1 Do'kon topish (sayt)**
1. Xaridor bosh sahifada yoki `/stores` da qidiradi yoki toifa tanlaydi.
2. Server qidiruvni bajaradi. `search` hodisasi yoziladi, natija 0 bo'lsa `search_zero`.
3. Xaridor kartochkani ochadi (`/stores/[slug]`), `store_view` yoziladi.
4. "Xaritada ko'rish" `/map?store=[slug]` ga olib boradi. Xarita kerakli qavatni ochadi, `unit_code` dagi zonani yoritadi va do'konga yaqinlashtiradi.
5. Telefon yoki Telegram bosilganda `contact_click` yoziladi (`navigator.sendBeacon` → `/api/events`).

**4.2 Aksiyalar**
- `/promotions` faqat faol aksiyalarni ko'rsatadi: so'rovning o'zida filtr bor (`ends_at > now()`), shuning uchun cron kerak emas.
- Muddati o'tgan aksiya avtomatik yo'qoladi (TZ qabul mezoni).
- Sahifa 5 daqiqalik keshlanadi (`revalidate`), shuning uchun aksiya tugaganidan keyin ko'pi bilan 5 daqiqa ko'rinib turishi mumkin.

**4.3 Telegram bot**

```mermaid
sequenceDiagram
  participant U as Foydalanuvchi
  participant TG as Telegram
  participant B as /api/telegram (grammY)
  participant DB as Postgres
  U->>TG: "Do'kon topish" → "nord"
  TG->>B: POST update (X-Telegram-Bot-Api-Secret-Token)
  B->>B: secret tekshirish, rate limit
  B->>DB: search(normalize("nord"))
  B->>DB: events: search (source=bot)
  B-->>TG: kartochka + [Xaritada ko'rish] [Saytda ochish]
  TG-->>U: javob
```

- Menyu: Do'kon topish, Toifalar, Aksiyalar, Qavatlar xaritasi, Manzil va ish vaqti, Bog'lanish.
- Tugmalar sayt sahifalariga olib boradi (`/map?store=slug&utm_source=telegram`).
- Saytdan botga: `t.me/<bot>?start=store_<slug>` (payload 64 belgigacha).

**4.4 Admin**
1. `/admin/login`: Supabase Auth bilan kirish. Server `admins` jadvalida foydalanuvchini tekshiradi, yo'q bo'lsa kirgizmaydi.
2. Do'kon yoki aksiya qo'shish va tahrirlash: server action, ma'lumot tekshiriladi (zod).
3. Saqlangandan keyin `revalidatePath` chaqiriladi, sahifa yangilanadi. Bot har doim to'g'ridan-to'g'ri bazadan o'qiydi, shuning uchun darrov yangi ma'lumotni ko'rsatadi.
4. `/admin/analytics`: davr (kun / hafta / oy) va hisobot jadvallari.

## 5. Xavfsizlik

- **Sirlar** faqat `.env.local` (lokal) va Vercel Environment Variables'da saqlanadi. Repoda faqat bo'sh qiymatli `.env.example` turadi.
  - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_…`): brauzerga chiqadi. Bu xavfsiz, chunki RLS himoya qiladi.
  - `SUPABASE_SECRET_KEY` (`sb_secret_…`, service role), `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`: **faqat server**. Hech qachon `NEXT_PUBLIC_` prefiksi bilan berilmaydi.
- **RLS (Row Level Security)** hamma jadvalda yoqiladi:
  - anon: `stores`, `categories`, `floors`, `settings` va faol `promotions` ni faqat o'qiy oladi;
  - `events`, `admins`, `audit_log` ga anon kira olmaydi.
  - Yozish faqat server kodida bajariladi: admin tekshiruvidan keyin, yoki events uchun service key bilan.
- **Bot webhook:** `X-Telegram-Bot-Api-Secret-Token` sarlavhasi `TELEGRAM_WEBHOOK_SECRET` ga teng bo'lmasa, 401 qaytadi.
- **Rate limiting:**
  - `/api/events` — IP bo'yicha 60/daqiqa;
  - bot — chat bo'yicha 20/daqiqa;
  - `/admin/login` — IP bo'yicha 5/daqiqa.
- **Kiritilgan ma'lumot:**
  - zod bilan tekshiriladi;
  - SQL faqat Supabase client yoki parametrlar orqali yoziladi, string birlashtirib yozilmaydi;
  - foydalanuvchi matni React orqali escape qilinadi.
- **Shaxsiy ma'lumot:** xaridordan hech narsa yig'ilmaydi (PRD A5). Analitika anonim.
- **Mustaqil review:** admin panel va bot webhook'i shipdan oldin alohida sessiyada tekshiriladi (AGENTS.md 7).

## 6. Papkalar tuzilmasi

```text
mall-portal/
├── docs/ ai-log/ guide/ scripts/   # hujjatlar va mentor fayllari (shablondan)
├── web/                            # Next.js loyiha (Vercel Root Directory = web)
│   ├── src/
│   │   ├── app/
│   │   │   ├── (site)/             # /, /stores, /stores/[slug], /map, /promotions, /promotions/[id]
│   │   │   ├── admin/              # login, stores, promotions, analytics
│   │   │   └── api/
│   │   │       ├── telegram/route.ts
│   │   │       ├── events/route.ts
│   │   │       └── health/route.ts
│   │   ├── bot/                    # grammY bot: menyu, handlerlar, matnlar
│   │   ├── components/             # UI, FloorMap, StoreCard, ...
│   │   └── lib/                    # supabase clientlar, search.ts, catalog.ts, events.ts, floorplan.ts, ratelimit.ts
│   ├── supabase/
│   │   ├── migrations/             # SQL sxema, RLS, indekslar
│   │   └── seed.sql                # Infinity Mall demo ma'lumoti
│   ├── tests/                      # vitest + playwright
│   └── .env.example
├── VERSION  CHANGELOG.md  TODOS.md  README.md
```

## 7. Muhitlar va deploy

| Muhit | Qayerda | Izoh |
|---|---|---|
| Lokal | `npm run dev` + Supabase loyiha (bulutda) | Bot lokalda long polling skripti bilan tekshiriladi (`npm run bot:dev`) |
| Preview | Vercel preview (har bir branch/PR) | Bot webhook'i faqat prod'ga ulanadi |
| Production | Vercel prod + Supabase prod | `GET /api/health` → `{status:"ok", version}` |

Rollback: Vercel'da oldingi deploymentni "Promote to Production" qilish. Batafsil: `DEPLOY.md` (Faza 5).
