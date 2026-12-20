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

## 2026-12-20 — Hajmni boshqarish: "hammasi chala" emas, "qismlari ishlaydigan" (vertical slice)
- **Faza / stage:** 1 (Brainstorm)
- **Qaror / vaziyat:** TZ 8–13 haftalik, bizda 7 kun. Barcha modullarni parallel boshlamasdan, har kuni bitta modulni boshidan oxirigacha (baza → sahifa → deploy) tugatamiz; bo'sh saytni birinchi build kunida deploy qilamiz.
- **Nega:** Qaysi kunda to'xtasak ham, qo'limizda ishlab turgan mahsulot bo'ladi. Hamma narsani bir vaqtda boshlasak, oxirgi kuni hech biri ishlamasligi mumkin.
- **Muqobil:** "Avval hamma backend, keyin hamma frontend" (layer-by-layer). Katta jamoa va uzun muddatda ishlaydi, lekin qisqa muddatda kech natija beradi.
- **Tekshiruv savoli:** Nega bo'sh saytni oxirgi kuni emas, birinchi build kunida deploy qilamiz?
- **Holat:** needs review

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
- **Holat:** needs review

## 2026-12-20 — Nega sayt va bot bitta repoda (Next.js + Supabase + grammY)
- **Faza / stage:** 2 (Research, tavsiya; yakuniy qaror Faza 3 da)
- **Qaror / vaziyat:** Bot webhook'i Next.js route'ida (`/api/telegram`), ikkalasi bitta Supabase bazasidan foydalanadi.
- **Nega:** TZ "bot sayt bilan bir bazaga ulangan bo'lsin" deydi. Bitta til, bitta deploy — 5 build kunida eng kam ulanish ishi. Webhook doimiy serverni talab qilmaydi; bepul "uxlaydigan" hostinglar (Render) esa birinchi xabarni ~1 daqiqa kechiktiradi.
- **Muqobil:** Python aiogram + FastAPI alohida serverda — bot og'ir ishlar (ommaviy xabar) qilsa yaxshiroq.
- **Tekshiruv savoli:** Webhook va long polling farqi nima, nega bizga webhook mos?
- **Holat:** needs review
