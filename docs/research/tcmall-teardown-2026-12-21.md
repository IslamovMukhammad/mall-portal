# Tashkent City Mall saytini chuqur tahlil (teardown)

- **Sayt:** https://tcmall.uz/ru (va `/uz`, `/en`)
- **Tekshirilgan sana:** 2026-12-21
- **Qanday tekshirildi:** brauzerda kompyuter (1440×900) va telefon (390×844) ko'rinishlarida. Har sahifaning matni va tuzilmasi o'qildi. Ranglar, shriftlar, animatsiyalar va o'tishlar DOM'dan JavaScript bilan o'lchandi (`getComputedStyle`, `getAnimations`). Xarita, filtr va ijara formasi qo'lda bosib sinaldi. Formaga hech narsa yuborilmadi.
- **Belgilar:** **[F]** — o'lchangan yoki ko'rilgan fakt, **[O]** — bizning fikrimiz.
- **Mualliflik huquqi:** TCM'ning matnlari va rasmlari ko'chirilmaydi. Faqat tuzilma va yechimlar o'rganildi.

## 1. Texnologiya va uslub

| Narsa | Qiymat |
|---|---|
| Framework | **[F]** Next.js **14.2.35** (`window.next.version`), Strapi CMS (GraphQL) |
| Shriftlar | **[F]** *Cera* (asosiy matn), *Kudryashev* (serifli, yirik sarlavhalar: "Шопинг", "Аренда помещений", "Меню") |
| Ranglar | **[F]** to'q navy `#1a212f` (eng ko'p ishlatilgan), oq, mis-terrakota `#bc7d6b` (tugmalar va aksentlar), krem `#f7f2f0` (fonlar), kulrang `#7e7e7e` |
| Shakllar | **[F]** Doira tugmalar (header ikonkalari), "pill" tugmalar, yumaloq burchakli kartalar. Logotip header'ning pastki chetiga "osilib" turadi (oq yarim doira) |
| Animatsiya kutubxonasi | **[F]** yo'q (GSAP, Framer, AOS, Swiper, Lenis topilmadi). O'tishlar Tailwind standarti: `all 0.15s cubic-bezier(0.4,0,0.2,1)` (111 ta element) |
| Rasmlar | **[F]** bosh sahifada 54 ta, shundan 53 tasi `loading="lazy"`. Hero — `autoplay muted loop` **MP4 video**, `poster` yo'q |

## 2. Header va menyu

- **[F] Info-satr (eng yuqorida):** matn har ~2–3 soniyada almashadi:
  - Informatsion desk telefoni;
  - Tashrif soni ("уточняется");
  - Konsyerj telefoni;
  - Sodiqlik dasturi;
  - Bюро находок (1-qavat);
  - Ish vaqti (ish kunlari / dam olish kunlari).

  Har birida ikonka va "ПОДРОБНЕЕ →" bor.
- **[F] Kompyuterda:**
  - chapda ☰ (menyu) va 🗺 (sxema);
  - markazda logotip;
  - o'ngda Ⓟ (parkovka), 📍 (qanday borish), 🔍 (qidiruv), 🌐 (til: RU/UZ/EN).

  **Telefonda** faqat ☰, 🗺, 🔍 va til qoladi.
- **[F] Skroll qilinganda:** logotip kichrayib, faqat monogramma qoladi.
- **[F] Menyu:** chap tomondan oq panel chiqadi, orqa fon xiralashadi (blur). Ichida "Меню" yirik serif bilan, 2 ustunli 12 ta band (har birida ikonka): Magazinlar, Kafe va restoranlar, Xizmatlar, Ko'ngilochar, Yangiliklar va aksiyalar, Qanday borish | Parkovka, Sxema, Ijara, Tashrif statistikasi, Kontaktlar, Karyera. Pastda "Подписывайтесь на нас": Telegram, Facebook, Instagram, LinkedIn.

## 3. Bosh sahifa (yuqoridan pastga)

1. **[F]** To'liq kenglikdagi video-hero (atrium).
2. **[F]** 5 ta yirik to'q navy kartochka, 3D ikonkalar bilan: Shopping, Taomlar, Ko'ngilochar va dam olish, Xizmatlar, Tashrif statistikasi. **Skroll paytida ketma-ket (stagger)** paydo bo'ladi: xiralikdan ko'rinishga o'tadi va pastdan siljiydi. **Hover'da** kartochka yuqoriga ko'tariladi va biroz kattalashadi.
3. **[F]** "Новости" — rasmli karusel, ← → tugmalar, sana, sarlavha, "ПОДРОБНЕЕ →".
4. **[F]** "Tanlangan do'konlar" — to'q navy fon, nozik logotip-naqsh. Oq kartalarda: logotip, nom, toifa, qavat belgisi, "На карте". Kartalar ham ketma-ket paydo bo'ladi.
5. **[F]** Kinoteatr afishasi.
6. **[F]** Mehmonxona bloki: slayder va nuqtali pagination.
7. **[F]** Footer (to'q navy):
   - logotip, manzil, telefon, "Звонки: 10:00–19:00";
   - 2 ustunli havolalar (Ijara, Reklama, Hujjatlar, Tashrif statistikasi | Kontaktlar, Karyera, FAQ);
   - hamkor logotiplari;
   - **to'lov usullari** (Click, Payme, Uzcard, Uzum, Humo, Visa, Mastercard, UnionPay);
   - yumaloq ijtimoiy tarmoq ikonkalari.

## 4. Sahifalar

| Sahifa | Nima bor **[F]** | Biz uchun xulosa **[O]** |
|---|---|---|
| **Parkovka** `/parking` | Ikki qavatli parkovka, juda yirik "2500 o'rin" raqami, ikki tomonda mashina rasmlari. Tariflar ish kunlari va dam olish kunlari uchun alohida (birinchi 4 soat bepul, 5-soat 50 000 so'm, keyin +10 000/soat, 18:00–02:00 bepul, 02:00–07:00 50 000/soat). **Parkovka sxemasi** rangli zonalarda (Bronza / Oq / Ko'k), tanlangan zona yonadi | Yirik raqam, aniq tariflar jadvali, rangli zonalar ("mashinamni qayerga qo'ydim") — albatta qilamiz |
| **Qanday borish** `/how2get` | To'liq ekranli Yandex xarita, chapda panel. Tablar: Marshrut (mashina, avtobus, piyoda, taksi, velosiped; A→B), Metro, Parkovka. Ma'lumot kartochkasi: manzil, telefon, ish vaqti, metro (rangli "M" belgilari) | Bizning savdo markazi o'ylab topilgan, haqiqiy joyni ko'rsatish noto'g'ri. Shuning uchun **sxematik xarita** va transport kartochkalari qilamiz |
| **Ijara** `/rent` | Serif sarlavha, joylashuv haqida qisqa matn, 3 ta kontakt (telefon, Telegram, e-mail), "Оформить заявку". **Raqamlar:** 250 000 m² umumiy, 100 000 m² ijara, 300 do'kon, 2500 parkovka. Fotogalereya | Biz ham raqamlar bilan boshlaymiz + **bo'sh joylar** (maydoni bilan) + ariza |
| **Ijara arizasi** (modal) | To'liq ekranli oyna. Maydonlar: tur (select), F.I.O.\*, e-mail\*, telefon\*, xabar, fayl (png/jpeg/pdf/doc ≤ 5 MB). Shaxsiy ma'lumot roziligi matni, **Yandex SmartCaptcha**, "PDF yuklab olish" | Ariza = shaxsiy ma'lumot. Rozilik, rate limit va spamdan himoya kerak. Admin panel bilan birga (0.7+) |
| **Kontaktlar** `/contact` | Bo'limlar bo'yicha: call-markaz, ijara, qo'riqlash (telefon), marketing, ekspluatatsiya (e-mail). Manzil, umumiy e-mail, ish vaqti, metro, "Обратная связь", Yandex xarita | Bo'limlar ro'yxati — oddiy, lekin professional ko'rinadi |
| **Karyera** `/vacantion` | Faqat sarlavha, sahifa bo'sh | Bizda "hozircha vakansiya yo'q" + e-mail. Keyin to'ldiriladi |
| **Tashrif statistikasi** `/indicators` | Tovar aylanmasi ($135 → 206 → 250 mln) va tashriflar (13 → 16 → 18 mln) yillar bo'yicha, filtr | Bizda analitika bor; demo raqamlar bilan ko'rsatsa bo'ladi (keyinroq) |
| **FAQ** `/faq` | Filtr va "Задать вопрос", lekin savollar yo'q | 5–8 ta haqiqiy savol (parkovka, bolalar aravasi, Wi-Fi, yo'qolgan buyumlar, Tax Free) |
| **Sodiqlik dasturi** `/loyalty` | "Страница в разработке" | Doiradan tashqari (kuponlar 0.8 da) |
| **Xizmatlar** `/catalog/services` | Banklar, bankomatlar, avtomobil yuvish, **elektromobil quvvatlash**, "Забота о гостях" (yo'qolgan buyumlar), kimyoviy tozalash, Tax Free | Bizda ham "Xizmatlar" toifasi: bankomat, elektromobil quvvatlash, ona va bola xonasi, namozxona |
| **Ko'ngilochar** | Sky Park, kino, immersiv ko'rgazmalar, kitob do'koni | "Ko'ngilochar" toifasi (demo) |
| **Reklama** `/advertising` | 3 yo'nalish (raqamli, ichki konstruksiyalar, fasaddagi LED), ariza, PDF | Doiradan tashqari |
| **Qidiruv** `/search` | Fonda xira atrium rasmi, ustida bitta input: "Поиск по нашим 400+ магазинам" | Bizda `/stores` qidiruvi bor |

## 5. Katalog va do'kon sahifasi

- **[F] Katalog:**
  - to'q navy asboblar paneli: qidiruv, qavat ro'yxati, to'r/ro'yxat almashtirgichi, A–Z saralash, "Схема" tugmasi;
  - belgilash katakchalari: "Акции и скидки", "Программа лояльности", "Временно закрыто";
  - chapda toifalar akkordeoni (Shopping > Bolalar, Ayollar modasi...);
  - kartalar: logotip, nom, toifa, qavat belgisi, "На карте".
- **[F] Do'kon sahifasi:**
  - to'liq kenglikdagi foto-hero va logotip kartochkasi;
  - yirik nom, qavat belgisi va "Показать на схеме";
  - tavsif, o'ngda kontaktlar (telefon, sayt, ish vaqti);
  - foto va video galereya, "Похожие магазины", "Актуальное" (yangiliklar).

**[O] Bizdagi farqlar:**
- Bizda logotip va foto yo'q. Uning o'rnini plastinka va toifa belgisi bosadi.
- Kontaktlar va o'xshash do'konlar bloki ikkalamizda ham bor.

## 6. Interaktiv xarita (`/scheme`) — eng muhim qism

**[F] Kompyuterda:**
- **chapda** A–Z tartibidagi ro'yxat (nom va qavat), ustida qidiruv va **filtr** tugmasi. Filtr bosilsa, 25 ga yaqin toifa "pill" ko'rinishida chiqadi;
- **o'ngda** vertikal qavat almashtirgich: −2, −1, 1, 2, 3, 4 (aktiv qavat mis rangida);
- **pastda o'ngda** to'liq ekran va zoom tugmalari;
- zonalar haqiqiy shaklda, **do'kon nomi zonaning o'ziga yozilgan** (tor zonalarda vertikal);
- qulayliklar **mis rangli doira-ikonkalar** bilan berilgan: ℹ️ info, eskalator, lift, WC, ona va bola;
- kirishlar strelkalar bilan ko'rsatilgan.

**[F] Do'konni bosganda:**
1. Xarita shu do'konga **zoom** qiladi.
2. Zona **mis rangiga** bo'yaladi.
3. Zona ustida **popover** chiqadi: logotip, nom, qavat, toifa, "Подробнее ↗", yopish ×.
4. URL `?location=s173` ga o'zgaradi (havolani yuborsa bo'ladi).

**[F] Telefonda:**
- xarita tepada joylashadi, butun qavat sig'adi, lekin do'kon nomlarini o'qib bo'lmaydi;
- ro'yxat xarita ostida turadi;
- popover kompyuterdagi bilan bir xil.

**[O] Taqqoslash (Infinity Mall 0.4.0 bilan):**

| | TCM | Infinity Mall |
|---|---|---|
| Do'kon nomi xaritada | ✅ zonada | ✅ zonada (2 qator) |
| Toifa belgisi zonada | ❌ | ✅ |
| Toifa bo'yicha belgilash + qavatdagi son | Filtr bor, son yo'q | ✅ son bilan |
| Bosilganda popover | ✅ logotip bilan | ❌ → **qilamiz** (pastdagi panel o'rniga yoki u bilan birga) |
| Bosilganda zoom | ✅ | Faqat markazlash → **telefonda yaqinlashtirish qo'shamiz** |
| Telefonda o'qilishi | ❌ juda kichik | ✅ balandlik bo'yicha, surish bilan |
| Qulayliklar | ✅ 6+ turi | 4 turi → **bankomat, info, ona va bola, namozxona qo'shamiz** |
| Klaviatura va ekran o'quvchi | aniqlanmadi | ✅ |
| Qorong'i tema | ❌ | ✅ |

## 7. Telefon versiyasi (390 px)

- **[F]** Header: ☰ va 🗺 chapda, logotip markazda, 🔍 va til o'ngda. Info-satr ikki qatorga bo'linadi.
- **[F]** Bosh sahifa: hero, keyin 2 ustunli kartochkalar, yangiliklar karuseli (strelkalar va bitta karta), skroll bilan paydo bo'ladigan do'kon kartalari.
- **[F]** Footer: manzil va telefon katta, havolalar 2 ustunda, hamkorlar logotiplari.

## 8. Kuchli va zaif tomonlar [O]

**Kuchli:**
- premium fotosurat va video;
- yirik raqamlar ("2500");
- bitta uslubdagi 3D ikonkalar;
- ma'lumotga boy footer (to'lov usullari);
- info-satr (konsyerj, yo'qolgan buyumlar);
- har xizmatning o'z sahifasi.

**Zaif:**
- **telefonda xarita deyarli ishlatib bo'lmaydi;**
- karyera, FAQ va sodiqlik sahifalari bo'sh;
- video `poster` siz (yuklanguncha bo'shliq);
- katalog faqat brauzerda chiziladi (SEO'ga zarar, RESEARCH §1.1);
- tugmalarda aria-label hamma joyda yo'q.

## 9. Infinity Mall uchun xulosa

TCM'dan **uslubni emas, yechimlarni** olamiz. Bizning o'z identitetimiz bor (lojuvard yo'l ko'rsatkich belgilari, qavat ranglari). TCM uslubini (krem, mis, serif) ko'chirish brief'ga ham, portfolio'ga ham zarar qiladi.

Nima qilish rejasi `docs/brainstorm/05-tcm-asosida-yangi-bolimlar.md` da.
