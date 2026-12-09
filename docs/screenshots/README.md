# App Store ekran görüntüleri

**1320 × 2868 piksel** — 6.9" iPhone (17 Pro Max / 16 Pro Max). Apple'ın
tek zorunlu tuttuğu boyut bu; uygulama iPhone-only olduğu için iPad
görüntüsü istenmiyor.

Üretim: 2026-12-09 (arayüz düzeltmeleri ve kombin planı v2 sonrası yenilendi), gerçek uygulamadan (Playwright, 440 × 956 mantıksal
piksel × 3). Uydurma veri yok, kişisel bilgi yok.

| Dosya | Ekran | Neden bu |
| --- | --- | --- |
| `1-home.png` | Ana sayfa | Uygulamanın vaadi tek ekranda: "Nereye gidiyorsan oraya göre giyin" |
| `2-country-food.png` | İtalya → Yemek | Yeni fotoğraflar, kare ızgara |
| `3-packing.png` | Bavul listesi, Türkiye · Haziran | Ücretsiz ve en çok kullanılan araç |
| `4-style-prescription.png` | Stil Reçetesi sonucu | Premium'un asıl satış noktası: renkler, kesimler, yerel uyarılar |
| `5-outfit-plan.png` | Gün gün kombin planı | İtalya · mayıs: v2'den sonra beş günün beşi de farklı, renkler kişinin paletinden |
| `6-city-places.png` | İstanbul → Duraklar | Ücretsiz örnek şehir |
| `7-passport.png` | Moda Pasaportu | 9 damga, %27 dolu |

Paywall ekranı bilerek yok: Apple satın alma ekranını mağaza görselinde
görmeyi sevmiyor, abonelik bilgisi zaten ayrı alanda yazılı.

## Yükleme sırası

App Store Connect ekran görüntüsünü yüklediğin sırada gösteriyor. Önerilen:
`1 → 3 → 4 → 5 → 2 → 6 → 7`. İlk üçü listede görünen üç kare; ücretsiz
değeri ve premium'un ne verdiğini önce onlar anlatıyor.

## Yeniden üretmek gerekirse

Bu görüntüler geçici bir betikle üretildi; betik depoda tutulmuyor çünkü
yalnızca bir kez gerekiyordu. Yeniden üretmek için en kısa yol simülatör:
Xcode → Simulator → iPhone 17 Pro Max → uygulamayı çalıştır → Device →
Screenshot (`Cmd+S`). Simülatör zaten 1320 × 2868 üretir.
