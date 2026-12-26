# PRD — Product Requirements Document

> Faza 1 da birinchi versiya (nima va nega), Faza 3 da batafsil versiya.
> Stakeholder hal qilishi kerak bo'lgan savollar → `OPEN_QUESTIONS.md`. Taxminlar **ASSUMPTION** deb belgilanadi.

- **Versiya:** 1.0 · **Sana:** 2026-12-26 · **Holat:** 1.0.0 chiqarildi (Faza 5); F15–F21 dasturchi takliflari (`brainstorm/03`, `04`). TZ bilan farqlar: 7-bo'lim
- **Loyiha:** Infinity Mall onlayn portali (demo nom; haqiqiy savdo markazi nomi berilmagan)
- **Manbalar:** buyurtmachining 3 ta ovozli xabari va TZ v1.0 (`projects/mall-portal/inputs/`),
  brainstorm: `docs/brainstorm/01-materiallar-tahlili.md`, `docs/brainstorm/02-ovozli-suhbat.md`
- **Muddat:** 2026-12-27 (dasturchi qarori, `decisions.md`)

## 1. Muammo

Toshkentdagi yirik savdo markazining kuchli raqamli vitrinasi yo'q. Natijada:

- **Xaridor** uyda turib qaysi do'kon bor, qaysi qavatda ekani va hozir qanday aksiyalar borligini
  bilolmaydi. Borishga qaror qilish uchun sabab ham, aniq reja ham yo'q.
- **Savdo markazi** o'z darajasini ("urovenimizni") onlayn ko'rsata olmaydi va aksiyalarni bitta joyda e'lon qilolmaydi.
- **Marketing va rahbariyat** xaridorlar nimani qidirayotgani va qaysi do'konlarga qiziqish borligini bilmaydi.
- Hozir bu ma'lumotlar tarqoq: ijtimoiy tarmoqlar, do'konlarning o'z kanallari, og'zaki.

## 2. Maqsad va muvaffaqiyat mezonlari

**Maqsad:** xaridor uydan turib kerakli do'konni **2–3 bosishda** topsin, uning qavatdagi joyini ko'rsin,
aksiyalardan xabar topsin va do'kon bilan bog'lansin. Savdo markazi esa bu qiziqishni raqamlarda ko'rsin.

| Metrika (TZ KPI) | Qanday o'lchanadi |
|---|---|
| Qidiruv → kartochka ochish ulushi | Qidiruv hodisalari va kartochka ko'rish hodisalari |
| Kartochka → kontakt bosish ulushi | Telefon / Telegram tugmasi bosishlari |
| Aksiya ko'rishlar | Aksiya sahifasi va kartochka ko'rishlari |
| Kontenti to'liq do'konlar ulushi | Bazadagi to'ldirilgan maydonlar |
| Xaritadagi xatolar soni | Test: har bir do'kon to'g'ri zonani yoritadi |

Sayt ko'rishlari savdo markaziga haqiqiy tashrif **deb hisoblanmaydi** (TZ 10-bo'lim).

**Portfolio uchun muvaffaqiyat:** 2026-12-27 gacha jonli URL da ishlaydigan sayt, bot, admin panel va analitika.

## 3. Foydalanuvchilar (personas)

| Rol | Kim | Asosiy ehtiyoj |
|---|---|---|
| **Uydan rejalashtiruvchi** (asosiy) | Toshkentlik xaridor, ko'pincha telefondan kiradi | Kerakli toifadagi do'konlar qayerda, aksiya bormi, qachon ochiq |
| Telegram foydalanuvchisi | Saytga kirmasdan Telegram'da qidiradigan xaridor | Do'kon, aksiya, manzil va ish vaqtini botdan tez olish |
| Kontent menejeri (admin) | Savdo markazi marketing xodimi | Do'kon va aksiyalarni qo'shish, tahrirlash, muddatini boshqarish |
| Rahbariyat / analitik | Direktor, marketing boshlig'i | Qidiruv, ko'rish va kontakt bosishlar bo'yicha hisobot |
| Savdo markazi ichidagi mehmon | Do'kon qidirayotgan tashrif buyuruvchi | Ikkinchi darajali; QR navigatsiya keyingi bosqichda |
| Ijarachi (do'kon egasi) | Do'kon menejeri | O'z ma'lumotini yangilash — keyingi bosqichda (savol #4, #7) |

Asosiy persona tanlovi: `decisions.md` (2026-12-20). Uydagi odam ham ko'pincha telefondan kiradi → **mobile-first**.

## 4. Asosiy foydalanish ssenariylari (user stories)

- Men **xaridor** sifatida "Poyabzal" toifasini tanlab, barcha poyabzal do'konlarini ko'rmoqchiman, chunki aynan nima kerakligini bilaman, lekin qaysi do'kon ekanini bilmayman.
- Men **xaridor** sifatida do'konni nomi bo'yicha qidirmoqchiman, chunki do'kon nomini eshitganman.
- Men **xaridor** sifatida do'konni bosganda uning qavatdagi joyini xaritada belgilangan holda ko'rmoqchiman, chunki borganimda adashmasligim kerak.
- Men **xaridor** sifatida do'kon kartochkasida nima sotilishi, ish vaqti, telefon va Telegram'ni ko'rmoqchiman, chunki borishdan oldin bog'lanib so'ramoqchiman.
- Men **xaridor** sifatida hozirgi aksiyalarni va ular qaysi do'konga tegishli ekanini ko'rmoqchiman, chunki chegirma bo'lsa borishga sabab bo'ladi.
- Men **xaridor** sifatida bosh sahifada manzil, ish vaqti va savdo markazining chiroyli suratlarini ko'rmoqchiman, chunki borish-bormaslikni hal qilyapman.
- Men **Telegram foydalanuvchisi** sifatida botda do'kon qidirib, natijadan "Xaritada ko'rish" tugmasi orqali saytga o'tmoqchiman.
- Men **kontent menejeri** sifatida yangi aksiya qo'shib, uning tugash sanasini belgilamoqchiman, chunki muddati o'tgan aksiya o'zi yopilishi kerak.
- Men **rahbar** sifatida oxirgi hafta eng ko'p qidirilgan toifalar va eng ko'p bosilgan do'konlarni ko'rmoqchiman.

## 5. Funksional talablar

| ID | Talab | Muhimlik (Must/Should/Could) |
|---|---|---|
| F1 | ✅ 0.3.0. Bosh sahifa: banner (surat/video), ish vaqti, manzil, kontaktlar, do'kon qidiruvi, joriy aksiyalar | Must |
| F2 | ✅ 0.1.0. Do'konlar katalogi: nom va kalit so'z bo'yicha qidiruv; toifa va qavat bo'yicha filtr | Must |
| F3 | ✅ 0.1.0. Toifalar: erkaklar / ayollar / bolalar kiyimi, poyabzal, kosmetika va boshqalar | Must |
| F4 | ✅ 0.2.0. Interaktiv xarita: 3 qavat, qavat tanlash, do'kon zonasini rang bilan yoritish, masshtab, mobilda bosiladi | Must |
| F5 | ✅ 0.2.0. Katalog va xarita bog'langan: do'konni bossa — xarita kerakli qavatda ochilib, do'kon belgilanadi | Must |
| F6 | ✅ 0.1.0. Do'kon kartochkasi: nom, qavat, joylashuv, toifa, mahsulot turlari, suratlar, tavsif, ish vaqti, telefon, Telegram | Must |
| F7 | ✅ 0.3.0. Aksiyalar bo'limi: sarlavha, shart, muddat, do'kon, rasm; muddati o'tgan aksiya avtomatik ko'rinmaydi | Must |
| F8 | ✅ 0.5.0. Telegram bot: do'kon/toifa qidirish, aksiyalar, manzil va ish vaqti, bog'lanish; natijada kartochka va "Xaritada ko'rish" tugmasi | Must |
| F9 | ✅ 0.5.0. Sayt va bot **bitta ma'lumotlar bazasidan** foydalanadi | Must |
| F10 | ✅ 0.10.0. Admin panel: login; do'konlar va aksiyalarni qo'shish, tahrirlash, o'chirish | Should |
| F11 | ✅ 0.10.0. Analitika: qidiruvlar, kartochka ko'rishlar, telefon/Telegram bosishlar, aksiya ko'rishlar; kun/hafta/oy hisobot. **Taklif (research):** "0 natija" qidiruvlari alohida — qaysi toifa yetishmasligini ko'rsatadi | Should |
| F12 | ✅ 0.10.0. Admin o'zgarishlari jurnali (kim, qachon, nima) | Could |
| F13 | Qisman: kirill qidiruvi ✅ 0.1.0, rus tili ❌. Rus tili va interfeysda tilni almashtirish; qidiruv o'zbek lotin va kirill yozuvini tushunadi | Could |
| F14 | ✅ 0.10.0. Ijarachi kabineti va admin tasdig'i (moderatsiya) | Could |
| F15 | ✅ 0.4.0. **Taklif (dasturchi):** qorong'i tema (tizim sozlamasi + almashtirgich) va tushunarliroq xarita (toifa belgilari, afsona, toifa bo'yicha belgilash) | Should |
| F16 | ✅ 0.10.0. **Taklif:** admin rollari (superadmin, kontent-menejer, ijarachi, analitik), audit log | Should |
| F17 | ✅ 0.10.0. **Taklif:** hisobotlar kun/hafta/oy, CSV va Excel eksport, chop etiladigan haftalik/oylik hisobot | Should |
| F18 | ✅ 0.10.0. **Taklif:** ijarachi profili, do'kon statusi, tier (Silver/Gold/Platinum) | Should |
| F19 | ✅ 0.10.0. **Taklif:** kuponlar — yaratish, bot orqali berish, do'konda ishlatish, limitlar | Should |
| F20 | ✅ 0.10.0. **Taklif:** Wi-Fi va tarmoq monitori (access point holati xaritada, onlayn foydalanuvchilar) — simulyatsiya ma'lumoti | Could |
| F21 | ✅ 0.10.0. **Taklif:** ijarachi savdosi (demo) va Wi-Fi kirish sahifasi (captive portal) demosi | Could |

Muhimlik dasturchi bilan kelishilgan ustuvorlikka mos (`docs/brainstorm/02-ovozli-suhbat.md`):
Must = P0, Should = P1 (kech qolsak avval F11, keyin F10 qisqaradi), Could = P2.

## 6. Nofunksional talablar

- **Mobil:** 360 px kenglikdan boshlab to'g'ri ishlaydi; telefon, planshet, kompyuter. **ASSUMPTION A1:** ovozli xabardagi "to'lov moslashgan bo'lishi kerak" — bu "to'liq moslashgan" (responsive) degani, onlayn to'lov emas (savol #6).
- **Dizayn:** zamonaviy, minimalistik, premium; "ko'zni chalg'itmaydigan". Haqiqiy suratlar o'rniga demo rasmlar.
- **Tezlik:** mobil Lighthouse Performance ≥ 80 (maqsad), rasmlar siqilgan, lazy loading. Mobil internetda yengil sahifalar.
- **SEO:** sahifalar serverda tayyorlanadi yoki statik; metateglar, sitemap.
- **Til:** MVP da o'zbek (lotin). **ASSUMPTION A4:** rus tili va kirill qidiruvi P2 (savol #5).
- **Xavfsizlik:** HTTPS; admin login; bot va login uchun rate limiting; kiritilgan ma'lumotlarni tekshirish; sirlar faqat `.env` da.
- **Shaxsiy ma'lumot:** analitika anonim, ro'yxatdan o'tish yo'q. Kupon uchun faqat shifrlangan belgi, rozilikdan keyin saqlanadi (A9); maxfiylik siyosati `/privacy` da (0.10.0).
- **"Xalqaro standartlar":** **ASSUMPTION A3:** zamonaviy UX, tezlik, mobil va asosiy accessibility (klaviatura, kontrast, alt matnlar) deb tushunildi.
- **Monitoring:** `GET /health` versiyani qaytaradi.

## 7. Doiradan tashqari (Out of scope)

Bu versiyada QILINMAYDI (TZ ning 2–3-bosqichlari yoki muddatga sig'maydi):

- Marketplace, mahsulot katalogi, onlayn buyurtma, bron qilish, yetkazib berish (research: Westfield OneMarket mall-marketplace 2021 da yopilgan — `RESEARCH.md` 6.1)
- Onlayn to'lov (Click, Payme)
- QR navigatsiya va "Siz shu yerdasiz" nuqtasi
- Telegram Mini App (xarita saytning mobil sahifasida ochiladi)
- Loyalty dasturi, CRM/POS integratsiyasi, tadbirlar taqvimi
- Haqiqiy kontent: rasmiy suratlar, dron videosi, haqiqiy qavat rejalari va do'konlar ro'yxati

**TZ ning MVP qismida bor, 1.0.0 da yo'q** (2026-12-26 da TZ bilan solishtirildi; rollar, moderatsiya va jurnal 0.10.0 da qurildi):

| TZ talabi | Hozirgi holat |
|---|---|
| Sayt va botda rus tili, "Til" tugmasi | Faqat o'zbek (lotin); qidiruv kirillni tushunadi (A4, savol #5) |
| Haqiqiy suratlar va do'konlarning o'z Telegram kanali | 1.1.0 da har do'konda demo surat, Telegram tugmasi o'zimizning botga olib boradi |
| Ijarachi mahsulot va narx qo'shadi | Yo'q, faqat aksiya va kupon (savol #7) |
| Adminlar uchun 2FA | Yo'q |
| Adminlarni qo'shish va huquqni bekor qilish; ish vaqti, manzil, qavat va toifalarni tahrirlash | Faqat SQL orqali, panelda sahifa yo'q |
| Analitikada sayt tashriflari soni | Faqat qidiruv, do'kon, aksiya, xarita va aloqa hodisalari sanaladi |
| Do'konlarni CSV/Excel'dan import | Faqat savdo CSV'si bor |
| Kunlik zaxira nusxa va tiklash sinovi, xatolar monitoringi, alohida test muhiti | Yo'q (lokal stend bor) |
| Strukturalangan ma'lumot (JSON-LD), admin qo'llanmasi, dron videosi | Yo'q |

## 8. Ekranlar / sahifalar ro'yxati

| Sahifa | Asosiy elementlar |
|---|---|
| Bosh sahifa | Hero banner, qidiruv maydoni, toifa tugmalari, joriy aksiyalar, ish vaqti, manzil, kontaktlar |
| Do'konlar | Qidiruv, toifa va qavat filtrlari, do'konlar ro'yxati (kartalar) |
| Xarita | Qavat almashtirgich, SVG qavat sxemasi, belgilangan do'kon, masshtab |
| Do'kon kartochkasi | Suratlar, nom, toifa, qavat, mahsulot turlari, tavsif, ish vaqti, telefon, Telegram, "Xaritada ko'rish" |
| Aksiyalar | Faol aksiyalar ro'yxati, har birida do'kon va muddat |
| Aksiya sahifasi | Rasm, shart, muddat, do'konga havola |
| Admin: kirish | Login formasi |
| Admin: do'konlar / aksiyalar | Ro'yxat, qo'shish, tahrirlash, o'chirish |
| Admin: analitika | Davr tanlash (kun/hafta/oy), qidiruvlar, ko'rishlar, kontakt bosishlar |
| Telegram bot | Menyu: Do'kon topish, Qavatlar xaritasi, Aksiyalar, Biz haqimizda, Manzil/ish vaqti, Bog'lanish |

## 9. Texnik yo'nalish

Batafsil: [`ARCHITECTURE.md`](ARCHITECTURE.md), [`STAGES.md`](STAGES.md), [`decisions.md`](decisions.md).

- Bitta Next.js 16 ilova: sayt, admin panel va Telegram bot webhook'i (`/api/telegram`, grammY).
- Supabase: Postgres (bitta baza — F9), admin login, rasmlar.
- Xarita: o'zimiz chizgan SVG, har bir do'kon zonasi `unit_code` bilan bazaga bog'langan.
- Analitika: o'zimizning `events` jadvali, kun/hafta/oy hisobotlari.
- Hosting: Vercel (demo). Haqiqiy foydalanish uchun pullik tarif kerak (savol #14).

### Qabul mezonlari (MVP)

| Talab | Qanday tekshiriladi |
|---|---|
| F2, F5 | "nord", "poyabzal" va kirillcha "норд" qidiruvi to'g'ri do'konlarni chiqaradi; natija xaritaga bog'langan |
| F4 | 30 do'konning har biri uchun "Xaritada ko'rish" to'g'ri qavat va zonani yoritadi (avtomatik test) |
| F7 | Muddati o'tgan yoki boshlanmagan aksiya ko'rinmaydi (test) |
| F8, F9 | Botdagi qidiruv natijasi saytdagi bilan bir xil; admin o'zgarishi botda darrov ko'rinadi |
| F10 | ✅ 0.10.0. Admin bo'lmagan foydalanuvchi `/admin` ga kira olmaydi (test) |
| F11 | ✅ 0.10.0. Hisobot kun/hafta/oy bo'yicha `events` jadvalidagi sonlarga mos (test) |
| Mobil | 360 px kenglikda barcha sahifalar ishlaydi; Lighthouse mobil Performance ≥ 80 |

## 10. Xavf va taxminlar

**Taxminlar**

| ID | Taxmin | Bog'liq savol |
|---|---|---|
| A1 | "To'lov moslashgan" = responsive, to'lov emas | #6 |
| A2 | Kartochkada "mahsulot turlari / brendlar / ishlab chiqaruvchi mamlakat" maydoni ("aynan turetskiy") | — |
| A3 | "Xalqaro standart" = zamonaviy UX, tezlik, mobil, accessibility | #5 |
| A4 | MVP tili o'zbek (lotin); rus va kirill keyin | #5 |
| A5 | Xaridordan shaxsiy ma'lumot yig'ilmaydi | — |
| A6 | Demo: Infinity Mall, 3 qavat, 30 do'kon, o'ylab topilgan nomlar va rasmlar | #1, #2, #3 |
| A7 | Kontentni admin kiritadi; ijarachi o'z do'koni, aksiya va kuponini panelda yozadi, admin tasdiqlaydi (0.10.0) | #4, #7, #9 |
| A8 | Demo ish vaqti 10:00–22:00, manzil Toshkent (umumiy) | #11 |
| A9 | Kuponlar uchun xaridor Telegram ID orqali aniqlanadi (telefon emas); rozilik botda so'raladi; 12 oy saqlanadi. **A5 ni o'zgartiradi:** endi bitta shaxsiy ma'lumot bor | #19, #20 |
| A10 | Wi-Fi, savdo va captive portal ma'lumotlari simulyatsiya; haqiqiy uskuna va SMS provayder noma'lum | #15, #16, #18 |
| A11 | Tier'ni admin qo'lda belgilaydi; aksiya limiti Platinum 5 / Gold 3 / Silver 1 | #17 |

**Xavflar**

| Xavf | Ta'sir | Choralar |
|---|---|---|
| 7 kunga hajm katta (TZ 8–13 haftalik) | Hammasi chala qolishi | Har kuni bitta modul oxirigacha; deploy 1-build kunida; kech qolsak F11, keyin F10 qisqaradi |
| Haqiqiy qavat rejalari yo'q | Xarita real emas | Demo SVG; zonalar `store_id` bilan bog'lanadi, keyin almashtirish oson |
| Bot tokeni va hosting akkauntlari dasturchiga bog'liq | Bot/deploy kechikadi | 21-dek (hosting) va 24-dek (bot token) gacha tayyorlash |
| "Premium" ko'rinish haqiqiy suratlarsiz | Dizayn kuchsiz chiqishi | Sifatli demo rasmlar, minimalistik tipografiya |
