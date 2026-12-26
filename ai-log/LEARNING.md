# Bilim bo'shliqlari jurnali (Learning log)

> AI siz so'ramagan texnik qaror qilganda yoki siz bilmagan narsa chiqqanda shu yerga yozadi.
> Bu fayl portfoliongizning eng qimmatli qismi: u nimani **o'rganganingizni** ko'rsatadi.
> `savol` buyrug'i bilan `needs review` mavzulari bo'yicha o'zingizni tekshiring.

<!-- Format:
## YYYY-MM-DD — <Mavzu> (masalan: SQLite va PostgreSQL)
- **Faza / stage:**
- **Qaror / vaziyat:** nima bo'ldi
- **Nega:** oddiy tilda tushuntirish
- **Muqobil:** nima tanlanmadi va qachon u yaxshiroq bo'lardi
- **Tekshiruv savoli:** ...
- **Holat:** needs review | understood
-->

## 2026-12-26 — Rollback: kod qaytadi, baza qaytmaydi
- **Faza / stage:** 5 (Ship)
- **Qaror / vaziyat:** Vercel'da oldingi versiyaga bitta tugma bilan qaytish mumkin, lekin bazadagi o'zgarish joyida qoladi. Shuning uchun 0002–0004 migratsiyalari faqat qo'shadi: ustun ham, jadval ham o'chirmaydi va nomini almashtirmaydi.
- **Nega:** Eski kod yangi baza bilan ishlay olsa, xato chiqqanda bemalol orqaga qaytasiz. Ustun o'chirilgan bo'lsa, eski kod ham yiqiladi.
- **Muqobil:** "down" migratsiya yozish: bazani ham qaytaradi, lekin yangi yozilgan ma'lumot yo'qolishi mumkin.
- **Tekshiruv savoli:** Ustun nomini almashtirish kerak bo'lsa, buni rollback'ni buzmasdan qanday bosqichlarga bo'lasiz?
- **Holat:** understood — 2026-12-26 javob: "rollback faqat Vercel'dagi kodni qaytaradi, bazani emas". To'g'ri. Ustun nomini almashtirish savoli hali ochiq.

## 2026-12-26 — Cron job: hech kim bosmasa ham ishlaydigan vazifa
- **Faza / stage:** 4 (Stage 9, ikkinchi review)
- **Qaror / vaziyat:** Maxfiylik sahifasi "12 oyda o'chadi" deb va'da bergan, lekin o'chirish faqat kimdir yangi kupon so'raganda ishlar edi. Endi Vercel har kecha `/api/cron/daily` ni chaqiradi. Manzil ochiq internetda turgani uchun u `CRON_SECRET` ni tekshiradi, sirsiz so'rov 401 oladi.
- **Nega:** Vaqtga bog'liq va'dani foydalanuvchi harakatiga bog'lab bo'lmaydi.
- **Muqobil:** `pg_cron` — bazaning o'zida ishlaydi, lekin rasmlarni (Storage) o'chira olmaydi va alohida yoqish kerak.
- **Tekshiruv savoli:** `/api/cron/daily` manzilini hech kimga aytmasak, `CRON_SECRET` nega baribir kerak?
- **Holat:** understood — 2026-12-26 javob: "manzil botlar, skanerlar yoki loglardan topiladi, sir esa so'rov Vercel'dan kelganini tekshiradi". To'liq to'g'ri; repo ochilgach manzil kodda ham ko'rinadi.

## 2026-12-26 — Har sirning bitta vazifasi bo'lsin
- **Faza / stage:** 4 (Stage 9, ikkinchi review)
- **Qaror / vaziyat:** Kupon egasining belgisi avval bot tokeni bilan hosil qilinardi. Token almashtirilsa (masalan, sizib chiqsa), hamma "yangi odam" bo'lib qolardi: har kuponni qayta olardi, `/ochirish` esa eski yozuvni topa olmasdi. Endi alohida `COUPON_HOLDER_SECRET` bor.
- **Nega:** Bot tokeni almashtiriladigan sir, belgi kaliti esa o'zgarmasligi kerak. Ikki xil umrli narsa bitta kalitga bog'lanmaydi.
- **Muqobil:** bitta sirni hamma joyda ishlatish — kamroq sozlash, lekin birini almashtirish boshqasini buzadi.
- **Tekshiruv savoli:** Bot tokeni sizib chiqsa, nimani almashtirasiz va nimaga tegmaysiz?
- **Holat:** understood — 2026-12-26 javob: "BotFather'da revoke qilib TELEGRAM_BOT_TOKEN almashtiriladi, COUPON_HOLDER_SECRET ga tegilmaydi, chunki kuponlar u bilan belgilangan". To'liq to'g'ri; keyin Vercel'da yangilab, webhook qayta ulanadi.

## 2026-12-26 — Interfeys va simulyator: haqiqiy qurilma bo'lmaganda
- **Faza / stage:** 4 (Stage 10)
- **Qaror / vaziyat:** Wi-Fi sahifasi `WifiProvider` interfeysidan o'qiydi, uning ortida simulyator turadi. Simulyator vaqt va nuqta nomidan hisoblaydi: bir xil daqiqada doim bir xil natija, bazaga hech narsa yozilmaydi.
- **Nega:** Natija takrorlansa, test yozish mumkin. Haqiqiy kontroller ulansa, bitta fayl almashadi, sahifa o'zgarmaydi.
- **Muqobil:** `Math.random()` — sahifa har yangilanganda raqamlar sakraydi va test yozib bo'lmaydi.
- **Tekshiruv savoli:** Simulyatsiya ekanini ekranda yozmasak, qanday muammo chiqadi?
- **Holat:** needs review

## 2026-12-26 — Yutib yuborilgan xato: `catch` nega xavfli bo'lishi mumkin
- **Faza / stage:** 4 (Stage 8, mustaqil review)
- **Qaror / vaziyat:** Upstash rate limit birinchi kundan beri ishlamagan. Kod javobni noto'g'ri shaklda kutgan, xato chiqqan, `catch` esa uni jimgina yutib, zaif zaxira hisoblagichga o'tgan. Tashqaridan hammasi "ishlayotgandek" ko'ringan: 6-urinish bloklangan (bitta serverda).
- **Nega:** Zaxira yo'l foydali, lekin u ishga tushganini kimdir bilishi kerak. Endi har safar logga yoziladi va test Upstash'ning haqiqiy javobini ishlatadi.
- **Muqobil:** `catch` ni olib tashlash — unda Redis uzilsa, login ham ishlamay qoladi.
- **Tekshiruv savoli:** `catch` blokida kamida nima bo'lishi kerak va nega?
- **Holat:** understood — 2026-12-26 javob: "rate limit javobi yutilib ketib, serverdagi hisoblagichga o'tib ketgan". Oqibat to'g'ri; aniqlik: `catch` bor edi, lekin bo'sh edi. Kamida logga yozish kerak.

## 2026-12-26 — Optimistic locking: ikki kishi bitta yozuvni tahrirlasa
- **Faza / stage:** 4 (Stage 8)
- **Qaror / vaziyat:** Forma ochilgan paytdagi `updated_at` ni eslab qoladi. Saqlashda `where id = … and updated_at = …` ishlatiladi. Nol qator o'zgarsa, demak kimdir ulgurgan: saqlash rad etiladi va odamga aytiladi.
- **Nega:** Aks holda oxirgi bosgan odam boshqasining ishini jimgina o'chirib yuboradi ("lost update").
- **Muqobil:** pessimistic lock (yozuvni band qilish) — odam vkladkani yopmay ketib qolsa, hamma kutib qoladi.
- **Tekshiruv savoli:** Nega avval `select` qilib `updated_at` ni solishtirish, keyin `update` qilish yetarli emas?
- **Holat:** needs review — 2026-12-26 javob: "bilmayman". Chatda tushuntirildi, keyinroq qayta so'raladi.

## 2026-12-26 — Shaxsiy ma'lumotni saqlamaslik: hash va kalitli hash (HMAC)
- **Faza / stage:** 4 (Stage 9)
- **Qaror / vaziyat:** Bir kishiga bitta kupon berish uchun odamni tanish kerak, lekin Telegram ID'ni saqlamaymiz. ID'dan maxfiy kalit bilan HMAC olamiz: bir odam doim bir xil belgi beradi, belgidan esa ID'ni topib bo'lmaydi.
- **Nega:** Oddiy hash yetmaydi: Telegram ID bor-yo'g'i 10 xonali son, hammasini bir necha daqiqada hash qilib, solishtirib chiqish mumkin. Kalitsiz buni qilib bo'lmaydi.
- **Muqobil:** ID'ni shifrlab saqlash — kerak bo'lsa ortga qaytariladi, lekin bizga ID umuman kerak emas.
- **Tekshiruv savoli:** Parolni hash qilishda "salt" nega kerak va bu yerdagi kalitdan nimasi farq qiladi?
- **Holat:** needs review

## 2026-12-26 — Race condition: "avval tekshir, keyin yoz" nega xavfli
- **Faza / stage:** 4 (Stage 8–9 bazasi)
- **Qaror / vaziyat:** 100 ta kupondan 99 tasi berilgan. Ikki kishi bir vaqtda bosadi: ikkalasining kodi ham "99 < 100, mumkin" deb ko'radi va 101 ta kupon chiqib ketadi. Shuning uchun `issue_coupon()` kupon qatorini `for update` bilan qulflaydi: ikkinchi odam birinchisi tugashini kutadi.
- **Nega:** Bir vaqtda kelgan so'rovlarni faqat baza navbatga qo'ya oladi. Server kodi (ayniqsa Vercel'da, u yerda bir nechta nusxa ishlaydi) buni kafolatlay olmaydi.
- **Muqobil:** `unique` cheklovi — "bir kishiga bitta" uchun yetadi va biz uni ham ishlatdik, lekin "jami N ta" limitini u ushlamaydi.
- **Tekshiruv savoli:** Nega `if (count < limit) insert` kodi testda ishlaydi-yu, haqiqiy hayotda xato berishi mumkin?
- **Holat:** understood — 2026-12-26 javob: "race condition, 2 ta so'rov ham 99<100 ni ko'radi". Muammo to'g'ri; yechimi aytilmadi: baza qatorni `for update` bilan qulflaydi, ikkinchi so'rov kutadi.

## 2026-12-26 — Trigger va audit log: nega jurnalni ilova emas, baza yozadi
- **Faza / stage:** 4 (Stage 8)
- **Qaror / vaziyat:** Do'kon, aksiya, kupon yoki admin o'zgarganda trigger o'zi `audit_log` ga yozadi: kim, qachon, qaysi maydon, eski va yangi qiymat.
- **Nega:** Trigger o'zgarish bilan bitta tranzaksiyada ishlaydi: yo ikkalasi yoziladi, yo hech biri. Keyin yangi sahifa qo'shgan dasturchi jurnalni unutib qo'ya olmaydi.
- **Muqobil:** har server action'da qo'lda yozish — tushunarliroq, lekin bitta joyda unutilsa, jurnalga ishonib bo'lmaydi.
- **Tekshiruv savoli:** O'zgarish saqlanib, jurnal yozilmay qolishi mumkin bo'lgan holatni ayting (agar jurnalni ilova yozsa).
- **Holat:** needs review

## 2026-12-21 — Autentifikatsiya va avtorizatsiya: "kimsan?" va "nima qila olasan?"
- **Faza / stage:** 4 (Stage 8)
- **Qaror / vaziyat:** Supabase Auth faqat **kimligingizni** tasdiqlaydi (email + parol, imzolangan token). **Nima qila olishingizni** biz o'zimiz `admins` jadvalidagi rol bo'yicha `can()` funksiyasida hal qilamiz. Har bir sahifa va har bir server action `requireAdmin()` ni chaqiradi; `proxy.ts` faqat tezkor yo'naltirish qiladi, unga ishonilmaydi.
- **Nega:** Brauzerdan kelgan hech narsaga (yashirin tugma, URL, forma maydoni) ishonib bo'lmaydi: server action'ni istalgan odam to'g'ridan-to'g'ri chaqira oladi. Shuning uchun tekshiruv serverda, har safar.
- **Muqobil:** RLS siyosatlari (tekshiruv bazaning o'zida) — ikkinchi himoya qatlami sifatida yaxshi, keyinroq qo'shish mumkin.
- **Tekshiruv savoli:** Agar menyuda "O'chirish" tugmasini analitikdan yashirsak, nega bu yetarli emas?
- **Holat:** understood — 2026-12-26 javob: "tugmani yashirsak faqat UI qismi yo'qoladi, server action orqali so'rov yuborsa baribir ishlaydi". To'liq to'g'ri.

## 2026-12-21 — `prefers-reduced-motion`: harakatni foydalanuvchi o'chira oladi
- **Faza / stage:** 4 (0.7.1)
- **Qaror / vaziyat:** Kartalar ketma-ket paydo bo'ladi, hero rasmi sekin joyiga tushadi. Lekin qurilmada "Reduce motion" yoqilgan bo'lsa (bu Mac'da yoqilgan ekan), hech narsa harakatlanmaydi va hech narsa yashirilmaydi. Birinchi ekrandagi ro'yxatlar umuman yashirilmaydi, shunda yuklanishda miltillash bo'lmaydi.
- **Nega:** Ba'zi odamlarda harakat bosh aylanishi yoki ko'ngil aynishiga sabab bo'ladi; ular tizimda harakatni o'chirib qo'yadi. Sayt bu istakni hurmat qilishi kerak (WCAG 2.3.3). Bundan tashqari, skript ishlamasa ham kontent ko'rinib turishi shart.
- **Muqobil:** animatsiya kutubxonasi (Framer Motion, GSAP) — kuchliroq, lekin bizga 30 qatorli komponent va CSS yetadi, bundle ham kichik qoladi.
- **Tekshiruv savoli:** Nega kartalarni CSS'da darhol `opacity: 0` qilib qo'ymadik, balki faqat JavaScript ishga tushgandan keyin yashirdik?
- **Holat:** needs review

## 2026-12-21 — Header'ni uch qismga bo'lish: `grid-cols-[1fr_auto_1fr]`
- **Faza / stage:** 4 (Stage 7, 0.7.0)
- **Qaror / vaziyat:** Header'da hamma narsa o'ngga to'planib qolgan edi. Uni uch ustunli grid qildik: chap va o'ng ustun `1fr` (teng), o'rtadagi logotip `auto`. Shunda logotip doim aniq o'rtada turadi, chap va o'ng tomondagi tugmalar soni har xil bo'lsa ham.
- **Nega:** Flex'da `justify-between` bilan logotip faqat ikki tomon kengligi teng bo'lsagina o'rtada turadi. Grid'da ikkala `1fr` teng bo'lgani uchun markaz qat'iy.
- **Muqobil:** logotipni `absolute left-1/2 -translate-x-1/2` qilish (ishlaydi, lekin tor ekranda tugmalar ustiga chiqib ketishi mumkin).
- **Tekshiruv savoli:** Nega `justify-between` bilan logotip o'rtada turmay qolishi mumkin?
- **Holat:** needs review

## 2026-12-21 — Telefonda yonga suriladigan chiplar o'rniga `<details>` va `<select>`
- **Faza / stage:** 4 (Stage 7, 0.7.0)
- **Qaror / vaziyat:** Do'konlar sahifasida toifalar telefonda bitta "Toifalar" tugmasi orqali ochiladi (`<details>`). Xaritada bitta `<select>` ishlatiladi. Ikkalasi ham brauzerning o'z elementi: JavaScript'siz ishlaydi, klaviatura va ekran o'quvchi uchun tayyor.
- **Nega:** 11 ta chip telefonda yonga surilishi kerak edi. Foydalanuvchi oxirgi chiplarni ko'rmaydi va qaysi biri tanlanganini tushunmaydi. Bitta tugma ham joy tejaydi, ham tanlangan toifani ko'rsatadi ("Toifalar: Sport").
- **Muqobil:** o'zimiz yozgan modal yoki bottom sheet (chiroyliroq bo'lishi mumkin, lekin fokus, Escape va scroll lock'ni qo'lda boshqarish kerak).
- **Tekshiruv savoli:** `<details>` ning JavaScript'li menyudan qanday afzalligi bor?
- **Holat:** needs review

## 2026-12-21 — Grid ichidagi jadval nega butun sahifani kengaytirib yubordi (min-width: auto)
- **Faza / stage:** 4 (Stage 6, 0.6.0)
- **Qaror / vaziyat:** /parking 360 px telefonda 436 px kenglikka chiqdi. Jadval `overflow-x-auto` ichida edi, lekin u o'zi grid elementi ichida turgan. Grid va flex elementlari sukut bo'yicha `min-width: auto`, ya'ni ichidagi eng keng narsadan torayolmaydi. `min-w-0` qo'shildi.
- **Nega:** `min-w-0` grid ustuniga "kerak bo'lsa tora, ichidagini o'zi skroll qilsin" deydi. Shunda jadval o'z qutisida skroll bo'ladi, sahifa esa yon tomonga siljimaydi.
- **Muqobil:** jadvalni telefonda kartalarga aylantirish (ko'proq kod) yoki `overflow-x: hidden` (muammoni yashiradi, kontentni kesadi).
- **Tekshiruv savoli:** Nega `overflow-x-auto` bitta o'zi yetmadi?
- **Holat:** needs review

## 2026-12-21 — Faqat ikonkali tugma va ekran o'quvchi (aria-label)
- **Faza / stage:** 4 (Stage 6, 0.6.0)
- **Qaror / vaziyat:** Telefonda "Menyu" yozuvi yashirilgan, faqat ☰ ikonka qolgan edi. Lighthouse "button-name" xatosini topdi. Tugmaga `aria-label="Menyu"` berildi. Menyudagi joriy sahifa endi faqat rang bilan emas, fon va qalin shrift bilan ham belgilanadi (qorong'i temada ko'k rang kontrasti 3.6:1 edi).
- **Nega:** Ko'rmaydigan foydalanuvchi uchun nomsiz tugma shunchaki "button" bo'lib eshitiladi. Rangni ajrata olmaydigan odam faqat rang bilan berilgan ma'noni ko'rmaydi.
- **Muqobil:** yozuvni har doim ko'rsatish (telefonda joy yetmaydi).
- **Tekshiruv savoli:** `aria-label` qachon kerak, qachon ortiqcha?
- **Holat:** needs review

## 2026-12-20 — Hajmni boshqarish: "hammasi chala" emas, "qismlari ishlaydigan" (vertical slice)
- **Faza / stage:** 1 (Brainstorm)
- **Qaror / vaziyat:** TZ 8–13 haftalik, bizda 7 kun. Barcha modullarni parallel boshlamasdan, har kuni bitta modulni boshidan oxirigacha (baza → sahifa → deploy) tugatamiz; bo'sh saytni birinchi build kunida deploy qilamiz.
- **Nega:** Qaysi kunda to'xtasak ham, qo'limizda ishlab turgan mahsulot bo'ladi. Hamma narsani bir vaqtda boshlasak, oxirgi kuni hech biri ishlamasligi mumkin.
- **Muqobil:** "Avval hamma backend, keyin hamma frontend" (layer-by-layer). Katta jamoa va uzun muddatda ishlaydi, lekin qisqa muddatda kech natija beradi.
- **Tekshiruv savoli:** Nega bo'sh saytni oxirgi kuni emas, birinchi build kunida deploy qilamiz?
- **Holat:** understood — 2026-12-26 javob: "kalitlarni birinchi kundanoq sinab oldik, oxirida qilganimizda xatolar to'planib qolardi". To'g'ri: muhit va kalit xatolari bittadan, kichik holda chiqdi.

## 2026-12-20 — Research qanday qilinadi: fakt [F], vendor da'vosi [V], fikr [O]
- **Faza / stage:** 2 (Research)
- **Qaror / vaziyat:** Saytlarning HTML kodi ochilib, framework izlari qidirildi (`/_next/` = Next.js, `/wp-content/` = WordPress, `mapplic`, `2gis`). Versiyalar npm/PyPI registry'dan, narxlar rasmiy pricing sahifalaridan olindi. Har da'vo [F]/[V]/[O] bilan belgilandi.
- **Nega:** AI xotirasi eskiradi; narx va limitlar har oy o'zgaradi. Vendor case study'lari reklama — ularni fakt bilan aralashtirmaslik kerak.
- **Muqobil:** Faqat blog/maqolalarga tayanish — tez, lekin ko'pincha eskirgan yoki reklama.
- **Tekshiruv savoli:** Saytning Next.js'da qilinganini qanday tekshirasiz?
- **Holat:** needs review

## 2026-12-20 — Interaktiv xarita: inline SVG va vendor (Mappedin, 2GIS) farqi
- **Faza / stage:** 2 (Research)
- **Qaror / vaziyat:** Tavsiya — o'zimiz chizgan inline SVG: har do'kon `<path id="store-slug">`, belgilash CSS bilan.
- **Nega:** Infinity Mall o'ylab topilgan, 2GIS/Yandex'da yo'q; vendorlar pullik ("contact sales"). SVG serverda render bo'ladi, bog'liqlik yo'q. MEGA Qozog'iston ham shunday qilgan.
- **Muqobil:** Mappedin / 2GIS Floors — haqiqiy savdo markazi va marshrut (A→B) kerak bo'lganda yaxshiroq.
- **Tekshiruv savoli:** Xarita qanday qilib bazadagi do'kon bilan bog'lanadi?
- **Holat:** understood — 2026-12-26 javob: "unit_code orqali". To'g'ri; qo'shimcha: zona kodda (`floorplan.ts`), do'kon bazada, ikkalasi mosligini test tekshiradi.

## 2026-12-20 — Nega sayt va bot bitta repoda (Next.js + Supabase + grammY)
- **Faza / stage:** 2 (Research, tavsiya; yakuniy qaror Faza 3 da)
- **Qaror / vaziyat:** Bot webhook'i Next.js route'ida (`/api/telegram`), ikkalasi bitta Supabase bazasidan foydalanadi.
- **Nega:** TZ "bot sayt bilan bir bazaga ulangan bo'lsin" deydi. Bitta til, bitta deploy — 5 build kunida eng kam ulanish ishi. Webhook doimiy serverni talab qilmaydi; bepul "uxlaydigan" hostinglar (Render) esa birinchi xabarni ~1 daqiqa kechiktiradi.
- **Muqobil:** Python aiogram + FastAPI alohida serverda — bot og'ir ishlar (ommaviy xabar) qilsa yaxshiroq.
- **Tekshiruv savoli:** Webhook va long polling farqi nima, nega bizga webhook mos?
- **Holat:** understood — 2026-12-26 javob: "long pollingda bot Telegram serveridan yangi xabar bormi deb so'rab turadi, webhookda xabar kelsa Telegram o'zi POST yuboradi". To'g'ri; aniqlik: POST bizning HTTPS manzilimizga keladi. Vercel'da doim ishlab turadigan jarayon yo'q, shuning uchun webhook mos.

## 2026-12-21 — RLS va service_role kaliti: nega ba'zi kalit brauzerga chiqadi, ba'zisi yo'q
- **Faza / stage:** 3 (Planning)
- **Qaror / vaziyat:** `NEXT_PUBLIC_SUPABASE_ANON_KEY` brauzerga chiqadi; `SUPABASE_SERVICE_ROLE_KEY` faqat serverda. Har jadvalda RLS yoqiladi: anon faqat ochiq ma'lumotni o'qiydi.
- **Nega:** `NEXT_PUBLIC_` bilan boshlangan har qanday o'zgaruvchi brauzer kodiga qo'shiladi — uni har kim ko'ra oladi. Anon kalit xavfsiz, chunki RLS nima qilish mumkinligini cheklaydi. Service kaliti esa RLS'ni chetlab o'tadi — u oshkor bo'lsa, butun baza ochiq.
- **Muqobil:** Hamma so'rovni faqat serverdan service kaliti bilan qilish — ishlaydi, lekin bitta xato butun bazani ochadi; RLS ikkinchi himoya qatlami.
- **Tekshiruv savoli:** `TELEGRAM_BOT_TOKEN` ni nega `NEXT_PUBLIC_TELEGRAM_BOT_TOKEN` deb nomlab bo'lmaydi?
- **Holat:** understood — 2026-12-21 dasturchi javobi: "service role key — master key, hamma narsani ko'radi va o'zgartiradi" (to'g'ri). Qo'shimcha: `NEXT_PUBLIC_` o'zgaruvchilar brauzer JS'iga kiradi, ya'ni har kim ko'radi — shu sababli master kalit u yerga tushmasligi kerak.

## 2026-12-21 — "Avtomatik yopiladigan aksiya" uchun cron emas, so'rovdagi filtr
- **Faza / stage:** 3 (Planning)
- **Qaror / vaziyat:** Aksiya faol = `now()` `starts_at` va `ends_at` orasida. Har so'rov shu filtr bilan o'qiydi; hech narsani o'chirish yoki "yopish" kerak emas.
- **Nega:** Cron (rejali vazifa) ishlamay qolsa, muddati o'tgan aksiya ko'rinib qoladi. Filtr esa har doim to'g'ri — holat saqlanmaydi, hisoblanadi.
- **Muqobil:** Har kecha cron bilan `is_active = false` qilish — hisobot yoki xabarnoma kerak bo'lsa foydali, lekin ishonchliligi pastroq.
- **Tekshiruv savoli:** Agar aksiya 23:59 da tugasa, sahifa keshi (5 daqiqa) tufayli nima bo'lishi mumkin?
- **Holat:** needs review

## 2026-12-21 — Next.js 16 Cache Components: `'use cache'` va `<Suspense>`
- **Faza / stage:** 4, Stage 1
- **Qaror / vaziyat:** Do'konlar ro'yxati `getCatalog()` ichida `'use cache'` + `cacheLife("minutes")` + `cacheTag("catalog")` bilan keshlanadi. URL'dagi qidiruv (`searchParams`) har so'rovda o'zgaradi, shuning uchun u o'qiladigan qism `<Suspense>` ichida.
- **Nega:** Sahifaning o'zgarmas qismi (sarlavha, qidiruv maydoni) oldindan tayyorlanadi va darrov ko'rinadi; natijalar oqim bilan keladi. Baza har so'rovda emas, daqiqada bir marta so'raladi. Admin o'zgartirsa, `revalidateTag("catalog")` keshni darrov yangilaydi (Stage 5).
- **Muqobil:** Har so'rovda bazadan o'qish — sodda, lekin sekinroq va bazaga ko'proq yuk.
- **Tekshiruv savoli:** Agar `searchParams` ni `<Suspense>` siz o'qisak, Next.js 16 nima deydi va nega?
- **Holat:** understood — 2026-12-21 dasturchi javobi: "katalog keshlangan bo'lsa ham URL'dagi qidiruv/filtrga qarab ro'yxat o'zgaradi; Suspense sahifani qotirmasdan natijalar chiqquncha yuklanish holatini ko'rsatadi" (to'g'ri).

## 2026-12-21 — `server-only` va `sendBeacon`
- **Faza / stage:** 4, Stage 1
- **Qaror / vaziyat:** Service role kaliti ishlatiladigan fayl `import "server-only"` bilan boshlanadi. Brauzerdagi hodisalar `navigator.sendBeacon` bilan yuboriladi.
- **Nega:** `server-only` — agar client komponent bu faylni import qilsa, build xato beradi: master kalit brauzerga tushib qolmaydi. `sendBeacon` sahifa yopilayotganda ham so'rovni yetkazadi (telefon tugmasini bosib, sahifadan chiqib ketilganda ham hodisa yo'qolmaydi).
- **Muqobil:** Oddiy `fetch` — sahifa almashganda so'rov uzilib qolishi mumkin.
- **Tekshiruv savoli:** `server-only` importi bo'lmasa, qanday xato yashirin qolishi mumkin edi?
- **Holat:** needs review

## 2026-12-21 — Deploy xatosini topish: GitHub ❌ → Vercel build log → sabab
- **Faza / stage:** 4, Stage 1 (dasturchi o'zi topdi)
- **Qaror / vaziyat:** Vercel build `NEXT_PUBLIC_SITE_URL` da `https://` yo'qligi uchun yiqildi: `new URL("mall-portal-two.vercel.app")` — "Invalid URL". Dasturchi GitHub'dagi commit yonidagi ❌ dan Vercel log'iga o'tib, sababni o'zi topdi va tuzatdi.
- **Nega muhim:** `NEXT_PUBLIC_` qiymatlar build vaqtida kodga yoziladi — shuning uchun xato "ishlayotganda" emas, build paytida chiqadi. URL'da protokol (https://) bo'lmasa, u to'liq manzil emas, nisbiy yo'l deb qaraladi.
- **Muqobil:** Kod protokolni o'zi qo'shib qo'yishi mumkin edi — lekin bu xatoni yashiradi; aniq xabar bilan yiqilish yaxshiroq ("fail loudly").
- **Tekshiruv savoli:** Nega `NEXT_PUBLIC_SITE_URL` ni o'zgartirgandan keyin Redeploy kerak bo'ladi?
- **Holat:** understood — dasturchi xatoni mustaqil topdi; tekshiruv savoliga javob: "NEXT_PUBLIC qiymatlar faqat build paytida kodga kiritiladi, runtime'da emas, shuning uchun redeploy kerak" (to'g'ri).

## 2026-12-21 — Xarita: SVG'ni fayldan emas, ma'lumotdan chizish (data-driven SVG)
- **Faza / stage:** 4, Stage 2
- **Qaror / vaziyat:** Qavat rejasi `floorplan.ts` da "zona kodi → to'rtburchak" ro'yxati sifatida saqlanadi; React undan SVG chizadi. Har zona — `role="button"`, `tabIndex=0`, `aria-label` bor `<g>`.
- **Nega:** (1) Klaviatura va ekran o'quvchi bilan ishlaydi. (2) Test seed'dagi 30 do'konning har biri o'z qavatida zonaga ega ekanini tekshira oladi — TZ'dagi "noto'g'ri do'konni ko'rsatmaslik". (3) Haqiqiy reja kelsa, faqat ma'lumot almashadi.
- **Muqobil:** Inkscape'da chizilgan tayyor SVG fayl — dizayner uchun qulay, lekin interaktivlik va test uchun uni parse qilish kerak.
- **Tekshiruv savoli:** Agar yangi do'kon bazaga `unit_code = '3-11'` bilan qo'shilsa, qaysi test yiqiladi va nega bu yaxshi?
- **Holat:** needs review — 2026-12-21 javob: "floor plan testi yiqiladi, chunki qavat va do'konlar soni oldindan aniq" (yo'nalish to'g'ri). Aniqrog'i: `tests/floorplan.test.ts` dagi "has a zone for every store, on the store's own floor" yiqiladi — seed'da 3-11 bor, rejada esa yo'q; do'kon saytda bor, xaritada ko'rinmas bo'lib qolardi. Dasturchi kodni o'qimaganini aytdi — test faylini birga o'qish kerak.

## 2026-12-21 — CLS (layout shift): yuklanish holatiga joy ajratish
- **Faza / stage:** 4, Stage 3
- **Qaror / vaziyat:** Lighthouse `/stores` da 68 ball berdi: CLS 0.322. Sabab — natijalar kelguncha bir qatorlik "Yuklanmoqda…" ko'rsatilardi, sahifa qisqa bo'lib footer ekranda ko'rinardi va natijalar kelganda pastga sakrardi. Fallback'ga `min-h-screen` berildi → CLS 0, ball 84.
- **Nega:** Google CLS'ni foydalanuvchi tajribasining asosiy ko'rsatkichi (Core Web Vitals) sifatida o'lchaydi: sakrab ketgan sahifada odam noto'g'ri tugmani bosib qo'yadi.
- **Muqobil:** Haqiqiy skeleton (kulrang qatorlar) — chiroyliroq, lekin ko'proq kod.
- **Tekshiruv savoli:** Nega footer'ning sakrashi CLS'ga kiradi, lekin ekrandan pastda turgan narsaning siljishi kirmaydi?
- **Holat:** understood — 2026-12-21 javob: "CLS faqat viewport ichidagi kutilmagan siljishlarni o'lchaydi; ko'rinmay turgan element siljishi hisobga olinmaydi (scroll paytida ko'rinsa, keyin ta'sir qiladi)" (to'g'ri, qo'shimchasi ham to'g'ri).

## 2026-12-21 — "Soft 404": nega noma'lum sahifa 200 qaytaradi
- **Faza / stage:** 4, Stage 3
- **Qaror / vaziyat:** Cache Components bilan sahifa qobig'i oldin yuboriladi, HTTP status birinchi baytda belgilanadi (200). Keyin `notFound()` faqat "topilmadi" sahifasini va `noindex` tegini chiqara oladi.
- **Nega muhim:** Har bir yangi texnologiya (streaming, PPR) o'z narxi bilan keladi. Biz hujjatni o'qib, o'lchab (lokal build'da curl), keyin qaror qildik — taxmin qilmadik.
- **Muqobil:** Proxy'da slug tekshirish — haqiqiy 404, lekin har so'rovda bazaga murojaat.
- **Tekshiruv savoli:** Qidiruv tizimi 200 + noindex sahifani qanday ko'radi?
- **Holat:** needs review

## 2026-12-21 — Qorong'i tema: "oq chaqnash" (FOUC) va nega cookie emas
- **Faza / stage:** 4, Stage 4
- **Qaror / vaziyat:** `<head>` dagi kichik skript sahifa chizilishidan oldin `localStorage` va `prefers-color-scheme` ga qarab `<html data-theme="dark|light">` qo'yadi. Ranglar 7 ta token orqali — qorong'i tema bitta CSS bloki.
- **Nega:** React yuklanguncha kutsak, sahifa avval oq chiqib, keyin qorayadi (FOUC). Cookie'ni serverda o'qisak, har sahifa dinamik bo'lib qoladi va oldindan tayyorlangan (prerender) sahifalar yo'qoladi.
- **Muqobil:** `next-themes` kutubxonasi — xuddi shu ishni qiladi, lekin qo'shimcha bog'liqlik.
- **Tekshiruv savoli:** Nega `<html>` ga `suppressHydrationWarning` qo'yish kerak bo'ldi?
- **Holat:** needs review

## 2026-12-21 — O'lchov asbobining o'zini tekshirish (headless Chrome tizim temasiga ergashadi)
- **Faza / stage:** 4, Stage 4
- **Qaror / vaziyat:** "Yorug'" Lighthouse natijalari aslida qorong'i temada o'lchangan edi — macOS qorong'i rejimda, headless Chrome ham shunga ergashgan. Screenshot buni ko'rsatdi; majburiy yorug' rejim bilan qayta o'lchanganda yashirin kontrast xatosi (3.17:1) topildi va tuzatildi.
- **Nega muhim:** Raqamga ishonishdan oldin u nimani o'lchaganini tekshirish kerak. "Testlar yashil" — testlar to'g'ri narsani tekshirsagina ma'noli.
- **Tekshiruv savoli:** Bu xatoni qanday qilib birinchi o'lchovdayoq ushlash mumkin edi?
- **Holat:** needs review
