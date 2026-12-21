# Deploy

> Faza 5 da to'liq yakunlanadi (rollback, noldan deploy). Hozircha: jonli sayt, environment o'zgaruvchilar va Telegram bot.
> **Haqiqiy kalitlarni bu faylga yozmang.** Ular faqat `web/.env.local`, `web/.env.production.local` va Vercel'da turadi.

- **Jonli havola:** https://mall-portal-two.vercel.app
- **Hosting:** Vercel (Root Directory = `web`), baza: Supabase
- **Tekshiruv:** `GET /api/health` → `{"status":"ok","version":"X.Y.Z"}`

## Environment o'zgaruvchilar

| O'zgaruvchi | Qayerdan olinadi | `web/.env.local` (lokal, dev bot) | `web/.env.production.local` (faqat `bot:set-webhook` uchun) | Vercel |
|---|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API | ✅ | — | ✅ |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase → API Keys → `sb_publishable_…` | ✅ | — | ✅ |
| `SUPABASE_SECRET_KEY` | Supabase → API Keys → `sb_secret_…` (**hech qachon `NEXT_PUBLIC_` emas**) | ✅ | — | ✅ |
| `NEXT_PUBLIC_SITE_URL` | `https://mall-portal-two.vercel.app` (lokalda `http://localhost:3000`) | ✅ | ✅ | ✅ |
| `TELEGRAM_BOT_TOKEN` | BotFather. Lokalda **dev bot**, Vercel'da **prod bot** tokeni | ✅ dev | ✅ prod | ✅ prod |
| `TELEGRAM_WEBHOOK_SECRET` | Tasodifiy qator. `.env.production.local` da tayyor yaratilgan | (bor, kerak emas) | ✅ | ✅ (aynan shu qiymat) |
| `TELEGRAM_LINK_BASE_URL` | Faqat lokal: tugmalardagi havolalar jonli saytga olib boradi | ✅ (to'ldirilgan) | — | — |
| `UPSTASH_REDIS_REST_URL` | Upstash → Redis bazasi → REST API | ✅ | — | ✅ |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash → Redis bazasi → REST API (Standard token, read-only emas) | ✅ | — | ✅ |

## Telegram bot

**Nega ikkita bot?** Telegram bitta botga bir vaqtda faqat bitta usulda xabar yuboradi: yo webhook (jonli sayt), yo polling (kompyuteringiz).
Bitta bot bo'lsa, lokal sinov jonli botni buzadi. Shuning uchun **prod bot** jonli saytda, **dev bot** esa sizning kompyuteringizda ishlaydi.

### 1. BotFather'da ikkita bot yaratish
1. Telegram'da **@BotFather** ni oching va `/newbot` yuboring.
2. Nom: `Infinity Mall` → username: masalan `infinity_mall_demo_bot` (oxiri `bot` bilan tugashi shart, band bo'lsa boshqasini tanlang).
3. BotFather bergan **token**ni (`123456789:AA…`) nusxalang. Bu **prod bot**.
4. Yana `/newbot`: nom `Infinity Mall DEV`, username masalan `infinity_mall_dev_bot`. Bu **dev bot**.
5. (Ixtiyoriy) prod bot uchun `/setdescription` va `/setuserpic` bilan tavsif va rasm qo'ying.

⚠️ Tokenni chatga, GitHub'ga yoki screenshotga qo'ymang. Token oshkor bo'lsa: BotFather → `/revoke` → yangi token.

### 2. Upstash (rate limiting uchun Redis)
1. https://upstash.com da ro'yxatdan o'ting (GitHub orqali bo'ladi) → **Create Database** → Redis.
2. Nom: `mall-portal`, region: **eu-central-1 (Frankfurt)** yoki eng yaqini, tarif: **Free**.
3. Baza sahifasida **REST API** bo'limidan `UPSTASH_REDIS_REST_URL` va `UPSTASH_REDIS_REST_TOKEN` ni oling (oddiy token, "read-only" emas).

### 3. Lokal fayllarni to'ldirish
**`web/.env.local`** (allaqachon bor) — faqat bo'sh qatorlarni to'ldiring:
```
TELEGRAM_BOT_TOKEN=<DEV bot tokeni>
UPSTASH_REDIS_REST_URL=<Upstash URL>
UPSTASH_REDIS_REST_TOKEN=<Upstash token>
```

**`web/.env.production.local`** (yaratib qo'yilgan, `TELEGRAM_WEBHOOK_SECRET` tayyor) — faqat bitta qatorni to'ldiring:
```
TELEGRAM_BOT_TOKEN=<PROD bot tokeni>
```

Ikkala fayl ham `.gitignore` da: GitHub'ga tushmaydi.

### 4. Vercel'ga qo'shish
Vercel → loyiha → **Settings → Environment Variables** → har birini **Production** (va xohlasangiz Preview) uchun qo'shing:
- `TELEGRAM_BOT_TOKEN` = **prod** bot tokeni
- `TELEGRAM_WEBHOOK_SECRET` = `web/.env.production.local` dagi qiymat (aynan o'sha, nusxalab)
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`

Keyin **Deployments → oxirgi deploy → Redeploy** (yangi o'zgaruvchilar faqat yangi build'da kuchga kiradi).

### 5. Webhook'ni ulash (bir marta)
Redeploy tugagach, terminalda:
```bash
npm --prefix web run bot:set-webhook
```
U prod botga "xabarlarni `https://mall-portal-two.vercel.app/api/telegram` ga yubor" deydi va natijani chiqaradi:
`@infinity_mall_demo_bot → https://mall-portal-two.vercel.app/api/telegram`.

### 6. Sinash
- **Jonli:** prod botga `/start` yozing → menyu chiqadi; `норд` yozing → Nord Sport kartochkasi.
- **Lokal (dev bot):** `npm --prefix web run bot:dev` → dev botga yozing. To'xtatish: Ctrl+C.

### Muammo bo'lsa
| Belgi | Sabab va yechim |
|---|---|
| Bot javob bermaydi | `bot:set-webhook` natijasida `last error` ni o'qing. 401 bo'lsa — Vercel'dagi secret `.env.production.local` dagidan farq qiladi; 503 — Vercel'da token yo'q yoki redeploy qilinmagan |
| `bot:dev`: "This bot has a webhook" | `.env.local` ga prod token qo'yilgan. U yerda **dev** token bo'lishi kerak |
| Tugmalar ishlamaydi | `TELEGRAM_LINK_BASE_URL` / `NEXT_PUBLIC_SITE_URL` `https://` bilan boshlanishi kerak |

## Admin panel (0.8.0)

Admin panel `/admin` da. Kirish email + parol bilan (Supabase Auth). Hisobni faqat superadmin beradi, o'zi ro'yxatdan o'tish yo'q.

### 1. Migratsiya (bir marta)
Supabase → **SQL Editor** → `web/supabase/migrations/0002_admin_roles.sql` faylining ichini qo'yib, **Run**. U `admins` jadvaliga `role` va `store_id` ustunlarini qo'shadi.

### 2. Ochiq ro'yxatdan o'tishni o'chirish
Supabase → **Authentication → Sign In / Providers** → **Allow new users to sign up** ni **o'chiring**. Aks holda istalgan odam publishable key bilan hisob ochishi mumkin. Panelga baribir kira olmaydi (ruxsat `admins` jadvalida), lekin bazada keraksiz hisoblar paydo bo'ladi.

### 3. Birinchi superadmin
1. Supabase → **Authentication → Users → Add user → Create new user**. Email va kuchli parolni **o'zingiz** kiriting (parolni hech kimga, AI'ga ham, yubormang), **Auto Confirm User** belgilansin.
2. SQL Editor'da (emailni o'zingiznikiga almashtiring):
   ```sql
   insert into public.admins (user_id, email, role)
   select id, email, 'superadmin' from auth.users where email = 'SIZNING@EMAIL';
   ```
3. `/admin/login` da kiring.

### Rollar
| Rol | Nima qila oladi |
|---|---|
| `superadmin` | Hammasi: do'konlar, aksiyalar, analitika va eksport, o'zgarishlar jurnali, adminlar |
| `content` | Do'konlar va aksiyalar (qo'shish, tahrirlash, o'chirish), analitikani ko'rish |
| `tenant` | Faqat o'z do'koni (`store_id`) va uning aksiyalari |
| `analyst` | Faqat analitika va eksport |

Ijarachi qo'shish (do'kon `slug` i bilan):
```sql
insert into public.admins (user_id, email, role, store_id)
select u.id, u.email, 'tenant', s.id from auth.users u, public.stores s
where u.email = 'IJARACHI@EMAIL' and s.slug = 'nord-sport';
```

## Rollback
Faza 5 da yoziladi (Vercel → Deployments → oldingi deploy → **Promote to Production**; webhook o'zgarmaydi).
