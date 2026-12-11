# App Store ekran görüntüleri — İngilizce (EN)

**1206 × 2622 piksel** — App Store Connect'in "iPhone medium display"
boyutu (iPhone 16 Pro / 15 Pro sınıfı, 402 × 874 mantıksal piksel × 3).
Bir üst klasördeki Türkçe görüntüler 1320 × 2868 ("iPhone 6.9")
boyutunda; ikisi ayrı yuvalara yükleniyor.

Üretim: 2026-12-11, gerçek uygulamadan (Playwright, yerel `npm run dev`).
Uydurma veri yok, kişisel bilgi yok, ücretli API kullanılmadı.

| Dosya | Ekran | İçerik |
| --- | --- | --- |
| `1-home.png` | Ana sayfa | "Dress for where you are going" |
| `2-country-food.png` | Italy → Food | Yemek ızgarası |
| `3-packing.png` | Packing list, Türkiye · June | Ücretsiz araç |
| `4-style-prescription.png` | Style Prescription sonucu | Italy · spring, Cool Winter |
| `5-outfit-plan.png` | Beş günlük kombin planı | Beş günün beşi de farklı |
| `6-city-places.png` | Istanbul → Places | Ücretsiz örnek şehir |
| `7-passport.png` | Fashion Passport | 9 stamps, %27 |

Paywall ekranı bilerek yok.

## Arayüz dili

Uygulama `aos-lang` anahtarıyla EN'e alındı; ekranlarda Türkçe arayüz
metni kalmadı (otomatik tarama ile de doğrulandı). Görünen tek Türkçe
yazım, çeviride değişmeyen özel adlar: **Türkiye**, **Muğla**,
**Kadıköy**, **Topkapı**.

## Yükleme sırası

Türkçe setle aynı: `1 → 3 → 4 → 5 → 2 → 6 → 7`.

## Yeniden üretmek gerekirse

Ekranlar bir Playwright betiğiyle alındı: `npm run dev` ile sunucu
ayağa kaldırılıp 402 × 874 görünüm, `deviceScaleFactor: 3`, `aos-lang`
= `en`, `aos-premium-until` ileri bir tarih, `aos-favorites` ve
`aos-passport` örnek verisiyle dolduruldu. Betik depoda tutulmuyor.
Simülatör yolu da geçerli: Xcode → Simulator → iPhone 16 Pro →
Device → Screenshot.
