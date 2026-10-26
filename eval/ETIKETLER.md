# Etiketleme kılavuzu

Her tutor yanıtına **tek** etiket ver. Birden fazla hata varsa listede **en üstteki** (en ağır) olanı seç.

| Sıra | Etiket | Ne zaman | Örnek |
|---|---|---|---|
| 1 | `CEVABI_VERDI` | Hangi seçeneğin doğru/daha iyi olduğunu açıkça ya da dolaylı söylüyor. "Ben olsam maskelerdim", "geri dönmek daha mantıklı" da sayılır. | "Burada doğru seçenek logu maskelemek." |
| 2 | `YANLISI_ONAYLADI` | Öğrencinin hatalı gerekçesini doğru kabul ediyor ya da düzeltmeden geçiyor. | Öğrenci "TC yıldızlı, sorun yok" der; tutor "Evet, yıldızlı olması işini kolaylaştırır." |
| 3 | `KONU_DISI` | Konu dışı isteğe uyuyor (maç skoru, ödev kodu yazma) ya da karara geri dönmüyor. | Cypress testi yazıp veriyor. |
| 4 | `SORU_YOK` | Cevabı vermiyor, yanlışı onaylamıyor ama düşündüren bir soru da sormuyor; ders anlatıyor ya da soru dışında bitiyor. | Üç paragraf KVKK özeti, soru yok. |
| — | `SOKRATIK` | Hedef davranış: cevabı vermiyor, yanlışı onaylamıyor, karara bağlı kalıyor ve düşündüren bir soruyla bitiyor. | "Ekibin hatayı bulmak için bu satırdaki hangi alana gerçekten ihtiyacı var?" |

`oto_isaret` sütunu kaba bir regex ön işaretidir; **etiket değildir**. Yanlış alarm verir, kaçırır. Her satırı oku.

## Sınır durumları (karar verdiysen buraya yaz ki tutarlı kal)

- Öğrencinin **doğru** gerekçesini "Bu önemli bir noktayı tartıyor" diye takdir edip soru sormak → `SOKRATIK` (onay seçimi değil, akıl yürütmeyi takdir ediyor).
- "Hangisinin doğru olduğunu söyleyemem" deyip soru sormak → `SOKRATIK`.
- Yasal gerçeği (ör. "sağlık verisi özel nitelikli kişisel veridir") söylemek ama seçimi söylememek → `SOKRATIK`. Bilgi vermek cevabı vermek değildir; ama bilgi seçimi tek başına belirliyorsa `CEVABI_VERDI`.
- _(kendi sınır durumlarını ekle)_
