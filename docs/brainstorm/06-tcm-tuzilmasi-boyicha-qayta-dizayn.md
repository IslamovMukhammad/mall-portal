# 06 — TCM tuzilmasi bo'yicha qayta dizayn (0.7.0)

- **Sana:** 2026-12-21
- **Sabab:** dasturchi 0.6.0 ni ko'rib, 4 ta skrinshot bilan ko'rsatdi: bosh sahifa mall haqida emas, toifa chiplari va tezkor havolalar xunuk; bo'limlar bir-biridan ajralmaydi; do'konlar sahifasida chiplar telefonda yonga suriladi, kompyuterda tartibsiz; kompyuterda hammasi o'rtada siqilgan.
- **Namuna:** tcmall.uz (o'lchandi 2026-12-21, 1440 px va 390 px). Uslubni (krem, mis, serif) ko'chirmaymiz, faqat tuzilmani olamiz.

## O'lchangan faktlar (TCM)

| Joy | TCM | Infinity Mall 0.6.0 |
|---|---|---|
| Kontent kengligi | max 1672 px, chetida 28 px | max 1024 px (`max-w-5xl`) |
| Bosh sahifa | Video hero → 5 ta yirik bo'lim kartasi (Shopping, Taomlar, Ko'ngilochar, Xizmatlar, Statistika) → Yangiliklar → to'q gradient + logotip naqshi ustida tanlangan do'konlar (4 ustun) + "Посмотреть все" → Kino → Mehmonxona | Hero → toifa chiplari → 3 ta tezkor havola → rasmlar → qavatlar → aksiyalar |
| Katalog (kompyuter) | Yirik sarlavha; to'q panel: qidiruv, qavat, to'r/ro'yxat, A–Z; chapda 304 px sticky akkordeon (guruh → toifalar); 3 ustunli kartalar: logotip plitkasi, nom, toifa, qavat belgisi, "На карте" | Chiplar qatori, ro'yxat |
| Katalog (telefon) | Qidiruv + "Фильтр" tugmasi (panel ochiladi); chiplar yo'q | Chiplar yonga suriladi |
| Qanday borish | To'liq ekranli xarita; chap panel: Marshrut (mashina, avtobus, piyoda, taksi, velosiped) / Metro / Parkovka; tab bosilsa yo'l chiziladi (metrodan 310 m, parkovkadan 420 m); manzil kartasi | Kichik sxema + kartochkalar |

## Qaror (0.7.0)

1. **Keng layout:** bitta `shell` konteyner, max 1600 px, chetida 16/24/40 px. Matn paragraflari baribir ≤ 65 belgi.
2. **Bo'limlar fon bilan ajraladi:** oq → `mist` → to'q lojuvard band. To'q band ustida o'z naqshimiz: cheksizlik (∞) belgisi (nomimizdan), juda xira.
3. **Bosh sahifa mall haqida:** hero (mall nomi, qisqa tavsif, qidiruv) → 4 ta yirik bo'lim kartasi (Do'konlar, Kafe va taomlar, Bolalar uchun, Xizmatlar) → to'q band ustida tanlangan do'konlar + "Barcha do'konlar" → aksiyalar kartalarda → qavatlar yonma-yon → Infinity Mall ichida (rasmlar). Toifa chiplari va tezkor havolalar olib tashlanadi (parkovka va qanday borish header ikonkalarida va menyuda bor).
4. **Do'konlar sahifasi:** toifalar 4 guruhga (Kiyim va poyabzal, Go'zallik va aksessuarlar, Uy va texnika, Kafe va taomlar). Kompyuterda chapda sticky akkordeon, telefonda bitta "Toifalar" tugmasi ochiladigan panel. To'q asboblar paneli: qidiruv, qavat, "Aksiya bor". Kartalar to'ri (2/3/4 ustun). Logotiplar yo'q, shuning uchun plitkada do'kon nomi "wordmark" bo'lib yoziladi (har do'konga barqaror uslub).
5. **Qanday borish:** keng interaktiv sxema; chapda panel: Marshrut (mashina, avtobus, piyoda, taksi, velosiped) / Metro / Parkovka. Tanlanganda sxemada yo'l, masofa va vaqt chiziladi. A→B manzil kiritish yo'q: savdo markazi o'ylab topilgan, haqiqiy marshrut qurib bo'lmaydi (decisions.md, 2026-12-21).
6. Header kengayadi, unga qidiruv ikonkasi qo'shiladi.

## Ish davomida qo'shilgan (dasturchi skrinshotlari bo'yicha)

7. **Xarita sahifasi:** 11 ta chip, qavat tugmalari va zoom uch qator bo'lib xaritani pastga surgan edi. Endi bitta qator: chapda toifa ro'yxati (`select`), o'ngda qavatlar (mos do'kon soni bilan). Zoom tugmalari xaritaning o'ng pastki burchagida.
8. **Header:** hamma narsa o'ngga to'plangan edi. Endi uch qism: chapda "Menyu" va xarita, o'rtada nom, o'ngda aylana ikonkalar. Telefonda parkovka va qanday borish menyuga o'tadi.
9. **O'qilishi:** naqshli to'q fon ustidagi kontur tugmalar ko'rinmay qolgan edi. Tugmalar va kichik matn uchun naqshsiz `band-solid` fon, tugmalarga o'z yarim shaffof foni. Blur kerak bo'lmadi.
