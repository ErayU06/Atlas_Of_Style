# Atlas of Style — çalışma kuralları

Bu dosya Claude Code için. Her oturumun başında okunur.

## Oturum başı

- **İlk iş `PROGRESS.md`'yi oku.** Projenin güncel durumu, alınan kararlar,
  kalan işler, bakiye ve teknik tuzaklar orada. Oturum bitmeden de orayı
  güncelle; yazılmayan şey bir sonraki oturumda kaybolur.
- Önce plan sun, onay gelince kodla.

## Canlıya dokunma

> **GÜNCELLENDİ (2026-12-23): canlı kaynağı artık `main`.**
> `main`, `claude/redesign-dark-demo`'nun bulunduğu noktaya (`eb33a75`)
> fast-forward edildi. Canlıya `main`'den çıkılır; deploy'u Eray
> Render'dan elle yapar (Auto-Deploy kapalı, push ≠ deploy).

- **`claude/redesign-dark-demo`'ya push serbest.** İzin istemeye gerek yok,
  haber vermeye de: burası çalışma dalı, canlının kaynağı değil.
- **Deploy'u yalnızca Eray yapar.** Sen hiçbir koşulda deploy etmezsin.
- **`main`'e yalnızca Eray o iş için açıkça isteyince push edilir.** Bir
  kez verilen izin sonraki push'u kapsamaz. Push yalnızca fast-forward
  olur; değilse durulur ve sorulur. `main`'e force-push yapılmaz.
- Push serbest olması *ne yaptığını anlatmaktan* muaf tutmaz: deploy
  edildiğinde ne değişeceğini her zaman söyle. Özellikle API davranışı,
  veritabanı şeması, sunucu yapılandırması ve web arayüzü — Render aynı
  serviste `dist/public`'i de sunuyor, yani deploy sonrası
  `atlas-of-style.onrender.com` `main`'deki arayüzü gösteriyor. iOS
  uygulaması kendi paketini taşıdığı için ondan etkilenmiyor.

## Dal düzeni

- **`main` canlının kaynağı.** Oraya yalnızca kullanıcının açık isteğiyle,
  `claude/redesign-dark-demo`'dan fast-forward ile geçilir.
- **`claude/redesign-dark-demo` çalışma (birleştirme) dalı.** Buraya
  **doğrudan yeni özellik push'lanmaz.**
- Yeni her özellik, çalışma dalından açılan **ayrı bir dalda** geliştirilir
  (`claude/daily-outfit` gibi). Geliştirme boyunca push oraya yapılır.
- Özellik bitince: ne değiştiği, **web'i ve uygulamayı nasıl etkileyeceği**
  anlatılır. **Birleştirme kararını kullanıcı verir**; birleştirmeyi sen
  kendiliğinden yapmazsın.
- Çalışma dalına yalnızca şunlar doğrudan gidebilir: belge güncellemesi
  (`PROGRESS.md`, `CLAUDE.md`, `docs/`), görsel/veri tamamlama, ve
  kullanıcının açıkça o dalda istediği düzeltmeler. Bunlar için izin
  beklenmez; ne yapıldığı anlatılır.
- Canlıya geçiş **yalnızca kullanıcının açık onayıyla** olur. "Bitti, yayına
  alabilir miyim?" diye sormak bile onay değildir; onayı kullanıcı verir.
- Canlı veritabanına ve Render ayarlarına dokunma, orada komut çalıştırma.
- Backend değişikliği **yalnızca eklemeli** olur: mevcut API, tablo ve alanlar
  silinmez, adı değiştirilmez. App Store'daki eski sürüm çalışmaya devam
  etmeli.
- Mevcut kullanıcı verisini bozacak değişiklik yapılmaz.
- Backend değişikliği gerektiren her şey ayrıca liste hâlinde bildirilir.
- **Bir API girdi şeması gevşetilebilir, sıkılaştırılamaz.** Yayındaki sürüm
  güncellenemiyor; sunucu ondan daha fazlasını isterse o sürüm bugünden
  itibaren bozulur. Yeni kural istemciye konur, sunucuya değil.
  `api/legacy-contract.test.ts` bu sözleşmeyi koruyor; şemaya dokunan
  testi de çalıştırır.

## Para harcama

- **Ücretli bir servise (Gemini API vb.) açık onay almadan tek bir istek bile
  gönderme.** Test isteği de istektir.
- Onay istemeden önce maliyet tahmini ver: kaç çağrı, çağrı başına kaç lira
  (**KDV dahil**), deneme ve ıskarta payı eklenmiş toplam, işlemden sonra
  kalacak bakiye.
- Ölçülmüş birim maliyetler ve ızgara hilesi `PROGRESS.md` → Maliyet
  bölümünde. Tahmini oradan kur, hafızadan değil.
- Bakiye yetmiyorsa iş başlatılmaz; eksik tutar söylenir, karar kullanıcıya
  aittir.

## Gizli bilgi

- **API anahtarını ya da başka bir gizli bilgiyi hiçbir dosyaya, commit'e,
  PR'a, log'a ya da mesaja yazma.** Kısmen maskelenmiş hâli de yazılmaz.
- Anahtar bulut ortamının ağ gizli bilgisi olarak duruyor; istekler
  `Authorization` başlığı olmadan atılır, vekil kendisi ekler. Anahtarı
  dosyaya kopyalama ihtiyacı doğuyorsa yanlış yoldasın.

## Gizlilik politikası

- **Gizlilik politikası koddan geri kalamaz.** Aşağıdakilerden biri olursa
  aynı turda `src/i18n.ts` içindeki `pp*` metinleri **altı dilde**
  güncellenir ve kullanıcıya App Store Connect'teki **App Privacy**
  cevaplarının da değişmesi gerektiği hatırlatılır:
  - yeni bir üçüncü taraf servis, SDK ya da API eklenmesi
  - kullanıcıdan yeni bir veri istenmesi (alan, izin, soru)
  - veritabanında kişisel veri tutan yeni bir sütun ya da tablo
  - verinin gittiği yerin değişmesi (yeni sunucu, yeni ülke, yeni işleyen)
  - para, satın alma ya da abonelikle ilgili her değişiklik
  - konum, kamera, bildirim gibi bir cihaz izninin kullanılmaya başlanması
- Politika bir pazarlama metni değil: **ne topladığımızı, nereye gittiğini
  ve kimin gördüğünü** somut yazar. "Gerekebilir", "zaman zaman" gibi
  kaçamak ifade kullanılmaz.
- Değişiklikte `ppUpdated` tarihi de güncellenir.
- Politika metni ekranda `src/pages/PrivacyPolicy.tsx`'teki `sections`
  dizisinden kuruluyor; yeni anahtar eklenince oraya da yazılmalı, yoksa
  metin sözlükte durur ama kimse görmez.

## Commit ve atıf

- **Commit mesajlarına AI atıfı ekleme.** `Co-Authored-By: Claude`,
  `Claude-Session:`, `🤖 Generated with [Claude Code]` ve benzeri hiçbir satır
  yazılmayacak. `.claude/settings.json` içinde `includeCoAuthoredBy: false`
  ayarlı; bu dosya da aynı kuralı sözle tekrar eder.
- Commit yazarı ve committer **daima** `ErayU06 <eray.ulusoyy@gmail.com>`
  olacak. Konteynerdeki varsayılan git kimliği buluta ait, kullanılmayacak:

  ```
  git config user.name  "ErayU06"
  git config user.email "eray.ulusoyy@gmail.com"
  ```

- PR açıklamalarına da AI atıf bloğu eklenmeyecek.
- Pull request yalnızca açıkça istendiğinde açılır.

## Görseller

> **GÜNCELLENDİ (2026-12-08): gezi görsellerinde uzak insan serbest.**
> Eski kural "hiç insan yok" idi ve sahneler cansız çıkıyordu.

**Yasak (değişmedi):**
- Marka logosu, marka adı, tasarımcı monogramı/imza deseni.
- **Okunabilir** yazı: tabela, afiş, plaka, filigran, menü, fiyat etiketi.
- Yakın plan ya da tanınabilir yüz; gerçek bir kişiye benzeyen figür.
- Üçüncü tarafın duvar resmi / sokak sanatı.
- Görsel hakkı iddia edilen yapılar: Sydney Opera Binası, Rio'daki Kurtarıcı
  İsa heykeli (telif 2031'e kadar), yerli oyma ve totemler.

**Serbest (yeni):**
- Uzakta, küçük, yüzü seçilemeyen insanlar ve kalabalıklar — sokakta,
  pazarda, sahilde, meydanda. Sahne bununla canlanıyor.
- Okunamayacak kadar uzak ya da bulanık tabelalar. Ölçü: **okunabiliyorsa
  yasak.** Harf şekli seçiliyorsa yeterince uzak değildir.

**Ayrım:** *moda* görsellerinde (imza, dönem, kapak) figür hâlâ öne çıkıyor;
orada kural değişmedi — figür kurgusal, **yüz net**, bulanıklaştırma yok,
yayından önce ters görsel aramadan geçer. Yeni gevşeme yalnızca **gezi**
görselleri için: yemek, durak, şehir.
- **Teslim etmeden önce her görseli %400 yakınlaştırıp tara:** yaka etiketi,
  cep etiketi, bulanık mağaza yazısı sık kaçıyor. Partiye girmeden önce tek
  test görseli üret.
- Ayrıntı: `docs/image-prompts.md`, `docs/image-replacement.md`, `CREDITS.md`.

## İçerik

- Özel ticari işletme adı (dükkân, kafe, restoran, otel) yazılmaz. Cadde,
  semt, park, müze ve halka açık çarşı adları serbesttir. Hukuki risk
  ihtimali varsa o kayıt hiç girmez.
- Fiyat ve çalışma saati yazılmaz.
- Editoryal metinde marka adını olgusal olarak anmak serbesttir
  ("Zara'nın doğduğu ülke"); marka onayı ima edilmez.
- Görgü notlarında ilk üç slot sabit ve aynı sırada: ① ne giyilir
  ② nasıl selamlaşılır ③ hesap ve bahşiş. Sonrası yerel âdet.
- Çok dilli veri **konuma göre** birleşiyor: temel dosyada `tr`/`en`, kardeş
  `*-i18n-*.ts` dosyasında diğer diller. İki dosyadaki girdi sırası birebir
  aynı kalmalı; sayıları her değişiklikten sonra karşılaştır.

## Tasarım

- Yeni arayüz denemesi doğrudan uygulamaya girmez: `/demo-*` rotasında kurulur,
  gösterilir, onay gelince taşınır.
- Punto yalnızca yedi basamaktan seçilir: `10 · 13 · 15 · 17 · 21 · 27 · 34`.
  Yeni basamak eklenirse `src/lib/utils.ts` içindeki tailwind-merge listesine de
  yazılmalı, yoksa sınıf sessizce siliniyor.
- Tıklayınca başka bir yere götürmeyen şey kart olmaz.
- Aynı sayfadaki farklı içerik türleri farklı biçim alır; hepsi aynı kartta
  dizilirse metin yığınına dönüyor.

## Kod

- Tip kontrolü: `npx tsc --noEmit -p tsconfig.app.json`. `npm run check`
  `main`'den gelen eski `baseUrl` uyarısı yüzünden hata veriyor.
- Prettier'i `src/data/countries.ts`, `src/data/cities.ts`,
  `src/components/SmartImage.tsx` üzerinde çalıştırma — tek tırnak stili
  yüzünden devasa alakasız diff çıkıyor.
- Diğer tuzaklar `PROGRESS.md` → Teknik notlar bölümünde.
