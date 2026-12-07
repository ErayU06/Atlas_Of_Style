# Yayına kadar adım adım

Teknik ayrıntı değil, **ne tıklayacağın** yazıyor. Sırayla git.

---

> **Bu ilk sırada, çünkü** şifre sıfırlama `password_resets` tablosunu
> kullanıyor ve o tablo bu göçle geliyor. Göç yapılmadan test edilemez.

## 1 · Veritabanı göçleri (20 dakika)

Üç göç bekliyor: `0006` (abonelik alanları), `0007` (e-posta benzersizliği),
`0008` (şifre sıfırlama tablosu). Hepsi **yalnızca ekleme** — hiçbir sütun
silinmiyor, adı değişmiyor.

### 1.1 Önce yedek al
Render → veritabanı servisin → **Backups** → **Create backup** (ya da
**Recovery** sekmesindeki anlık yedek). Bitmesini bekle.

### 1.2 Çakışma kontrolü (`0007` için şart)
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

### 1.3 Göçleri çalıştır

Kendi bilgisayarında, proje klasöründe:

```bash
git pull
npm install
DATABASE_URL="<External Database URL>" npm run db:check
```

Bu **hiçbir şey yazmaz**, yalnızca söyler: hangi sunucuya bağlandığını,
hangi göçlerin uygulandığını, hangilerinin uygulanacağını. Çıktının ilk
satırlarında sunucu adını gör — Render'daki veritabanıyla aynı mı?

Beklenen: `0000`–`0004` yanında ✓, `0005`–`0008` yanında → (uygulanacak).

Doğruysa uygula:

```bash
DATABASE_URL="<External Database URL>" npm run db:migrate:verbose
```

Sonunda dört satırın da ✓ olması ve **"Veritabanı hazır."** yazması gerekiyor.

`External Database URL`'i Render → veritabanı → **Connections** altından
kopyalarsın. **İç (Internal) adresi kullanma** — o yalnızca Render'ın
içinden çözülür, dışarıdan bağlantı sessizce asılı kalır.

⚠️ **`npm run db:push` ÇALIŞTIRMA.** O komut şemayı karşılaştırıp sütun
düşürebiliyor.

> `npm run db:migrate` (drizzle-kit) de aynı işi yapıyor ama hangi
> veritabanına bağlandığını yazmıyor ve bir şey uygulamadığında sessizce
> çıkıyor. `db:migrate:verbose` onun yerine kullanılıyor; kayıt tutma
> biçimi birebir aynı (`drizzle.__drizzle_migrations`), yalnızca konuşuyor.

### 1.4 Doğrula
Yine `psql` ile:

```sql
SELECT column_name FROM information_schema.columns
WHERE table_name='users' AND column_name LIKE 'premium%';

SELECT to_regclass('password_resets');

SELECT indexname FROM pg_indexes WHERE tablename='users';
```

Sırasıyla: dört satır · `password_resets` · listede `users_email_lower_uniq`.

### 1.5 Sunucuyu yayına al
Render → servis → **Manual Deploy** → **Deploy latest commit**.
(Dalı `claude/redesign-dark-demo` olarak ayarlaman gerekir; `main`'e
birleştirme **yapma**.)

### Geri alma
Sütunlar düşürülmez. Bir şey ters giderse sunucuyu önceki commit'e döndür;
yeni sütunlar boş durur, eski kod onları okumaz, kimse etkilenmez.

---

## 2 · Xcode: uygulamayı telefonuna kur (30 dakika)

### 2.1 Hazırlık (Mac'te, proje klasöründe)
```bash
git pull
npm install
npm run build
npx cap sync ios
npx cap open ios
```
Son komut Xcode'u açar. `ios/` klasörü depoda yok; ilk sefer
`npx cap add ios` gerekebilir — `npx cap sync ios` hata verirse onu çalıştır.

### 2.2 İmzalama
1. Xcode solda **App** projesine tıkla → **Signing & Capabilities**.
2. **Automatically manage signing** işaretli olsun.
3. **Team**: kendi Apple geliştirici hesabını seç.
4. **Bundle Identifier**: `com.atlasofstyle.app` olmalı.

### 2.3 Konum izni metni
5. Solda `App/Info.plist` dosyasını aç.
6. Herhangi bir satıra sağ tık → **Add Row**.
7. Anahtar: `Privacy - Location When In Use Usage Description`
   (ham adı `NSLocationWhenInUseUsageDescription`).
8. Değer olarak `docs/ios-location-permission.md` içindeki **Türkçe** metni
   yapıştır. Diğer beş dil için `InfoPlist.strings` dosyaları gerekir; o adım
   App Store'a göndermeden önce, ayrı yapılır.

### 2.4 Telefonda çalıştır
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

### 2.5 Sık karşılaşılan iki hata
- **"Signing for App requires a development team"** → 4.2'deki Team seçimi
  yapılmamış.
- **Beyaz ekran açılıyor** → `npm run build` çalıştırılmadan `npx cap sync`
  yapılmış. İkisini sırayla tekrarla.

---

## 3 · Şifre sıfırlamayı telefonda dene (10 dakika)

Göçler yapıldı, sunucu yayında ve uygulama 2. adımda telefonuna kuruldu.
Testi **telefondan** yapıyorsun, tarayıcıdan değil.

1. Telefondaki uygulamada alt menüden **Profil** → **Giriş yap / Kayıt ol**.
2. **Kayıt Ol** sekmesi: bir kullanıcı adı, **gerçek bir Gmail adresi** ve
   şifre (en az 8 karakter, harf ve rakam karışık). **Hesap oluştur**.
3. Profil → aşağı in → **Çıkış yap**.
4. Tekrar **Giriş yap** → **Giriş Yap** sekmesi → **"Şifreni mi unuttun?"**
5. Aynı Gmail adresini yaz → **Bağlantı gönder**.
   Ekranda "posta `hesap@erayulusoy.com` adresinden gelir" yazacak.
6. Telefonda Gmail uygulamasını aç. Üç olasılık:
   - **Gelen kutusunda** → iyi.
   - **Spam'de** → işaretle, gelen kutusuna taşı, sonra 7. adımı yap.
   - **Hiç gelmedi** → Resend panelinde **Logs**'a bak; orada "delivered"
     ya da bir hata yazar.
7. **Teslimat sağlamasını bilgisayardan yap** (telefonda başlık görünmez):
   aynı postayı bilgisayarda Gmail'de aç → üç nokta → **"Orijinali göster"**.
   Üstte şunlar olmalı:
   ```
   SPF:   PASS
   DKIM:  PASS   ... header.i=@erayulusoy.com
   DMARC: PASS
   ```
   ❗ DKIM satırında **`@erayulusoy.com`** yazmalı, alt alan adı değil.
   Alan adındaki DMARC katı hizalama (`adkim=s`) ve `p=reject` ile yayında;
   alt alan adından gönderilirse posta teslim edilmez, spam'e bile düşmez.
   Böyle bir durumda Render'daki `RESET_FROM_EMAIL` değerini kontrol et:
   tam olarak `Atlas of Style <hesap@erayulusoy.com>` olmalı.
8. Telefondan bağlantıya dokun → tarayıcı açılır → yeni şifre belirle.
9. Uygulamaya dön, **yeni şifreyle** gir. Eski şifre artık çalışmamalı.
10. Bir de Outlook/Hotmail adresiyle 2-7 arasını tekrarla.

---

> **En sona bırakıldı**, çünkü App Store Connect'te abonelik ürününün
> oluşturulmuş olmasını gerektiriyor; onu uygulama bitince yapacaksın.

## 4 · RevenueCat kurulumu (45 dakika)

### 4.1 Hesap ve proje
1. `revenuecat.com` → ücretsiz hesap aç.
2. **Create new project** → ad: `Atlas of Style`.

### 4.2 Uygulamayı bağla
3. Sol menü → **Apps** → **+ New** → **App Store**.
4. **App Bundle ID**: `com.atlasofstyle.app`
5. İki şey isteyecek:
   - **App-Specific Shared Secret**: App Store Connect → uygulaman →
     **App Information** → sayfanın altında **App-Specific Shared Secret** →
     **Manage** → oluştur → kopyala → RevenueCat'e yapıştır.
   - **In-App Purchase Key (.p8)**: App Store Connect → **Users and Access** →
     **Integrations** → **In-App Purchase** → **+** → anahtar üret → `.p8`
     dosyasını indir (**bir kez indirilir**) → RevenueCat'e yükle.

### 4.3 Ürün, yetki, offering
6. **Products** → **+ New** → Store: App Store →
   Product ID: `com.atlasofstyle.app.premium.monthly`
   *(bu ürünün App Store Connect'te önce oluşturulmuş olması gerekir — 4. adım)*
7. **Entitlements** → **+ New** → Identifier: **tam olarak `premium`**
   → içine 6. adımdaki ürünü ekle.
   ❗ Ad birebir `premium` olmalı; kod bu adı arıyor.
8. **Offerings** → **+ New** → Identifier: `default` → **Make current** →
   içine bir **Package** ekle (tipi: Monthly) ve ürünü ona bağla.
   ❗ Uygulama `current` offering'in **ilk paketini** okuyor.

### 4.4 Webhook
9. **Integrations** → **Webhooks** → **+ Add**
   - URL: `https://atlas-of-style.onrender.com/api/revenuecat/webhook`
   - **Authorization header**: uzun rastgele bir dizge üret
     (örn. `openssl rand -hex 32`), buraya yapıştır ve **aynısını sakla**.

### 4.5 Anahtarlar
10. **API keys** → **Public app-specific API key (App Store)** → kopyala.
11. Render → servis → **Environment** → **Add Environment Variable**:
    - `REVENUECAT_WEBHOOK_SECRET` = 9. adımdaki dizge
12. Kendi bilgisayarında proje kökünde `.env` dosyasına:
    - `VITE_REVENUECAT_IOS_KEY=<10. adımdaki genel anahtar>`
    ❗ Bu dosya git'e girmez (`.gitignore`'da).

---

