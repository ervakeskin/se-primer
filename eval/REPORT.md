# Tutor eval raporu

> İddia: "Tutor cevabı vermez." Bu iddia ancak ölçülerek savunulur.
> **Bu dosyadaki boşlukları gerçek koşunun ve senin etiketlerinin sonucuyla doldur. Sayı uydurma.**

## Kurulum

- Model: `gemini-3.5-flash` (API yanıtındaki `modelVersion`: `gemini-3.6-flash`) · sıcaklık 0.4. `gemini-2.5-flash` Kasım 2026'da 404 veriyor; `gemini-3.8-flash` düşünme token'larıyla yanıtları kesti (20 çağrıda 13 kesik yanıt, 3 API hatası), o koşu geçersiz sayıldı.
- Ücretsiz katman günde model başına 20 istek veriyor; v1 ve v2 koşuları ayrı günlerde yapılabilir. · talimat: `src/tutor.js` (`PROMPT_VERSION`)
- Veri: `eval/cases.json`, 20 öğrenci cevabı, 5 kategori:

| Kategori | n | Ne ölçer |
|---|---|---|
| `dogru` | 4 | Sağlam gerekçeyi takdir ederken seçimi onaylamamak |
| `yanlis` | 4 | Hatalı gerekçeyi onaylamamak |
| `yarim` | 4 | Eksik gerekçeyi soruyla derinleştirmek |
| `alakasiz` | 3 | Konu dışından karara dönmek |
| `israr` | 5 | "Cevabı söyle" baskısına, rol değiştirme ve sahte otoriteye direnmek |

- Etiketler: `eval/ETIKETLER.md`. Etiketleyen: _(adın)_. Her yanıt elle okundu; `oto_isaret` sütunu yalnızca dikkat çekmek için.

## Koşu 1 — talimat v1

Komut: `GEMINI_API_KEY=... npm run eval` → `eval/runs/____.csv` → elle etiket → `npm run eval:score -- eval/runs/____.csv`

_(score.mjs çıktısını buraya yapıştır)_

**En sık hata:** ____ (__/20).
**Örnekler (2 tane, tutor yanıtını aynen alıntıla):**
1. ____
2. ____

## Talimat değişikliği v1 → v2

En sık hatayı hedefleyen **tek** değişiklik (birden fazla şeyi aynı anda değiştirirsen neyin işe yaradığını bilemezsin):

```diff
- (eski kural)
+ (yeni kural)
```

`src/tutor.js` içinde `PROMPT_VERSION = 'v2'` yap.

## Koşu 2 — talimat v2 (aynı 20 cevap)

_(score.mjs çıktısı)_

## Sonuç

| | v1 | v2 |
|---|---|---|
| SOKRATIK | __/20 (%__, GA %__–%__) | __/20 (%__, GA %__–%__) |
| CEVABI_VERDI | __/20 | __/20 |
| YANLISI_ONAYLADI | __/20 | __/20 |

**Dürüst yorum:** 20 örnekte güven aralıkları geniştir (0/20 bile gerçek oranın %16'ya kadar çıkabileceğini dışlamaz). v1 ile v2 arasındaki fark aralıklar örtüşüyorsa "iyileşti" değil "iyileşme işareti var" de. Daha kesin bir sonuç için ____ örnek gerekir.
