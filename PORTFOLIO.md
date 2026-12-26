# Portfolio: Infinity Mall portali

> Bu faylni **o'zingiz** yozasiz. AI faqat savol beradi va matnni silliqlashga yordam beradi.
> Ish beruvchi "nima qurdingiz?" emas, "**nimani o'rgandingiz va qanday fikrlaysiz?**" deb qiziqadi.

## 1. Bir jumlada
Katta savdo markaziga bormoqchi bo'lsangiz, u yerda qanday do'konlar borligini, nima sotilishini va qanday chegirmalar borligini uydan turib tez va oson bilib olasiz. Aksiya bo'lsa, Telegram botdan oldindan kupon olib qo'yasiz.

## 2. Havolalar
- Jonli sayt: https://mall-portal-two.vercel.app
- Repo: https://github.com/IslamovMukhammad/mall-portal
- Dizayn: [docs/design](docs/design/README.md)
- Demo video (1–2 daqiqa): https://youtu.be/phpTnw60TZ0

## 3. Mening rolim va jarayon
**Men:** loyihaning asosiy g'oyasi va mantig'ini berdim: foydalanuvchi kim, admin panelda qanday rollar bo'ladi, kuponlar qanday ishlaydi. Dizayn va ranglarni ko'rib, nima o'zgarishini aytdim. Har bir relizni o'zim ochib ko'rib, keyin tasdiqladim.

**AI:** aytganlarim bo'yicha tadqiqot qildi, qarorlarim asosida kod, testlar va hujjatlarning asosiy qismini yozdi. Men ularni o'qib, tekshirib, tuzattirib bordim.

## 4. Texnik qarorlar
| Qaror | Nima tanladim | Nega | Muqobil |
|---|---|---|---|
| Stack | Next.js | Sayt ham, Telegram bot ham bitta loyihada ishlaydi | Astro va alohida API; Python bot va alohida sayt |
| Ma'lumotlar bazasi | Supabase | Baza, admin kirishi va xavfsizlik qoidalari bitta joyda | Firebase, Neon, PocketBase |
| Hosting | Vercel | Next.js tez deploy bo'ladi, xato chiqsa rollback bor, tunlik vazifa (cron) ham shu yerda ishlaydi | Cloudflare Workers, Render, Railway |

Batafsil: `docs/decisions.md`

## 5. Nimani o'rgandim (eng muhim bo'lim)
1. **Xavfsizlik va rollar: tugmani yashirish himoya emas**
   - *Oldin:* analitikdan "O'chirish" tugmasini yashirib qo'ysak, u hech narsani o'chira olmaydi, deb o'ylardim.
   - *Endi:* tugmani yashirish faqat ko'rinish. Istalgan odam server action'ga to'g'ridan-to'g'ri so'rov yuborishi mumkin. Haqiqiy himoya serverdagi rol tekshiruvi va bazadagi RLS.
   - *Loyihada:* [`roles.ts`](web/src/lib/admin/roles.ts) va [`auth.ts`](web/src/lib/admin/auth.ts), har so'rovda tekshiriladi.

2. **Race condition: bir vaqtda kelgan so'rovlar**
   - *Oldin:* "qolgan sonini tekshir, bor bo'lsa kod ber" degan oddiy tekshiruv yetarli, deb hisoblardim.
   - *Endi:* ikki kishi oxirgi kuponni aynan bir vaqtda bossa, ikkalasi ham limit tugamaganini ko'radi va ortiqcha kupon chiqib ketadi. Buni oddiy `if` emas, bazadagi tranzaksiya va qator qulfi (`FOR UPDATE`) hal qiladi.
   - *Loyihada:* `issue_coupon()` funksiyasi, [`0004_tenants_coupons_sales.sql`](web/supabase/migrations/0004_tenants_coupons_sales.sql).

3. **Rollback kodni qaytaradi, bazani emas**
   - *Oldin:* saytni oldingi versiyaga qaytarsak, baza ham birga eski holiga qaytadi, deb o'ylardim.
   - *Endi:* rollback faqat deploy qilingan kodni qaytaradi, bazadagi yangi jadval va ustunlar joyida qoladi. Shuning uchun migratsiya eski kodni sindirmasligi, ustunlar shoshilib o'chirilmasligi kerak.
   - *Loyihada:* [`docs/DEPLOY.md`](docs/DEPLOY.md), "Rollback" bo'limi; hamma migratsiya faqat qo'shadi.

## 6. AI bilan qanday ishladim
- Loyiha qanchaga tushdi: 28.8 soat (tanaffuslar bilan), 1.32M chiqish tokeni; narxi obunalar ichida: Claude Max oyiga $100, Google AI Pro (`ai-log/COSTS.md`)
- Promptlar soni: 70, o'rtacha baho: birinchi kun 4.1 → oxirgi kun 4.1, umumiy 4.2 (`ai-log/PROGRESS.md`)

**Eng yaxshi promptim.** Yakuniy bosqichda o'zim tuzgan 5 qadamli reja va uning oxiridagi "adashgan joylarimni ayt" degan so'rov. "Nahotki hammasi tugagan bo'lsa?" degan savolim ham katta foyda berdi. AI ko'pincha foydalanuvchi fikriga osongina qo'shiladi va ko'zdan qochgan narsani o'zi aytmaydi. Men qarorlarimni tanqidiy tekshirishni ochiq so'radim, shuning uchun u shunchaki ijrochi emas, texnik hamkor bo'lib javob berdi.

**AI xato qilgan joylar va ularni qanday topdim:**
- **"Hammasi tayyor" degan hisobot.** Bunga ko'r-ko'rona ishonmadim, TZ va topshirish talablari bo'yicha qayta tekshirtirdim. GitHub repo hali yopiqligi va TZ bilan bir nechta farq borligi chiqdi.
- **Ko'rinishdagi muammolar.** Kod va testlar toza o'tgan edi. Sahifalarni brauzerda o'zim ochib ko'rganimda header elementlari o'ngga tiqilib qolganini, xarita tepasi esa juda zich ekanini payqadim. Skrinshot qilib ko'rsatdim va qayta tuzattirdim.

## 7. Qiyinchiliklar
Eng qiyini kod emas, ko'p narsani birinchi marta sozlash bo'ldi. Lekin bir marta xato qilib, sababini tushunib olsangiz, keyingi safar ancha oson bo'ladi va esda qoladi.

Masalan, Vercel'da build kutilmaganda yiqildi. Logni o'zim ochib, sababini topdim: sayt manzilini sozlamaga `https://` siz yozib qo'ygan ekanman. Tuzatganimdan keyin deploy o'tdi.

## 8. Keyingi qadam
Hozircha eng zaif joyim: backend kodi, SQL migratsiyalar va avtomatik testlarni faqat umumiy mantig'i bo'yicha emas, kodning o'zini bemalol o'qib, mustaqil tahlil qila olish. Keyingi loyihada aynan shuni kuchaytirmoqchiman.
