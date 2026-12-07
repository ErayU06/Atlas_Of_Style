# Yayına kadar adım adım

Teknik ayrıntı değil, **ne tıklayacağın** yazıyor. Sırayla git.

---

## 1 · Şifre sıfırlama teslimat testi (10 dakika)

Kurulum bitti, artık denenebilir. Sunucu yayındayken:

1. Uygulamada (ya da `https://atlas-of-style.onrender.com/login`) bir hesap aç
   ve **gerçek bir Gmail adresi** ver.
2. Çıkış yap → **Giriş Yap** → **"Şifreni mi unuttun?"**
3. O Gmail adresini yaz → **Bağlantı gönder**.
4. Gmail'i aç. Üç olasılık:
   - **Gelen kutusunda** → tamam.
   - **Spam'de** → gelen kutusuna taşı, sonra aşağıdaki kontrolü yap.
   - **Hiç gelmedi** → Resend panelinde **Logs** bölümüne bak; orada ya
     "delivered" ya da bir hata görünür.
5. Geldiyse: e-postayı aç → üç nokta → **"Orijinali göster"**. Üst kısımda
   şunları ara:
   ```
   SPF:   PASS
   DKIM:  PASS   ... header.i=@erayulusoy.com
   DMARC: PASS
   ```
   Üçü de PASS olmalı. **DKIM satırında `@erayulusoy.com` yazmalı**, alt alan
   adı değil — alan adındaki DMARC katı hizalama (`adkim=s`) istiyor.
6. Aynısını bir Outlook/Hotmail adresiyle tekrarla.
7. Son olarak bağlantıya tıkla, yeni şifre belirle, yeni şifreyle gir.

❗ DKIM FAIL görürsen: Render'daki `RESET_FROM_EMAIL` değerinin tam olarak
`Atlas of Style <hesap@erayulusoy.com>` olduğunu doğrula. `send.erayulusoy.com`
gibi bir alt alan adı varsa teslimat tamamen durur.

---

## 2 · Veritabanı göçleri (20 dakika)

Üç göç bekliyor: `0006` (abonelik alanları), `0007` (e-posta benzersizliği),
`0008` (şifre sıfırlama tablosu). Hepsi **yalnızca ekleme** — hiçbir sütun
silinmiyor, adı değişmiyor.

### 2.1 Önce yedek al
Render → veritabanı servisin → **Backups** → **Create backup** (ya da
**Recovery** sekmesindeki anlık yedek). Bitmesini bekle.

### 2.2 Çakışma kontrolü (`0007` için şart)
Render → veritabanı → **Connect** → **PSQL Command**'i kopyala, terminalde
çalıştır. Açılan `psql` isteminde:

```sql
SELECT lower(email), count(*) FROM users
WHERE email IS NOT NULL GROUP BY 1 HAVING count(*) > 1;
```

- **`(0 rows)` dönerse** → devam.
- **Satır dönerse** → aynı e-postayla iki hesap var, indeks oluşmaz.
  Bana söyle, birlikte temizleriz. Kendi başına satır silme.

Çıkmak için `\q`.

### 2.3 Göçleri çalıştır
Kendi bilgisayarında, proje klasöründe:

```bash
git pull
npm install
DATABASE_URL="<Render'daki External Database URL>" npm run db:migrate
```

`External Database URL`'i Render → veritabanı → **Connections** altından
kopyalarsın.

⚠️ **`npm run db:push` ÇALIŞTIRMA.** O komut şemayı karşılaştırıp sütun
düşürebiliyor. Yalnızca `db:migrate`.

### 2.4 Doğrula
Yine `psql` ile:

```sql
SELECT column_name FROM information_schema.columns
WHERE table_name='users' AND column_name LIKE 'premium%';

SELECT to_regclass('password_resets');

SELECT indexname FROM pg_indexes WHERE tablename='users';
```

Sırasıyla: dört satır · `password_resets` · listede `users_email_lower_uniq`.

### 2.5 Sunucuyu yayına al
Render → servis → **Manual Deploy** → **Deploy latest commit**.
(Dalı `claude/redesign-dark-demo` olarak ayarlaman gerekir; `main`'e
birleştirme **yapma**.)

### Geri alma
Sütunlar düşürülmez. Bir şey ters giderse sunucuyu önceki commit'e döndür;
yeni sütunlar boş durur, eski kod onları okumaz, kimse etkilenmez.

---

## 3 · RevenueCat kurulumu (45 dakika)

### 3.1 Hesap ve proje
1. `revenuecat.com` → ücretsiz hesap aç.
2. **Create new project** → ad: `Atlas of Style`.

### 3.2 Uygulamayı bağla
3. Sol menü → **Apps** → **+ New** → **App Store**.
4. **App Bundle ID**: `com.atlasofstyle.app`
5. İki şey isteyecek:
   - **App-Specific Shared Secret**: App Store Connect → uygulaman →
     **App Information** → sayfanın altında **App-Specific Shared Secret** →
     **Manage** → oluştur → kopyala → RevenueCat'e yapıştır.
   - **In-App Purchase Key (.p8)**: App Store Connect → **Users and Access** →
     **Integrations** → **In-App Purchase** → **+** → anahtar üret → `.p8`
     dosyasını indir (**bir kez indirilir**) → RevenueCat'e yükle.

### 3.3 Ürün, yetki, offering
6. **Products** → **+ New** → Store: App Store →
   Product ID: `com.atlasofstyle.app.premium.monthly`
   *(bu ürünün App Store Connect'te önce oluşturulmuş olması gerekir — 4. adım)*
7. **Entitlements** → **+ New** → Identifier: **tam olarak `premium`**
   → içine 6. adımdaki ürünü ekle.
   ❗ Ad birebir `premium` olmalı; kod bu adı arıyor.
8. **Offerings** → **+ New** → Identifier: `default` → **Make current** →
   içine bir **Package** ekle (tipi: Monthly) ve ürünü ona bağla.
   ❗ Uygulama `current` offering'in **ilk paketini** okuyor.

### 3.4 Webhook
9. **Integrations** → **Webhooks** → **+ Add**
   - URL: `https://atlas-of-style.onrender.com/api/revenuecat/webhook`
   - **Authorization header**: uzun rastgele bir dizge üret
     (örn. `openssl rand -hex 32`), buraya yapıştır ve **aynısını sakla**.

### 3.5 Anahtarlar
10. **API keys** → **Public app-specific API key (App Store)** → kopyala.
11. Render → servis → **Environment** → **Add Environment Variable**:
    - `REVENUECAT_WEBHOOK_SECRET` = 9. adımdaki dizge
12. Kendi bilgisayarında proje kökünde `.env` dosyasına:
    - `VITE_REVENUECAT_IOS_KEY=<10. adımdaki genel anahtar>`
    ❗ Bu dosya git'e girmez (`.gitignore`'da).

---

## 4 · Xcode: uygulamayı telefonunda çalıştırma (30 dakika)

### 4.1 Hazırlık (Mac'te, proje klasöründe)
```bash
git pull
npm install
npm run build
npx cap sync ios
npx cap open ios
```
Son komut Xcode'u açar. `ios/` klasörü depoda yok; ilk sefer
`npx cap add ios` gerekebilir — `npx cap sync ios` hata verirse onu çalıştır.

### 4.2 İmzalama
1. Xcode solda **App** projesine tıkla → **Signing & Capabilities**.
2. **Automatically manage signing** işaretli olsun.
3. **Team**: kendi Apple geliştirici hesabını seç.
4. **Bundle Identifier**: `com.atlasofstyle.app` olmalı.

### 4.3 Konum izni metni
5. Solda `App/Info.plist` dosyasını aç.
6. Herhangi bir satıra sağ tık → **Add Row**.
7. Anahtar: `Privacy - Location When In Use Usage Description`
   (ham adı `NSLocationWhenInUseUsageDescription`).
8. Değer olarak `docs/ios-location-permission.md` içindeki **Türkçe** metni
   yapıştır. Diğer beş dil için `InfoPlist.strings` dosyaları gerekir; o adım
   App Store'a göndermeden önce, ayrı yapılır.

### 4.4 Telefonda çalıştır
9. iPhone'u USB ile bağla. Telefonda **Bu bilgisayara güven** çıkarsa onayla.
10. Xcode'un üst ortasındaki cihaz seçiciden **kendi iPhone'unu** seç.
11. **▶ (Run)** düğmesine bas.
12. İlk seferde telefonda "Güvenilmeyen geliştirici" uyarısı çıkar:
    iPhone → **Ayarlar → Genel → VPN ve Cihaz Yönetimi** → kendi hesabını
    seç → **Güven**.
13. Tekrar **Run**.

❗ Satın alma bu aşamada çalışmaz: RevenueCat anahtarı ve App Store Connect
ürünü tamamlanmadan paywall "yalnızca iPhone uygulamasından alınabiliyor"
der. Uygulamanın geri kalanı normal çalışır.

### 4.5 Sık karşılaşılan iki hata
- **"Signing for App requires a development team"** → 4.2'deki Team seçimi
  yapılmamış.
- **Beyaz ekran açılıyor** → `npm run build` çalıştırılmadan `npx cap sync`
  yapılmış. İkisini sırayla tekrarla.
