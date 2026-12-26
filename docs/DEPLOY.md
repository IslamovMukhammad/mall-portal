# Deploy

> Noldan ishga tushirish, sozlash va orqaga qaytarish (rollback).
> **Haqiqiy kalitlarni bu faylga yozmang.** Ular faqat `web/.env.local`, `web/.env.production.local` va Vercel'da turadi.

- **Jonli havola:** https://mall-portal-two.vercel.app
- **Hosting:** Vercel (Root Directory = `web`), baza: Supabase
- **Tekshiruv:** `GET /api/health` → `{"status":"ok","version":"X.Y.Z"}`

## Noldan deploy (tartib bilan)

1. **Supabase**: yangi loyiha oching. **SQL Editor** da `web/supabase/migrations/0001_init.sql` ni, keyin `web/supabase/seed.sql` ni ishga tushiring.
2. **Admin panel**: pastdagi "Admin panel" bo'limining 1–3-qadamlari (ro'yxatdan o'tishni yopish, o'z hisobingiz, bitta SQL fayl).
3. **Upstash** va **Telegram** kalitlarini oling: "Telegram bot" bo'limi.
4. **Vercel**: **Add New → Project** → GitHub repo → **Root Directory = `web`**. Pastdagi jadvalning "Vercel" ustunidagi hamma o'zgaruvchini kiriting, keyin **Deploy**. O'zgaruvchi keyin o'zgarsa, **Redeploy** kerak: har deploy o'z nusxasini saqlaydi.
5. **Webhook**: `npm --prefix web run bot:set-webhook`.
6. **Tekshirish**: pastdagi "Har deploydan keyin" ro'yxati.

## Har deploydan keyin
- `GET /api/health` 200 qaytaradi va `version` kutilgan raqamga teng.
- `/stores` da qidiruv ishlaydi, do'kon sahifasidan xarita ochiladi.
- `/admin` kirish sahifasiga olib boradi; o'z hisobingiz bilan kira olasiz.
- Bot `/start` ga javob beradi.
- Deploy lint va unit testlardan o'tmasa chiqmaydi (`web/vercel.json`, `npm run check`). Brauzer testlari qo'lda yuritiladi.
- Push'dan oldin lokal: `npm --prefix web test`, `npm --prefix web run test:e2e`, `npm --prefix web run build`.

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
| `COUPON_HOLDER_SECRET` | Tasodifiy qator, tayyor yaratilgan. Kupon olgan odamni belgiga aylantiradi. **Keyin o'zgartirmang**: hamma "yangi odam" bo'lib qoladi | ✅ (tayyor) | ✅ (tayyor) | ✅ (`.env.production.local` dagi qiymat) |
| `CRON_SECRET` | Tasodifiy qator, tayyor yaratilgan. Tunlik tozalash vazifasini himoya qiladi | ✅ (tayyor) | ✅ (tayyor) | ✅ (`.env.production.local` dagi qiymat) |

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

## Admin panel (0.10.0)

Admin panel `/admin` da. Kirish email + parol bilan (Supabase Auth). Hisobni faqat superadmin beradi, o'zi ro'yxatdan o'tish yo'q.

Bir marta qilinadi. 1–3-qadamlar Supabase panelida, 4-qadam Vercel'da:

### 1. Ochiq ro'yxatdan o'tishni o'chirish
**Authentication → Sign In / Providers → Allow new users to sign up**: o'chiring, **Save**. Aks holda istalgan odam hisob ochishi mumkin (panelga baribir kira olmaydi, lekin keraksiz hisoblar yig'iladi).

### 2. O'zingizga hisob yaratish
**Authentication → Users → Add user → Create new user**: email va kuchli parol, **Auto Confirm User** belgilangan bo'lsin. Parolni o'zingiz o'ylab toping va hech kimga, AI'ga ham, yubormang.

### 3. Bazani tayyorlash (bitta fayl)
1. `web/supabase/run-once/0002-0004.sql` faylini oching, hammasini nusxalang.
2. Supabase → **SQL Editor → New query** ga qo'ying.
3. Fayl boshidagi `SIZNING@EMAIL` o'rniga 2-qadamdagi emailni yozing.
4. **Run**. Supabase "destructive operation" deb ogohlantirsa, tasdiqlang: fayl faqat ikkita eski o'qish qoidasini yangisiga almashtiradi, ma'lumot o'chirmaydi.
5. Natijada emailingiz va `superadmin` ko'rinadi. Xato chiqsa, hech narsa o'zgarmagan bo'ladi: xatoni tuzatib, qayta **Run** bosing.

Fayl 0002 (rollar), 0003 (holat, rasmlar, jurnal, hisobot) va 0004 (ijarachilar, kuponlar, savdo) migratsiyalarini birlashtiradi. U PGlite'da sinalgan (`web/tests/db/`). Migratsiya o'zgarsa: `npm run db:run-once`.

### 4. Vercel'ga ikkita yangi sir
`web/.env.production.local` faylini oching, oxirida ikkita tayyor qator bor. Ularni Vercel → **Settings → Environment Variables** ga (Production) qo'shing: `COUPON_HOLDER_SECRET` va `CRON_SECRET`. Keyin **Redeploy**.
Ularsiz sayt ishlayveradi, lekin bot kupon bermaydi va tunlik tozalash ishlamaydi.

### 5. Kirish
`/admin/login` da email va parol bilan kiring.

### 6. Botning buyruqlar ro'yxatini yangilash (bir marta)
```bash
npm --prefix web run bot:set-webhook
```
Bot menyusiga `/ochirish` buyrug'i qo'shiladi.

### Demo kontent (1.1.0, bir marta)
**Avval 1.1.0 jonli bo'lsin** (`/api/health`): rasmlar sayt bilan birga chiqadi. SQL oldin ishga tushsa, kartalarda singan rasm ko'rinadi.
`web/supabase/run-once/0005.sql` ni to'liq nusxalab, Supabase → **SQL Editor** da **Run** bosing. Hech narsani almashtirish shart emas. Natijada `rasmli_dokonlar = 30` chiqadi.
U faqat bo'sh joylarni to'ldiradi: o'zingiz qo'ygan rasm yoki Telegram o'zgarmaydi. Sayt keshi 5 daqiqagacha eski ma'lumotni ko'rsatishi mumkin.

### Tunlik vazifa
`web/vercel.json` har kecha 03:00–03:59 orasida (Toshkent; bepul tarifda aniq daqiqa kafolatlanmaydi) `/api/cron/daily` ni chaqiradi: muddati o'tgan kupon yozuvlari va hech qayerda ishlatilmayotgan rasmlar o'chadi. Natija: Vercel → **Settings → Cron Jobs** (yoki Logs). Kunlik so'rov bepul Supabase loyihasi harakatsizlikdan to'xtab qolmasligiga ham yordam beradi.

### Rollar
| Rol | Nima qila oladi |
|---|---|
| `superadmin` | Hammasi: do'konlar, aksiyalar, analitika va eksport, ijarachilar, savdo, o'zgarishlar jurnali. Admin qo'shish yoki o'chirish hozircha faqat SQL orqali |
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

Yangi versiya buzilgan bo'lsa, avval saytni oldingi versiyaga qaytaring, sababini keyin qidiring.

1. Vercel → loyiha → **Production Deployment** kartasi → **Instant Rollback** → **Continue** → **Confirm Rollback**. Bepul (Hobby) tarifda faqat **bitta oldingi** deployga qaytadi.
2. `GET /api/health` eski versiyani ko'rsatishini tekshiring.
3. Xatoni kodda tuzating: `git revert <commit>` yoki yangi `fix:` commit, testlar, push.
4. **Muhim:** rollback'dan keyin yangi push'lar o'zi jonli bo'lmaydi. Production kartasidagi **Manage** tugmasi orqali (yoki `vercel promote <deploy-url>`) tuzatilgan deployni jonli qiling. Shundan keyin avtomatik deploy yana yoqiladi.

Bitta versiyadan ortiq orqaga qaytish kerak bo'lsa: `git revert` bilan yangi commit qiling yoki kerakli tag'dan (`git tag`) yangi branch ochib, uni `main` ga qo'shing.

**Nima qaytmaydi va nimaga e'tibor berish kerak:**
- **Baza qaytmaydi.** 0002–0004 migratsiyalari ustun yoki jadvalni o'chirmaydi va nomini o'zgartirmaydi, shuning uchun eski kod ham o'qiy oladi. Yangi migratsiyalar ham shu qoidaga amal qilsin.
- **Environment o'zgaruvchilar** rollback qilingan deployning o'z nusxasida qoladi. Sir almashtirilgan bo'lsa, eski deploy eski sirni ishlatadi.
- **Tunlik vazifa** o'sha deploydagi `vercel.json` ga qaytadi.
- **Telegram webhook** o'zgarmaydi: manzil bir xil.

Manba: [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback), [Cron Jobs](https://vercel.com/docs/cron-jobs/manage-cron-jobs) (2026-12-26 da tekshirildi).
