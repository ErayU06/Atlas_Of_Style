# Durum — Atlas of Style 1.2

Son güncelleme: 2026-12-05 · Dal: `claude/redesign-dark-demo` · Son commit: `1ad638a`
`origin/main` hâlâ `56a3085` — bu oturumda **hiç dokunulmadı.**

---

## 1. Alınan tasarım ve ürün kararları

### Konumlandırma
- Uygulama **ne moda tarihi arşivi ne gezi rehberi.** İkisinin kesişimi:
  **"gideceğin yere nasıl giyinerek gidersin."** Gezi verisi (ay şeridi, yemek,
  durak, görgü) bu sorunun parçası olduğu için var, kendi başına rehber olmak
  için değil.
- Vaat cümlesi: **"Nereye gidiyorsan oraya göre giyin"** (`heroPromise`).
  Eski "Dijital moda müzesi" bir ihtiyaç adlandırmıyordu. Mağaza metni
  `docs/store-listing.md`'de, altı dilde vaat cümlesiyle.
- Cinsiyet ürün tanımına yazılmayacak. `styleGender` alanı zaten var ve bavul
  listesini değiştiriyor; kitle ilgi üzerinden gelir.
- Ana sayfa sırası: kapak → **moda hikâyesi** → mevsim şeridi → dönem → ülkeler.
  Stil önde, gezi geri dönüş kancası.
- Kapaktaki asıl düğme `/packing` ("Ne giymeliyim?"), dönem çizelgesi ikincil.

### İçerik kuralları
- Görgü notlarında ilk üç slot **sabit ve aynı sırada**: ① ne giyilir
  ② nasıl selamlaşılır ③ hesap ve bahşiş. Sonrası yerel âdet. 25 ülkede de
  böyle — bu olmadan bölüm referans değil, rastgele bilgi oluyordu.
- Özel ticari işletme adı yok; fiyat ve çalışma saati yok (hukuki risk).
- Yapılmayacaklar: uçak/otel rezervasyonu, restoran listesi, kullanıcı yorumu,
  sosyal akış, bildirimle dürtme.

### Görsel kuralları (CLAUDE.md'dekine ek)
- **Yüzler net.** Kullanıcının açık tercihi; ters görsel arama yükümlülüğünü
  artırıyor.
- Manken yok. Her figür kurgusal bir insan.
- Ülke kapağı = tam boy, kıyafet özne. Ülke levhası = yakın üç çeyrek, doku
  özne. Şehir görseli = şehir özne, kombin detay.
- Dönem görsellerinde kıyafet dönemine sadık, **fotoğraf modern**: sepya, film
  taklidi, nostaljik parlama promptta açıkça yasaklanıyor.

### Arayüz kararları
- **Yedi basamaklı punto ölçeği:** `10 · 13 · 15 · 17 · 21 · 27 · 34`.
  Tailwind adları (`xs/sm/base/lg/xl/2xl/3xl`) de aynı basamaklara bağlı.
  `base` 16'nın altına inmez (iOS odaklanınca yakınlaştırıyor).
- **Kart bir kapıdır.** Tıklayınca başka yere götürmeyen şey kart olmamalı.
- Sayfa beş eşit başlık yerine **iki bölüm**: "Gitmeden" / "Gidince".
- Aynı sayfadaki farklı içerikler **farklı biçim** alır. Gezi rehberinde:
  görgü = renkli rozetli kart, yemek = tam genişlik fotoğraflı kart,
  duraklar = fotoğraflı numaralı satır.
- Palet değişmedi; yalnızca iki yumuşak vurgu eklendi: `atlas-sage` (yeşil,
  selamlaşma), `atlas-sky` (mavi, hesap). Kil ile aynı doygunlukta.
- **Demo-önce:** görsel denemeler `/demo-*` rotasında kurulur, onaylanınca
  uygulamaya taşınır. Alt menü `/demo` altında gizleniyor.

---

## 2. Tamamlananlar (bu oturum, eskiden yeniye)

| Commit | İş |
| --- | --- |
| `d38e295` | 25 ülke kapağı (`-1.jpg`) yeniden üretildi, mankenler kalktı |
| `158eed8` | 25 ara levha (`-2.jpg`); `-3.jpg` tamamen kaldırıldı (−3,9 MB) |
| `c8caae9` | Eksik 56 imza görseli — 99/99 tamam |
| `72811e7` | 8 dönem görseli + ana sayfa kapağı |
| `349bcb9` | README özellik listesi güncellendi |
| `0ae0cba` | 9 şehirli ülkeye yemek bölümü (54 yemek, 6 dil) |
| `c49106a` | Aynı 9 ülkeye durak bölümü (63 kayıt, 6 dil) |
| `422d438` | CREDITS ve `docs/image-prompts.md` bu turla güncellendi |
| `92e3249` | Arama her şeyi tarıyor, mevsim şeridi, ilk açılış ekranı |
| `eb313b8` | Kapak düğmesi `/packing`'e; bir ülkenin bavulu ücretsiz |
| `9e0ae3e` | Görgü notları dört sabit soruya (40 yeni not), yeni vaat cümlesi |
| `b01ec90` | Yedi basamaklı punto ölçeği + `cn()` hata düzeltmesi |
| `f62aeda` | `/demo-travel` birinci deneme (kâğıt üstü liste) — **beğenilmedi** |
| `1ad638a` | `/demo-travel` ikinci deneme (üç ayrı biçim + görseller) — **onay bekliyor** |

### Sayılar
- 25 ülke, 23 şehir, 99 imza (99 görselli)
- Gezi rehberi: **150 yemek · 175 durak · 133 görgü notu**, 25 ülkenin hepsinde
- Görseller: 50 ülke + 23 şehir + 99 imza + 10 dönem/genel + 8 yemek + 8 durak
  = **198 dosya, 17 MB**
- 38 test geçiyor, `npx tsc --noEmit -p tsconfig.app.json` temiz, üretim
  derlemesi temiz

---

## 3. Kalan işler (öncelik sırasıyla)

1. **`/demo-travel` onayı** → onaylanırsa gerçek `CountryTravelPage`'e taşı,
   metinleri `i18n.ts`'e al ve dört dile daha çevir, demo dosyasını sil.
2. **Kalan 310 gezi görseli** (142 yemek + 168 durak) — bütçe gerekiyor,
   aşağıya bak. Yaymaya karar verilirse 560 yerine **420 piksel** üret
   (uygulama ağırlığı 20 MB yerine ~11 MB artar).
3. **Aynı düzeni ülke sayfasına ve ana sayfaya yay.** Ana sayfada 25 özdeş
   kartlık ızgara duvarı var, sayfanın ~%60'ı.
4. **"Seyahatim"** (kayıtlı seyahat: ülke + tarih). Geri dönüşü sağlayacak tek
   özellik. Backend'e **eklemeli** dokunuş gerekiyor, önce plan sunulacak.
5. **Premium'u kur** — önce model kararı (aşağıda).
6. **Bavul maddelerini normalleştir:** 229 serbest metin, 157'si tek
   kullanımlık ("Sandals", "Sandals / sneakers" ayrı yazılmış). ~40 giysi
   türüne indirgenirse hem ikon üretilebilir hem akıllı özellikler açılır.
7. 4 yeni ülkeye (Yunanistan, Portekiz, Vietnam, Arjantin) şehir ekle.
8. 18 lint hatası — hepsi `main`'den gelen shadcn/eski dosyalarda, bizim
   yazdığımız hiçbir dosyada hata yok.

### Kullanıcının kendi yapması gerekenler
- **Ters görsel arama:** insan içeren **82 görsel** (23 şehir + 25 kapak +
  25 levha + 9 dönem). Bu oturumun ağı yapamıyor, yayın öncesi şart.
- **Xcode:** `NSLocationWhenInUseUsageDescription`. Altı dilde hazır metin
  `docs/ios-location-permission.md`'de. App Store Connect gizlilik
  cevaplarını da kendisi doğrulamalı.

---

## 4. Bekleyen kararlar / sorulacak sorular

1. **`/demo-travel` beğenildi mi?** İkinci deneme onay bekliyor. Beğenilmezse
   hangi bölüm (görgü / yemek / duraklar) değişecek — üçü bağımsız.
2. **Premium modeli.** Kullanıcı aylık abonelik istiyor; benim tavsiyem
   **yıllık + tek seferlik ömür boyu, aylık yok.** Gerekçe: uygulama bir
   seyahat için açılıyor, aylıkta bir ay ücret alınıp iptal ediliyor; ayrıca
   içerik sabitken Apple "sürekli yenilenen değer" sorusunu soruyor ve
   "hiçbir şey değişmiyor" yorumu sıralamayı düşürüyor. Aylık, her ay yeni
   içerik + kayıtlı seyahatler geldikten sonra savunulabilir.
   **Karar verilmedi.**
3. **Bütçe:** kalan 310 görsel için **≈ ₺137 ek** gerekiyor.
4. Premium kapsamı — önerilen beş kalem: tüm ülkelerin bavul listesi,
   çevrimdışı paket, kayıtlı seyahatler, sınırsız günlük + fotoğraf,
   paylaşılabilir pasaport kartı. Ücretsiz kalması önerilenler: bütün stil
   içeriği, 99 imza, görgü notları, yemek ve duraklar, harita, dönemler,
   bir ülkenin bavul listesi.

---

## 5. Maliyet

### Bakiye
| | |
| --- | --- |
| Yüklenen (bu tur) | ₺250 |
| Harcanan | **₺196,83** (81 üretim) |
| **Kalan** | **≈ ₺53** |

> Not: Google Cloud'daki ₺15.203 kredi **Gemini API'ye geçmiyor.** Bakiye ayrı
> ön ödemeli. Bu daha önce yanlış hesaplandı, tekrarlanmasın.

### Gerçek birim maliyet
- **1 üretim çağrısı = ₺2,43** (KDV dahil ölçülmüş: ₺243 / 100 görsel)
- Tek kare görsel = 1 çağrı = **₺2,43**
- **2×2 ızgara = 1 çağrı = 4 görsel = görsel başına ₺0,61**

### Kalan işin maliyeti
| İş | Adet | Izgarayla |
| --- | --- | --- |
| Yemek görselleri | 142 | ₺87 |
| Durak görselleri | 168 | ₺102 |
| **Toplam** | **310** | **₺189** |

Kalan ₺53 ile ₺189'luk iş yapılamaz → **≈ ₺137 ek gerekiyor.**

### Öğrendiğimiz dersler
- **Izgara dörtte bire indiriyor.** Tek karede 2×2 düzen hem stüdyo objesi
  (imza, yemek) hem sahne (durak) için çalışıyor. İmza kalemi ₺136 yerine
  ₺34'e bitti.
- **Parti üretmeden önce tek test yap.** Erken bir partide 18 görsel (%28)
  prompt oturmadığı için çöpe gitti.
- **Her görseli teslim öncesi %400 yakınlaştırıp tara.** Üretim sonrası elle
  temizlenenler: bir kot cebindeki tescilli kırmızı etiket, iki boş yaka
  etiketi, 1950 dönem görselindeki bulanık mağaza yazısı.
- **Yinelenen prompt hataları** `docs/image-prompts.md` sonundaki tabloda:
  desenin harfe kayması, giysiye etiket koyması, eşarbın başa çıkması,
  dönem kıyafetinin sepya çekmesi.
- **Yapay yemek görseli bu kalitede sahte durmuyor.** Önce tavsiye etmemiştim,
  üretip görünce fikir değişti.

---

## 6. Teknik notlar

### Görsel üretimi
- **Uç nokta:** `POST https://generativelanguage.googleapis.com/v1beta/openai/images/generations`
- **Gövde:** `{"model":"gemini-2.5-flash-image","prompt":…,"n":1,"size":"…"}`
- Model adı **öneksiz** — `models/` yazılmaz, yoksa 404.
- Yanıt: `data[0].b64_json`
- **Anahtar depoda değil ve hiçbir dosyada yok.** Oturumun HTTPS vekili
  `Authorization` başlığını kendisi enjekte ediyor; `curl` auth başlığı
  göndermeden çağrılıyor. Anahtar bulut ortamının **ağ gizli bilgisi** olarak
  saklı (ortam ayarlarından / `request_credential` ile eklenir).
- İstenen boyut ne olursa olsun servis 3:4 için **864×1184**, kare için
  **1024×1024** döndürüyor; işlenerek hedefe indiriliyor.

| Tür | Dosya | Hedef | Üst sınır |
| --- | --- | --- | --- |
| Ülke kapağı | `<slug>-1.jpg` | 896×1200 | 200 KB |
| Ülke levhası | `<slug>-2.jpg` | 928×1152 | 200 KB |
| Şehir | `city-<slug>.jpg` | 896×1200 | 200 KB |
| İmza | `sig/<ad>.jpg` | 420×420 | 55 KB |
| Dönem | `eras/era-<yıl>.jpg` | 896×1200 | 200 KB |
| Yemek / durak | `food|place/<ad>.jpg` | 560×560 | 70 KB |

### Kod tuzakları (hepsi bu oturumda yaşandı)
- `npm run check` (`tsc -b`) **eski `baseUrl` uyarısı yüzünden hata veriyor.**
  Kullan: `npx tsc --noEmit -p tsconfig.app.json`.
- **Prettier'i `countries.ts`, `cities.ts`, `SmartImage.tsx` üzerinde
  çalıştırma** — tek tırnak kullanıyorlar, devasa alakasız diff çıkar.
- **tailwind-merge özel punto adlarını bilmiyor.** `text-micro` gibi adlar
  renk sanılıp aynı `cn()` çağrısındaki `text-atlas-muted` tarafından
  siliniyordu. `src/lib/utils.ts` içinde `extendTailwindMerge` ile
  `font-size` grubuna tanıtıldı. Yeni basamak eklenirse oraya da yazılmalı.
- **`position: fixed` sayfa geçiş sarmalayıcısının içinde çökiyor:**
  `animate-screen-swap-in` üzerindeki transform `fixed` için yeni kapsayıcı
  yaratıyor ve kutu sıfır yükseklik alıyor. Tam ekran bir şey gerekiyorsa
  `fixed` değil normal akış + `min-h-screen` kullan.
- **localStorage'da düz dizge tutuluyor, JSON değil:** `aos-lang`,
  `aos-theme`, `aos-onboarded`. `JSON.stringify` ile yazarsan dil değişmez.
- **i18n konuma göre birleşiyor:** temel dosyada `tr`/`en`, kardeş
  `*-i18n-*.ts` dosyalarında `zh/hi/es/ar`; modül yüklenirken **sıraya göre**
  eşleşiyor. İki dosyadaki girdi sırası birebir aynı olmalı.
- **Çeviri yazarken alfabe karışımını tara.** Daha önce Devanagari metnin
  içine Kiril ve Latin harf kaçmıştı. Düzenli ifadeyle kontrol et.
- Dev sunucusu `vite.config.ts` ile `127.0.0.1:3000`'e sabit. Telefondan
  bakmak için: `npm run dev -- --host`, sonra `Network:` adresi.
- Playwright: `/opt/node-tools/node_modules/playwright/index.mjs`.
  `chromium.launch()` seçeneksiz çalışıyor, `playwright install` çalıştırma.

### Mimari hatırlatmalar
- `-3.jpg` artık yok, kullanılmıyor. `-2.jpg` **yük taşıyor**: ülke levhası
  dışında rehber ve Premium kartları da onu okuyor.
- `free-preview.ts` ücretsiz örnekleri tek yerden yönetiyor:
  `FREE_CITY_SLUG`, `FREE_GUIDE_SLUG`, `FREE_PACKING_SLUG` (hepsi Türkiye /
  İstanbul).
- `country-photos.ts` tek küme: 25 ülkenin hepsinde kapak ve levha var.
- `TravelEntry.image` **opsiyonel** — görseli olmayan kayıt metin olarak
  çıkıyor, boş kutu düşmüyor.
- Mobbin MCP **ücretli plan istiyor**, bu hesapta kullanılamıyor.
