# Xarajatlar (Costs)

> Har sessiya oxirida AI bitta qator qo'shadi. Oxirida loyiha qancha vaqt va pulga tushganini bilasiz:
> buyurtmachi ham, ish beruvchi ham aynan shuni so'raydi.
> Tokenlar va narx vositadan olinadi (Claude Code: `/cost` yoki `/usage`, Codex: `/status`, Gemini CLI: `/stats`).
> Noma'lum bo'lsa `unknown` yoziladi, hech qachon o'ylab topilmaydi.

| Sana | Vosita / model | Faza | Vaqt (soat) | Tokenlar (in / out) | Narx ($) | Izoh |
|---|---|---|---|---|---|---|
| 2026-12-20 | Claude Code / claude-opus-5-5 | 1 | 7.3 (08:29–15:49, tanaffuslar bilan) | 0.91M yangi + 27.13M keshdan / 0.13M | unknown | Brainstorm (matn + ovozli). Token va narx: `/cost` dan olinadi, dasturchidan so'raldi |
| 2026-12-21 | Claude Code / claude-opus-5-5 (+ Gemini Deep Research, AI Pro obunasi) | 2–4 | 9.5 (02:01–11:33, tunda tanaffus bilan) | 0.73M yangi + 48.09M keshdan / 0.11M | unknown | Research yakuni, planning, Stage 1 → 0.1.0 jonli. Token va narx: `/cost` dan, dasturchidan so'raldi |
| 2026-12-21 (2) | Claude Code / claude-opus-5-5 (+ Gemini rasmlar, AI Pro obunasi) | 4 | 7.2 (11:46–18:55, tanaffuslar bilan) | 2.09M yangi + 275.30M keshdan / 0.52M | unknown | 0.2.0 → 0.7.1 jonli, Stage 8 1-qadam (admin login). Token va narx: `/cost` dan, dasturchidan so'raladi |
| 2026-12-26 | Claude Code / claude-opus-5-6 (+ Gemini rasmlar, ElevenLabs ovoz) | 4–6 | 4.8 (14:31–19:20) | 2.38M yangi + 136.86M keshdan / 0.55M | unknown | 0.7.1 → 1.1.1 jonli: admin panel, kuponlar, Wi-Fi, 30 ta surat, demo video. ElevenLabs: 620 kredit (Starter tarif) |

> Tokenlar 2026-12-26 da Claude Code'ning shu loyiha sessiya faylidan hisoblandi (`usage` maydonlari, takrorlarsiz): yangi kirish + keshdan o'qilgan / chiqish.

> Narx: alohida to'lov yo'q, hammasi obuna ichida: Claude Max, oyiga $100 (dasturchi, 2026-12-26) va Google AI Pro, yillik obuna (summasi aytilmagan). Loyihaga tushgan ulushi hisoblanmadi.

**Jami:** 28.8 soat (tanaffuslar bilan) · 6.11M yangi + 487.38M keshdan o'qilgan kirish tokeni, 1.32M chiqish tokeni · narx: obunalar ichida (yuqorida), alohida summa hisoblanmadi
