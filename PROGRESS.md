# Durum — Atlas of Style 1.2

Son güncelleme: 2026-12-23 · Çalışma dalı: `claude/redesign-dark-demo`

> ## ⚠️ CANLI KAYNAĞI ARTIK `main` (2026-12-23)
>
> `main`, `56a3085`'ten `eb33a75`'e **fast-forward** edildi (99 commit,
> `main`'de ayrışan commit yoktu). **Auto-Deploy kapalı**, deploy'u
> kullanıcı elle yapıyor.
>
> **Kontrol edilecek:** Render servisi en son `claude/redesign-dark-demo`
> dalına bağlıydı. Servisin dal ayarının `main` olduğu buradan
> görülemiyor; Eray Render panelinden doğrulamalı.
>
> Sonuçları:
> - **`claude/redesign-dark-demo` çalışma dalı.** Oraya push serbest, izin
>   istenmez; ne yapıldığı ve canlıya çıkınca ne değişeceği anlatılır.
> - **`main`'e yalnızca Eray açıkça isteyince**, çalışma dalından
>   fast-forward ile push edilir.
> - `.claude/settings.json` çalışma dalına push'u önizin olarak tanımlıyor
>   (`Bash(git push origin claude/redesign-dark-demo)`). `main` ve genel
>   `git push:*` izni **yok**, eklenmeyecek.
> - Render aynı serviste **web arayüzünü de** sunuyor (`dist/public`).
>   Yani `atlas-of-style.onrender.com` deploy edilen daldaki arayüzü
>   gösteriyor — premium duvarı dahil.
> - **App Store'daki iOS sürümü kendi paketini taşıyor**, arayüzü
>   değişmedi; ama artık **yeni sunucuyla** konuşuyor. Sözleşme
>   `api/legacy-contract.test.ts` ile korunuyor.
> - **Yeni özellikler ayrı dalda geliştiriliyor** (`CLAUDE.md` → Dal
>   düzeni). Çalışma dalına doğrudan özellik push'lanmaz; birleştirme kararı
>   kullanıcınındır.
> - Göçler `0005`–`0008` canlıda uygulandı. `0005` (journal_entries) o
>   zamana kadar uygulanmamıştı; günlük özelliği artık canlıda çalışıyor.

> **Dal karışıklığı — bir daha yaşanmasın.** `claude/zealous-gauss-48qkvu`
> eski ve ayrışmış bir dal; bu oturumların commit'leri orada yok.
> Çalışılan dal `claude/redesign-dark-demo`. Oturum ayarı zealous diyorsa yanlış diyor.

> **Commit mesajları tek satır.** Bu oturumda çok paragraflı commit
> gövdeleri ve `--amend` geçmedi; konu satırı geçti. Ayrıntıyı commit
> gövdesine değil buraya yazmak gerekiyor.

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
| `1ad638a` | `/demo-travel` ikinci deneme (üç ayrı biçim + görseller) |
| `a7fc017` | Alt menü yüzen hap · görgü simgeleri · bölümlü ülke ve şehir sayfası · premium hesaptan ayrıldı |
| `cd68284` | `/demo` rotaları silindi · alt menü ipucu · ters arama listesi |
| `6f5ab36` | Gerçek abonelik: RevenueCat + StoreKit, webhook, göç `0006` |
| `0590622` | Paywall yeniden: plan kartı + iki kısa liste |
| `004eb16` | Kayıt e-posta ile; e-posta **veya** kullanıcı adıyla giriş, göç `0007` |
| `103b1f9` | Şifremi unuttum: Resend, yeni tablo, göç `0008` |
| (bu tur) | Style Prescription — Stilini Bul + Ne Giymeliyim birleşti |

### Sayılar
- 25 ülke, 23 şehir, 99 imza (99 görselli)
- Gezi rehberi: **150 yemek · 175 durak · 133 görgü notu**, 25 ülkenin hepsinde
- Görseller: 50 ülke + 23 şehir + 99 imza + 10 dönem/genel + 8 yemek + 8 durak
  = **198 dosya, 17 MB**
- 38 test geçiyor, `npx tsc --noEmit -p tsconfig.app.json` temiz, üretim
  derlemesi temiz

---

## 2b. İkinci oturumda yapılanlar (ayrıntı)

- **Alt menü** (`BottomNav.tsx`): tam genişlik şerit yerine kenarlardan
  boşluklu, iki ucu yuvarlak, buzlu cam **yüzen hap**. Etiketler kalktı,
  adlar `aria-label` olarak duruyor. Aktif sekme arkasında dolu hap.
  Beş yuva aynı: ev · kum saati · pusula · kalp · kişi. (Profil altta
  kalsın denildi, üst köşeye taşınmadı.)
- **Simgeler**: `src/data/travel-icons.ts` 26 adlık sözlük,
  `src/components/TravelIcon.tsx` çizimler. Çubuklar ve ayakkabı lucide'de
  yok, elle çizildi (24×24, lucide ölçüsü). 113 görgü notunun 50'sine
  (ilk üçü sabit olduğu için gerisi) konusuna göre simge yazıldı.
  Eşleşmeyen kayıt yıldız değil nötr nokta alıyor.
- **Bölümlü sayfa**: `SectionSwitcher.tsx` — yapışkan, yatay kaydırılan
  çip şeridi. Ülke sayfası artık tek sayfa ama tek bölüm açık:
  Hikâye · İmzalar · Ne zaman · Görgü · Yemek · Duraklar · Şehirler.
  Şehir sayfası: Hikâye · Gezi · Yemek · Duraklar. Seçim `?b=…` ile adres
  satırında; rota değişmediği için kapak yeniden yüklenmiyor.
  `CountryTravelPage`, `CountryTabs` ve `DemoTravel` silindi;
  `/country/:slug/travel` → `/country/:slug?b=when` yönlendirmesi kaldı
  (yayındaki sürüm ve arama sonuçları o adresi biliyor).
- **Yemek bölümü** iki sütunlu kare ızgara oldu, dokununca kare iki sütunu
  kaplayıp metnini tam gösteriyor. Kare biçim aynı zamanda 3×3 üretimi
  mümkün kılıyor (aşağıya bak).
- **Premium (kapı)**: `usePremium()` kancası.
  `PremiumGate` artık oturuma değil üyeliğe bakıyor ve `/premium`'a
  götürüyor. Kapalı: bavul listesi (Türkiye hariç), stil testi, şehir
  sayfaları (İstanbul hariç), şehir rehberleri, günlük. Açık: 25 ülkenin
  stil hikâyesi, 99 imza, görgü, yemek, duraklar, dönemler, harita.
  `/premium` satış sayfasına döndü. Profilde üyelik satırı var.

## 2c. Premium — kod bitti, kurulum bekliyor

**Karar:** aylık otomatik yenilenen abonelik, **6 $/ay** (Apple'da o fiyat
noktası yoksa 5,99 $), **ücretsiz deneme yok**, **RevenueCat** üzerinden.

| Dosya | İş |
| --- | --- |
| `src/lib/billing.ts` | RevenueCat sarmalayıcı. Eklenti yalnızca gerçek cihazda, dinamik yükleniyor; tarayıcıda her çağrı "satın alma yok" dönüyor. |
| `src/hooks/usePremium.ts` | Üç kaynağı birleştiriyor: cihaz yetkisi, hesap aynası, yerel önbellek. En ileri tarih kazanıyor. |
| `src/pages/Premium.tsx` | Paywall: fiyat mağazadan, abone ol, **geri yükle**, yenileme açıklaması, EULA + gizlilik — hepsi tek ekranda (Apple 3.1.1). |
| `api/premiumRouter.ts` | `premium.status`, `premium.sync` |
| `api/revenuecatWebhook.ts` | `POST /api/revenuecat/webhook` — iptal, iade, yenileme |
| `api/queries/premium.ts` | `extendPremium` (yalnızca ileri), `writePremium` (yetkili) |
| `db/migrations/0006_*` | `users`'a dört nullable sütun — **yalnızca ekleme** |

**Güvenlik kararı:** `premium.sync` istemciden geliyor ve istemciye
güvenilmiyor — `extendPremium` yalnızca sunucudakinden **ileri** bir tarihi
kabul ediyor. Uydurma bir istek erişimi uzatmaktan başka bir şey yapamaz;
kısaltamaz, yoktan var edemez. Erişimi geri alabilen tek yer doğrulanmış
webhook (iade, iptal).

**Çalışması için gereken üç şey — adımlar `docs/premium-setup.md`'de:**
1. App Store Connect: sözleşme/banka/vergi, abonelik grubu, ürün
   `com.atlasofstyle.app.premium.monthly`
2. RevenueCat: proje, ürün, **`premium` adlı yetki** (kod bu adı arıyor),
   offering, webhook
3. İki ortam değişkeni: `VITE_REVENUECAT_IOS_KEY` (derleme),
   `REVENUECAT_WEBHOOK_SECRET` (Render, gizli)

**Göç canlıya uygulanmadı.** Snapshot + `npm run db:migrate` kullanıcıya
ait. **`db:push` kullanılmayacak** — sütun düşürebiliyor. Geri alma sütun
düşürmek değil, sunucu kodunu geri almak.

Anahtarlar tanımsızken uygulama normal çalışıyor: satın alma kapalı,
paywall "yalnızca iPhone uygulamasından alınabiliyor" diyor, duvarlar
yerinde duruyor.

## 2d. Kayıt/giriş ve Style Prescription

### Kayıt/giriş
- Kayıt: kullanıcı adı + **e-posta** + şifre. Şifre kuralı 6 → **8 karakter,
  harf ve rakam karışık** — **yalnızca kayıt ve sıfırlamada**, girişte asla
  (eski kısa şifreler kilitlenmesin).
- Giriş: tek alan, "e-posta veya kullanıcı adı". İçinde `@` varsa e-postadan.
- **`unionId` dokunulmadı.** Oturum jetonunun içinde o var; değiştirmek
  App Store'daki herkesin oturumunu kapatırdı.
- **`signup` şemasında e-posta hâlâ isteğe bağlı**, zorunluluk yeni
  istemcide. Zorunlu yapmak yayındaki sürümün kaydını kırardı. `login` eski
  `username` alanını da kabul etmeye devam ediyor.
- ⚠️ **`signup` şifre alt sınırı 6 kalmalı.** Bir ara 8'e çıkarılmıştı ve bu
  App Store'daki sürümü bozuyordu: o ekran kullanıcıya "en az 6 karakter"
  diyor ve girdiyi hiç kısıtlamadan yolluyor. Sıkı kural (8 + harf/rakam)
  yalnızca yeni istemcide ve `resetPassword`'da. Eski sürüm mağazadan
  kalkınca sunucu da sıkılaştırılabilir.
- **Uyumluluk testi:** `api/legacy-contract.test.ts` yayındaki sürümün
  gönderdiği gövdeleri doğruluyor. Bir API şemasına dokunan herkes bu
  dosyayı da çalıştırmalı; düşerse canlı uygulama bozulmuş demektir.
  (`vitest.config.ts`'e `@db` alias'ı bunun için eklendi.)
- E-postası olmayan hesaplar profilde atlanabilir bir kart görüyor
  (`aos-email-later`, 7 gün).
- Şifremi unuttum: `/reset`, tarayıcıda. Jeton saklanmıyor, SHA-256 özeti
  saklanıyor. Sıfırlama sonunda `tokenVersion` artıyor → tüm oturumlar kapanıyor.
  Cevap her durumda aynı ("kayıtlıysa gönderdik") — hesap varlığı sızmasın.
- Hesap silme zaten vardı; uyarısına **"abonelik iptal olmaz"** notu eklendi.

### Style Prescription (`/style`)
- "Stilini Bul" (`/quiz`) ve "Ne Giymeliyim" tek özellikte birleşti.
  `/quiz` → `/style` yönleniyor, `Quiz.tsx` silindi. `/packing` duruyor ama
  artık reçetenin çıktısı.
- **Kural tabanlı, ücretli API yok, çevrimdışı çalışıyor.** Motor
  `src/lib/prescription.ts`; bilgi tabanı `src/data/style-prescription.ts`
  (8 renk sezonu paleti, 4 kesim, 3 ortam, 25 ülke palet ailesi).
- Girdi kaynakları: `seasonForMonth` · `packingData` · `genderedSeasonalExtras`
  · `country-signatures` · `countryTravel.etiquette[0]` (sabit giyim kuralı).
- Renk sezonu **sorulmuyor, hesaplanıyor**: damar rengi (alt ton) + kontrast.
- Hassas sorular atlanabilir; atlanan soru reçeteyi bozmuyor, daraltıyor.
- **Sonuç cihazda, sunucuya gitmiyor.** Alt ton ve kesim kişisel veri;
  "cihazdaki veri cihazdan çıkmaz" duruşu bir test için bozulmadı.
- Kilit: Premium olmayan testi hiç başlatmıyor, sabit bir **örnek reçete**
  görüyor (Japonya · Ekim · gündelik). Test çözdürüp sonunda duvar
  göstermemek için.
- 7 test `src/lib/prescription.test.ts`'te.

### Bavul maddeleri sınıflandırıldı
- `src/data/garments.ts`: 844 bavul maddesinin tamamı giysi türüne düşüyor
  (üst, alt, elbise, dış, içlik, ayakkabı, baş, aksesuar, mayo, bakım,
  tavsiye). Metinler **değişmedi** — listeler, altı dil ve editoryal ses
  olduğu gibi duruyor; yanlarına tür hesaplanıyor.
- İngilizce etiket üzerinden çalışıyor: altı dilde ayrı kural, aynı kuralın
  altı kopyasını bakımda tutmak olurdu.
- Bileşik madde iki tür döndürüyor ("Tees and shorts" → üst + alt).
- `advice` türü: "Light layers", "Smart basics" gibi girdiler giysi değil
  tavsiye; kombin yuvasına konamaz.
- Test, **yeni bir ifade sözlüğe girerse düşüyor** — kural eklenmeden
  fark edilmeden geçmiyor.
- Günlük kombin planının ön şartı buydu; artık hazır.

## 2e. Yedinci tur (2026-12-07)

### Birleştirildi
- `claude/daily-outfit` → `claude/redesign-dark-demo` (`a26cbd6`).
  Günlük kombin planı artık ana dalda; deploy kullanıcıda.

### Yayını engelleyen RevenueCat sorunu çözüldü (`06f9022`)
- `npx cap sync ios` "`@revenuecat/purchases-capacitor` does not have a
  Package.swift" diyordu. Sebep: **11.2.3 yalnızca `.podspec` taşıyor.**
  Capacitor 8 artık SPM kullanıyor, eklenti CocoaPods'a göre paketlenmişse
  Xcode onu bağlayamıyor.
- `13.8.0`'dan itibaren `Package.swift` var. **15.1.0**'a çıkıldı:
  `@capacitor/core >= 8.0.0` eşlik şartı ve `platforms: [.iOS(.v15)]`
  Capacitor 8'in dayattığı 15.0 asgarisiyle birebir uyuyor.
- Kullandığımız yedi metodun (configure, logIn, logOut, getOfferings,
  purchasePackage, restorePurchases, getCustomerInfo) imzası değişmedi;
  `premium` entitlement kimliği aynı. `tsc` temiz.
- **Kullanıcının çalıştıracağı komutlar** (Mac'te, proje kökünde):
  `git pull` → `npm install` → `npx cap sync ios` → Xcode'da
  Package Dependencies altında RevenueCat görünmeli.

### Bekleyen iki dal (birleştirme kararı kullanıcıda)
- **`claude/packing-six`** — altı ülkenin bavul listesi: Yunanistan,
  Portekiz, Vietnam, Arjantin, İskoçya, İrlanda. 4 mevsim × 6 dil, baştan
  aşağı kombin kurulabilecek şekilde (her mevsimde üst + alt var).
  - `/packing/greece` daha önce **boş** render ediyordu; ekran görüntüsüyle
    doğrulandı, artık dolu.
  - **Arjantin `southern` kümesine eklendi.** Güney yarımkürede mevsim ters
    çevriliyor; Arjantin kümede yokken Ocak ayında kış bavulu öneriliyordu.
  - `src/data/packing.test.ts` eklendi: 76 ülkenin hepsinde 4 mevsim,
    altı dilde eşit uzunluk, her mevsimde üst+alt şartı.
  - Etkisi: web ve uygulama, yalnızca veri — API ve şema değişmedi.
- **`claude/password-fields`** — şifre alanları:
  - `src/components/PasswordField.tsx`: göster/gizle göz ikonu, RTL için
    mantıksal `start-*/end-*` boşluk, `aria-pressed` + `aria-label`.
  - Kayıt ve şifre sıfırlama ekranlarına **"Şifreyi tekrar gir"** alanı;
    eşleşmezse `errPasswordMismatch` hatası. 4 yeni anahtar × 6 dil.
  - **iPhone otomatik doldurma korundu** — üç kural dosyanın başında
    yazılı: `autoComplete` sabit kalır, yalnızca `type` değişir; `name`
    her zaman verilir; göz düğmesi `tabIndex={-1}`.
  - Playwright ile doğrulandı: `username|text|username ·
    email|email|email · password|password|new-password ·
    password-confirm|password|new-password`.
  - Etkisi: web ve uygulama, yalnızca arayüz — sunucu şeması değişmedi.

### Kullanıcıdan gelen doğrulama
- Xcode'dan telefona kurulum, giriş, yeni hesap açma ve **Gmail ile şifre
  sıfırlama uçtan uca çalıştı.** Resend + `password_resets` göçü canlıda
  doğrulanmış sayılır.

### `ios/` klasörü git'e alınsın mı? — Evet, alınmalı
- Şu an `.gitignore`'da; `Info.plist`'teki konum izni metni ve Xcode
  imzalama ayarları yalnızca kullanıcının Mac'inde duruyor. Mac değişirse
  ya da klasör silinirse `npx cap add ios` sıfırdan üretir ve **o metinler
  geri gelmez.**
- Alınacaklar: `ios/App/App/Info.plist`, `ios/App/App.xcodeproj`,
  `ios/App/App.xcworkspace`, `ios/App/App/Assets.xcassets`.
- **Alınmayacaklar** (`ios/.gitignore`'a yazılacak): `ios/App/Pods/`,
  `ios/App/Podfile.lock` (SPM'e geçildiği için zaten gereksiz),
  `ios/App/App/public/` (her `cap sync`'te `dist`'ten yeniden üretiliyor,
  yoksa her commit'te yüzlerce dosyalık gürültü), `ios/DerivedData/`,
  `*.xcuserstate`, `xcuserdata/`.
- Sertifika ve özel anahtar **girmez** — imzalama ayarı (`DEVELOPMENT_TEAM`,
  bundle id) `project.pbxproj` içinde durur, anahtarın kendisi Keychain'de.
- Yapılması gereken kullanıcı tarafında: klasör Mac'te olduğu için
  `.gitignore` satırı kaldırılıp `git add ios/` yine orada çalıştırılmalı.

## 2f. Sekizinci tur (2026-12-08) — görsel üretimi yeniden açıldı

### Anahtar sorunu çözüldü: uç nokta meselesiymiş
İki gündür 401/403 alınıyordu. Sebep bakiye ya da anahtar değil, **başlık
biçimi**:

| Uç nokta | `Authorization: Bearer <anahtar>` ile |
| --- | --- |
| `/v1beta/openai/models` | 200 ✅ |
| `/v1beta/openai/chat/completions` | 400 — kimlik geçti, "görsel üretmez" dedi ✅ |
| `/v1beta/openai/images/generations` | **200 — üretim burada çalışıyor** ✅ |
| `/v1beta/models/...:generateContent` | 401 `API_KEY_SERVICE_BLOCKED` ❌ |

**Yerel Gemini uç noktası Bearer kabul etmiyor** (`x-goog-api-key` ya da
`?key=` istiyor); OpenAI uyumlu katman kabul ediyor. Ortamın gizli bilgisi
`Authorization` başlığıyla enjekte ettiği için yalnızca OpenAI uyumlu uç
nokta kullanılabilir. **Bundan sonra hep `/v1beta/openai/images/generations`.**
`models.list` 200 verirken üretim 401 veriyorsa teşhis budur, anahtarı
yenilemeye kalkma.

### Görsel stili değişti: beyaz stüdyo → lokanta masası
Kullanıcının isteği: "arkada beyazlık olmasındansa o ülkeyi çağrıştıran
küçük renkler ya da bir restorandaymış gibi bir hava." Her ızgaraya **tek
bir bölgesel ortam** veriliyor (Britanya: ceviz masa + yeşil runner;
İber: mavi-beyaz çini; İskandinav: kül ahşap + lacivert keten; Latin
Amerika: turkuaz-oker boyalı ahşap...), yemek sığ alan derinliğiyle öne
çıkıyor, arkası okunmaz renk bulanıklığına düşüyor.

**Zorunlu VARIATION maddesi.** İlk denemede model aynı sahneyi dokuz kez
tekrarladı — aynı sürahi hep sağ üstte, aynı çatal her karede. Ülke
sayfasında altı kart yan yana geldiği için klonlanmış görünüyordu. Prompta
şu eklendi ve sorun bitti:

> VARIATION: although all nine panels share the same setting, lighting and
> colour world, they are nine separate photographs, not one scene repeated
> nine times. The camera angle changes from panel to panel... no prop
> appears in the same position in two panels, most panels show nothing but
> the dish and the surface, cutlery appears in at most two of the nine
> panels, and any jug, glass, cloth or board appears in at most one panel.

### Yeni yinelenen hatalar (docs/image-prompts.md tablosuna ek)
| Belirti | Çözüm |
| --- | --- |
| **Dökme/kaldırma hareketinde el giriyor** | 4 karede çıktı (raclette ×2, chai, choripán, akçaağaç şurubu). CRITICAL maddesi yetmiyor; **kadrajı kırp**: hareket hep köşeden geliyor, üstten 50-65 piksel kesmek eli alıyor, dökülen sıvıyı bırakıyor. |
| **Seramik deseni harfe benziyor** | Fas tacını arabesk kapakla geldi. Madde eklendi: "no painted, glazed, incised or embossed ornament... never a pattern of curving strokes that could be mistaken for script or for written characters of any writing system." Sonraki partilerde tekrarlamadı. |
| **Yanlış kültürün sofra takımı** | Meksika mole'sinin yanına Çin yemek çubuğu koydu. Kırpıldı. Izgarada farklı kıtalar karışmasın. |

### Yemek görselleri: 150 / 150 — **bitti**
| Parti | Izgara | Görsel | Maliyet |
| --- | --- | --- | --- |
| Beyaz fon (ilk) | 1 | 9 | ₺2,43 |
| A (yeniden üretildi) | 5+5 | 45 | ₺24,30 |
| B | 5 | 45 | ₺12,15 |
| C | 5 | 43 | ₺12,15 |
| teşhis + Akdeniz testi | 3 | — | ₺7,29 |
| **Toplam** | **24 çağrı** | **142 yeni** | **₺58,32** |

İlk 9 görsel (İtalya+Yunanistan) **beyaz fonlu** kaldı, diğerlerinden farklı
duruyor. Bütçe açılırsa tek çağrıyla yeni stilde yeniden üretilebilir.

### Görsel kuralı değişti (2026-12-08)
Eski "hiç insan yok, hiç tabela yok" kuralı gezi sahnelerini cansızlaştırdı.
Kullanıcı gevşetti; tam metin `CLAUDE.md` → Görseller.

| | |
| --- | --- |
| **Serbest** | uzakta, küçük, **yüzü seçilemeyen** insanlar ve kalabalıklar; okunamayacak kadar uzak/bulanık tabelalar |
| **Yasak** | logo ve marka adı, yakın plan veya tanınabilir yüz, **okunabilir** yazı, telif korumalı yapı (Sydney Opera Binası, Kurtarıcı İsa) |

Ölçü basit: **okunabiliyorsa yasak, tanınabiliyorsa yasak.** Moda
görsellerinde (imza, dönem, kapak) kural değişmedi — orada yüz net.

### Görseller 420 piksele indirildi (2026-12-08)
602 gezi görseli (yemek + durak + şehir) 560'tan **420 piksele** düştü:
30,5 MB → 19,8 MB, klasörün tamamı 48 MB → **37 MB**.

**Dokunulmayanlar ve sebebi:** kök kapak/levha görselleri (896×1200) tam
genişlikte hero olarak çıkıyor, küçültülürse görünür bozulur. `sig/` zaten
420. `eras/` 1,4 MB, kazanç yok.

**Kalite kontrolü:** en zorlu kullanım, yemek kartının dokununca
**tam genişliğe** açılması (716×448 @2x). 560 ve 420 kaynaklar o boyutta
yan yana karşılaştırıldı — fark telefon ölçeğinde ayırt edilmiyor.
Playwright ile `/country/italy?b=food` açılıp kart genişletildi, keskin.

Daha da küçültmek isteyen olursa: şehir kareleri ekranda 72 pt (144 px @2x),
300 piksel bile fazla. Ama 420'de tutmak tek tip olması açısından iyi.

### Ters görsel arama listesi daraltıldı
`docs/reverse-image-check.md` artık **risk sırasına göre üç grup**:

| Grup | Adet | Ne |
| --- | --- | --- |
| **A — yüksek** | 82 | Moda görselleri: ülke kapağı/levha, şehir kapağı, dönem. Figür merkezde, **yüz net.** Lens'in anlamlı sonuç verebileceği tek grup. |
| **B — orta** | 7 | Gezi sahneleri; figür belirgin ama yüz çevrik ya da çözünmüyor (milonga, bira bahçesi, pintxo barı, kayıkçı, Bukchon, Pelourinho, Chefchaouen). |
| **C — düşük** | 16 | Uzak kalabalık; Lens kişi eşleştiremez, yayını engellemez. |

Liste **601 yeni görselin tamamı kontak sayfası hâlinde taranarak** çıkarıldı.
Girmeyenler sebebiyle yazılı: yemek karelerinde insan/el yasak, şehir
programının 184 gezi karesinde **yüzü çözünen tek kare yok**, `sig/` giysi.

### Şehir programı da bitti: 276/276 (2026-12-08)

31 ızgara + 2 düzeltme ızgarası. Görseller `public/images/city/`, ad kalıbı
`<şehir>-<do|fo|pl>-<ingilizce-adın-ilk-dört-kelimesi>`.

**Izgara başına 9 kare, hepsi aynı ızgarada yemek + yer karışık.** Ülke
duraklarındaki otomatik prompt aynen kullanıldı; tek fark, satırların bir
kısmının yemek olması.

**31 ızgaranın 17 karesi düzeltildi (%6).** Baskın kusur **el**: ilk sekiz
ızgarada balık ekmek, menemen, çömlekçi, gözleme, pizza, Kore mangalı hep
elle geldi. Promptun en başına şu konunca bitti:

> NO HANDS. There is no hand, no finger, no arm and no person holding,
> touching, lifting, carrying, pointing at, cooking, serving or eating
> anything in any panel. Food sits on its plate by itself. A craft or a
> workshop is photographed empty, with the tools and the work laid out and
> nobody there.

Diğer düzeltilenler ve sebepleri:

| Kare | Sebep |
| --- | --- |
| New York metrosu, São Paulo lokantaları | panel içinde kolaj |
| Miami domino parkı, Calle Ocho, São Paulo hali, Toronto metrosu | ön planda seçilen yüz |
| Pekin operası | yakın plan portre — boş sahne + askıdaki kostümle değiştirildi |
| Mumbai bhel puri | **gazete külahı**: üzerindeki yazı okunuyordu |
| Rio merdivenleri | Selarón'un eseri — üçüncü taraf sanat eseri. Yerine düz renk bloklu, tanınmayan bir merdiven |
| Tokyo Senso-ji | ön plandaki yüzler; neredeyse boş kadrajla değiştirildi |
| Paris kruvasanı | fincandaki **logo** — kırpılarak çözüldü, yeniden üretilmedi |

**Şüpheli çıkıp temiz bulunanlar:** Liwan'ın dükkân tabelaları ve Melbourne
tramvayının hat göstergesi %400'de okunaksız leke; bırakıldı.

**Doğrulandı:** Sydney kadrajında Opera Binası yok, Rio kadrajında Kurtarıcı
İsa yok — ikisi de prompt yasağıyla engellendi, çıktılarda kontrol edildi.
Playwright ile `/city/istanbul?b=food` açılıp görsellerin gerçekten
yüklendiği görüldü (72 piksel küçük resim, kayıt başına bir tane).

### Kesme kodunda tuzak
`batchG` çiftleri dört alanlı (`[şehir, bölüm, ad, kimlik]`), `fixG`
çiftleri üç alanlı. İlk kesmede üç alanlı okuyunca 276 dosya **adıyla**
yazıldı (boşluklu, büyük harfli). Çiftin uzunluğuna bakan koda çevrildi.
Kimliği dizinin **sonundan** al.

### Uygulama paketi büyüdü
`public/images` artık **48 MB** (601 gezi görseli + kapaklar + imzalar).
Gerekirse 560 yerine 420 piksele düşürmek paketi ~yarıya indirir; şimdilik
dokunulmadı.

### Ülke gezi görselleri BİTTİ: yemek 150/150, durak 175/175

| Parti | Izgara | Kare |
| --- | --- | --- |
| D (ilk durak denemesi, insansız) | 3 | 27 |
| E (otomatik prompt, uzak insanlı) | 16 | 141 |
| f1 + f2 (düzeltme) | 2 | 13 |
| f3 (ilk 9 yemek yeni stilde yeniden) | 1 | 9 |

**Durak promptu otomatik kuruluyor.** Her hücre satırı = `yer adı — veri
dosyasındaki İngilizce desc`. Prompta "bu kelimeleri resme yazma, tarif
ettiği yeri fotoğrafla" maddesi konuyor. 141 sahneyi elle yazmaya gerek
kalmadı; kod `scratchpad/batchE` altında.

**16 ızgaranın 13 karesi düzeltme gerektirdi (%9).** Üç yeni tuzak:

| Belirti | Çözüm |
| --- | --- |
| **Panel içinde kolaj** — bir hücreye 4'lü ızgara çiziyor (Lagos, Oaxaca, Racastan, ABD parkları, road trip) | "EACH PANEL IS ONE SINGLE PHOTOGRAPH. A panel is never a collage, never a grid of smaller pictures, never split into parts." |
| **Kalabalık sahnede yüzler öne geliyor** (Calabar, Rio karnavalı, Chengdu çayhanesi, Harris dokumacısı) | Kalabalığı **tepeden ve uzaktan** iste: "seen from directly overhead and far away so no face is visible"; ya da sahneyi **boş** iste (çayhane kimsesiz). |
| **Grafiti ve tabela** (Berlin rıhtımı, Melbourne ara sokağı) | Grafiti kadrajdan kırpılabiliyor; tabela kırpılamıyorsa yeniden üret. |

Ayrıca `nigeria` Osun-Osogbo korusu **oyma figürlerle** geldi — `CLAUDE.md`
"yerli oyma ve totem" yasağı. Prompta "no carved wooden figures, totems or
indigenous sculpture" eklendi, ikinci denemede temiz orman geldi.

**Kalan şüphe (kullanıcıya bildirildi):** Meksika Antropoloji Müzesi
karesinde Kolomb öncesi taş figürler var. Müze objesi, ama "yerli oyma"
maddesine temas ediyor; silinmedi, karar kullanıcıda.

### Önceki durum: durak görselleri başladı: 27 / 195
D partisi (3 ızgara): Türkiye 7, Yunanistan 2, İtalya 7, Fransa 7, İspanya 4.
Durak promptu yemekten farklı: ortak "ortam" yok, ortak **fotoğraf dili** var
(doğal gün ışığı, sakin, **tamamen insansız**). Ek yasaklar: tabela, plaka,
tekne adı, duvar yazısı, duvar resmi, modern reklam.

**Kalan 141 durak ≈ 16 ızgara ≈ ₺39 + deneme payı.**

### ios/ hazırlığı
`ios/` aslında `.gitignore`'da değildi, sadece hiç commit'lenmemişti.
`ios/.gitignore` yazıldı (gizli dosyalar, `cap sync` ürünleri, Pods,
DerivedData, kişisel Xcode durumu dışarıda). Kullanıcı kendi Mac'inde
`git add ios/` yapacak.

### Birleştirilenler
`claude/packing-six` ve `claude/password-fields` ana dala birleşti.
Kullanıcı Xcode'dan telefona kurdu; giriş, kayıt ve Gmail ile şifre
sıfırlama uçtan uca çalıştı.

## 2g. Yayın öncesi tam tarama (2026-12-09)

`ios/` klasörü kullanıcı tarafından depoya alındı (`84dce84`): 24 dosya,
sertifika/anahtar yok, `public/` ve `Pods/` sızmamış.

### Temiz çıkanlar
| Alan | Sonuç |
| --- | --- |
| `tsc`, 80 test, `npm run build` | geçiyor |
| 25 rota taraması (Playwright) | konsol hatası 0, 4xx 0, kırık görsel 0 |
| i18n | **367 anahtarın hepsi altı dilde tam** |
| İçerik verisi (ülke, şehir, gezi, imza, şehir programı) | çalışma anında taranınca **eksik dilli tek metin yok** |
| Görsel bağlantıları | 325 + 276 referansın hepsinin dosyası var, kullanılmayan dosya yok |
| 25 ülke | kapak, levha, gezi, imza, bavul — hepsi tam |
| 23 şehir | kapak + program tam |
| Bavul | 25 ülke × 4 mevsim × 6 dil, eksik yok |
| Gizlilik politikası | 41 anahtarın hepsi ekranda bağlı; RevenueCat, Apple, Resend, Frankfurt sunucuları ve konum somut yazılı |
| Paywall | fiyat, süre, yenileme notu, Apple standart EULA, gizlilik bağlantısı, "geri yükle" — hepsi var |
| Hesap silme | Profil'de, onay penceresiyle; aboneliğin ayrıca iptal edilmesi gerektiği de yazıyor |
| Hesapsız satın alma | `canBuy` kimlik kontrolü yapmıyor — Apple'ın istediği gibi |
| `/demo` rotaları | yayın sürümünde yok |

### Düzeltilen üç şey
1. **Bavul sayfası şehir seçilmeden boştu** (`1fe2230`). Şehri olan
   ülkelerde — Türkiye dahil — liste ancak bir şehre dokununca çıkıyordu.
   `/packing` varsayılan olarak Türkiye'yi açtığı için uygulamanın ücretsiz
   ana aracı boş ekranla karşılıyordu. Ülke listesi zaten hesaplanıyordu,
   yalnızca gösterilmiyordu; koşul kaldırıldı.
2. **Asgari iOS sürümü Xcode'un önerisine bırakılmıştı** (`706f226`).
   `IPHONEOS_DEPLOYMENT_TARGET = $(RECOMMENDED_IPHONEOS_DEPLOYMENT_TARGET)`
   App hedefinde **proje seviyesindeki 15.0'ı eziyordu**; Xcode 16'da bu
   iOS 18 demek, yani iOS 15-17'deki herkes uygulamayı kuramazdı. İki
   yapılandırmada da 15.0'a sabitlendi (Capacitor 8'in asgarisi).
3. **Konum izni metni tek dildeydi** (`a2b743c`) — aşağıda.

### Konum izni artık altı dilde
- `Info.plist` → İngilizce (temel dil `en` olduğu için yedek metin bu).
- `{en,tr,zh-Hans,hi,es,ar}.lproj/InfoPlist.strings`, UTF-16LE + BOM.
- `project.pbxproj`: altı `PBXFileReference`, bir `PBXVariantGroup`, bir
  `PBXBuildFile`, Resources aşamasına ve App grubuna ekleme,
  `knownRegions` genişletildi.
- Doğrulandı: tüm kimlik referansları çözülüyor, parantezler dengeli,
  altı dosya diskte, `Info.plist` geçerli XML.
- Geri alma tek komut: `git checkout ios/App/App.xcodeproj/project.pbxproj`

### npm audit: 34 → 30
`npm audit fix` çalışmıyor (`Cannot read properties of null (edgesOut)`),
`--force` zaten yasak. Tek tek, semver içinde kalarak yükseltildi:
`zod 4.3→4.6.7`, `@capacitor/android 8.5→8.6.3`, `hono 4.8→4.13.24`,
`@hono/node-server 1.x→1.19.19`. Her birinden sonra tsc + 80 test + build +
14 sayfalık tarama tekrar koştu.

**`react-router` geri alındı:** `npm install react-router@latest` 7.6 → **8.5**
yapıyordu, ana sürüm sıçraması. Gönderim gününde göze alınmaz; `^7.18.7`de
tutuldu.

**Kalan 30 açığın 29'u geliştirme bağımlılığında** (vite, vitest, eslint,
drizzle-kit, sharp, xcode, trapeze) — uygulama paketine girmiyorlar.
Uygulamaya/sunucuya giren tek kalan: `@hono/node-server` (orta), düzeltmesi
ana sürüm gerektiriyor, sunucu tarafı.

### Gönderim paketi hazır
`docs/app-store-submission.md`: inceleme hesabı önerisi, İngilizce App
Review notu (olduğu gibi yapıştırılacak), TR+EN uygulama adı/alt
başlık/anahtar kelime/açıklama, abonelik ürün alanları, ekran görüntüsü
boyutları ve çekilecek altı ekran, App Privacy cevapları.

**iPhone-only** (`TARGETED_DEVICE_FAMILY = 1`) → iPad ekran görüntüsü
istenmiyor. Tek zorunlu boyut **6.9" / 1320 × 2868**.

### Gönderim öncesi son üç iş (2026-12-09)

**Sürüm 1.1 (build 4) → 1.2 (build 5).** App Store'da yayında olan sürümün
numarası hiçbir yerde kayıtlı değildi; 1.2 varsayıldı. Kullanıcı
App Store Connect → My Apps → Atlas of Style → sol sütun "iOS App"
altındaki en üstteki sürümden doğrulayacak. Yayındaki 1.2 ya da daha
yüksekse daha da artırılmalı.

**Destek sayfası eklendi** — `/support`, Apple'ın zorunlu tuttuğu
Support URL buraya bakıyor. Hesapsız ve abonesiz açılıyor, altı dilde,
16 yeni i18n anahtarı. SSS: abonelik iptali, satın alma geri yükleme,
hesap silme, şifre sıfırlama. İletişim: `hesap@erayulusoy.com`.
Profil ekranından da bağlantı var.

> **Tutarsızlık — kullanıcıya bildirildi:** gizlilik politikası iletişim
> adresi olarak `wiplear.ulusoy@gmail.com` yazıyor
> (`src/pages/PrivacyPolicy.tsx`), destek sayfası `hesap@erayulusoy.com`.
> İkisi de gerçek posta kutusu olmalı; tek adrese indirmek daha temiz.
> Karar kullanıcıya ait, politika metni olduğu gibi bırakıldı.

**Ekran görüntüleri üretildi** — `docs/screenshots/`, yedi dosya, tam
**1320 × 2868**. Gerçek uygulamadan Playwright ile alındı (440 × 956 × 3),
uydurma veri yok. Ayrıntı o klasördeki `README.md`'de.

### ⚠ Bulgu: gün gün kombin planı kendini tekrar ediyor
Ekran görüntüsü alırken çıktı. **Her bavul listesi tam 5 madde**, yani çoğu
mevsimde bir üst, bir alt, bir ayakkabı var. Sonuç:

| | |
| --- | --- |
| Ölçülen | 100 ülke-mevsim kombinasyonu, 5 günlük plan |
| **Beş günün tamamı birebir aynı** | **72 / 100** |
| En çeşitli durum | 3 farklı kombin (france/summer, spain/summer, brazil/autumn, india/spring) |

**Kod hatası değil** — `buildOutfitPlan` eldeki parçadan fazlasını
üretemiyor. Premium'un satış noktalarından biri bu özellik, ve şu hâliyle
vaat ettiğini tam vermiyor. Çözümü veri: her mevsim listesini 5'ten ~10
maddeye çıkarmak (25 ülke × 4 mevsim × 6 dil). Yayını engellemiyor,
gönderimden önce yetişmez; **1.3 için ilk sıraya yazıldı.**

Ekran görüntüsünde Fransa · temmuz seçildi, çünkü üç farklı kombin veren
birkaç kombinasyondan biri — uygulamanın gerçek çıktısı, kurgu değil.

### Fiyat değişti: aylık 4,99 $ + 7 gün ücretsiz deneme (2026-12-09)
Eskiden 6 $, denemesiz. Uygulamada **sabit fiyat yok** — RevenueCat'ten
geliyor, o yüzden kodda değişen tek şey deneme metinleri:

- `premiumRenewalNote` altı dilde yeniden yazıldı. Apple 3.1.2'nin istediği
  dördü de satın alma ekranında: **deneme süresi**, **sonrasındaki ücret**,
  **otomatik yenileme**, **iptal yolu**.
- `premiumTrialBadge` ("7 gün ücretsiz") plan satırının içinde.
- `premiumTrialAfter` fiyatı yerine koyup "deneme bitince aylık X" diyor.
  **Fiyat gelmezse satır hiç çıkmıyor** — yanlış tutar göstermektense
  hiç göstermemek.
- `docs/app-store-submission.md` baştan sona güncellendi (ürün alanları,
  mağaza metinleri, inceleme notu).

App Store Connect'te: Introductory Offer → **Free Trial, 1 hafta**.

### İletişim adresi tek oldu
Gizlilik politikası ve destek sayfası artık ikisi de
`wiplear.ulusoy@gmail.com`. `hesap@erayulusoy.com` yalnızca şifre sıfırlama
e-postalarının **göndereni** olarak kaldı (`RESET_SENDER`), ve metinlerde
"bağlantı şu adresten gelir" cümlesinde geçiyor — oraya yazılan cevaplar
okunmuyor.

### Gün gün kombin planı yeniden yazıldı — `claude/outfit-plan-v2`
**Birleştirme kararı kullanıcıda.** Dal push'landı, ana dala karışmadı.

Sorun şuydu: her bavul listesi 5 madde olduğu için plan 100 ülke-mevsimin
**72'sinde** beş gün boyunca aynı kombini veriyordu.

**Yapılanlar**

1. **`src/data/packing-extended.ts`** — 10 ülke × 4 mevsim × 5 yeni parça,
   **altı dil birlikte** (200 parça). Ayrı dosya olmasının sebebi
   `CLAUDE.md` → İçerik: `packing.ts` yalnızca tr/en tutuyor, diğer dört
   dil kardeş dosyalarda ve **sıra birebir eşleşmek zorunda**. Üç dosyada
   aynı anda sıra bozmadan madde eklemek yerine, yeni katman her parçanın
   altı dilini tek yerde taşıyor. Temel listenin yerine geçmiyor, ekleniyor.
   Ülkeler: Türkiye, İtalya, Fransa, İspanya, Yunanistan, Birleşik Krallık,
   Almanya, Japonya, ABD, Portekiz.
2. **Parçalara ortam ve kesim etiketi** (`settings`, `cuts`). Boş bırakılan
   parça her ortama ve her kesime uygun sayılıyor.
3. **`garments.ts`'e iki kural**: `roll-neck` → üst, `folding fan` → aksesuar.
   Yeni etiketlerin ikisi sınıflanmıyordu; etiketi değiştirmek yerine
   kuralı tamamlamak doğrusu.
4. **Seçim artık cevaplara bağlı.** Kritik ayrım: **ortam sert, kesim
   yumuşak.** Akşam yemeğine spor ayakkabı uygun değil — bu uygunluk, o
   yüzden eliyor. Kesim ise tercih: sevilen kesim öne alınıyor, sevilmeyen
   elenmiyor. İkisi de eleyici olduğunda akşama özgü parçalar kullanıcının
   kesimine uymadığı an havuzdan düşüyor ve "gündelik" ile "akşam" birebir
   aynı kombini veriyordu.
5. **Renk kişinin paletinden.** Gün ve yuva numarasına göre kayıyor:
   aynı gömlek iki ayrı günde iki ayrı renkte, aynı gün iki parça aynı
   rengi almıyor. Ayakkabı ve içlik renklendirilmiyor. **Palet yoksa
   (alt ton/kontrast atlandıysa) renk uydurulmuyor.**
6. **Tekrar önleyici**: aday ancak **hiç görülmemiş** bir kombin veriyorsa
   kabul ediliyor. Kapsül gerçekten tükendiyse en azından bir önceki günün
   aynısı olmuyor.

**Ölçüm — 5 günlük plan, 100 ülke-mevsim**

| | Önce | Sonra |
| --- | --- | --- |
| Beş günün tamamı aynı | **72 / 100** | **0 / 100** |
| Ort. farklı kombin (genişletilen 10 ülke) | 1,3 / 5 | **5,00 / 5** |
| Ort. farklı **parça dizilimi** (renk sayılmadan) | — | **4,88 / 5** |
| Dokunulmayan 15 ülke, parça dizilimi | — | 4,47 / 5 |
| Sıcak+bohem ile soğuk+klasik farklı parça seçiyor | — | **40 / 40** |

Renk tek başına "yeni kombin" sayılmasın diye **parça düzeyinde ayrı
ölçüldü**; test de bunu kontrol ediyor.

**Testler:** `src/lib/outfit-plan-v2.test.ts`, 7 test — tekrar, 14 günlük
plan, profil ayrımı, ortam ayrımı, paletsiz durum, belirlenimcilik.
Toplam **87 test geçiyor**.

**Kalan:** 15 ülkenin listesi hâlâ 5 maddelik. Plan orada da tekrar
etmiyor ama çeşitlilik daha dar (4,47 vs 4,88). Sıradaki iş onlar.

### Capacitor paketleri eşitlendi (2026-12-10)
`npx cap sync ios` uyarı veriyordu: *"@capacitor/core 8.6.3 version
doesn't match @capacitor/ios 8.5.2"*.

**Sebep bendeydi.** `npm audit` turunda `@capacitor/android@^8` kurarken
caret `core`'u da 8.6.3'e çekti; `ios` ve `cli` 8.5'te kaldı. Capacitor
dört paketin **aynı** sürümde olmasını istiyor.

Dördü de **8.6.3**'e, caret'siz (`--save-exact`) sabitlendi:

```
@capacitor/core 8.5.0 → 8.6.3    @capacitor/ios     8.5.2 → 8.6.3
@capacitor/cli  8.5.0 → 8.6.3    @capacitor/android 8.6.3 → 8.6.3
```

**Caret bilerek kaldırıldı:** uyumsuzluk tam da caret'in dört paketi
birbirinden bağımsız sürüklemesinden çıktı. Artık biri yükseltilirken
diğerleri sessizce geride kalamaz.

**8.x'te kalındı.** npm'de 9.1.1 var ama ana sürüm atlaması gönderim
öncesi göze alınmaz; `cap doctor` o numarayı "Latest Dependencies"
başlığı altında gösteriyor, kurulu olan değil.

Doğrulama: `cap doctor` → Installed Dependencies dördü de 8.6.3.
`tsc` temiz, 88 test geçiyor, build çalışıyor. Eklentilerin beklentisi
karşılanıyor (`@revenuecat/purchases-capacitor` 15.1.0 → core >= 8.0.0).

### Arayüz: iki düzeltme (2026-12-09, ana dalda)

**1 · Kart başlığı fotoğrafa biniyordu.** Ana sayfadaki "Günün moda
hikâyesi" kartının altındaki ülke adı `absolute bottom-0` ile
konumlanıyordu. Ölçüldü: metnin üst kenarı, fotoğrafın alt kenarının
**6 piksel üstünden** başlıyordu — tasarımdaki "taşma" niyeti pratikte
binmeye dönüşmüştü, ve `truncate` uzun ülke adlarını kırpıyordu.

Başlık akışa alındı, punto `display`'den `title`'a indi, iki satıra
sarmasına izin verildi. Sonuç: **altı dilde de 14 piksel boşluk**, Arapça
dahil (`dir=rtl` doğrulandı), kırpılma yok, "Amerika Birleşik Devletleri"
sığıyor.

Bu büyük taşan başlığı **tek bir kart** kullanıyordu, o yüzden değişiklik
dar kapsamlı: diğer dört taşan kart `size="sm"` ve zaten akıştaydı.

**2 · Başlık üstündeki çıplak sayılar kaldırıldı.** Araçlar sayfasında
"Keşfet" başlığının üstünde yalnız bir **"6"** duruyordu (bölüm adı
sanılıyordu). Aynı kalıp Günlük sayfasında da vardı — ikisi de kaldırıldı.

Kalan sayı içeren kicker'lar bilerek bırakıldı, çünkü çıplak değiller:
Favoriler "3 ülke", Harita "12 / 25" (ziyaret oranı).

Ekran görüntüleri (`docs/screenshots/`) yeniden üretildi: ana sayfa bu
düzeltmeden, kombin planı v2'den etkilendi.

### Bavul listeleri 25 ülkenin hepsinde genişledi — `claude/packing-rest-15`
**Birleştirme kararı kullanıcıda.** Dal push'landı, ana dala karışmadı.

Kalan 15 ülke de `packing-extended.ts`'e eklendi: **25 ülke × 4 mevsim,
506 parça, altı dil.** Aynı kalıp, aynı ortam/kesim etiketleri.

**Yakalanan hata: hemisfer.** Ölçüm testi ay → mevsim eşlemesini sabit
yazıyordu (`['summer', 6]`). Oysa `seasonForMonth` güney yarımkürede
mevsimi ters çeviriyor: Avustralya ve Güney Afrika için haziran **kış**.
Yani o iki ülkenin gerçek yazı hiç test edilmiyor, kışı iki kez test
ediliyordu — ve "yaza" eklenen akşam parçası hiçbir zaman kadraja
girmiyordu. Test artık mevsimi aydan **ülkeye göre** hesaplıyor
(`seasonsOf`), eksik akşam parçaları doğru mevsimlere eklendi.

**Ölçüm — 5 günlük plan, 100 ülke-mevsim**

| | Başlangıç | 10 ülke sonrası | **25 ülke sonrası** |
| --- | --- | --- | --- |
| Beş günün tamamı aynı | 72 / 100 | 0 / 100 | **0 / 100** |
| Ort. farklı kombin | 1,3 / 5 | 5,00 / 5 | **5,00 / 5** |
| Ort. farklı **parça dizilimi** | — | 4,61 / 5 | **4,90 / 5** |
| Yalnızca renkle ayrışan | — | — | **0** |
| Profil ayrımı (sıcak+bohem ≠ soğuk+klasik) | — | 40 / 40 | **100 / 100** |
| Ortam ayrımı (gündelik ≠ akşam) | — | — | **100 / 100** |

**Testler:** `outfit-plan-v2.test.ts` 8 teste çıktı; 25 ülkeyi, hemisfer
eşlemesini ve ortam ayrımını kapsıyor. Toplam **88 test geçiyor**.

## 3. Kalan işler (öncelik sırasıyla)

1. ~~Kalan 15 ülkenin bavul listesini genişlet~~ — **bitti**, 25 ülkenin
   hepsi genişledi (`claude/packing-rest-15`, birleştirme bekliyor).
2. **Kalan 258 gezi görseli** (142 yemek + 168 durak) — bütçe gerekiyor,
   aşağıya bak. Yaymaya karar verilirse 560 yerine **420 piksel** üret
   (uygulama ağırlığı 20 MB yerine ~11 MB artar).
3. **Aynı düzeni ülke sayfasına ve ana sayfaya yay.** Ana sayfada 25 özdeş
   kartlık ızgara duvarı var, sayfanın ~%60'ı.
4. **"Seyahatim"** (kayıtlı seyahat: ülke + tarih). Geri dönüşü sağlayacak tek
   özellik. Backend'e **eklemeli** dokunuş gerekiyor, önce plan sunulacak.
5. **Premium'u kur** — fiyat ve model karara bağlandı (aylık 6 $,
   RevenueCat). Kalan iş App Store Connect tarafında, `docs/premium-setup.md`.
6. ~~Bavul maddelerini normalleştir~~ — **bitti.** `src/data/garments.ts`
   844 maddenin tamamını türe düşürüyor; günlük kombin planı bunun üstünde
   duruyor.
7. 6 yeni ülkeye (Yunanistan, Portekiz, Vietnam, Arjantin, İskoçya,
   İrlanda) **şehir** ekle. Bavul listeleri `claude/packing-six` dalında
   yazıldı, şehir kayıtları hâlâ yok.
8. 18 lint hatası — hepsi `main`'den gelen shadcn/eski dosyalarda, bizim
   yazdığımız hiçbir dosyada hata yok.

### Web arayüzü
- **Web'deki kilit ekranına App Store bağlantısı ekle.** Render aynı
  serviste web arayüzünü de sunuyor, yani `atlas-of-style.onrender.com`'da
  premium duvarı aktif ama satın alma mümkün değil — paywall yalnızca
  "iPhone uygulamasından alınabiliyor" diyor ve kullanıcıyı bir yere
  göndermiyor. Uygulama yayına girince oraya App Store bağlantısı konacak.
  (Web trafiği olmadığı için bekletiliyor; karar kullanıcıya ait.)

### Kullanıcının kendi yapması gerekenler — yayına kadar, sırayla

> **Durum 2026-12-10.** 1. madde (`ios/` klasörü) bitti. **2-7 arası
> maddelerin hiçbiri yapılmadı.** Kod tarafında yayını engelleyen bir şey
> kalmadı: 88 test geçiyor, `tsc` temiz, build çalışıyor, 25 rota konsol
> hatasız, görsel borcu kapandı.

**1 · `ios/` klasörünü git'e al** — ✅ **BİTTİ** (`84dce84`, 24 dosya,
gizli dosya yok). Aşağıdaki komut bloğu kayıt olarak duruyor.

**2 · Ters görsel arama** (2-3 saat) — ⏳
`docs/reverse-image-check.md` → **A grubu (82 görsel) şart.** B grubu (7)
iyi olur, C grubu (16) isteğe bağlı. Zaman darsa önce şu 15'e bak:
`eras/atlas-hero`, beş ülke kapağı (`turkiye-1`, `italy-1`, `france-1`,
`japan-1`, `united-states-1`), üç şehir kapağı (`city-istanbul`,
`city-paris`, `city-tokyo`) ve altı dönem görseli — hepsi en çok görünen
ekranlarda.

**3 · App Store Connect** (`docs/app-store-submission.md`) — ⏳
- Abonelik grubu `Atlas of Style Premium`, ürün
  `com.atlasofstyle.app.premium.monthly`
- **Aylık 4,99 USD** · **Introductory Offer → Free Trial, 1 hafta**
- Yetki (entitlement) kimliği **tam olarak `premium`** — kod bu dizgiyi
  arıyor, farklı yazılırsa satın alma başarılı olur ama kilit açılmaz
- Sürüm **1.2 (build 5)**. Yayındaki sürümü App Store Connect → My Apps →
  Atlas of Style → sol sütun "iOS App" altından doğrula; 1.2 ya da daha
  yüksekse daha da artır
- **Destek URL'si:** `https://atlas-of-style.onrender.com/support`
- **Gizlilik URL'si:** `https://atlas-of-style.onrender.com/privacy`
  (ikisi de **deploy'dan sonra** çalışır — yani 6. madde 3'ten önce
  bitmeli ya da URL'ler gönderimden hemen önce girilmeli)
- **App Privacy cevapları:** e-posta, kullanıcı adı, kullanıcı içeriği
  (günlük/favori/damga), satın alma geçmişi — hepsi "hesaba bağlı".
  **Konum "Data Not Collected"** (cihazdan çıkmıyor). Takip yok, reklam
  yok, analitik yok
- İnceleme hesabı: kayıtlı, **premium olmayan** bir hesap aç; kullanıcı
  adını ve şifresini inceleme notuna yaz

**4 · RevenueCat** (`docs/yayin-adimlari.md` → bölüm 4) — ⏳
Proje, uygulama, ürün eşleme, `premium` yetkisi, API anahtarı, webhook.
**Offering'in ilk paketi aylık abonelik olmalı** — kod ilk paketi okuyor.

**5 · Telefonda uçtan uca dene** — ⏳
`git pull` → `npm install` → `npx cap sync ios` → Xcode.
Sandbox hesabıyla: satın alma, **7 günlük denemenin görünmesi**, geri
yükleme, kilidin açılması, hesap silme.

**6 · Deploy** — Render'da elle. ⏳ Sen yapıyorsun; ben hiçbir koşulda
deploy etmiyorum. Göçler zaten canlıda uygulandı; bu deploy arayüz, veri
ve `/support` sayfasını canlıya taşıyor.

**7 · App Store'a gönder** — ⏳
Ekran görüntüleri hazır: `docs/screenshots/`, yedi dosya, 1320 × 2868,
yükleme sırası o klasördeki `README.md`'de. Mağaza metinleri (TR + EN) ve
İngilizce inceleme notu `docs/app-store-submission.md`'de, yapıştırmaya
hazır.

### iOS klasörü — çalıştırılacak komutlar
```bash
cd ~/<proje-klasörü>
git checkout claude/redesign-dark-demo && git pull

# ÖNCE kuru çalıştırma — hiçbir şey eklemez:
git add -A -n ios/ | sort | head -100
git add -A -n ios/ | wc -l

# Gizli dosya taraması — BOŞ çıkmalı:
git add -A -n ios/ | grep -Ei '\.(p12|p8|pem|key|cer|certSigningRequest|mobileprovision|provisionprofile)$|secret|credential'

# Üretilen klasörler dışarıda mı — BOŞ çıkmalı:
git add -A -n ios/ | grep -E 'App/App/public/|App/Pods/'

# Üçü de temizse:
git add ios/
git status --short ios/ | head -60
git commit -m "Track the iOS project folder"
git push origin claude/redesign-dark-demo
```
Beklenen: **~30-60 dosya.** Birkaç yüz görünürse `public/` sızmıştır, dur.
`project.pbxproj` içindeki `DEVELOPMENT_TEAM` ve bundle id gizli değil;
sertifika ve özel anahtar Keychain'de kalır, klasöre girmez.

---

## 4. Bekleyen kararlar / sorulacak sorular

1. **`/demo-travel` beğenildi mi?** İkinci deneme onay bekliyor. Beğenilmezse
   hangi bölüm (görgü / yemek / duraklar) değişecek — üçü bağımsız.
2. **Premium modeli.** Hâlâ karara bağlı; satın alma bu yüzden bağlanmadı.
   Kullanıcı aylık abonelik istiyor; benim tavsiyem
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
| Kullanıcının bildirdiği başlangıç | **≈ ₺65** |
| Sekizinci turda harcanan | **₺65,61** (27 çağrı) |
| Kullanıcı yükledi (2026-12-08) | **₺250** |
| Dokuzuncu turda harcanan | **₺126,36** (52 çağrı: 19 ülke + 33 şehir) |
| **Kalan** | **≈ ₺124** |

> Not: Google Cloud'daki ₺15.203 kredi **Gemini API'ye geçmiyor.** Bakiye ayrı
> ön ödemeli. Bu daha önce yanlış hesaplandı, tekrarlanmasın.

### ⛔ Anahtar üretim yapamıyor — 2026-12-07'de de aynı (güncel)

Kullanıcı bakiyeyi ₺65'e, aylık limiti ₺1000'e çıkardıktan **sonra** atılan
tek onaylı test isteği:

```
POST /v1beta/models/gemini-2.5-flash-image:generateContent
→ HTTP 401  UNAUTHENTICATED
   message: "Request had invalid authentication credentials.
             Expected OAuth 2 access token, login cookie or other
             valid authentication credential."
   details[0].reason: API_KEY_SERVICE_BLOCKED
   metadata.service: generativelanguage.googleapis.com
   metadata.method:  ...GenerativeService.GenerateContent
```

**Sorun bakiye değil, anahtarın API kısıtı.** `API_KEY_SERVICE_BLOCKED`
tam olarak "bu anahtar bu servise kapalı" demektir; para bitse
`429 RESOURCE_EXHAUSTED`, kota bitse `RATE_LIMIT_EXCEEDED` gelirdi.
Kullanıcının Google Cloud Console → **Credentials → anahtar → API
restrictions** altında *Generative Language API*'yi izinli listeye
eklemesi (ya da "Don't restrict key" seçmesi) ve **APIs & Services →
Enabled APIs** altında API'nin açık olduğunu doğrulaması gerekiyor.
Bu oturumda da harcama **₺0** (istek üretime geçmeden reddedildi).

### ⛔ Önceki teşhis (2026-12-05)

Onaylı tek test çağrısı atılamadı. Üç deneme, üç sonuç:

| İstek | Sonuç |
| --- | --- |
| `GET /v1beta/openai/models` | **200** — anahtar servise ulaşıyor, 67 model listeleniyor (`models/gemini-2.5-flash-image` listede) |
| `POST /v1beta/openai/images/generations` | **404** `NOT_FOUND` (model adı önekli de öneksiz de) |
| `POST /v1beta/models/gemini-2.5-flash-image:generateContent` | **403** `PERMISSION_DENIED` / `ACCESS_DENIED` |

Okuma çalışıyor, üretim reddediliyor. Bakiye bitse **429
`RESOURCE_EXHAUSTED`** gelirdi; 403 o değil. Olası sebepler: anahtarın API
kısıtı (yalnızca belirli API'lere izinli), projede Generative Language
API'nin kapalı olması, ya da faturalandırma. **Kullanıcının Google AI
Studio / Cloud Console tarafında bakması gerekiyor**; buradan ne anahtara
ne de proje ayarına dokunulmuyor.

Anahtar ortamın **ağ gizli bilgisi** olarak duruyor (`Gemini API key
(Gemini Eray)`, host `generativelanguage.googleapis.com`, `Authorization`
başlığı). Yani kurulum yerinde, sorun anahtarın yetkisinde.

### Gerçek birim maliyet
- **1 üretim çağrısı = ₺2,43** (KDV dahil ölçülmüş: ₺243 / 100 görsel)
- **2×2 ızgara = 1 çağrı = 4 görsel = ₺0,61/görsel**
- **3×3 ızgara = 1 çağrı = 9 görsel = ₺0,27/görsel** — yemek kare düzene
  geçtiği için artık mümkün. Hücre 1024/3 ≈ 341 piksel; ekrandaki kare
  ~165 pt (@2x 330 px), tam oturuyor. **Denenmedi**, ilk iş bunu tek
  çağrıyla sınamak (prompt tutturma oranı 2×2'den düşük olabilir).

### Görsel borcu (2026-12-07'de koddan yeniden sayıldı)
| Nerede | Kayıt | Görseli var | Eksik | 3×3 çağrı | %30 payla |
| --- | --- | --- | --- | --- | --- |
| Ülke yemekleri | 150 | **150** | **0 — bitti** | — | — |
| Ülke durakları | 175 | **175** | **0 — bitti** | — | — |
| Şehir programı (23 şehir × 3 bölüm) | 276 | **276** | **0 — bitti** | — | — |
| **Toplam** | 601 | **601** | **0 — GÖRSEL BORCU KAPANDI** | — | — |

Eski 534 sayısı güncelliğini yitirmişti; gezi kayıtları arttı.
**Eksiksiz olanlar:** 25 ülke kapağı + levha (73 kök görsel), 99 imza,
10 dönem, 23 şehir kapağı. 6 yeni bavul ülkesinin (Yunanistan, Portekiz,
Vietnam, Arjantin, İskoçya, İrlanda) **gezi/şehir kaydı yok**, dolayısıyla
şimdilik görsel borcu da yok — önce metin yazılacak.

Tamam olanlar: 25 ülke kapağı, 25 levha, 23 şehir, 99 imza, 10 dönem — 182
görsel, eksiksiz.

₺65 ile 26 çağrı (1 test + 25 üretim) = **225 görsel**, 534'ün **%42**'si.
Öncelik: Türkiye (ücretsiz örnek) → şehri olmayan ülkeler → İstanbul (ücretsiz
şehir) → kalanlar.

### Kalan işin maliyeti (₺65 ile)
| | Adet | 3×3 ile |
| --- | --- | --- |
| Yemek görselleri | 118 | ₺32 |
| Durak görselleri | 140 | ₺38 |
| **Toplam** | **258** | **₺70** |

₺65 ile 25 çağrı (1 test + 24 üretim) = **₺60,75**, 216 görsel = %84.
Kalan ~42 kayıt görselsiz kalır; `TravelEntry.image` opsiyonel olduğu için
boş kutu düşmüyor, metin olarak çıkıyor. Sıra: Türkiye (ücretsiz örnek),
sonra şehri olmayan ülkeler, sonra kalanlar.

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
- **ÖNEMLİ:** aşağıdaki uç nokta artık 404 veriyor, yerel uç nokta 403.
  Önce yukarıdaki "Anahtar üretim yapamıyor" bölümünü oku.
- Eski uç nokta: `POST …/v1beta/openai/images/generations`,
  gövde `{"model":"gemini-2.5-flash-image","prompt":…,"n":1,"size":"…"}`,
  yanıt `data[0].b64_json`. Model adı öneksizdi; önekli de denendi, ikisi
  de 404.
- Yerel uç nokta: `POST …/v1beta/models/<model>:generateContent`,
  `generationConfig.responseModalities: ["IMAGE"]`, yanıt
  `candidates[0].content.parts[].inlineData.data`. Bu 403 veriyor.
- Çalışan tek istek: `GET …/v1beta/openai/models` (200).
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
| Yemek / durak | `food|place/<ad>.jpg` | 560×560 (3×3'ten gelirse 320×320) | 70 KB |

### Göçler
- ✅ **`0005`–`0008` canlıda uygulandı (2026-12-07).** Doğrulama geçti:
  dört `premium*` sütunu, `password_resets`, `users_email_lower_uniq`,
  `journal_entries`.
- **`npm run db:migrate` sessiz.** Hangi veritabanına bağlandığını yazmıyor,
  bağlantı asılı kalırsa süresiz bekliyor, uygulanacak bir şey yoksa hiçbir
  şey demeden çıkıyor. Yerine **`npm run db:migrate:verbose`**
  (`scripts/migrate.mjs`) kullanılıyor: sunucu adını, uygulanmışları,
  uygulanacakları ve sonucu yazıyor. Kayıt tutma biçimi aynı — drizzle-orm'un
  kendi `migrate()` fonksiyonunu çağırıyor, `drizzle.__drizzle_migrations`
  bozulmuyor. Yalnızca teşhis için: `npm run db:check`.
- **Render 2026-12-07'ye kadar `main`'den yayındaydı** ve o günkü `main`'de yalnızca
  `0000`–`0004` vardı; sunucunun "[migrate] up to date" demesi bu yüzdendi,
  doğru söylüyordu. 2026-12-07'de servis `claude/redesign-dark-demo`'ya alındı ve göçler uygulandı.
  Ders: *sunucunun göç klasörü, deploy edilen dalın klasörüdür.*
- **İç (Internal) Render adresi dışarıdan çözülmez** ve bağlantı sessizce
  asılı kalır. Dışarıdan her zaman External Database URL.
- Yerel Postgres ile canlının durumu taklit edilip göçler denendi: mevcut
  kullanıcı satırları, favoriler ve e-postası olmayan hesaplar bozulmadan
  geçti; ikinci kez çalıştırmak güvenli.

### Kod tuzakları (hepsi bu oturumda yaşandı)
- `npm run check` (`tsc -b`) **eski `baseUrl` uyarısı yüzünden hata veriyor.**
  Kullan: `npx tsc --noEmit -p tsconfig.app.json`.
- **Prettier'i `countries.ts`, `cities.ts`, `SmartImage.tsx` üzerinde
  çalıştırma** — tek tırnak kullanıyorlar, devasa alakasız diff çıkar.
- **Alt menü artık `fixed` bir sarmalayıcı + içinde `nav`.** Dış katman
  `pointer-events-none`, hapın kendisi `pointer-events-auto`; yoksa hapın
  iki yanındaki boşluk altındaki sayfanın dokunuşlarını yutuyor.
- **Bölüm şeridi `sticky`, `fixed` değil.** `fixed` sayfa geçiş
  sarmalayıcısının içinde çöküyor (aşağıdaki nota bak); `sticky` çalışıyor.
- **`?b=…` rota değiştirmiyor.** `PageTransition` ekran anahtarını yalnızca
  `pathname`'den kuruyor, o yüzden bölüm değişince sayfa yeniden kurulmuyor
  ve kapak fotoğrafı yerinde kalıyor. Bu kasıtlı; `screenKey`'i arama
  parametresini de kapsayacak şekilde değiştiren biri bunu bozar.
- **Gönderen alan adında `adkim=s` var.** `erayulusoy.com`'un DMARC kaydı
  katı DKIM hizalaması istiyor ve `p=reject`. Gönderen adres **tam olarak**
  `@erayulusoy.com` olmalı; alt alan adına (`send.erayulusoy.com`) geçilirse
  posta teslim edilmez, spam'e bile düşmez.
- **Gönderen adres iki yerde:** sunucuda `RESET_FROM_EMAIL`, istemcide
  `src/config.ts` → `RESET_SENDER`. İkisi aynı kalmalı; istemcideki
  kullanıcıya gösteriliyor (posta uygulamanın adından değil, başka bir
  alan adından geliyor — kimlik avı sanılmasın).
- **Çeviri eklerken alfabe taraması şart.** Bu oturumda Devanagari bir
  satırın içine "ye" diye iki Latin harf kaçtı, taramada yakalandı.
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
