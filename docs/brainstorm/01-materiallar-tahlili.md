# 01 — Buyurtmachi materiallari tahlili

**Sana:** 2026-12-20 · **Faza:** 1 (Brainstorm)
**Manba:** `projects/mall-portal/inputs/` — 3 ta ovozli xabar (avtomatik transkripsiya) + `tz/TZ_UZ_RU.md` (TZ v1.0, 23.11.2026)

## 1. Buyurtmachi nima istaydi (o'z so'zlarimiz bilan)

Toshkentdagi yirik savdo markazi **o'zining raqamli vitrinasini** istaydi. Uning uchta vazifasi bor:

1. **Ko'rsatish.** Savdo markazining darajasini ko'rsatish ("urovenimizni ko'rsatib turish"): zamonaviy,
   minimalistik, premium ko'rinish, haqiqiy suratlar va kechki dron videosi. Maqsad: odamda "borgim keldi"
   kayfiyatini uyg'otish.
2. **Yo'l ko'rsatish.** Xaridor kerakli do'konni tez topadi: kategoriya (erkaklar / ayollar / bolalar kiyimi,
   poyabzal, kosmetika...) yoki nom bo'yicha qidiradi, do'konni bosadi va qavat xaritasida qizil nuqta
   bilan joyini ko'radi. Do'kon kartochkasida: nima sotiladi, qisqa ma'lumot, telefon, Telegram.
3. **Xabardor qilish.** Aksiya va chegirmalar alohida bo'limda, har biri qaysi do'konga tegishli ekani bilan.

TZ bunga ma'muriy tomonni qo'shadi: **ijarachi** (do'kon egasi) o'z ma'lumotini o'zi yangilaydi, admin
tasdiqlaydi, **marketing va rahbariyat** analitika ko'radi, **Telegram bot** sayt bilan bir bazada ishlaydi.

Kelajak g'oyasi: **marketplace** (do'kon mahsulotlarini ko'rib, onlayn tanlash). TZ buni aniq aytadi:
MVP da to'liq marketplace shart emas, avval iqtisodi tasdiqlanishi kerak.

## 2. Ovozli xabarlar va TZ: nima mos, nima farq qiladi

| Mavzu | Ovozli xabar | TZ | Izoh |
|---|---|---|---|
| Interaktiv xarita | Bor, qizil nuqta bilan | Bor, SVG zonalar, masshtab | Mos |
| Kategoriyalar, qidiruv | Bor | Bor + lotin/kirill qidiruvi | Mos |
| Aksiyalar | Alohida bo'lim | Muddati o'tsa avtomatik yopiladi | TZ aniqroq |
| Ijarachi mahsulot/narx qo'yadi | **Telegram bot orqali** | Bot **yoki** kabinet, admin tasdig'i bilan | Kanal aniq emas |
| Mahsulot katalogi | Ijarachi mahsulot qo'yadi | Mahsulot katalogi — **2-bosqich** | ⚠️ Qarama-qarshi |
| Marketplace | "Kelajakda qilsak" | MVP da yo'q, 3-bosqich | Mos (kelajak) |
| "To'lov moslashgan bo'lishi kerak" | 2-xabar oxirida | To'lov faqat 3-bosqichda | ⚠️ Ehtimol noto'g'ri eshitilgan |
| Til | Aytilmagan | O'zbek (lotin + kirill) va rus | TZ dan olamiz |
| Analitika, rollar, 2FA, audit | Aytilmagan | MVP da majburiy | TZ ning qo'shimchasi |
| Dron video, suratlar | Bor | Bor | Bizda material yo'q |

## 3. Noaniq joylar va bizning talqinimiz

1. **"To'lov moslashgan bo'lishi kerak"** — gap "telefonda ham, planshetda ham, kompyuterda ham
   ishlayverish kerak" dan keyin keladi. Kontekst bo'yicha bu **"to'liq moslashgan"** (responsive) deb
   o'qiladi, to'lov emas. → **ASSUMPTION A1**.
2. **1-xabar gap o'rtasida uziladi** ("o'ziga yoqqani tanlab, ..."). Marketplace g'oyasining davomi yo'q:
   buyurtma, yetkazib berish yoki do'konga borib olish nazarda tutilganmi, noma'lum. → savol S8.
3. **"aynan turetskiy"** — do'kon kartochkasida mahsulot kelib chiqishi (masalan, "Turkiya") ko'rsatiladi
   deb tushunamiz. → **ASSUMPTION A2**: kartochkada "mahsulot turlari / brendlar / ishlab chiqaruvchi mamlakat" maydoni.
4. **"[boshqa savdo markazining] saytiga o'xshab"** — referens sayt nomi olib tashlangan. Research fazasida
   o'xshash savdo markazlari saytlarini o'zimiz topamiz.
5. **"Xalqaro standartlarga mos"** — aniq nima ekani aytilmagan. Talqin: zamonaviy UX, tez yuklanish,
   mobil, accessibility (TZ 8-bo'lim bilan mos). → **ASSUMPTION A3**. Ingliz tili kerakmi — savol S5.
6. **Ijarachi qaysi kanal orqali yangilaydi** — ovozli xabar bot deydi, TZ bot yoki kabinet deydi. → savol S4.

## 4. Biz uchun eng katta xavf: hajm

TZ — **haqiqiy jamoa uchun 8–13 haftalik** ish (sayt, bot, xarita, rollar bilan admin, 2FA, audit,
analitika, CSV import). Bizning muddat **1–2 hafta**, ishlovchi bitta junior + AI. Demak, TZ ning
hammasini qilmaymiz: **eng qimmatli bo'lagini sifatli** qilamiz, qolganini rejada ochiq yozamiz.
TZ ning o'zi ham shuni maslahat beradi: "avval 10–15 do'kon va 1 qavatda pilot".

Birinchi taklif (dasturchi bilan muhokama qilinadi):
- **Albatta:** bosh sahifa, do'konlar katalogi + qidiruv/filtr, qavatlar interaktiv xaritasi, do'kon kartochkasi, aksiyalar.
- **Imkon bo'lsa:** oddiy admin panel (do'kon va aksiya qo'shish), uz/ru tillari.
- **Keyinga:** Telegram bot, ijarachi kabineti, analitika, QR navigatsiya, marketplace, to'lov.

## 5. Ma'lumot yo'q → demo ma'lumot

Qavatlar soni, do'konlar ro'yxati, qavat rejalari, brendbuk, suratlar berilmagan. Demo uchun
**o'ylab topilgan** savdo markazi, do'konlar va qavat sxemasini yaratamiz va buni saytda hamda
README da aniq aytamiz ("demo ma'lumot").

## 6. Ochiq nuqtalar

Buyurtmachi uchun savollar → [`../OPEN_QUESTIONS.md`](../OPEN_QUESTIONS.md).
Dasturchi bilan keyingi suhbat: foydalanuvchilar, MVP chegarasi, tillar, demo savdo markazi.
