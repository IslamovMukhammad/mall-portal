# 05 — Tashkent City Mall asosida yangi bo'limlar, Infinity Mall faktlari va rasmlar

**Sana:** 2026-12-21 · **Faza:** 4 · **Manba:** dasturchi taklifi + `docs/research/tcmall-teardown-2026-12-21.md`

> "...parkovka xizmati, Toshkent City Mallga qanday borish yo'llari... Telegram, Instagram, Facebook...
> Infinity Mall haqida, qancha joyni egallagan, nechta parkovkasi bor, nechta do'koni bor, har bir do'konda
> nechtadan joy ajratiladi, about... kontakti bo'lsin, как добраться bo'lsin va karyera..."
>
> "Har bir rasmni generatsiya qilishdan oldin... bizni ilova bilan sal o'xshash bo'ladimi? ...parkovkalar ikki
> etajli bo'lib qolgan, detskiy ploshadka bo'lib qolgan. Shu narsalarga e'tibor beramizmi...? Hozircha bu demo versiya."

## 1. Qoida: avval faktlar, keyin rasmlar

Demo bo'lsa ham, **rasm saytdagi faktga zid bo'lmasligi kerak.** Rasmda bolalar maydoni bo'lsa, u xaritada ham, ro'yxatda ham bo'lishi kerak. Parkovka rasmda ikki qavatli bo'lsa, "Parkovka" sahifasi ham "2 qavat" deydi. Aks holda foydalanuvchi ham, portfolio'ni ko'rgan ish beruvchi ham nomuvofiqlikni darrov sezadi.

**Tartib:**
1. Faktlar varag'i (2-bo'lim).
2. Har bir rasm faktlardan biriga bog'lanadi (3-bo'lim).
3. Mos kelmagan rasm qayta yaratiladi yoki tegishli fakt qo'shiladi.

## 2. Infinity Mall faktlar varag'i (taklif, demo, dasturchi tasdiqlaydi)

Raqamlar xaritamiz geometriyasidan **hisoblanadi**, ular o'ylab topilmaydi. Shu sababli sayt, xarita va hujjatlar bir-biriga zid bo'lmaydi.

- **Masshtab:** xaritadagi 1 birlik = 0.1 m.
  - Bino konturi 980 × 580 birlik, ya'ni ≈ 98 × 58 m ≈ 5 700 m² bitta qavat uchun.
  - Do'kon zonasi 160–210 × 160 birlik, ya'ni ≈ 256–336 m².

| Fakt | Qiymat | Qayerdan |
|---|---|---|
| Savdo qavatlari | 3 ta | xarita |
| Do'konlar | 30 ta (har qavatda 10) | seed |
| Bitta do'kon maydoni | 256–336 m² (har biri xaritadan aniq hisoblanadi) | `floorplan.ts`: `w × h × 0.01` |
| Ijaraga beriladigan maydon (GLA) | ≈ 8 700 m² (30 zona yig'indisi) | hisoblanadi |
| Savdo qavatlari umumiy maydoni | ≈ 17 000 m² (3 × 5 700) | hisoblanadi |
| Parkovka | **2 ta yer osti qavati**, 600 o'rin: 24 tasi nogironligi bo'lganlar uchun, 20 tasi oilaviy, 12 tasi elektromobil quvvatlash bilan | taklif (rasm 3 ga mos) |
| Umumiy maydon (parkovka bilan) | ≈ 32 000 m² | hisoblanadi |
| Parkovka zonalari | Lojuvard (A), Za'faron (B), Anor (C), ya'ni qavat ranglarimiz | dizayn tizimimiz |
| Ish vaqti | Har kuni 10:00–22:00, parkovka 08:00–24:00 | seed |
| Tariflar (demo) | Birinchi 2 soat bepul; 3-soat 10 000 so'm; keyingi har soat +5 000; 22:00–08:00 qat'iy 30 000; dam olish kunlari birinchi 3 soat bepul | taklif |
| Qulayliklar | Info-stoyka (1-qavat), lift, eskalator, WC (har qavatda), ona va bola xonasi (2-qavat), namozxona (3-qavat), bankomat (1-qavat), Wi-Fi | taklif |
| **Bolalar o'yin zonasi** | 3-qavat, "Bolajon" do'koni yonida, atriumga qaragan ochiq maydon (rasm 7) | **yangi** (rasm bilan moslash uchun) |
| **Foodcourt terrasa** | 3-qavat, Somsa Bar va Coffee Orbit oldida, shaharga qaragan (rasm 4) | mavjud kafelar bilan mos |
| Ochilgan yil | 2026 (demo) | taklif |

## 3. Rasm ↔ fakt matritsasi (Gemini, 7 ta rasm, 1344×756)

| # | Rasm | Saytdagi fakt | Mos | Harakat |
|---|---|---|---|---|
| 1 | Tashqi ko'rinish, kechqurun, 3 qavat | 3 savdo qavati | ✅ | Bosh sahifa hero, About |
| 2 | Atrium, 3 ochiq qavat, eskalatorlar | Xaritada atrium va eskalatorlar | ✅ | Bosh sahifa, About |
| 3 | Yer osti parkovkasi, **2 qavat**, rangli ustunlar, elektromobil quvvatlash | 2 yer osti qavati, 3 rangli zona, 12 ta quvvatlash nuqtasi | ✅ fakt rasmga moslandi | Parkovka sahifasi |
| 4 | Foodcourt terrasa | 3-qavatdagi kafelar | ✅ | Bosh sahifa ("Taomlar") |
| 5 | Kirish va info-stoyka | 1-qavatdagi info-stoyka | ✅ | Kontaktlar, Qanday borish |
| 6 | Ijaraga bo'sh do'kon | Ijara sahifasi | ✅ | Ijara |
| 7 | **Bolalar o'yin zonasi** va karusel | Hozir yo'q | ⚠️ | Bolalar zonasini 3-qavatga qo'shamiz (faktlar varag'i). Rasmdagi **kino-foye** fakt emas, uni olib tashlab qayta yaratamiz yoki rasmni qirqamiz |

**Rasm qoidalari** (keyingi har bir rasm uchun):
- yozuv, logotip va brend bo'lmaydi;
- uslubi bir xil: ohaktosh, bronza, lojuvard, za'faron va anor;
- saytda **"AI bilan yaratilgan tasvir"** belgisi turadi (halollik, alt matnda ham).

## 4. Yangi sahifalar va bloklar (TCM'dan yechimlar, o'z uslubimizda)

| # | Nima | TCM'da | Biz qanday qilamiz |
|---|---|---|---|
| N1 | **Header 2.0** | Info-satr, ikonkalar, to'liq menyu | Aylanuvchi info-satr (ish vaqti → bot → parkovka → konsyerj); Ⓟ va 📍 ikonkalari; ☰ menyu (2 ustun, ikonkalar, ijtimoiy tarmoqlar). Telefonda ham |
| N2 | **About** `/about` | Yo'q (ijara sahifasida raqamlar) | Hero rasm, yirik raqamlar (3 qavat, 30 do'kon, 8 700 m², 600 parkovka o'rni), qisqa tarix, qulayliklar, galereya |
| N3 | **Parkovka** `/parking` | Bor | "600" yirik raqami, tariflar jadvali (ish kunlari / dam olish kunlari), 3 rangli zona sxemasi (SVG, bosilganda yonadi, "mashinamni shu yerga qo'ydim" eslatmasi `localStorage` da), elektromobil va nogironlar uchun o'rinlar |
| N4 | **Qanday borish** `/how-to-get-here` | Yandex xarita | **Sxematik xarita** (SVG: metro, avtobus bekatlari, parkovkaga kirish, piyoda yo'l). Transport kartochkalari: metro, avtobus, taksi, mashina, velosiped. Haqiqiy manzil kiritilganda (`settings.map_url`) "Yandex/Google'da ochish" tugmasi chiqadi |
| N5 | **Kontaktlar** `/contacts` | Bo'limlar bo'yicha | Call-markaz, ijara, qo'riqlash, marketing, ekspluatatsiya (demo raqamlar `+998 00 …`, e-mail `@infinity-mall.example`). Telegram bot — haqiqiy havola |
| N6 | **Karyera** `/careers` | Bo'sh | "Hozircha ochiq vakansiya yo'q" + e-mail. Keyinchalik admin'dan to'ldiriladi |
| N7 | **Ijara** `/leasing` | Raqamlar, ariza | Raqamlar, maydoni ko'rsatilgan zona turlari, bo'sh joylar (xaritada), kontakt. Ariza formasi admin bilan birga (shaxsiy ma'lumot → rozilik, rate limit, spam himoyasi) |
| N8 | **Footer 2.0** | Boy | Navigatsiya (3 ustun), kontaktlar, **to'lov usullari** (matn ko'rinishida: Click, Payme, Uzcard, Humo, Visa — logotipsiz), ijtimoiy tarmoqlar |
| N9 | **Ijtimoiy tarmoqlar** | 4 ta | Telegram → @infinity_mall_app (haqiqiy). Instagram, Facebook, LinkedIn → "tez orada". Begona akkauntlarga havola **yo'q** |
| N10 | **Xarita popover'i** | Bor | Bosilgan zona ustida kartochka: nom, toifa, qavat, "Do'kon sahifasi". Telefonda yaqinlashtirish |
| N11 | **Qo'shimcha qulayliklar** xaritada | 6+ | Info, bankomat, ona va bola, namozxona, bolalar zonasi |
| N12 | **Skroll animatsiyasi va hover** | Stagger, ko'tarilish | Bitta orkestrlangan paydo bo'lish (hero va bloklar), hover'da yengil ko'tarilish; `prefers-reduced-motion` hurmat qilinadi |
| N13 | **Hero** | Video | Rasm (Gemini), `next/image` + `priority`, LCP uchun optimallashtirilgan. Video keyinroq, `poster` bilan |
| N14 | Taomlar va ko'ngilochar | Alohida kataloglar | Hozir: bolalar zonasi va foodcourt faktlari. To'liq kataloglar keyin (dasturchi: "hozircha kerak emas") |

## 5. Ochiq savollar (dasturchi uchun)

1. 2-bo'limdagi faktlar varag'ini tasdiqlaysizmi? (600 o'rinli parkovka, tariflar, bolalar zonasi 3-qavatda)
2. "Qanday borish": **sxematik xarita** bo'ladimi, yoki demo uchun Toshkentdagi haqiqiy joyni belgilaymizmi? Tavsiya: sxematik, chunki haqiqiy joy begona binoni ko'rsatib qo'yadi.
3. Rasmlarni diskka olish yo'li (ichki brauzer yuklab olishni bloklaydi): siz Chrome'dan yuklab olasizmi yoki men Claude in Chrome bilan olaymi?
4. Bu ish qaysi versiya? Tavsiya: **0.6.0 — "Mehmonlar uchun"** (N1–N13). Admin 0.7.0 ga, ijarachilar/kuponlar 0.8.0 ga, Wi-Fi 0.9.0 ga suriladi.
