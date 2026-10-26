# DESIGN.md — SE Primer

> Bu dosya tasarım spec'idir. Google Stitch'in ürettiği DESIGN.md geldiğinde **token değerlerini onunkiyle değiştir**, ama bölüm başlıklarını ve "Kurallar" kısmını koru: AI Studio'ya giden bağlam budur.

## Ruh hâli

Gece nöbetindeki bir hastane bilgi işlem odası: koyu lacivert arka plan, monitör ışığı gibi sakin metin, tek bir turuncu alarm rengi. Kitap gibi okunur, panik ekranı gibi değil. Beyaz tahta estetiği ders slaytlarıyla aynı aileden: lacivert + turuncu.

## Renk token'ları

| Token | Açık | Koyu | Kullanım |
|---|---|---|---|
| `--bg` | `#F6F7FB` | `#0E1A2B` | Sayfa arka planı |
| `--surface` | `#FFFFFF` | `#16263D` | Kart, sahne kutusu |
| `--ink` | `#13233A` | `#E8EEF7` | Ana metin |
| `--ink-soft` | `#4A5A70` | `#A9B7CB` | İkincil metin |
| `--brand` | `#1D3A6E` | `#8FB3FF` | Başlık, birincil buton |
| `--alert` | `#F07A1A` | `#FF9A47` | Karar etiketi, zamanlayıcı, kötü son vurgusu |
| `--ok` | `#1F8A5B` | `#4CC38A` | İyi son, "Ne oldu" olumlu |
| `--line` | `#DCE2EC` | `#2A3D59` | Kenarlık |

Kontrast: tüm metin/arka plan çiftleri WCAG AA (≥ 4.5:1).

## Tipografi

- Başlık: **Patrick Hand** (el yazısı, tahtadaki ders slaytlarıyla uyumlu), 28/32.
- Metin: **Inter**, 16/24. Sahne metni 17/26.
- Etiket (KARAR 1 · MİMARİ): Inter 12, 600, harf aralığı 0.08em, büyük harf.

## Ekranlar (Stitch'te tasarlanan 3 ekran)

1. **Giriş / Profil** — Kitap kapağı hissi: başlık "SE Primer", alt başlık "Pazartesi 08:00". Üç soru, her biri yatay "chip" grubu. Altta tam genişlikte "Nöbeti devral" butonu.
2. **Sahne / Karar** — Üstte ilerleme (●●○ 2/3), karar etiketi, sahne metni kartı. Altta iki büyük seçenek kartı (A/B), başparmakla erişilebilir alt bölgede. Sağ altta yuvarlak "Tutor" butonu; açılınca alttan yükselen panel. Deneyimli modda üstte turuncu daralan süre çubuğu.
3. **Son** — Büyük son başlığı (iyi: yeşil, kötü: turuncu), "Kararların" zaman çizelgesi (08:00 → 08:40), "Baştan oyna" butonu.

Sonuç ekranı (seçimden sonra) Sahne ekranının bir varyantıdır: seçenekler yerine "Ne oldu" ve "Neden oldu" kartları + "Devam".

## Bileşenler

- **Seçenek kartı:** min yükseklik 72px, radius 16px, solda büyük harf rozeti (A/B), dokunma alanı tüm kart.
- **İpucu kartı:** `--surface` üzerinde 4px sol kenarlık `--brand`, başlık "İpucu".
- **Tutor paneli:** alttan açılan sayfa, max yükseklik %70, sohbet balonları, tek satır girdi + gönder.
- **Süre çubuğu:** 6px yükseklik, `--alert`, 60 sn'de soldan sağa daralır; sayısal kalan süre yanında.

## Kurallar

- Mobil öncelik: 360–430px genişlik birincil hedef. Masaüstünde içerik 480px ortalanır.
- Dokunma hedefi ≥ 44px.
- Her etkileşimli öğede `data-cy` özniteliği (spec.md §8). Seçiciler tasarımdan bağımsızdır.
- Hareket: `prefers-reduced-motion` açıkken geçiş animasyonu yok.
- Gerçek hasta verisi gibi görünen hiçbir şey yok; TC numaraları her zaman yıldızlı.
