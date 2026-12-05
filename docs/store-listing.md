# Mağaza metni

App Store Connect'e girilecek metin. Uygulamanın içindeki vaat cümlesi
(`heroPromise`) ile aynı olmalı, yoksa indiren kişi beklediğinden başka bir
şey açıyor.

## Konum

Uygulama ne moda tarihi arşivi ne de gezi rehberi; ikisinin kesiştiği yerde
duruyor: **gideceğin yere nasıl giyinerek gidersin.** Gezi verisi (ay şeridi,
yemek, duraklar, görgü notları) bu sorunun parçası olduğu için var, kendi
başına bir rehber olmak için değil.

Mağaza metni bunu söylemeli. "Moda müzesi" demek indirme getirmiyor çünkü bir
ihtiyaç adlandırmıyor.

## Vaat cümlesi — altı dil

| Dil | Cümle |
| --- | --- |
| tr | Nereye gidiyorsan oraya göre giyin |
| en | Dress for where you are going |
| zh | 去哪里，就按那里的样子穿 |
| hi | जहाँ जा रहे हैं, वहाँ के हिसाब से पहनिए |
| es | Vístete para el lugar al que vas |
| ar | البس على قدر المكان الذي تقصده |

## Türkçe

**Ad (30 karakter):** `Atlas of Style`

**Alt başlık (30 karakter):** `Gideceğin yere göre giyin`

**Anahtar kelimeler (100 karakter, virgülle, boşluksuz):**
`bavul,seyahat,gezi,kıyafet,stil,moda,ülke,görgü,bahşiş,kültür,tatil,valiz,ne giyilir`

**Açıklama:**

```
Yirmi beş ülke. Her biri için giyim dili, görgü kuralları, ay ay iklim ve
bavulunda ne olması gerektiği.

Atlas of Style bir gezi rehberi değil; gideceğin yere nasıl giyinerek
gideceğini söyleyen bir atlas.

NE GİYMELİYİM
Ülkeyi ve ayı seç, o iklime ve o kültüre uygun bavul listesini al.

GİYİM DİLİ
Doksan dokuz stil imzası: kaftan, tartan, áo dài, Aran kazağı, adire. Her
birinin nereden geldiği ve bugün ne anlattığı.

GİTMEDEN BİLİNMESİ GEREKENLER
Her ülkede aynı dört soru cevaplanıyor: ne giyilir, nasıl selamlaşılır,
hesap ve bahşiş nasıl işler, hangi yerel âdet şaşırtır.

NE ZAMAN GİDİLİR
Yirmi beş ülke için ay ay durum. Uygulama bulunduğun ayı bilir ve o ay
mevsimi tutan yerleri önce gösterir.

NE YENİR, NE GEZİLİR
Ülke başına altı yemek ve yedi durak. Reklam yok, sponsorlu liste yok.

PASAPORT VE GÜNLÜK
Açtığın her ülke pasaportuna damga bırakır. Bulunduğun yerden damga
alabilir, kendi notlarını tutabilirsin. Konumun telefonundan çıkmaz.

ALTI DİL
Türkçe, İngilizce, Çince, Hintçe, İspanyolca ve Arapça.
```

## English

**Name:** `Atlas of Style`

**Subtitle:** `Dress for where you are going`

**Keywords:**
`packing,travel,outfit,style,fashion,country,etiquette,tipping,culture,trip,what to wear`

**Description:**

```
Twenty-five countries. For each one: the dress language, the etiquette, the
month-by-month climate and what belongs in your bag.

Atlas of Style is not a travel guide. It is an atlas of how to dress for the
place you are going to.

WHAT SHOULD I WEAR
Pick a country and a month and get the packing list for that climate and
that culture.

THE DRESS LANGUAGE
Ninety-nine style signatures: the kaftan, tartan, áo dài, the Aran jumper,
adire. Where each came from and what it says now.

WHAT TO KNOW BEFORE YOU GO
Every country answers the same four questions: what to wear, how people
greet, how the bill and the tip work, and the local custom that catches
visitors out.

WHEN TO GO
A month-by-month reading for all twenty-five. The app knows what month it
is and leads with the countries that are in season.

WHAT TO EAT, WHAT TO DO
Six dishes and seven places per country. No adverts, no sponsored listings.

PASSPORT AND JOURNAL
Every country you open stamps your passport. You can collect a stamp from
where you are standing and keep your own notes. Your location never leaves
the phone.

SIX LANGUAGES
Turkish, English, Chinese, Hindi, Spanish and Arabic.
```

## Diğer dört dil

Vaat cümlesi ve alt başlık yukarıdaki tabloda. Açıklama metni İngilizceden
çevrilebilir; uygulamanın içindeki karşılıkları `src/i18n.ts` dosyasında
`heroPromise` ve `heroSubtitle` anahtarlarında duruyor.

## Ekran görüntüleri — önerilen sıra

Mağazada ilk iki görsel kararı veriyor; ikisi de vaadi göstermeli.

1. **Ne giymeliyim** — ülke ve ay seçili, bavul listesi görünür
2. **Ülke kapağı** — fotoğraf ve stil imzaları
3. **Gitmeden bilinmesi gerekenler** — dört görgü notu
4. **Ay şeridi** — ne zaman gidilir
5. **Harita ve pasaport**
