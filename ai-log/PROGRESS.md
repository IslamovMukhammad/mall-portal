# O'sish hisoboti (Progress)

> `osish` buyrug'i bilan AI yangilaydi (`python3 scripts/prompt_stats.py` natijasi asosida).
> Oxirgi yangilanish: 2026-12-26, 1.1.1 dan keyin.

## Prompt baholari

| Sana | Promptlar | O'rtacha | Clarity | Context | Goal | Constraints |
|---|---|---|---|---|---|---|
| 2026-12-20 | 15 | 4.1 | 4.0 | 4.0 | 3.8 | 3.8 |
| 2026-12-21 | 39 | 4.3 | 4.3 | 4.3 | 4.0 | 3.4 |
| 2026-12-26 | 16 | 4.1 | 4.3 | 3.9 | 3.9 | 3.4 |

Jami 70 ta prompt, o'rtacha **4.2 / 5**.

**Raqamlar nima deydi:**
- O'rtacha baho deyarli o'zgarmadi (4.1 → 4.3 → 4.1). Uch kunda sakrash yo'q, buni ochiq aytish kerak.
- Clarity o'sdi: 4.0 → 4.3. Nima kerakligi aniqroq aytiladigan bo'ldi.
- Eng zaif tomon uch kun ham bir xil: **Constraints**, 3.8 → 3.4. "Nimaga tegma", "qachon to'xta", "qancha bo'lsin" kam aytiladi.
- 26-dekabrda Context tushdi (4.3 → 3.9): ko'p xabar "push qil", "ishga tushirdim" kabi qisqa tasdiqlar edi. Ular ishni to'xtatmadi, lekin holatni to'liq bildirmaydi.

**Eng kuchli promptlar:**
- 26-dek, 17:20 (5/5): raqamlangan reja, kim nima qilishi, chegara ("sen hech nimani o'zgartirmaysan") va "adashgan joylarimni ayt" degan so'rov.
- 26-dek, 17:07 (4/5): "nahotki hammasi tugagan bo'lsa?" Shu savol tufayli repo yopiqligi va TZ bilan farqlar topildi.

**Keyingi maqsad:** har katta promptda bitta chegara: "push qilma", "faqat tekshir", "90 soniyadan oshmasin".

## O'rganilgan mavzular
- Jami: 29 · understood: 13 · needs review: 16
- Tushunilgan: RLS va service_role kaliti, Cache Components va Suspense, deploy xatosini topish, CLS, birinchi kundan deploy, xarita va baza bog'lanishi, autentifikatsiya va avtorizatsiya, cron va sir, race condition, webhook va long polling, yutib yuborilgan xato, rollback, har sirning bitta vazifasi.
- Birinchi navbatda takrorlash kerak: **optimistic locking** (26-dek: "bilmayman", tushuntirildi), HMAC va oddiy hash, trigger va audit log.

## Bosqichlar
- Bajarilgan stage'lar: 10 ta, ustiga Ship (1.0.0) va demo kontent (1.1.0)
- Relizlar: 12 ta teg (v0.1.0 → v1.1.1), 105 ta commit
- 44 ta qaror (`docs/decisions.md`), 23 ta xatodan olingan qoida (`docs/lessons.md`)
- Testlar: 182 ta unit va baza testi, 13 ta brauzer testi
