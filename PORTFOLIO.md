# Portfolio: Infinity Mall portali

> Bu faylni **o'zingiz** yozasiz. AI faqat savol beradi va matnni silliqlashga yordam beradi.
> Ish beruvchi "nima qurdingiz?" emas, "**nimani o'rgandingiz va qanday fikrlaysiz?**" deb qiziqadi.

## 1. Bir jumlada
Savdo markaziga borishdan oldin u yerda qanday do'konlar borligini, nima sotilishini va qanday chegirma borligini uydan turib bilib olasiz. Yoqqan chegirmaga Telegram botdan kupon olasiz.

## 2. Havolalar
- Jonli sayt: https://mall-portal-two.vercel.app
- Repo: https://github.com/IslamovMukhammad/mall-portal
- Dizayn: [docs/design](docs/design/README.md)
- Demo video (1–2 daqiqa): https://youtu.be/phpTnw60TZ0

## 3. Mening rolim va jarayon
**Men:** g'oya va mantiqni berdim: kim foydalanadi, admin panelda qanday rollar bo'ladi, kuponlar qanday ishlaydi. Dizaynni ko'rib, yoqmagan joyini aytdim. Har versiyani o'zim ochib ko'rib, keyin ruxsat berdim.

**AI:** tadqiqot qildi, kod, testlar va hujjatlarning asosiy qismini yozdi. Men o'qib, tekshirib, tuzattirib bordim.

## 4. Texnik qarorlar
| Qaror | Nima tanladim | Nega | Muqobil |
|---|---|---|---|
| Stack | Next.js | Sayt ham, Telegram bot ham bitta loyihada ishlaydi | Astro va alohida API; Python bot va alohida sayt |
| Ma'lumotlar bazasi | Supabase | Baza, admin kirishi va xavfsizlik qoidalari bitta joyda | Firebase, Neon, PocketBase |
| Hosting | Vercel | Next.js tez deploy bo'ladi, xato chiqsa rollback bor, tunlik vazifa (cron) ham shu yerda ishlaydi | Cloudflare Workers, Render, Railway |

Batafsil: `docs/decisions.md`

## 5. Nimani o'rgandim (eng muhim bo'lim)
1. **Tugmani yashirish himoya emas**
   - *Oldin:* "O'chirish" tugmasini yashirsam, analitik hech narsani o'chira olmaydi, deb o'ylardim.
   - *Endi:* tugma yo'q bo'lsa ham, so'rovni to'g'ridan-to'g'ri yuborish mumkin ekan. Shuning uchun rolni har safar server tekshiradi, bazani esa RLS yopib turadi.
   - *Loyihada:* [`roles.ts`](web/src/lib/admin/roles.ts), [`auth.ts`](web/src/lib/admin/auth.ts)

2. **Ikki kishi bir vaqtda bossa (race condition)**
   - *Oldin:* "kupon qolgan bo'lsa, kod ber" degan tekshiruv yetadi, deb o'ylardim.
   - *Endi:* ikki kishi oxirgi kuponni bir vaqtda bossa, ikkalasi ham "bor ekan" deb ko'radi va bitta ortiqcha kod chiqib ketadi. Buning oldini baza oladi: qatorni qulflaydi, ikkinchi odam navbat kutadi.
   - *Loyihada:* `issue_coupon()`, [`0004_tenants_coupons_sales.sql`](web/supabase/migrations/0004_tenants_coupons_sales.sql)

3. **Rollback bazani qaytarmaydi**
   - *Oldin:* saytni eski versiyaga qaytarsam, baza ham birga qaytadi, deb o'ylardim.
   - *Endi:* faqat kod qaytadi, bazadagi yangi jadvallar joyida qoladi. Shuning uchun ustunni shoshib o'chirmaslik kerak: eski kod unga hali muhtoj bo'lishi mumkin.
   - *Loyihada:* [`docs/DEPLOY.md`](docs/DEPLOY.md), "Rollback" bo'limi

## 6. AI bilan qanday ishladim
- Loyiha qanchaga tushdi: 28.8 soat (tanaffuslar bilan), 1.32M chiqish tokeni; narxi obunalar ichida: Claude Max oyiga $100, Google AI Pro (`ai-log/COSTS.md`)
- Promptlar soni: 70, o'rtacha baho: birinchi kun 4.1 → oxirgi kun 4.1, umumiy 4.2 (`ai-log/PROGRESS.md`)

**Eng yaxshi promptim.** Oxirida 5 qadamli reja yozib, "adashgan joylarimni ayt" deb so'raganim. AI ko'pincha gapingizga qo'shilib ketaveradi. Xatoni ochiq so'rasangiz, aytadi. "Nahotki hammasi tugagan bo'lsa?" degan savolim ham ko'p narsani ochib berdi.

**AI xato qilgan joylar:**
- **"Hammasi tayyor" dedi.** Ishonmadim, qayta tekshirtirdim. Repo yopiq turgani va topshiriqdagi ba'zi narsalar qilinmagani chiqdi.
- **Ko'rinishni o'tkazib yubordi.** Testlar o'tgan edi, lekin saytni o'zim ochsam, header tugmalari o'ngga tiqilib qolgan, xarita tepasi ham juda zich ekan. Skrinshot qilib yubordim, tuzatdi.

## 7. Qiyinchiliklar
Kod emas, hamma narsani birinchi marta sozlash qiyin bo'ldi. Lekin xatoni bir marta tushunib olsangiz, keyin oson.

Masalan, Vercel'da build yiqildi. Logni o'zim ochib qarasam, sayt manzilini `https://` siz yozib qo'ygan ekanman. Tuzatdim, deploy o'tdi.

## 8. Keyingi qadam
Backend kodi, SQL va testlarning umumiy mantig'ini tushunaman, lekin kodning o'zini hali bemalol o'qiy olmayman. Keyingi loyihada shuni o'rganmoqchiman.
