# Ochiq savollar va kutilayotgan qarorlar

> Loyiha to'xtab qolmasligi uchun AI ba'zan biror narsani **taxmin qiladi**. Bu taxminlar yo'qolmasligi kerak:
> har biri shu yerga yoziladi, kim hal qilishi kerakligi bilan — **buyurtmachi** (stakeholder) yoki **dasturchi** (siz).
> Qaror qabul qilingach: holat `hal qilindi`, javob yoziladi va qaror `decisions.md` ga ko'chiriladi.

| # | Savol | Kim hal qiladi | Hozircha nima taxmin qilindi | Nega muhim | Holat | Javob |
|---|---|---|---|---|---|---|
| 1 | Nechta qavat va nechta do'kon bor? | buyurtmachi | Demo: "Infinity Mall", 3 qavat, 30 do'kon (o'ylab topilgan, dasturchi tanladi 2026-12-20) | Xarita, katalog va hajm shunga bog'liq | ochiq | |
| 2 | Qavat rejalari (DWG/PDF) va ijarachilar ro'yxati bormi? | buyurtmachi | Demo SVG sxema o'zimiz chizamiz | Haqiqiy xaritasiz SVG zonalarni to'g'ri qilib bo'lmaydi | ochiq | |
| 3 | Logotip, brendbuk, rasmiy domen, suratlar va dron videosi bormi? | buyurtmachi | O'ylab topilgan nom, vaqtinchalik suratlar, video o'rniga rasm | "Premium" ko'rinish haqiqiy kontentga bog'liq | ochiq | |
| 4 | Ijarachi ma'lumotni qaysi kanal orqali yangilaydi: Telegram botmi, veb-kabinetmi, ikkalasimi? | buyurtmachi | MVP da faqat admin kiritadi; ijarachi o'zi yangilashi keyingi bosqich | Ovozli xabar "bot" deydi, TZ "bot yoki kabinet" deydi | ochiq | |
| 5 | Qaysi tillar kerak: uz (lotin), uz (kirill), ru, en? | buyurtmachi | uz lotin + ru; kirill faqat qidiruvda | TZ uz+ru deydi, ovozli xabar "xalqaro standart" deydi | ochiq | |
| 6 | "To'lov moslashgan bo'lishi kerak" — onlayn to'lov nazarda tutilganmi yoki "to'liq moslashgan" (responsive)? | buyurtmachi | Responsive deb talqin qilindi (PRD da ASSUMPTION A1) | Agar to'lov bo'lsa, hajm va yuridik talablar keskin oshadi | ochiq | |
| 7 | Ijarachi mahsulot va narxlarni MVP dayoq qo'yadimi? TZ da mahsulot katalogi 2-bosqichda | buyurtmachi | MVP da mahsulot katalogi yo'q, faqat do'kon kartochkasida "mahsulot turlari" | Ovozli xabar bilan TZ bir-biriga zid | ochiq | |
| 8 | Kelajakdagi marketplace qanday ishlaydi: onlayn buyurtma + yetkazish, bron qilib do'kondan olish, yoki faqat mahsulot ko'rish? Sotuvchi kim (TC yoki do'kon)? | buyurtmachi | MVP dan tashqarida; arxitekturada kengayish uchun joy qoldiramiz | 1-xabar shu joyda uzilgan; TZ ham sotuvchi kimligini so'raydi | ochiq | |
| 9 | Kontent (do'kon, aksiya) uchun kim javobgar va kim tasdiqlaydi? | buyurtmachi | Bitta admin (marketing) kiritadi va tasdiqlaydi | Moderatsiya va rollar soni shunga bog'liq | ochiq | |
| 10 | Byudjet chegarasi va ishga tushirish sanasi qanday? | buyurtmachi | Portfolio versiyasi: bepul hosting, 1–2 hafta | Stack va hosting tanloviga ta'sir qiladi | ochiq | |
| 11 | Ishlash vaqti, manzil, kontaktlar va asosiy kategoriyalar ro'yxati qanday? | buyurtmachi | Demo qiymatlar (10:00–22:00, Toshkent) | Bosh sahifa va katalog uchun kerak | ochiq | |
| 12 | Portfolio versiyasida (1–2 hafta) TZ ning qaysi modullari qilinadi? | dasturchi | Sayt: bosh sahifa, katalog, xarita, kartochka, aksiyalar; bot va analitika keyinga | Hajm muddatdan ancha katta | hal qilindi | Sayt MVP (bosh sahifa, katalog, xarita, kartochka, aksiyalar) + Telegram bot, bitta baza; admin panel tasdiq kutmoqda; muddat 2026-12-27 (dasturchi, 2026-12-20) |
| 13 | Saytni asosan kim va qayerda ishlatadi: uydan rejalashtiruvchimi yoki savdo markazi ichidagi telefon egasimi? | dasturchi | Ikkalasi, lekin mobil birinchi (mobile-first) | Dizayn va xarita UX shunga bog'liq | hal qilindi | Uydan rejalashtiruvchi birinchi o'rinda (dasturchi, 2026-12-20); dizayn baribir mobile-first |
| 14 | Production hosting kimning akkauntida va qaysi tarifda bo'ladi? (Vercel Hobby faqat notijorat; Supabase bepul loyihasi 7 kun harakatsizlikda pauza) | buyurtmachi | Demo: Vercel Hobby + Supabase Free, dasturchi akkauntida | TZ: domen, hosting va repo savdo markazi nazoratida bo'lishi kerak; oyiga ~$45 (Vercel Pro + Supabase Pro) | ochiq | |
