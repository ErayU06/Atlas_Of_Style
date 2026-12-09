# iOS konum izni — yapılması gerekenler

Coğrafi damga (`src/components/GeoStampButton.tsx`) tarayıcının
`navigator.geolocation` API'sini kullanıyor. iOS'ta WKWebView bu çağrıyı
ancak Info.plist'te bir amaç metni varsa karşılar; metin yoksa izin
penceresi hiç açılmaz ve çağrı sessizce başarısız olur.

> **BİTTİ (2026-12-09).** `ios/` artık depoda. Amaç metni `Info.plist`'e
> (İngilizce, temel dil) ve altı dilin `InfoPlist.strings` dosyalarına
> yazıldı, Xcode projesine bağlandı. Aşağısı ne yapıldığının kaydı;
> Xcode'da elle yapılacak bir şey kalmadı.

## 1. Info.plist'e amaç metni

`ios/App/App/Info.plist` içine:

```xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>Bulunduğun ülkeyi Moda Pasaportu'na damgalamak için konumun yalnızca sen "Buradayım" dediğinde okunur. Konumun telefonundan dışarı çıkmaz.</string>
```

Apple yerelleştirilmiş amaç metinlerini `InfoPlist.strings` dosyalarından
okur. Altı dil için karşılıkları:

| Dil | Metin |
|---|---|
| en | Your location is read only when you tap "I am here", to stamp the country you are in into your Fashion Passport. It never leaves your phone. |
| zh | 仅当您点按"我在这里"时才会读取位置，用于将您所在的国家盖章到时尚护照上。位置不会离开您的手机。 |
| hi | आपकी लोकेशन सिर्फ़ तब पढ़ी जाती है जब आप "मैं यहाँ हूँ" दबाते हैं, ताकि आप जिस देश में हैं उसकी मुहर फ़ैशन पासपोर्ट पर लग सके। यह आपके फ़ोन से बाहर नहीं जाती। |
| es | Tu ubicación se lee solo cuando pulsas "Estoy aquí", para sellar en tu Pasaporte de Estilo el país en el que estás. Nunca sale de tu teléfono. |
| ar | يُقرأ موقعك فقط عند ضغطك على "أنا هنا"، لختم البلد الذي أنت فيه في جواز الأناقة. ولا يغادر هاتفك أبدًا. |

**`NSLocationAlwaysAndWhenInUseUsageDescription` ekleme.** Arka planda
konum okunmuyor; o anahtarı eklemek App Store incelemesinde kullanılmayan
bir yetki istemek anlamına gelir.

## 2. App Store Connect — gizlilik beyanı

Koordinat cihazdan çıkmıyor: sunucuya gönderilmiyor, kaydedilmiyor,
üçüncü tarafa verilmiyor. Hesaba yazılan tek şey damganın sonucu (ülke ve
tarih), ki bu zaten "User Content" başlığı altında beyan edilmiş durumda.

Apple'ın kuralına göre yalnızca cihazda işlenen ve cihazdan dışarı
gönderilmeyen veri "toplanmış" sayılmıyor; bu durumda **Location'ı
toplanan veri olarak işaretlemen gerekmeyebilir.** Yine de bunu kendi
hesabından App Store Connect > App Privacy ekranında teyit et — karar
senin beyanın, buradaki not bir hukuki görüş değil.

Uygulama içi gizlilik metni güncellendi: `ppLocationT` başlıklı yeni bölüm
konumun ne zaman istendiğini, cihazdan çıkmadığını ve izin verilmezse
uygulamanın geri kalanının çalıştığını altı dilde anlatıyor.

## 3. Android

`android/app/src/main/AndroidManifest.xml` içine:

```xml
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```

`ACCESS_FINE_LOCATION` gerekmiyor: eşleştirme ülke düzeyinde yapılıyor ve
`enableHighAccuracy: false` ile isteniyor. Dar olanı istemek hem incelemede
hem kullanıcıda daha az soru doğurur.


## 3. Yapılanlar (2026-12-09)

- `ios/App/App/Info.plist` → `NSLocationWhenInUseUsageDescription`,
  **İngilizce** (`CFBundleDevelopmentRegion` = `en`, yani yedek metin bu).
- `ios/App/App/{en,tr,zh-Hans,hi,es,ar}.lproj/InfoPlist.strings` —
  UTF-16LE + BOM, Xcode'un `.strings` için beklediği kodlama.
- `project.pbxproj`: altı dosya için `PBXFileReference`, bunları toplayan
  bir `PBXVariantGroup`, `PBXBuildFile` kaydı, Resources derleme aşamasına
  ekleme, App grubunun children listesine ekleme ve
  `knownRegions = (en, Base, tr, zh-Hans, hi, es, ar)`.
- Doğrulama: pbxproj'daki tüm kimlik referansları çözülüyor, süslü
  parantez ve parantez dengeli, altı dosya diskte, `Info.plist` geçerli XML.

**Yan etki (istenen):** `.lproj` klasörleri uygulamayı iOS'a altı dilde
yerelleşmiş gösterir; App Store sayfasında da diller bu listeden okunur.

**Bir şey ters giderse tek komutla geri alınır:**
```bash
git checkout ios/App/App.xcodeproj/project.pbxproj
```
