# 04 — Admin panel, Wi-Fi, ijarachilar va kuponlar (brainstorm)

**Sana:** 2026-12-21 · **Faza:** 4 (Stage 3 dan keyin) · **Manba:** dasturchi taklifi (buyurtmachi talabi emas)

> "...admin panel qanday bo'ladi, nimalar bo'ladi... zamonaviy mollarda Wi-Fi o'zining Wi-Fi bo'ladi... har bir do'konni
> o'zining egasining profili, uning statusi va savdo sotig'i, tier (gold, platinum, silver)... kupon berish, kupondan foydalanish,
> chegirmalar... analitikani eksport, haftalik, oylik, kunlik report... do'kon holati, Wi-Fi va network holatini ko'rib turadigan
> kuchli admin... network monitor, qayerda Wi-Fi ishlayapti, qayerda ishlamayapti..."

**Muhim:** bu masala 1-fazadagi brainstorm'da so'ralmagan edi. PRD'da admin panel bor-yo'g'i "do'kon va aksiya qo'shish" bo'lib qolgan.
Quyidagi g'oyalar **taklif**: buyurtmachining TZ'ida bir qismi bor (rollar, analitika, KPI), qolgani yangi.

## 1. Faktlar (tekshirildi 2026-12-21)

- **O'zbekistonda ochiq Wi-Fi foydalanuvchisi identifikatsiya qilinishi shart.** 2018-yil 12-oktyabrdan kuchga kirgan
  qoidalarga ko'ra, bu telefon raqamiga SMS bilan yuborilgan bir martalik kod yoki hujjat bilan bog'liq boshqa ma'lumot orqali amalga oshiriladi
  ([norma.uz](https://www.norma.uz/novoe_v_zakonodatelstve/dostup_k_wi-fi_-_tolko_pri_identifikacii_lichnosti),
  [spot.uz](https://www.spot.uz/ru/2018/07/16/wifi-rules)).
  - Bu qoidaning keyinroq o'zgargan-o'zgarmagani tasdiqlanmagan.
  - Yaqinroq manba bu talab mahalliy raqami yo'q chet ellik sayyohlarga to'siq bo'layotganini aytadi ([Eurasian Star](https://www.eurasianstar.com/digital-barriers-for-tourists-why-wi-fi-in-uzbekistan-is-unavailable-to-foreigners/)).
  → Demak, mall Wi-Fi'si **SMS kodli kirish sahifasi** (captive portal) bilan ishlaydi va **telefon raqami shaxsiy ma'lumot** hisoblanadi.
- **Savdo markazlari uchun Wi-Fi platformalari.** Masalan, Purple: mavjud access point'lar ustiga captive portal, RADIUS va joylashuv analitikasini qo'shadi.
  Vendor quyidagilarni tavsiya qiladi ([Purple](https://www.purple.ai/en-gb/guides/shopping-centre-wifi-analytics-platforms-checklist)):
  - umumiy oqimni kirish eshigidagi hisoblagichlar bilan o'lchash;
  - xatti-harakatni (dwell time, qaytib kelish) login qilingan Wi-Fi bilan o'lchash;
  - mehmon trafigini alohida VLAN'ga ajratish, toki u do'konlarning kassa (POS) tarmog'iga yeta olmasin.

  Captive portal'da qisqa so'rovnoma o'tkazish va reklama joylarini ijarachilarga sotish ham mumkin ([Aislelabs](https://www.aislelabs.com/blog/how-captive-portal-surveys-help-shopping-centres-and-airports-understand-their-visitors/)).
  *(Bular vendor materiallari, mustaqil baho emas.)*
- **Tarmoq monitoringi uchun uskuna kontrolleridan API kerak.** Masalan, UniFi'da kontroller ichida API kaliti olinadi
  ([help.ui.com](https://help.ui.com/hc/en-us/articles/31228198640023-External-Hotspot-API-for-Authorization-Clients)).
  Ulangan mijozlar ro'yxatini beradigan eski endpoint (`/api/s/{site}/stat/sta`) faqat jamoa loyihalarida hujjatlangan
  ([unpoller/unifi](https://beta.pkg.go.dev/github.com/unpoller/unifi@v0.1.3)).
  → **Haqiqiy monitoring uchun savdo markazi qaysi uskuna (UniFi, Cisco/Meraki, MikroTik, ...) ishlatishini bilish shart.** Bu savol buyurtmachiga.
- **Ijarachilar savdosi.** TZ'da POS/CRM integratsiyasi 3-bosqichga qo'yilgan. Dostyk Plaza (Almati) savdoni AUSS (Watcom) orqali avtomatik yig'adi (RESEARCH.md §6.1).
  Haqiqiy savdo raqamlarini kassa yoki fiskal tizimga ulanmasdan olib bo'lmaydi.

## 2. Mening fikrim (mentor sifatida)

1. **G'oyalar to'g'ri va TZ ruhiga mos.** TZ allaqachon rollar, analitika, KPI, "haqiqiy tashrifni alohida hisoblagich bilan o'lchash" va
   "ijarachiga kengaytirilgan analitika"ni so'raydi. Wi-Fi esa aynan o'sha "alohida hisoblagich" bo'la oladi.
2. **Lekin hammasi haqiqiy integratsiyaga bog'liq.** Wi-Fi uskunasi, SMS provayder, kassa tizimlari bizda yo'q. 6 kunda ularni haqiqiy
   qilib bo'lmaydi. Portfolio uchun to'g'ri yo'l: **ma'lumot modeli, admin ekranlari va jarayon haqiqiy bo'ladi, ma'lumot manbai esa
   simulyatsiya qilinadi**. Bu ekranda ochiq yoziladi: "Simulyatsiya: haqiqiy kontroller ulanmagan".
   Keyinroq simulyator o'rniga haqiqiy API ulanadi.
3. **Shaxsiy ma'lumot o'zgaradi.** Hozir biz xaridordan hech narsa yig'maymiz (PRD A5). Kupon va Wi-Fi bilan esa telefon raqami yoki Telegram ID
   paydo bo'ladi. Shuning uchun quyidagilar kerak bo'ladi:
   - foydalanuvchining roziligi;
   - maxfiylik siyosati;
   - ma'lumotni qancha vaqt saqlash muddati.

   TZ ham shuni talab qiladi: "faqat zaruratda yig'iladi, rozilik, saqlash muddati". Kuponlarni **Telegram bot orqali** berish eng kam
   ma'lumot talab qiladi: telefon raqami emas, Telegram ID yetadi.
4. **Xavfsizlik.** Admin panel endi juda ko'p narsani boshqaradi: ijarachilar, kuponlar, shaxsiy ma'lumot. Shuning uchun:
   - **rollar** bo'yicha kirish (TZ: superadmin, kontent-menejer, ijarachi, analitik);
   - **audit log** (kim, qachon, nimani o'zgartirdi);
   - admin uchun **2FA**;
   - shipdan oldin **mustaqil review**.

## 3. Taklif: admin panel tuzilmasi

| Bo'lim | Nima bor | Haqiqiy / demo |
|---|---|---|
| **Bosh panel (Dashboard)** | Bugungi KPI: qidiruvlar, kartochka ko'rishlar, kontakt bosishlar, aksiya ko'rishlar, Wi-Fi'da hozir onlayn, ishlamayotgan access point'lar, muddati tugayotgan shartnomalar | Haqiqiy, Wi-Fi qismi demo |
| **Do'konlar va ijarachilar** | Do'kon ma'lumoti + ijarachi profili (mas'ul shaxs, kontakt, shartnoma muddati), **status** (faol / ta'mirda / vaqtincha yopiq / bo'sh joy / shartnoma tugayapti), **tier** (Silver / Gold / Platinum) | Haqiqiy |
| **Savdo** | Ijarachining oylik savdosi, tier bo'yicha taqqoslash, grafik | Demo (qo'lda kiritish yoki CSV, POS keyinroq) |
| **Aksiyalar va kuponlar** | Aksiya CRUD. Kupon: kod, chegirma %, do'kon, muddat, umumiy limit, bir kishiga limit. Bot orqali beriladi, do'konda kod kiritilib "ishlatildi" deb belgilanadi | Haqiqiy (bot orqali) |
| **Analitika va hisobotlar** | Kun / hafta / oy, manba (sayt / bot / Wi-Fi), top qidiruvlar, "0 natija" qidiruvlar, do'kon voronkasi (ko'rish → kontakt → kupon). **Eksport: CSV va Excel.** Chop etiladigan haftalik va oylik hisobot (TZ: haftalik marketingga, oylik direktorga) | Haqiqiy |
| **Wi-Fi va tarmoq** | Qavat xaritasida access point'lar (yashil / sariq / qizil), har bir AP'dagi mijozlar soni, soatlar bo'yicha onlayn foydalanuvchilar, o'rtacha qolish vaqti, nosozliklar jurnali ("2-07 yonidagi AP 14:20 dan beri o'chiq") | **Simulyatsiya** (haqiqiy kontroller API keyinroq) |
| **Foydalanuvchilar va rollar** | Superadmin, kontent-menejer, ijarachi (faqat o'z do'koni), analitik. Audit log | Haqiqiy, 2FA — vaqt qolsa |

**Tier nima beradi? (ASSUMPTION, buyurtmachi tasdiqlashi kerak):**
- Platinum: bosh sahifada ko'rsatiladi va bir vaqtda 5 tagacha aksiya;
- Gold: 3 tagacha aksiya;
- Silver: 1 ta aksiya.

Tier'ni admin qo'lda belgilaydi. Mezon (ijara maydoni, savdo, shartnoma) buyurtmachining qarori.

**Xaridor uchun Wi-Fi (captive portal):**
1. Telefon raqami kiritiladi va SMS kod keladi.
2. Rozilik belgilanadi.
3. Foydalanuvchi internetga ulanadi va "Xush kelibsiz" sahifasida aksiyalar va xaritaga havolalar chiqadi.

Haqiqiy SMS va uskuna bo'lmagani uchun **faqat dizayn va test rejimidagi demo sahifa** bo'ladi.

## 4. Muddatga sig'adimi? (bugun 21-dek, muddat 27-dek)

| Ish | Taxminiy vaqt | Holat |
|---|---|---|
| UI: qorong'i tema + xarita (0.4.0) | 0.5 kun | Taklif qilingan, kutilmoqda |
| Telegram bot | 1 kun | Majburiy (P0) |
| Admin yadrosi: login, rollar, do'kon va aksiya CRUD, audit | 1.5 kun | P1 |
| Analitika hisobotlari + CSV/Excel eksport | 0.5 kun | P1 |
| Ijarachi profili, status, tier | 0.5 kun | Yangi |
| Wi-Fi va tarmoq monitori (simulyatsiya, xaritada) | 1 kun | Yangi |
| Kuponlar (admin + bot + do'konda ishlatish) | 1 kun | Yangi |
| Savdo (demo) | 0.5 kun | Yangi |
| Captive portal demo sahifasi | 0.5 kun | Yangi |
| Ship + Reflect | 1 kun | Majburiy |

**Jami taxminan 8 kun, bizda esa 6 kun bor.** Bundan tashqari, bu bosqichlar orasida mustaqil review ham bo'lishi kerak.

**Tavsiya (ustuvorlik bo'yicha):**
1. Bot.
2. Admin yadrosi + hisobot eksporti.
3. Ijarachi profili, status, tier.
4. Wi-Fi/tarmoq monitori (simulyatsiya). Portfolio uchun eng ko'zga tashlanadigan qism, xaritamizdan qayta foydalanadi.
5. Kuponlar.

UI 0.4.0 ni qisqartirib, faqat qorong'i tema va xaritadagi toifa belgilari qoldiriladi.
**Keyinga (hujjatda qoladi):** savdo, captive portal, haqiqiy integratsiyalar, 2FA.

## 5. Buyurtmachi uchun savollar → `OPEN_QUESTIONS.md` #15–#21
