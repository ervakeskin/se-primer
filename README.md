# SE Primer · Pazartesi 08:00

> YZM301 · Ödev 6 · Oynanan bir yazılım mühendisliği kitabı.
> Kodu AI yazar. Neyi yazacağını ve işe yarayıp yaramadığını sen söylersin.

Kurgusal Karadeniz Şehir Hastanesi'nde randevu sistemi Pazartesi 08:00'de çöküyor. Nöbetçi mühendis sensin.
Üç karar veriyorsun (mimari, test, KVKK); uygulama her kararın ne olduğunu ve neden olduğunu gösteriyor.
Takıldığında bir AI tutor'a soruyorsun; tutor cevabı söylemiyor, soru soruyor.

| Öğrenci | _(Ad Soyad · numara · e-posta)_ |
|---|---|

## Linkler

| Teslim | Link |
|---|---|
| Çalışan uygulama (AI Studio) | https://aistudio.google.com/apps/6d3278b9-49b2-4e1e-81e8-ddbcc3b097d1 (erişim kısıtlı: yalnızca eklenen hesaplar açabilir) |
| Demo videosu (60 sn, Cypress) | _(link)_ |
| GitHub repo | _(link)_ |

## Puanlama → repodaki kanıt

| Teslim | Kanıt | Puan |
|---|---|---|
| spec.md | [spec.md](spec.md): problem, başarı ölçütü, kapsam dışı, 5 kabul örneği, durum makinesi (§7) | 20 |
| Tasarım | [DESIGN.md](DESIGN.md), `design/stitch/` (Stitch ekranları), durum makinesi diyagramı ([spec.md §7](spec.md)) | 15 |
| Çalışan uygulama | AI Studio linki; referans uygulama: [index.html](index.html) + [src/](src/) | 20 |
| Tutor eval | [eval/REPORT.md](eval/REPORT.md), [eval/cases.json](eval/cases.json), [eval/ETIKETLER.md](eval/ETIKETLER.md) | 25 |
| Cypress demo | [cypress/e2e/](cypress/e2e/): 8 yol + kişiselleştirme + tutor; [demo.cy.js](cypress/e2e/demo.cy.js) → video | 10 |
| Ürün kararı | Aşağıda | 10 |

## Ürün kararı: yapmadığım 3 özellik

1. **Tutor'un sonuç metinlerini üretmesi.** Bir oyuncunun öğreneceği teknik ve hukuki gerekçe (ör. KVKK md. 6) her seferinde aynı ve doğru olmalı; LLM'in her koşuda farklı yazdığı bir gerekçeyi ne test edebilirim ne de savunabilirim.
2. **İkinci bölüm ve daha fazla karar.** 3 karar 8 yol demek, 4 karar 16; her yeni karar test ve eval yükünü ikiye katlarken bir öğrencinin 10 dakikalık oturumuna yeni bir şey öğretmiyor.
3. **Oyuncu ilerlemesini kaydetme / hesap.** Kaydetmek için hesap, hesap için kişisel veri gerekir; KVKK'yı öğreten bir uygulamanın, öğretmek için ihtiyaç duymadığı veriyi toplaması kendi dersini çiğner.

## Çalıştırma

```bash
npm install
npm start                # http://localhost:5173 (telefondan aynı ağda IP:5173)
npm test                 # Cypress: 8 yol + profil + tutor
npm run cy:demo          # 60 sn demo videosu → cypress/videos/demo.cy.js.mp4
```

Tutor, anahtar olmadan **çevrimdışı modda** çalışır (sabit Sokratik sorular). Gemini için profil ekranındaki "Tutor anahtarı" bağlantısına anahtarını gir; anahtar yalnızca o tarayıcının localStorage'ında durur.

### Tutor eval

```bash
GEMINI_API_KEY=... npm run eval                  # 20 cevap → eval/runs/<sürüm>-<zaman>.csv
# CSV'yi Excel'de aç, "etiket" sütununu ETIKETLER.md'ye göre elle doldur, kaydet
npm run eval:score -- eval/runs/<dosya>.csv     # oran + örnek sayısı + %95 güven aralığı
```

En sık hata türü bir sonraki talimat değişikliğinin hedefidir. `src/tutor.js`'yi değiştir, `PROMPT_VERSION`'ı artır, aynı 20 cevabı yeniden koştur, iki koşuyu [eval/REPORT.md](eval/REPORT.md)'de karşılaştır.

## Repo yapısı

```
spec.md                 problem, kapsam dışı, kabul örnekleri, durum makinesi, arayüz sözleşmesi
DESIGN.md               tasarım token'ları ve kurallar (Stitch çıktısıyla güncellenir)
index.html, src/        referans uygulama
  story.js              hikâyenin tek kaynağı: sahneler, seçenekler, sonuçlar, son mantığı
  tutor.js              tutor talimatı + Gemini çağrısı + çevrimdışı yedek (uygulama ve eval aynı dosyayı kullanır)
  app.js                durum makinesi ve ekranlar
eval/                   20 öğrenci cevabı, koşturucu, puanlayıcı, etiket kılavuzu, rapor
cypress/e2e/            E2E testleri ve demo
docs/                   Stitch/AI Studio adımları, kullanıcı testi raporu
design/stitch/          Stitch ekranları ve DESIGN.md
```

## Kaynakça

1. Stephenson, N. (1995). *The Diamond Age: Or, A Young Lady's Illustrated Primer.* Bantam Spectra.
2. Y Combinator (2026). *Requests for Startups, Güz 2026: "The Primer".* ycombinator.com/rfs
3. GitHub (2025). *Spec Kit: spec-driven development.* github.com/github/spec-kit
4. Google Labs. *Stitch* (stitch.withgoogle.com) · *Google AI Studio* (aistudio.google.com)
5. Cypress. *E2E testing, screenshots and videos.* docs.cypress.io
6. OpenAI (2025). *Introducing study mode.* openai.com
7. Sommerville, I. (2016). *Software Engineering* (10. baskı), Bölüm 5 (durum makineleri), Bölüm 6 (mimari tasarım). Pearson.
8. 6698 sayılı Kişisel Verilerin Korunması Kanunu (2016), md. 6 ve md. 12. Resmî Gazete. kvkk.gov.tr
9. Ng, A. (2026, 14 Ağustos). *The AI Engineering Skills Map.* X / DeepLearning.AI
10. @seyyah (2026, 21 Ekim). *Yapay Zekâ Çağında İnsan ve Mühendis: Spesifikasyon, Değerlendirme, Ürün Kararı.*
11. Wilson, E. B. (1927). Probable inference, the law of succession, and statistical inference. *JASA*, 22(158), 209–212. (eval güven aralığı)
