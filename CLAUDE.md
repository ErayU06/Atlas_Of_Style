# Atlas of Style — çalışma kuralları

Bu dosya Claude Code için. Her oturumun başında okunur.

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

## Dallar

- **`main`'e yazma, `main`'e birleştirme yapma.** Uygulama App Store'da canlı.
- Çalışma kendi dalında yapılır, iş bitince o dala push edilir.
- Pull request yalnızca açıkça istendiğinde açılır.

## Canlı sistem

- Canlı veritabanına ve Render ayarlarına dokunma, orada komut çalıştırma.
- Backend değişikliği **yalnızca eklemeli** olur: mevcut API, tablo ve alanlar
  silinmez, adı değiştirilmez. App Store'daki eski sürüm çalışmaya devam
  etmeli.
- Mevcut kullanıcı verisini bozacak değişiklik yapılmaz.
- Backend değişikliği gerektiren her şey ayrıca liste hâlinde bildirilir.

## Görseller

- Gerçek kişi fotoğrafı, marka logosu, tasarımcı monogramı/imza deseni yok.
- Okunabilir yazı yok: tabela, afiş, plaka, filigran, sokak levhası, araç yazısı.
- Üçüncü tarafın duvar resmi/sokak sanatı yok.
- Görsel hakkı iddia edilen yapılar kadraja girmez: Sydney Opera Binası,
  Rio'daki Kurtarıcı İsa heykeli (telif 2031'e kadar), yerli oyma ve totemler.
- Üretilen her insan figürü kurgusaldır ve gerçek bir kişiye benzememelidir;
  yayından önce ters görsel aramadan geçirilir.
- Ayrıntı: `docs/image-prompts.md`, `docs/image-replacement.md`, `CREDITS.md`.

## İçerik

- Özel ticari işletme adı (dükkân, kafe, restoran, otel) yazılmaz. Cadde,
  semt, park, müze ve halka açık çarşı adları serbesttir.
- Editoryal metinde marka adını olgusal olarak anmak serbesttir
  ("Zara'nın doğduğu ülke"); marka onayı ima edilmez.

## Çalışma düzeni

- Önce plan sun, onay gelince kodla.
