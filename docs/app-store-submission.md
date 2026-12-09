# App Store gönderim paketi

Hazırlandı: 2026-12-09 · Sürüm **`1.2` (build 5)** · `com.atlasofstyle.app`
iPhone-only (`TARGETED_DEVICE_FAMILY = 1`) · Asgari iOS **15.0**
Diller: Türkçe, İngilizce, Çince (Basitleştirilmiş), Hintçe, İspanyolca, Arapça

---

## 1 · İnceleme hesabı (App Review'a verilecek)

Apple incelemecisi **kayıtlı ama premium olmayan** bir hesapla girmeli:
abonelik ekranını ve satın almayı kendi sandbox hesabıyla görmesi gerekiyor.

| Alan | Değer |
| --- | --- |
| Kullanıcı adı | `appreview` |
| E-posta | ulaşabildiğin gerçek bir adres (örn. Gmail'de `+appreview` takma kutusu) |
| Şifre | güçlü bir şifre üret, App Store Connect'e **tam olarak** yaz |

**Nasıl açılır:** uygulamada Profil → Kayıt ol. Premium satın alma.
Hesabı açtıktan sonra şifre sıfırlama e-postası gelebilsin diye gerçek bir
posta kutusuna sahip bir adres kullanmak daha güvenli — incelemeci "şifremi
unuttum" akışını denerse çalıştığını görür.

> Hesap açmak satın almanın önüne konmuyor: uygulama hesapsız da satın
> almaya izin veriyor, hesap yalnızca aboneliği cihazlar arasında taşıyor.
> Bunu inceleme notunda ayrıca belirtiyoruz.

---

## 2 · App Review notu (İngilizce, olduğu gibi yapıştır)

```
Atlas of Style is a travel-and-style reference app. Most of the app is free;
a single auto-renewing monthly subscription unlocks the rest.

DEMO ACCOUNT (registered, NOT subscribed — so you can see the paywall):
  username: appreview
  password: <buraya yaz>
Sign in from Profile → Sign in. An account is optional: a purchase works
without one. The account only carries the subscription across devices.

WHAT IS FREE (no account, no purchase):
  • The style story, signatures, etiquette notes, dishes and places of all
    25 countries
  • The era timeline, the world map, the fashion passport
  • One full city page (Istanbul) and one full packing list (Türkiye)

WHAT THE SUBSCRIPTION UNLOCKS:
  • Packing lists for every country, by month and season
  • Style Prescription: a personal style profile and a day-by-day outfit
    plan for a trip
  • The style pages of all 23 cities and the day-by-day city routes
  • Unlimited journal entries and favourites

SUBSCRIPTION:
  • Atlas of Style Premium — USD 4.99 / month, auto-renewing
  • 7-day free trial; the Apple ID is charged within 24 hours before the
    trial ends unless the subscription is cancelled
  • Price, duration, renewal terms, Terms of Use (Apple standard EULA) and
    the Privacy Policy are all shown on the purchase screen before buying
  • "Restore purchases" is on the same screen

LOCATION: used only when the user taps "I am here" on the map, to stamp a
country into the Fashion Passport. The coordinates are resolved on the
device against bundled boundary data and are never sent to our servers.

ACCOUNT DELETION: Profile → Delete account. It removes the account and its
contents from our database. The screen also explains that deleting the
account does not cancel the Apple subscription, and points to
Settings → Apple ID → Subscriptions.

The app is a Capacitor (WKWebView) app; the interface is bundled, not
remote. No user-generated content is shared between users.
```

---

## 3 · Mağaza metinleri

### İngilizce (birincil)

**App Name (30)** · `Atlas of Style`
**Subtitle (30)** · `What the world wears`

**Keywords (100, virgülle, boşluksuz)**
```
travel,style,fashion,packing,list,city,guide,outfit,capsule,wardrobe,etiquette,culture,trip,country
```

**Promotional Text (170)**
```
Every country's packing list, a day-by-day outfit plan for your trip, and
the style pages of 23 cities. Try it free for 7 days.
```

**Description**
```
Atlas of Style is a field guide to what the world wears.

Twenty-five countries, each with its own style story: the cuts and fabrics
that belong to the place, the ninety-nine signature pieces that came from
them, what is eaten, where people go, and how to behave when you get there.
Twenty-three cities with a style page of their own. A timeline that runs
from 1900 to today.

PACK FOR THE PLACE AND THE MONTH
Pick a country and a month and get a packing list built for that climate and
that season, not a generic one. Southern-hemisphere seasons are reversed
properly.

STYLE PRESCRIPTION
Answer a few questions — the cuts you like, the colours that suit you, how
you want to come across — and get a style profile you keep on the phone.
Add a trip and it lays out an outfit for each day, built from the packing
list of the country you are going to.

ETIQUETTE THAT IS ACTUALLY USEFUL
Every country opens with the same three: what to wear, how people greet one
another, and how the bill and the tip work. Local custom follows.

THE FASHION PASSPORT
Stamp the countries you have been to. The stamp is worked out on your phone
from where you are; the coordinates never leave the device.

IN SIX LANGUAGES
Turkish, English, Chinese, Hindi, Spanish and Arabic — including a
right-to-left layout for Arabic.

FREE, WITHOUT AN ACCOUNT
The style story, signatures, etiquette, dishes and places of all twenty-five
countries. The era timeline, the map and the passport. One full city page
and one full packing list.

PREMIUM — USD 4.99 / MONTH, 7 DAYS FREE
Packing lists for every country. The Style Prescription and the day-by-day
outfit plan. All twenty-three city pages and the city routes. Unlimited
journal entries and favourites.

The first 7 days are free. Payment is charged to your Apple ID within 24
hours before the trial ends, unless the subscription is cancelled before
then. It renews automatically every month unless it is turned off at least
24 hours before the end of the period. Manage or cancel it in Settings →
Apple ID → Subscriptions.

Terms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Privacy Policy: in the app, Profile → Privacy Policy.
```

### Türkçe

**Uygulama adı (30)** · `Atlas of Style`
**Alt başlık (30)** · `Dünya ne giyiyor`

**Anahtar kelimeler (100)**
```
seyahat,stil,moda,bavul,liste,şehir,rehber,kombin,kapsül,gardırop,görgü,kültür,gezi,ülke
```

**Tanıtım metni (170)**
```
Her ülkenin bavul listesi, geziniz için gün gün kombin planı ve 23 şehrin
stil sayfası. İlk 7 gün ücretsiz deneyin.
```

**Açıklama**
```
Atlas of Style, dünyanın ne giydiğini anlatan bir saha rehberi.

Yirmi beş ülke, her birinin kendi stil hikâyesiyle: oraya ait kesimler ve
kumaşlar, oradan çıkmış doksan dokuz imza parça, ne yenir, nereye gidilir
ve varınca nasıl davranılır. Kendi stil sayfası olan yirmi üç şehir.
1900'den bugüne uzanan bir dönem çizelgesi.

YERE VE AYA GÖRE HAZIRLAN
Ülkeyi ve ayı seç; o iklime ve o mevsime göre kurulmuş bir bavul listesi al,
genel geçer bir liste değil. Güney yarımkürede mevsimler doğru şekilde ters
çevriliyor.

STİL REÇETESİ
Birkaç soru — sevdiğin kesimler, sana yakışan renkler, nasıl görünmek
istediğin — ve telefonunda duran bir stil profili. Bir gezi ekle, gideceğin
ülkenin bavul listesinden her güne bir kombin kursun.

İŞE YARAYAN GÖRGÜ NOTLARI
Her ülke aynı üçüyle açılıyor: ne giyilir, nasıl selamlaşılır, hesap ve
bahşiş nasıl olur. Sonrası yerel âdet.

MODA PASAPORTU
Gittiğin ülkeleri damgala. Damga bulunduğun yerden telefonunda hesaplanıyor;
koordinat cihazdan çıkmıyor.

ALTI DİLDE
Türkçe, İngilizce, Çince, Hintçe, İspanyolca ve Arapça — Arapça için sağdan
sola yerleşim dahil.

HESAPSIZ, ÜCRETSİZ
Yirmi beş ülkenin stil hikâyesi, imzaları, görgü notları, yemekleri ve
durakları. Dönem çizelgesi, harita ve pasaport. Bir şehrin tam sayfası ve
bir ülkenin tam bavul listesi.

PREMIUM — AYLIK 4,99 ABD DOLARI, İLK 7 GÜN ÜCRETSİZ
Her ülkenin bavul listesi. Stil Reçetesi ve gün gün kombin planı. Yirmi üç
şehrin tamamı ve şehir rotaları. Sınırsız günlük ve favori.

İlk 7 gün ücretsiz. Ücret, deneme süresi bitmeden 24 saat içinde Apple
Kimliğinizden tahsil edilir; o zamana kadar iptal ederseniz hiçbir ücret
alınmaz. Abonelik, dönem bitmeden en az 24 saat önce kapatılmazsa her ay
kendiliğinden yenilenir. Ayarlar → Apple Kimliği → Abonelikler bölümünden
yönetilir ya da iptal edilir.
```

---

## 4 · Abonelik ürünü (App Store Connect)

| Alan | Değer |
| --- | --- |
| Referans adı | `Atlas of Style Premium Monthly` |
| Ürün kimliği | `com.atlasofstyle.app.premium.monthly` |
| Abonelik grubu | `Atlas of Style Premium` |
| Süre | 1 ay, otomatik yenilenen |
| Fiyat | **4,99 USD** (Apple diğer ülkeleri kendi çeviriyor) |
| Ücretsiz deneme | **7 gün** (Introductory Offer → Free Trial, 1 hafta) |

**Görünen ad (EN)** · `Premium`
**Açıklama (EN, 45'e sığdır)**
```
Packing lists, outfit plans and 23 city guides. 7 days free.
```
**Görünen ad (TR)** · `Premium`
**Açıklama (TR)**
```
Bavul listeleri, kombin planı ve 23 şehir rehberi. İlk 7 gün ücretsiz.
```

> **Yetki (entitlement) kimliği RevenueCat'te tam olarak `premium` olmalı.**
> Kod bu dizgiyi arıyor; farklı yazılırsa satın alma başarılı olur ama
> kilit açılmaz. Offering'in **ilk paketi** aylık abonelik olacak.

---

## 5 · Ekran görüntüleri

iPhone-only olduğu için **iPad görüntüsü istenmiyor.**

| Boyut | Çözünürlük | Zorunlu mu |
| --- | --- | --- |
| 6.9" (iPhone 17 Pro Max / 16 Pro Max) | 1320 × 2868 | **Evet** |
| 6.5" (iPhone 11 Pro Max / XS Max) | 1242 × 2688 | 6.9" verilince gerekmiyor |

En az 3, en çok 10 görüntü. Önerilen altı ekran, bu sırayla:

1. **Ana sayfa** — haftanın ülkesi ve şehri (uygulamanın vaadi tek ekranda)
2. **Ülke sayfası → Yemek sekmesi** — kare ızgara, yeni fotoğraflar
3. **Bavul listesi** — Türkiye, kış (ücretsiz olan, en çok kullanılan araç)
4. **Stil Reçetesi sonucu** — profil + gün gün kombin planı
5. **Şehir sayfası → Duraklar** — İstanbul (ücretsiz örnek)
6. **Moda Pasaportu** — damgalar

**Görüntüler hazır:** `docs/screenshots/` — yedi dosya, tam 1320 × 2868,
gerçek uygulamadan alındı. Ayrıntı ve yükleme sırası o klasördeki
`README.md`'de.

Yeniden çekmek gerekirse: Xcode → Simulator → iPhone 17 Pro Max →
uygulamayı çalıştır → `Cmd+S` (Device → Screenshot). Simülatör zaten
1320 × 2868 üretir.

Paywall ekranının görüntüsünü koyma: Apple satın alma ekranını mağaza
görselinde görmeyi sevmiyor ve zaten abonelik bilgisi ayrı alanda yazılı.

---

## 6 · App Store Connect'te doldurulacak diğer alanlar

- **Kategori:** Birincil `Travel`, ikincil `Lifestyle`
- **Yaş sınırı:** 4+ (şiddet/küfür/kullanıcı içeriği paylaşımı yok)
- **Telif hakkı:** `2026 Eray Ulusoy`
- **Destek URL'si:** `https://atlas-of-style.onrender.com/support` — altı
  dilde SSS ve iletişim adresi. Hesapsız açılıyor. **Deploy sonrası
  çalışır.**
- **Pazarlama URL'si:** zorunlu değil, boş bırakılabilir
- **Gizlilik politikası URL'si:** zorunlu, uygulama içi sayfa yetmiyor.
  `https://atlas-of-style.onrender.com/privacy` — deploy sonrası çalışır.
- **App Privacy cevapları:** aşağıdakiler toplanıyor, hepsi "hesaba bağlı":
  e-posta adresi, kullanıcı adı, kullanıcı içeriği (günlük, favori, damga),
  satın alma geçmişi (RevenueCat). **Konum toplanmıyor** — cihazdan
  çıkmıyor, "Data Not Collected" olarak işaretlenmeli.
  Takip (tracking) yok, reklam yok, analitik yok.
- **Şifreleme:** `ITSAppUsesNonExemptEncryption = false` zaten Info.plist'te,
  ek soru çıkmayacak.
