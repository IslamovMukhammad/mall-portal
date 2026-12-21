# UI tekshiruvi: design-taste-frontend skill (0.7.0)

- **Sana:** 2026-12-21, production build (`next build && next start`), 7 sahifa: `/`, `/stores`, `/map`, `/how-to-get-here`, `/parking`, `/about`, `/promotions`.
- **Asboblar:** `lint.mjs` (manba kod), `inspect.mjs` (Chrome'da 1440 / 768 / 390 px o'lchash va skrinshotlar). Headless Chrome macOS sozlamasi tufayli qorong'i temada ochildi.
- **Eslatma:** skill'ning "uy qoidalari" qat'iy (gradient, soya, ingichka chiziq, yumaloq karta umuman yo'q). Ularning bir qismi bizning ataylab qabul qilgan qarorlarimizga zid. Shuning uchun har topilma uch guruhga ajratildi.

## Natija raqamlarda

| Sahifa | FAIL | WARN | Asosiylari |
|---|---|---|---|
| `/` | 5 | 5 | harakat yo'q (0 element), gradient, chiziqlar, telefonda "eyebrow" |
| `/stores` | 11 | 5 | rasm 0 ta, emoji toifa belgilari, matn 14 px, birinchi ekranda asosiy element yo'q |
| `/map` | 5 | 4 | emoji, 12 ta ingichka chiziq, rasm 0 |
| `/how-to-get-here` | 7 | 4 | matn 14 px, rasm 0, tab tugmasida gradient |
| `/parking` | 7 | 5 | 5 ta 1px konturli quti, telefonda birinchi ekranda tugma yo'q |
| `/about` | 6 | 4 | **sarlavha 768 va 390 px'da 4 qator** |
| `/promotions` | 5 | 4 | rasm 0, birinchi ekranda asosiy element yo'q |

Lint (manba kod): 20 ta ingichka chiziq, 4 ta soya, 7 ta gradient, 17 ta emoji (12 tasi Telegram botda).

## A. Haqiqiy muammolar (tuzatish kerak)

1. **Do'kon kartalari bo'sh plitkalar.** Rasm yo'q, katta kulrang plitkada faqat do'kon nomi turibdi. Telefonda bitta karta butun ekranni egallaydi (`stores/mobile-fold.jpg`), qorong'i temada plitka fonga qo'shilib ketadi (`home/desktop-page-01.jpg`). Tuzatish: telefonda ixcham karta yoki 2 ustun, plitka kichikroq; toifa uchun rasm yoki chizilgan belgi.
2. **Toifa belgilari emoji** (👔 👗 🧸 …) — header va menyudagi chiziqli ikonkalar bilan bir tilda emas, har tizimda har xil chiziladi. Tuzatish: 10 ta toifa uchun bitta uslubdagi SVG ikonkalar.
3. **`/about` sarlavhasi 768 va 390 px'da 4 qator.** Tuzatish: qisqaroq sarlavha (masalan, "Infinity Mall haqida") yoki tavsifni pastdagi gapga o'tkazish.
4. **Harakat yo'q:** bosh sahifada yuklanish va skroll paytida 0 element harakatlanadi. Tuzatish: bitta asosiy harakat (masalan, tanlangan do'konlar kartalarining ketma-ket paydo bo'lishi, TCM'dagi kabi) va hover holatlari; `prefers-reduced-motion` bilan.
5. **Asosiy matn 14 px** (`/stores` kartalarida toifa va sonlar, `/how-to-get-here` panelida). Tuzatish: o'qiladigan matn 16 px.
6. **Qorong'i temada info-satr oq rangda** (`bg-ink` qorong'ida och rangga aylanadi), to'q header ustida "teskari" chiziq bo'lib qoladi. Tuzatish: info-satr ikkala temada to'q.

## B. Munozarali (skill uslubi, bizning qarorimiz boshqacha)

- **Gradient:** rasm ustidagi qoraytirish (skill o'zi ruxsat beradi) va to'q bandlar (`band-ink`, `band-solid`). Bandlarni tekis rangga o'tkazish mumkin, farqi kichik.
- **Yumaloq kartalar va 1px konturlar (`ring-1`)** — skill ularni "kit" belgisi deydi. Bizda kartalar TCM namunasidan olingan va dasturchi tasdiqlagan. Konturlarni fon tusi bilan almashtirish mumkin (karta `bg-mist`, kontursiz).
- **Header ostidagi chiziq, footer chizig'i** — kichik, lekin olib tashlasa toza ko'rinadi.

## C. Noto'g'ri signal (o'lchov xatosi)

- "25–39 ta soya": bular Tailwind `ring-1` konturlari, ular `box-shadow` orqali chiziladi. Haqiqiy soya faqat do'kon kartasining hover holatida.
- "Off-centre 40/60 px" (1440) va "16/36 px" (390, `/stores`): o'ng tomondagi qator tugmalar o'ralgandan keyin bo'sh qolgan joy; sahifa chetlari teng (header 40/40).
- "Eyebrow 'Do'konlar' above '2'": bu qavat kartasidagi tugma, sarlavha ustidagi yorliq emas.
- Botdagi emoji: Telegram tugmalari uchun odatiy, sayt qoidasi u yerga tegishli emas.

## Baho (critique.md, bosh sahifa)

```
ROUND 1
Seen in one second: mall binosining kechki rasmi va "Infinity Mall" nomi.
Idea: qavat ranglari yo'l ko'rsatkich sifatida (lojuvard, za'faron, anor plastinkalari) — kuchli, lekin faqat plastinka va qavat kartalarida ko'rinadi.
Live thing: "Qanday borish"dagi yo'l tanlash va parkovkadagi kalkulyator; bosh sahifada yo'q.
Layout words: hero=full-bleed / bo'limlar=grid / tanlangan=grid / aksiyalar=grid / qavatlar=grid / ichida=grid
Scores: design 6.5 · usability 7.5 · creativity 6.5 · content 7 → overall 6.8 (cap 6.0: FAIL'lar bor)
Caps applied: FAIL bor → ≤ 6.0; idea raqib mall uchun ham ishlaydi → creativity ≤ 7.
Top three problems:
1. Hero'dan keyin 5 ta bo'limning hammasi karta to'ri ("grid" 5 marta ketma-ket) — shablon ko'rinadi. Tuzatish: kamida ikkitasini boshqacha tuzilmaga o'tkazish (masalan, aksiyalar — bitta katta + ro'yxat; qavatlar — keng rangli qatorlar, binoning kesimi kabi).
2. Tanlangan do'konlar bo'sh plitkalar, qorong'ida ko'rinmaydi (home/desktop-page-01.jpg). Tuzatish: plitka fonini to'q band ustida och qilish yoki toifa rasmi.
3. Harakat yo'q. Tuzatish: kartalar ketma-ket paydo bo'lishi + hover, reduced-motion bilan.
```

Skrinshotlar va to'liq hisobotlar repoga qo'shilmadi (vaqtinchalik papkada qoldi).

## Tuzatilgandan keyin (0.7.1)

| Muammo (A bo'limi) | Holat | Dalil |
|---|---|---|
| 1. Bo'sh do'kon plitkalari | Tuzatildi: qavat rangida plitka + toifa ikonkasi, telefonda 2 ustun | `/stores` 390 px skrinshoti |
| 2. Emoji toifa belgilari | Tuzatildi: 10 ta SVG ikonka | `/stores` va `/map` da `emoji` FAIL yo'q |
| 3. About sarlavhasi 4 qator | Tuzatildi: "Infinity Mall haqida" | `/about` da `headline-lines` FAIL yo'q |
| 4. Harakat yo'q | Tuzatildi: ketma-ket paydo bo'lish + hero | Bosh sahifada `still-page` FAIL yo'q (harakat yoqilgan Chrome'da); reduced motion'da `reduced-hidden` yo'q |
| 5. Matn 14 px | Qisman: kartalar va panel 16 px (kompyuterda) | `/stores` va `/how-to-get-here` hali 14 px deb o'lchanadi: telefondagi 2 ustunli kartalar va xarita yozuvlari |
| 6. Qorong'i temada oq info-satr | Tuzatildi | ikkala temada to'q |

Lighthouse (telefon, yorug'): `/`, `/stores`, `/about` — accessibility, best practices va SEO 100, performance 99–100, CLS 0.

**Eslatma:** bu Mac'da tizimda "Reduce motion" yoqilgan, headless Chrome ham uni oladi. Harakatni o'lchash uchun inspektor `--force-prefers-no-reduced-motion` bilan ishga tushirildi (docs/lessons.md).
