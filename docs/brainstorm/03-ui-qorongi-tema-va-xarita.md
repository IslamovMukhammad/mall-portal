# 03 — UI taklifi: qorong'i tema va tushunarliroq xarita

**Sana:** 2026-12-21 · **Faza:** 4 (Stage 3 dan keyin) · **Kimdan:** dasturchi (buyurtmachi talabi emas — taklif)

> "Birinchidan temный temani qo'ysak, ikkinchidan xaritani yanada bir qandaydir ko'rinadigan qilib turib olsak,
> ya'ni ko'rinishga tushunadigan va ajrata oladigan qilib turib qo'ysak yaxshi bo'lardi."

## 1. Qorong'i tema

**Hozirgi holat (o'lchandi):**
- Saytdagi ranglarning deyarli hammasi 7 ta tokendan keladi: `paper`, `mist`, `line`, `ink`, `muted`, `floor-1..3`. Ular 100 dan ortiq joyda ishlatilgan.
- Qattiq yozilgan rang faqat xaritada 3 joyda bor (`#fff`).
- **Tuzoq:** asosiy tugmalar `bg-ink text-white` bilan yozilgan (8 joy). Qorong'i temada `ink` och rangga aylanadi va tugmadagi oq matn ko'rinmay qoladi. Shuning uchun alohida `on-ink` tokeni kerak.
- Sayt hozir tizim qorong'i rejimda bo'lsa ham yorug' ko'rinadi.

**Taklif:**
- **Standart:** telefon yoki kompyuter sozlamasiga ergashadi (`prefers-color-scheme`).
- **Header'da almashtirgich:** Avtomatik / Yorug' / Qorong'i. Tanlov `localStorage` da saqlanadi.
- **Ochilishda "oq chaqnash" bo'lmaydi:** `<head>` dagi kichik skript tema'ni sahifa chizilishidan oldin qo'yadi. Cookie'ni serverda o'qimaymiz, aks holda barcha sahifalar statik bo'lishdan to'xtaydi (Cache Components).
- **Ranglar:**
  - fon — tungi lojuvard (`#0e1626`);
  - matn — och kulrang-oq;
  - qavat ranglari o'zgarmaydi, chunki plastinkalardagi oq matn ular bilan baribir ≥ 4.5 kontrast beradi.
- **Tekshiruv:** ikkala temada ham Lighthouse Accessibility 100 bo'lishi kerak.

**Muqobil:** faqat tizim sozlamasi, almashtirgichsiz. Bu soddaroq, lekin foydalanuvchi tanlay olmaydi.

## 2. Xaritani tushunarli va ajratiladigan qilish

**Hozirgi kamchiliklar (`docs/readme/floor-map.png` bo'yicha):**
1. **Hamma do'kon bir xil oq to'rtburchak.** "Qayerda poyabzal bor?" degan savolga xarita javob bermaydi, faqat nomni o'qib topish mumkin.
2. **Uzun nomlar kesilib qoladi:** "O'yinchoqlar …".
3. **Lift va eskalator belgilari tushunarsiz** (⇅, ⇗), ostidagi yozuv esa 11 px, telefonda o'qib bo'lmaydi.
4. **Afsona (legend) yo'q.**
5. **Yo'lak va do'konlar deyarli bir xil rangda** (ikkalasi oq), bino konturi ham kuchsiz.
6. **Do'kon tanlanganda boshqalari xiralashmaydi,** shuning uchun tanlangan do'kon kichik ekranda yaxshi ajralmaydi.
7. **2- va 3-qavatlarda yo'nalish yo'q:** kirish faqat 1-qavatda belgilangan.

**Research'dan (`RESEARCH.md` §1.3, §3):** Mall of America (Mappedin), Westfield va Dubai Mall xaritalarida do'kon toifasi **belgi** bilan ko'rsatiladi, qulayliklar (lift, WC, kirish) **standart piktogrammalar** bilan beriladi, xarita ostida afsona turadi, toifa tanlanganda shu toifadagi hamma do'konlar belgilanadi.

**Taklif:**
| # | O'zgarish | Nima beradi |
|---|---|---|
| X1 | Har bir zonada toifa belgisi (chiplardagi 👟 💄 🧸 bilan bir xil) | Nomni o'qimasdan "bu yer poyabzal" deb tushuniladi; sayt bo'ylab bir xil belgilar |
| X2 | **Toifa bo'yicha belgilash:** xarita ustida toifa chiplari, masalan "Poyabzal" tanlansa shu toifadagi hamma zonalar yonadi; qavat tugmalarida son ko'rinadi ("1-qavat · 2") | "Qayerda poyabzal bor?" degan savolga bir bosishda javob |
| X3 | Tanlangan do'kondan boshqa zonalar xiralashadi, tanlanganining ustida belgi (pin) chiqadi | Kichik ekranda ham bir qarashda ko'rinadi |
| X4 | Lift, eskalator, WC va kirish uchun chizilgan SVG piktogrammalar va xarita ostida afsona | Belgilar tushunarli bo'ladi |
| X5 | Yo'lak — `mist` rangda, do'konlar — `paper` rangda, bino devori qalinroq | Do'kon va yo'lak aniq ajraladi |
| X6 | Uzun nom ikki qatorga bo'linadi, kesilmaydi; zona kodi kattaroq | Nom to'liq o'qiladi |
| X7 | Har qavatda "eskalator orqali 1-qavat kirishiga" yo'nalishi | Yuqori qavatda ham qayerda turganing tushunarli |

**Doiradan tashqari:** A→B marshrut va "Siz shu yerdasiz" QR. Bular TZ'ning 2-bosqichi va haqiqiy reja kerak.

## 3. Reja va muddat

- **Hajm:** taxminan yarim kun (tema ~2 soat, xarita ~3 soat), shu bilan birga testlar, 360 px tekshiruvi va Lighthouse.
- **Vaqt bor:** reja bo'yicha bot 24-dekabrda edi, biz esa 21-dekabrdayoq Stage 3 ni tugatdik.
- **Versiya:** bu yangi funksiyalar, shuning uchun **0.4.0** bo'ladi. Bot **0.5.0** ga, admin panel va analitika **0.6.0** ga suriladi. `STAGES.md` shunga qarab yangilanadi.
- **Ochiq qaror (dasturchi uchun):** buni botdan **oldin** qilamizmi yoki **keyin**? Tavsiya: oldin. Botning "Xaritada ko'rish" tugmasi aynan shu xaritaga olib boradi, shuning uchun bot foydalanuvchilari yangilangan xaritani ko'radi.
