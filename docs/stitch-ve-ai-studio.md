# Stitch → AI Studio adımları

Bu adımlar senin Google hesabınla tarayıcıda yapılır. Her adımın sonunda ne kaydedeceğin yazıyor.

## 1. Google Stitch (stitch.withgoogle.com) — 3 mobil ekran

Mod: **Mobile**. Aşağıdaki prompt'u yapıştır, sonra ekranları tek tek düzelt.

```text
"SE Primer" adlı, Türkçe, mobil bir interaktif hikâye uygulaması için 3 ekran tasarla.
Konu: kurgusal bir hastanede randevu sistemi Pazartesi 08:00'de çöküyor; oyuncu nöbetçi yazılım mühendisi ve 3 karar veriyor.
Ruh hâli: gece nöbetindeki bilgi işlem odası. Koyu lacivert (#0E1A2B) arka plan, sakin açık metin, tek vurgu rengi turuncu (#F07A1A).
Başlıklar el yazısı (Patrick Hand), metin Inter.

Ekran 1 — Profil: başlık "Pazartesi 08:00", 3 soru (seviye, rol, hedef), her birinin altında yatay seçim chip'leri,
altta tam genişlikte "Nöbeti devral" butonu.
Ekran 2 — Karar: üstte 3 adımlı ilerleme çubuğu, "KARAR 1 · MİMARİ" etiketi ve saat (08:05), sahne metni kartı,
altta başparmakla ulaşılan iki büyük seçenek kartı (A ve B rozetli), sağ altta turuncu yuvarlak "Tutor'a sor" butonu.
Ekranın bir varyantında üstte 60 saniyelik turuncu süre çubuğu olsun.
Ekran 3 — Son: büyük başlık "SON · SİSTEM AYAKTA" (yeşil) ya da "SON · KVKK İHLALİ" (turuncu), kısa sonuç metni,
"Kararların" zaman çizelgesi (08:05, 08:30, 08:50), altta "Baştan oyna" butonu.
Kullanıcı hesabı, giriş, ödeme ekranı YOK.
```

**Kaydet:** 3 ekranın PNG'leri → `design/stitch/`, Stitch'in ürettiği DESIGN.md → `design/stitch/DESIGN.stitch.md`.
Sonra kök dizindeki `DESIGN.md`'deki token tablosunu Stitch'in değerleriyle güncelle (bölüm başlıklarını ve "Kurallar"ı koru).

## 2. Google AI Studio (aistudio.google.com) — Build modu

1. Stitch'te **"Send to AI Studio"** ile ekranları gönder (ya da PNG'leri Build modunda ekle).
2. Aşağıdaki prompt'u ver ve **spec.md, DESIGN.md, src/story.js, src/tutor.js** dosyalarının içeriğini ekle:

```text
Bu ekran tasarımlarını ve ekteki spec.md'yi kullanarak mobil-öncelikli bir web uygulaması yap.

Kesin kurallar:
- Hikâye metinleri ve son mantığı ekteki story.js'deki STORY nesnesinden gelir. Metinleri yeniden yazma, uydurma, kısaltma.
  Son, STORY.endingFor(picks) ile hesaplanır.
- Tutor için ekteki tutor.js'deki systemPrompt(decision) talimatını AYNEN kullan; Gemini'yi bu talimatla çağır.
  Gemini çağrısı başarısız olursa decision.offlineTutor listesindeki sorulardan birini göster ve "çevrimdışı tutor" etiketi koy.
- spec.md §8'deki data-cy özniteliklerinin HEPSİNİ aynı adlarla kullan. Testler bunlara bağlı.
- spec.md §4 "Kapsam dışı" listesindeki hiçbir şeyi ekleme: hesap, giriş, ödeme, ikinci bölüm, kaydetme, puan tablosu yok.
- Kişiselleştirme spec.md §3.3'teki gibi: "Yeni başladım" → ipucu kartı; "Deneyimliyim" → 60 sn zamanlayıcı,
  süre dolarsa B seçilir ve "SÜRE DOLDU" rozeti görünür; hedefle eşleşen kararda "Derine in" kartı.
- Profil bilgisini hiçbir yere kaydetme ya da gönderme.
```

3. Uygulama çalışınca **telefonundan** linki aç ve baştan sona bir kez oyna.
4. **Kaydet:** paylaşım linki → README'deki "Linkler" bölümü.

> Bu repodaki `index.html` + `src/` aynı spec'in çalışan bir referans uygulamasıdır. AI Studio'nun ürettiği kodla davranış farkı görürsen
> (ör. bir data-cy eksik), farkı spec'e kabul örneği olarak ekle ve AI Studio'ya düzelttir. Bu, tersine mühendislik ödevindeki "fark ölçümü"nün aynısı.

## 3. Cypress'i AI Studio linkine karşı koş

```bash
CYPRESS_BASE_URL="https://<ai-studio-linkin>" npx cypress run --spec "cypress/e2e/paths.cy.js,cypress/e2e/profile.cy.js"
```

Hepsi geçerse çalışan uygulama ile spec aynı şeyi söylüyor demektir. Geçmeyenleri README'ye yaz.
