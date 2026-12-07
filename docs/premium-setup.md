# Premium kurulumu — App Store Connect, RevenueCat, sunucu

Kod hazır ama **üç anahtar ve bir göç olmadan çalışmaz.** Sırayla.

Karar özeti: **aylık otomatik yenilenen abonelik, 6 $/ay, ücretsiz deneme
yok, RevenueCat üzerinden.**

> Apple'ın fiyat noktaları genelde `5,99 $` ve `6,99 $` şeklinde. Seçicide
> tam `6,00 $` çıkmazsa **5,99 $** seç.

---

## 1 · App Store Connect

### 1.1 Sözleşme ve para (bu bitmeden ürün oluşturulamaz)
1. **Business** bölümü → **Paid Applications** sözleşmesi → durum **Active**
   olmalı, "Pending" yetmez.
2. Banka hesabı (TL, IBAN + SWIFT).
3. Vergi formları: ABD için **W-8BEN-E** (şirket) ya da **W-8BEN** (şahıs),
   ayrıca Türkiye vergi bilgileri. Bazen bir iş günü sürüyor.

### 1.2 Abonelik grubu ve ürün
4. Uygulama → **Monetization → Subscriptions** → **Create Subscription Group**
   Grup adı (kullanıcıya görünür): `Atlas Premium`
5. Grubun içinde **Create Subscription**:
   - Reference Name: `Atlas Premium Monthly`
   - **Product ID: `com.atlasofstyle.app.premium.monthly`**
     ⚠️ Kalıcı — değiştirilemez, silinemez, tekrar kullanılamaz.
   - Duration: **1 Month**
   - Price: 5,99 $ (baz ülke ABD) → diğer ülkelere Apple çeviriyor,
     Türkiye fiyatını elle kontrol et.
   - Introductory Offer: **yok** (karar bu).
6. **Localizations** — altı dilde görünen ad ve açıklama: tr, en, zh, hi, es, ar.
7. **Review Information**: paywall ekran görüntüsü + inceleyene not.

### 1.3 Yasal
8. Gizlilik Politikası URL'si zaten var. EULA için **Apple'ın standart
   sözleşmesi** kullanılıyor; uygulama içindeki bağlantı ona gidiyor
   (`src/pages/Premium.tsx` → `APPLE_EULA`). Özel EULA'ya geçersen hem
   App Store Connect'teki License Agreement alanını doldur hem oradaki
   bağlantıyı değiştir.

### 1.4 Test hesabı
9. **Users and Access → Sandbox → Testers** → yeni sandbox hesabı.
   Gerçek Apple ID'nle aynı olmasın; gerçek olmayan bir e-posta yeterli.

---

## 2 · RevenueCat

1. Hesap aç, **Project** oluştur: `Atlas of Style`.
2. **Apps → App Store** ekle: bundle id `com.atlasofstyle.app`.
   - **App Store Connect App-Specific Shared Secret** istenecek:
     App Store Connect → uygulaman → **App Information → App-Specific
     Shared Secret** → oluştur, RevenueCat'e yapıştır.
   - **In-App Purchase Key** (`.p8`) da istenir: App Store Connect →
     **Users and Access → Integrations → In-App Purchase** → anahtar
     üret, indir, yükle. (`.p8` dosyası bir kez indiriliyor.)
3. **Products** → `com.atlasofstyle.app.premium.monthly` ekle.
4. **Entitlements** → yeni yetki, **tam olarak `premium` adıyla**.
   Ürünü bu yetkiye bağla.
   ⚠️ Ad birebir `premium` olmalı — kod bunu arıyor
   (`src/lib/billing.ts` → `ENTITLEMENT`).
5. **Offerings** → bir offering oluştur, **Current** işaretle, içine
   ürünün paketi girsin. Uygulama `current.availablePackages[0]`'ı
   okuyor.
6. **API keys** → **Public app-specific key (Apple)** kopyala.
7. **Integrations → Webhooks**:
   - URL: `https://atlas-of-style.onrender.com/api/revenuecat/webhook`
   - **Authorization header**: uzun rastgele bir dizge üret, buraya yaz
     ve aynısını Render'da `REVENUECAT_WEBHOOK_SECRET` olarak tanımla.

---

## 3 · Ortam değişkenleri

| Nerede | Ad | Değer |
| --- | --- | --- |
| Uygulama derlemesi (`.env`) | `VITE_REVENUECAT_IOS_KEY` | RevenueCat genel Apple anahtarı |
| Render (sunucu) | `REVENUECAT_WEBHOOK_SECRET` | Webhook'ta yazdığın dizge |

`VITE_REVENUECAT_IOS_KEY` RevenueCat'in **genel** SDK anahtarı; istemciye
gömülmek üzere tasarlanmış, gizli değil. Yine de kaynağa yazılmıyor.
Tanımlı değilse uygulama normal çalışır, yalnızca satın alma kapalı kalır
ve paywall "yalnızca iPhone uygulamasından alınabiliyor" der.

`REVENUECAT_WEBHOOK_SECRET` **gizlidir.** Tanımlı değilse webhook uç
noktası her isteği `503` ile reddeder — açıkta duran bir yazma ucu
bırakmamak için varsayılan kapalı.

---

## 4 · Veritabanı göçü — yalnızca EKLEME

Dosya: `db/migrations/0006_add_premium_to_users.sql`

```sql
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "premiumUntil" timestamp;
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "premiumSource" varchar(32);
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "premiumProductId" varchar(64);
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "premiumOriginalTxId" varchar(64);
```

Dördü de nullable ve varsayılansız. PostgreSQL'de böyle bir sütun eklemek
**tabloyu yeniden yazmaz** — yalnızca katalog güncellenir, milisaniyeler
sürer, kilit tutmaz, mevcut satırlara dokunmaz. Hiçbir sütun silinmiyor,
adı değişmiyor, tipi değişmiyor. `IF NOT EXISTS` sayesinde yarıda kalırsa
tekrar çalıştırılabilir.

### Uygulama sırası
1. Render → veritabanı → **snapshot al.**
2. `npm run db:migrate` — **sen çalıştır.**
   ⚠️ **`npm run db:push` kullanma.** O komut şemayı karşılaştırıp sütun
   düşürebiliyor. Canlıda yalnızca `db:migrate`.
3. Doğrula:
   ```sql
   SELECT column_name, data_type, is_nullable
   FROM information_schema.columns
   WHERE table_name = 'users' AND column_name LIKE 'premium%';
   ```
   Dört satır, hepsi `YES`.
4. Sunucuyu yeni kodla yayına al.

### Geri alma
Sütunlar **düşürülmez.** Geri alma = sunucu kodunu önceki sürüme
döndürmek. Dört sütun boş durur, eski kod onları hiç okumaz, kimse
etkilenmez, veri kaybı olmaz. Gerçekten temizlemek istersen bu, yayın
oturduktan sonra ayrı ve onaylı bir iş.

### Eski sürüm neden etkilenmiyor
`auth.me` yanıtına alan eklenmiyor; üyelik ayrı bir uç noktada
(`premium.status`). App Store'daki sürüm o uç noktayı hiç çağırmıyor.
Sözleşme yalnızca genişledi.

---

## 5 · Sandbox ve TestFlight testi

Sandbox'ta **1 aylık abonelik 5 dakikada yenilenir**, art arda en fazla 6
kez. Tüm ömür döngüsü bir saatte denenebiliyor.

Cihazda: **Ayarlar → App Store → Sandbox Account** bölümünden sandbox
hesabıyla giriş. Gerçek Apple ID'den çıkmana gerek yok.

| # | Senaryo | Beklenen |
| --- | --- | --- |
| 1 | Temiz kurulum → paywall → satın al | Duvarlar açılıyor, fiyat mağazadan gelmiş |
| 2 | 5 dk bekle | Yenileme geliyor, `premiumUntil` ilerliyor |
| 3 | İptal et | Dönem sonuna kadar açık, sonra duvar geri geliyor |
| 4 | Uygulamayı sil, kur, **Geri yükle** | Üyelik dönüyor |
| 5 | İkinci cihaz, aynı Apple ID | Açılıyor |
| 6 | Uçak modunda açılış | Son bilinen durum korunuyor, duvar yanıp sönmüyor |
| 7 | Giriş yap / çık | Üyelik hesapla taşınıyor |
| 8 | Xcode StoreKit ile **iade** | Webhook geliyor, erişim kapanıyor |
| 9 | Satın almayı yarıda kes (Ask to Buy, ağ kopması) | Uygulama takılmıyor |
| 10 | Altı dilde paywall | Fiyat, yenileme açıklaması, iki yasal bağlantı yerinde |

**TestFlight:** satın almalar orada da sandbox, ücretsiz.

**İncelemeye gönderirken:** App Review notlarına demo hesap + paywall'a
nasıl ulaşılacağı yazılmalı. İlk abonelik ürünü **build ile birlikte**
gönderilmeli, yoksa "Missing Metadata"da bekler.

---

## 6 · Kodda nerede ne var

| Dosya | İş |
| --- | --- |
| `src/lib/billing.ts` | RevenueCat sarmalayıcı. Eklenti yalnızca gerçek cihazda, dinamik yükleniyor. |
| `src/hooks/usePremium.ts` | Üç kaynağı birleştiriyor: cihaz yetkisi, hesap aynası, yerel önbellek. |
| `src/pages/Premium.tsx` | Paywall. Apple 3.1.1'in şart koştuğu her şey tek ekranda. |
| `src/components/PremiumGate.tsx` | Duvar. İlk kontrol sürerken gösterilmiyor. |
| `api/premiumRouter.ts` | `premium.status`, `premium.sync`. `sync` yalnızca ileri taşır. |
| `api/revenuecatWebhook.ts` | İptal, iade, yenileme. Erişimi geri alabilen tek yer. |
| `api/queries/premium.ts` | `extendPremium` (ileri) ve `writePremium` (yetkili). |

**Neden `sync` istemciye güvenmiyor:** `extendPremium` yalnızca sunucudaki
tarihten **ileri** bir tarihi kabul ediyor. Yani uydurma bir istek erişimi
uzatmaktan başka bir şey yapamaz, kısaltamaz ve yoktan var edemez.
Erişimi geri alan tek yol doğrulanmış webhook.

---

# Ek: şifre sıfırlama — kurulu ve çalışır durumda

**Durum: tamam.** Aralık 2026'da kuruldu.

### Kullanılan alan adı: `erayulusoy.com`
`atlasofstyle.com` henüz alınmadı; şimdilik sahibin kendi alan adı
kullanılıyor. Resend'de doğrulandı, Cloudflare'de `send`, `rsend` ve
`resend._domainkey` kayıtları eklendi.

⚠️ **Gönderen adres tam olarak `@erayulusoy.com` olmalı, alt alan adı
değil.** Alan adında zaten bir DMARC kaydı var ve `adkim=s` (katı DKIM
hizalaması) ile yayında. Katı hizalama, DKIM imzasının `d=` alanının
gönderen alan adıyla **birebir** aynı olmasını istiyor. `resend._domainkey`
kökte durduğu için imza `d=erayulusoy.com` çıkıyor ve hizalama geçiyor.
Gönderen `hesap@send.erayulusoy.com` yapılırsa hizalama bozulur ve
`p=reject` yüzünden posta **teslim edilmez, spam'e bile düşmez.**

### Render'daki ayarlar

| Ad | Değer |
| --- | --- |
| `RESEND_API_KEY` | (gizli, Resend panelinden) |
| `RESET_FROM_EMAIL` | `Atlas of Style <hesap@erayulusoy.com>` |
| `PUBLIC_APP_URL` | `https://atlas-of-style.onrender.com` |

`PUBLIC_APP_URL` sıfırlama bağlantısının tabanı; şimdilik Render adresi,
çünkü uygulama orada yayında.

### İstemci tarafı
Gönderen adres `src/config.ts` → `RESET_SENDER` sabitinde. Hem sıfırlama
ekranında hem gizlilik politikasında gösteriliyor: uygulamanın adı "Atlas
of Style" ama posta başka bir alan adından geliyor, haber verilmezse bu
kimlik avı sanılır.

### İleride `atlasofstyle.com`'a geçiş
Üç satır değişiyor, kod değişmiyor:
1. Resend'de yeni alan adını doğrula (aynı üç kayıt, yeni alan adında).
   Yeni alan adında DMARC yoksa `v=DMARC1; p=none; rua=mailto:...` ile başla.
2. Render'da `RESET_FROM_EMAIL` ve `PUBLIC_APP_URL` güncelle.
3. `src/config.ts` → `RESET_SENDER` güncelle.
Eski alan adını bir süre açık bırak: gönderilmiş sıfırlama bağlantıları
30 dakika daha geçerli olacak.

### Göç
`db/migrations/0008_add_password_resets.sql` — **yeni tablo**, mevcut hiçbir
tabloya dokunmuyor. Jeton saklanmıyor, yalnızca SHA-256 özeti.
Geri alma: `DROP TABLE "password_resets";` (hesap verisi içermiyor).

### Gizlilik politikası
**Yazıldı.** Resend ve RevenueCat veri işleyen olarak adıyla geçiyor,
sunucularının ABD'de olduğu yazılı; bizim sunucumuz ve veritabanımız
Frankfurt. Gönderen adres de politikada duruyor.
Kural: `CLAUDE.md` → Gizlilik politikası.
