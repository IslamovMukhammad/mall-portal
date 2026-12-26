# Dizayn

Alohida Figma fayl yo'q: dizayn to'g'ridan-to'g'ri kodda, brauzerda o'lchab va skrinshot bilan solishtirib qilingan.
Bu sahifa asosiy g'oya, qoidalar va ekranlarni bir joyga yig'adi.

- **Jonli sayt:** https://mall-portal-two.vercel.app
- **Demo video (90 soniya):** https://youtu.be/phpTnw60TZ0
- **Ranglar va shriftlar kodda:** [`web/src/app/globals.css`](../../web/src/app/globals.css)

## Buyurtmachi nima so'ragan
Zamonaviy, minimalistik, premium, "ko'zni chalg'itmaydigan" ko'rinish. Telefon, planshet va kompyuterda qulay (ovozli xabar 2 va 3).

## Asosiy g'oya: rang yo'l ko'rsatadi
Har qavatning o'z rangi bor, xuddi savdo markazidagi ko'rsatkichlar kabi. Do'kon joyi (`3-04`), xaritadagi zona, parkovka hududi va do'kon suratidagi devor bir xil rangda. Rangni ko'rgan odam qavatni o'qimasdan ham biladi.

| Qavat | Rang | Yorug' tema | Qorong'i tema |
|---|---|---|---|
| 1 | Lojuvard | `#2350a8` | `#3a6bd0` |
| 2 | Za'faron | `#975f0e` | `#a2660f` |
| 3 | Anor | `#b2304a` | `#c63d59` |
| Matn | Lojuvard siyoh | `#15233b` | `#e8edf5` |

Matn uchun ishlatilgan har juftlik ikkala temada ham WCAG AA (4.5:1) dan o'tishini test tekshiradi (`web/tests/theme.test.ts`).

## Shriftlar
- **Unbounded**: sarlavhalar va qavat belgilari. Keng va geometrik, peshtaxta yozuvini eslatadi.
- **Onest**: matn. O'zbek lotin va kirillni bir xil sifatda ko'rsatadi.

## Qoidalar
1. Keng sahifa (1600 px gacha), lekin matn qatori 65 belgidan oshmaydi.
2. Bo'limlar chiziq bilan emas, fon bilan ajraladi: oq, och kulrang, to'q lojuvard.
3. Tugma va kichik matn ostida naqsh yoki blur yo'q: yozuv doim aniq ko'rinsin.
4. Telefonda yonga suriladigan qatorlar yo'q, 360 px dan boshlab hammasi sig'adi.
5. Emoji o'rniga bir xil chizilgan ikonkalar.
6. Harakat kam. Tizimda "harakatni kamaytirish" yoqilgan bo'lsa, u ham o'chadi.

## Ekranlar

| | |
|---|---|
| ![Bosh sahifa](../readme/home.png) **Bosh sahifa.** Savdo markazi haqida, to'rtta katta eshik, tanlangan do'konlar. | ![Do'konlar](../readme/stores-search.png) **Do'konlar.** Guruhlangan toifalar, qidiruv, qavat filtri. |
| ![Do'kon](../readme/store-page.png) **Do'kon sahifasi.** Nima sotiladi, qayerda, qanday bog'lanish, kupon. | ![Xarita](../readme/floor-map-dark.png) **Xarita, qorong'i tema.** Tanlangan do'kon qavat rangida. |
| ![Yo'l](../readme/directions.png) **Qanday borish.** Beshta usul, sxemada chizilgan yo'l. | ![Kuponlar](../readme/coupons.png) **Kuponlar.** Kodni bot beradi. |
| ![Admin](../readme/admin-analytics.png) **Admin: analitika.** Topilmagan qidiruvlar alohida. | ![Wi-Fi](../readme/admin-wifi.png) **Admin: Wi-Fi.** Simulyatsiya ekani yozilgan. |

![Telefonda: bosh sahifa, do'konlar, do'kon sahifasi va xarita](phone.png)

## Qanday shu ko'rinishga keldi
1. **Tadqiqot:** O'zbekiston va xorijdagi savdo markazlari saytlari ([RESEARCH](../RESEARCH.md)), Tashkent City Mall sayti bandma-band ([teardown](../research/tcmall-teardown-2026-12-21.md)). Undan tuzilmani oldik, uslubini emas.
2. **Birinchi versiya** tor va chiplarga to'la edi. Dasturchi 4 ta skrinshot bilan ko'rsatdi, sahifa qayta qurildi ([06-qayta dizayn](../brainstorm/06-tcm-tuzilmasi-boyicha-qayta-dizayn.md)).
3. **Tekshiruv:** brauzerda uch o'lchamda o'lchangan hisobot va tuzatilgan 6 ta muammo ([hisobot](../research/taste-review-2026-12-21.md)).

## Suratlar
Savdo markazi o'ylab topilgan, shuning uchun hamma surat Gemini bilan yaratilgan: haqiqiy brend va logotip yo'q.
Do'kon suratlarida odam ham yo'q, bitta umumiy uslub (yorug'lik, eman yog'ochi, tosh pol) va qavat rangidagi devor bor.
