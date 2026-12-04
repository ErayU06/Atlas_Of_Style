import type { LocalizedText } from "@/types/country";

/**
 * Ülkelerin stil imzaları: o yerle özdeşleşmiş giysi, kesim, desen ve dokuma
 * teknikleri; her birinin nereden ve ne zaman çıktığıyla birlikte.
 *
 * YASAL SINIR:
 * - Marka adı yazılmaz. Trençkot, kaz ayağı, tartan, paisley, Breton çizgi,
 *   Aran örgü, Nehru yaka, kimono gibi şeyler **giysi ve dokuma türleridir**;
 *   bir markanın onları popülerleştirmiş olması türü sahiplendiği anlamına
 *   gelmez. Belirli bir modaevinin imza deseni ise anılmaz.
 * - Nijerya'da ankara/wax print yerine **adire** kullanılıyor: wax print
 *   desenlerinin çoğu belirli tekstil şirketlerinin telifli tasarımları.
 * - Yerli halklara ait kutsal ya da kısıtlı motifler kullanılmaz.
 * - Tarihler doğrulanabilir olanlarla sınırlı; kesin olmayan yerlerde yüzyıl
 *   ya da dönem adı veriliyor.
 *
 * Diller: tr ve en burada; zh/hi/es/ar `country-signatures-i18n-1.ts` ve
 * `-2.ts` dosyalarında, modül yüklenirken sıraya göre birleştiriliyor.
 */

export interface StyleSignature {
  name: LocalizedText;
  /** Kısa dönem etiketi: "1914-18, Batı Cephesi" gibi. */
  era: LocalizedText;
  desc: LocalizedText;
  /**
   * `public/images/sig/` altındaki kare görselin dosya adı, uzantısız.
   * Her imzada yok: ülke başına iki imza görselle anlatılıyor, diğerleri
   * metin olarak kalıyor.
   */
  image?: string;
}

export const countrySignatures: Record<string, StyleSignature[]> = {
  turkiye: [
    {
      name: { tr: "Kaftan", en: "Kaftan" },
      era: {
        tr: "Osmanlı sarayı, 15-18. yy",
        en: "Ottoman court, 15th-18th c.",
      },
      desc: {
        tr: "Önden açık, uzun ve bol üst giysi. Sarayda rütbeyi kumaşın ağırlığı ve işlemesi belirlerdi; bugünkü uzun yelek ve kimono-palto kesimlerinin atası sayılır.",
        en: "A long, loose, front-opening robe. At court rank was read from the weight and embroidery of the cloth; today's long waistcoats and kimono-coats descend from it.",
      },
      image: "turkiye-kaftan",
    },
    {
      name: { tr: "İpek ve pamuk dokuma", en: "Silk and cotton weaving" },
      era: {
        tr: "Bursa ve Denizli, 15. yy'dan beri",
        en: "Bursa and Denizli, since the 15th c.",
      },
      desc: {
        tr: "İpek yolu'nun son durağı Bursa'da dokunan kumaşlar Avrupa saraylarına gitti. Pamuklu peştamal ve dokuma havlu hâlâ aynı tezgâh mantığıyla üretiliyor.",
        en: "Cloth woven in Bursa, the last stop of the Silk Road, went to the courts of Europe. Cotton peştamal and woven towels still come off the same kind of loom.",
      },
      image: "turkiye-weave",
    },
    {
      name: { tr: "Oya ve iğne işi", en: "Oya needle lace" },
      era: {
        tr: "Anadolu, 18. yy ve öncesi",
        en: "Anatolia, 18th c. and earlier",
      },
      desc: {
        tr: "Başörtüsünün kenarına işlenen iğne oyası bir zamanlar mesaj taşırdı: motifi, takanın evli mi dul mu olduğunu söylerdi.",
        en: "The needle lace worked along a headscarf edge once carried a message: the motif said whether the wearer was married or widowed.",
      },
      image: "turkiye-oya",
    },
    {
      name: { tr: "Katmanlı şehir stili", en: "Layered city dressing" },
      era: { tr: "20. yy sonu, İstanbul", en: "Late 20th c., Istanbul" },
      desc: {
        tr: "Dört mevsimi bir günde yaşayan şehirde ince hırka, şal ve mevsimlik trençten kurulu bir sistem oluştu; gösterişten çok oranla çalışır.",
        en: "In a city that runs through four seasons in a day, a system of light cardigans, shawls and mid-season trenches took hold; it works by proportion, not display.",
      },
      image: "turkiye-layers",
    },
  ],
  france: [
    {
      name: { tr: "Breton çizgili", en: "Breton stripe" },
      era: { tr: "1858, Fransız donanması", en: "1858, French navy" },
      desc: {
        tr: "Donanma 1858'de beyaz zemin üzerine 21 lacivert çizgili bir triko tanımladı; denize düşen denizci kolay görülsün diye. 1920'lerde plaj kıyafetine, oradan günlük gardıroba geçti.",
        en: "In 1858 the navy specified a knit with twenty-one navy stripes on white, so a sailor overboard would be easy to spot. It moved to beachwear in the 1920s and into everyday dress from there.",
      },
      image: "france-breton",
    },
    {
      name: { tr: "Haute couture", en: "Haute couture" },
      era: { tr: "1858, Paris", en: "1858, Paris" },
      desc: {
        tr: "Ölçüye dikilen, tek nüsha ve elde yapılan giysinin bir meslek olarak tanımlanması. Koleksiyonu önce çizip sonra müşteriye sunma fikri burada başladı.",
        en: "The moment made-to-measure, one-off, hand-built clothing was defined as a profession. The idea of designing a collection first and showing it to clients after began here.",
      },
      image: "france-couture",
    },
    {
      name: { tr: "Kapsül gardırop", en: "The capsule wardrobe" },
      era: { tr: "1960'lar, Paris", en: "1960s, Paris" },
      desc: {
        tr: "Az sayıda iyi kesilmiş parçanın birbirine uyması fikri. Gösterişi değil orantıyı önceler: iyi bir palto, düz ayakkabı, tek aksesuar.",
        en: "The idea that a few well-cut pieces should work together. It favours proportion over display: one good coat, a flat shoe, a single accessory.",
      },
      image: "france-capsule",
    },
    {
      name: { tr: "Bere", en: "The beret" },
      era: { tr: "19. yy, Pireneler", en: "19th c., the Pyrenees" },
      desc: {
        tr: "Bere Bask çobanlarının keçe başlığıydı; 1930'larda askerî birliklerle yaygınlaştı, sonra entelektüel kimliğin simgesi oldu.",
        en: "The beret was a Basque shepherd's felted cap; military units spread it in the 1930s, after which it became shorthand for the intellectual.",
      },
      image: "france-beret",
    },
  ],
  italy: [
    {
      name: { tr: "Napoli omzu", en: "The Neapolitan shoulder" },
      era: { tr: "1930'lar, Napoli", en: "1930s, Naples" },
      desc: {
        tr: "Vatkasız, astarsız, omuz dikişi büzgülü ceket. Sıcak iklimde Londra ağırlığındaki takımı giyilebilir kılmak için geliştirildi.",
        en: "A jacket with no padding, no lining and a gathered shoulder seam. It was developed to make a London-weight suit wearable in heat.",
      },
      image: "italy-napoli",
    },
    {
      name: { tr: "Sprezzatura", en: "Sprezzatura" },
      era: { tr: "16. yy, saray kitapları", en: "16th c., court manuals" },
      desc: {
        tr: "Zahmetsiz görünme sanatı: özenle hazırlanmış ama üstünde durulmamış gibi duran giyim. Terim 1528'de bir saray kitabında tanımlandı.",
        en: "The art of looking effortless: dress prepared with care but worn as if unconsidered. The term was defined in a court manual in 1528.",
      },
      image: "italy-sprezzatura",
    },
    {
      name: { tr: "Deri işçiliği", en: "Leather craft" },
      era: {
        tr: "Floransa, 13. yy'dan beri",
        en: "Florence, since the 13th c.",
      },
      desc: {
        tr: "Bitkisel tabaklama ve elde dikiş; Arno kıyısındaki atölyelerde kurulan lonca düzeni bugünkü küçük atölye geleneğinin kaynağı.",
        en: "Vegetable tanning and hand stitching; the guild system set up in the workshops along the Arno is the source of today's small-atelier tradition.",
      },
      image: "italy-leather",
    },
    {
      name: { tr: "Yün ve kaşmir dokuma", en: "Wool and cashmere weaving" },
      era: { tr: "Biella, 19. yy", en: "Biella, 19th c." },
      desc: {
        tr: "Alp sularının yumuşaklığı yıkama aşamasında fark yarattı; bölge ince yün kumaşta bir merkeze dönüştü.",
        en: "The softness of Alpine water made the difference at the washing stage; the region became a centre for fine woollen cloth.",
      },
      image: "italy-wool",
    },
  ],
  "united-kingdom": [
    {
      name: { tr: "Trençkot", en: "Trench coat" },
      era: { tr: "1914-18, Batı Cephesi", en: "1914-18, the Western Front" },
      desc: {
        tr: "Siperlerde subay paltosu olarak doğdu. Savaştan sonra sivil gardıroba geçti ve yüz yıldır kesimi neredeyse hiç değişmedi.",
        en: "Born as an officer's coat in the trenches. It crossed into civilian dress after the war and the cut has barely moved in a century.",
      },
      image: "uk-trench",
    },
    {
      name: { tr: "Savile Row terziliği", en: "Savile Row tailoring" },
      era: { tr: "1800'ler, Londra", en: "1800s, London" },
      desc: {
        tr: "Göğüs kanvası elle şekillendirilen, omzu doğal, beli belirgin ceket. Ölçüye dikilen takımın kuralları burada yazıldı.",
        en: "A jacket with a hand-shaped chest canvas, a natural shoulder and a defined waist. The rules of the bespoke suit were written here.",
      },
      image: "uk-savile",
    },
    {
      name: { tr: "Bowler şapka", en: "The bowler hat" },
      era: { tr: "1849, Londra", en: "1849, London" },
      desc: {
        tr: "Sert keçeden, yuvarlak kalıplı, alçak şapka. Av bekçilerinin başını alçak dallardan korusun diye ısmarlandı; sonra şehirde memurun başlığı oldu.",
        en: "A low, round-crowned hat in hard felt. It was commissioned to protect gamekeepers' heads from low branches, then became the city clerk's hat.",
      },
      image: "uk-bowler",
    },
    {
      name: { tr: "Punk ve sokak", en: "Punk and the street" },
      era: { tr: "1976, Londra", en: "1976, London" },
      desc: {
        tr: "Yırtık, çengelli iğne ve el baskısı tişört; modanın yukarıdan aşağı değil aşağıdan yukarı da akabileceğini gösteren kırılma.",
        en: "Rips, safety pins and hand-printed shirts: the break that showed fashion could run from the street upward, not only from the top down.",
      },
      image: "uk-punk",
    },
  ],
  germany: [
    {
      name: { tr: "Bauhaus işlevselliği", en: "Bauhaus functionality" },
      era: {
        tr: "1919-33, Weimar ve Dessau",
        en: "1919-33, Weimar and Dessau",
      },
      desc: {
        tr: "Süslemeyi atıp işlevi öne alan tasarım dili. Giyimde karşılığı temiz çizgi, net geometri ve gereksiz detayın yokluğu.",
        en: "A design language that dropped ornament and put function first. In clothing it reads as clean lines, plain geometry and nothing superfluous.",
      },
      image: "germany-bauhaus",
    },
    {
      name: { tr: "Loden ve keçe", en: "Loden and felt" },
      era: { tr: "Alpler, 16. yy", en: "The Alps, 16th c." },
      desc: {
        tr: "Dokunduktan sonra dövülerek sıkıştırılan yün; rüzgâr ve yağmuru geçirmez. Dağ köylerinin paltosu, sonra şehir kabanı oldu.",
        en: "Wool fulled after weaving until it is dense; it turns wind and rain. The coat of mountain villages, later a city overcoat.",
      },
      image: "germany-loden",
    },
    {
      name: { tr: "Athleisure'ın kökü", en: "The roots of athleisure" },
      era: { tr: "1920'ler-70'ler", en: "1920s-70s" },
      desc: {
        tr: "Spor ayakkabı ve eşofmanın gündelik giyime karışması Almanya'daki spor malzemesi geleneğinden beslendi; Berlin sokak stili bunu dünyaya taşıdı.",
        en: "The drift of trainers and tracksuits into daily dress fed on a German sports-equipment tradition; Berlin street style carried it outward.",
      },
      image: "germany-athleisure",
    },
    {
      name: { tr: "Berlin siyahı", en: "Berlin black" },
      era: { tr: "1990 sonrası", en: "After 1990" },
      desc: {
        tr: "Duvarın yıkılmasıyla boşalan sanayi yapılarında kurulan gece kültürü; sade, siyah, teknik kumaş ağırlıklı bir gardırop doğurdu.",
        en: "The night culture that filled the industrial buildings emptied after the Wall came down produced a plain, black, technical-fabric wardrobe.",
      },
      image: "germany-black",
    },
  ],
  spain: [
    {
      name: { tr: "Flamenko volanı", en: "The flamenco flounce" },
      era: { tr: "19. yy, Endülüs", en: "19th c., Andalusia" },
      desc: {
        tr: "Kat kat volanlı etek pazar yerlerinden sahneye geçti. Hareket için tasarlandı: kumaş dansın bir parçası.",
        en: "The tiered flounced skirt moved from the market to the stage. It was made for movement: the cloth is part of the dance.",
      },
      image: "spain-flamenco",
    },
    {
      name: { tr: "Espadril", en: "Espadrille" },
      era: { tr: "13. yy, Pireneler", en: "13th c., the Pyrenees" },
      desc: {
        tr: "Jüt halat tabanlı kanvas ayakkabı. Köylü ve askerin ayakkabısıydı; 20. yy ortasında yazlık gardıroba girdi.",
        en: "A canvas shoe on a jute rope sole. It was the shoe of the peasant and the soldier; it entered the summer wardrobe mid-twentieth century.",
      },
      image: "spain-espadrille",
    },
    {
      name: { tr: "Mantón de Manila", en: "Mantón de Manila" },
      era: { tr: "18-19. yy", en: "18th-19th c." },
      desc: {
        tr: "Manila üzerinden gelen işlemeli ipek şal. Adı Filipinler'den, deseni Çin'den, kullanımı İspanya'dan: ticaretin kıyafete dönüşmesi.",
        en: "An embroidered silk shawl that arrived via Manila. Named for the Philippines, patterned in China, worn in Spain: trade turned into clothing.",
      },
      image: "spain-manton",
    },
    {
      name: { tr: "Hızlı moda merkezi", en: "The fast-fashion hub" },
      era: { tr: "1975 sonrası, Galiçya", en: "After 1975, Galicia" },
      desc: {
        tr: "Tasarımdan rafa geçen sürenin haftalara inmesi burada kuruldu; İspanyolların trendleri erken benimsemesinin pratik sebebi bu.",
        en: "The compression of design-to-shelf time into weeks was built here; it is the practical reason Spaniards adopt trends early.",
      },
      image: "spain-hub",
    },
  ],
  norway: [
    {
      name: { tr: "Selbu örgüsü", en: "Selbu knitting" },
      era: { tr: "1857, Selbu", en: "1857, Selbu" },
      desc: {
        tr: "İki renk yünle örülen sekiz köşeli yıldız. On dokuz yaşında bir kızın ördüğü bir çift eldivenle başladı, bölgenin imzası oldu.",
        en: "The eight-pointed star knitted in two colours of wool. It began with a pair of mittens made by a nineteen-year-old and became the region's signature.",
      },
      image: "norway-selbu",
    },
    {
      name: { tr: "Lusekofte", en: "Lusekofte" },
      era: { tr: "19. yy, Setesdal", en: "19th c., Setesdal" },
      desc: {
        tr: "Siyah-beyaz benekli yün ceket. Benek deseni 'bit' anlamına gelen adını halk mizahından alır; gümüş düğmeleri ailenin varlığını gösterirdi.",
        en: "A black-and-white speckled wool jacket. The speckle gives it a folk-humour name meaning 'lice'; its silver clasps showed the family's standing.",
      },
      image: "norway-lusekofte",
    },
    {
      name: { tr: "Teknik dış giyim", en: "Technical outerwear" },
      era: { tr: "20. yy ortası", en: "Mid-20th c." },
      desc: {
        tr: "Nefes alan ama su geçirmeyen katman mantığı: içte yün, ortada yalıtım, dışta rüzgârlık. Kutup seferlerinde sınandı.",
        en: "The layering logic of breathable but waterproof: wool inside, insulation in the middle, a shell outside. It was tested on polar expeditions.",
      },
      image: "norway-technical",
    },
    {
      name: { tr: "Doğal boya ve ham yün", en: "Natural dye and undyed wool" },
      era: { tr: "Geleneksel", en: "Traditional" },
      desc: {
        tr: "Krem, kum, kemik ve gri — koyunun kendi renkleri. Boyanmamış yün hem ekonomikti hem de lanolinini koruduğu için daha su iticiydi.",
        en: "Cream, sand, bone and grey: the sheep's own colours. Undyed wool was cheaper and, keeping its lanolin, shed water better.",
      },
      image: "norway-dye",
    },
  ],
  morocco: [
    {
      name: { tr: "Cellaba", en: "Djellaba" },
      era: { tr: "Ortaçağ, Mağrip", en: "Medieval, the Maghreb" },
      desc: {
        tr: "Kapüşonlu, bol, uzun kollu üst giysi. Kapüşon çöl güneşine ve kum rüzgârına karşı; kesim havalanmayı sağlıyor.",
        en: "A hooded, loose, long-sleeved robe. The hood answers desert sun and blown sand; the cut lets air move.",
      },
      image: "morocco-djellaba",
    },
    {
      name: { tr: "Babuş", en: "Babouche" },
      era: { tr: "Geleneksel", en: "Traditional" },
      desc: {
        tr: "Arkası basık, burnu sivri deri terlik. Fes'in tabakhanelerinde bitkisel tabaklanan deriden elde dikilir.",
        en: "A backless leather slipper with a pointed toe. It is hand-sewn from leather vegetable-tanned in the Fez tanneries.",
      },
      image: "morocco-babouche",
    },
    {
      name: { tr: "Zellige geometrisi", en: "Zellige geometry" },
      era: { tr: "10. yy'dan beri", en: "Since the 10th c." },
      desc: {
        tr: "Elle kesilen renkli fayans parçalarından kurulan yıldız ve çokgen örgüsü. Aynı geometri dokumada ve nakışta da görünür.",
        en: "Stars and polygons built from hand-cut glazed tile. The same geometry appears in weaving and embroidery.",
      },
      image: "morocco-zellige",
    },
    {
      name: { tr: "Toprak paleti", en: "The earth palette" },
      era: { tr: "Geleneksel", en: "Traditional" },
      desc: {
        tr: "Kil, safran, nane ve çivit — duvarın, baharatın ve boyanın renkleri doğrudan kumaşa geçer.",
        en: "Clay, saffron, mint and indigo: the colours of the wall, the spice and the dye pot pass straight into the cloth.",
      },
      image: "morocco-earth",
    },
  ],
  nigeria: [
    {
      name: { tr: "Adire", en: "Adire" },
      era: { tr: "19. yy, Yoruba", en: "19th c., Yorubaland" },
      desc: {
        tr: "Çivit rezerve boyama. Kumaş bağlanır, dikilir ya da kassava nişastasıyla kapatılır; boyadan çıkınca desen beyaz kalır.",
        en: "Indigo resist dyeing. The cloth is tied, stitched or painted with cassava starch; where it resists the dye, the pattern stays pale.",
      },
      image: "nigeria-adire",
    },
    {
      name: { tr: "Aso oke", en: "Aso oke" },
      era: { tr: "Geleneksel, Yoruba", en: "Traditional, Yoruba" },
      desc: {
        tr: "Dar tezgâhta şerit şerit dokunup birleştirilen tören kumaşı. Düğünde bütün aile aynı dokumadan giyinir.",
        en: "A ceremonial cloth woven in narrow strips and joined. At a wedding the whole family dresses from the same weave.",
      },
      image: "nigeria-asooke",
    },
    {
      name: { tr: "Gele", en: "Gele" },
      era: { tr: "Geleneksel", en: "Traditional" },
      desc: {
        tr: "Sert kumaştan katlanarak kurulan başlık. Bağlama biçimi ustalığı gösterir; tören ne kadar büyükse yapı o kadar iddialı.",
        en: "A headwrap built by folding a stiffened cloth. The tie shows skill; the bigger the occasion, the bolder the structure.",
      },
      image: "nigeria-gele",
    },
    {
      name: { tr: "Lagos sokak stili", en: "Lagos street style" },
      era: { tr: "2000'ler sonrası", en: "After the 2000s" },
      desc: {
        tr: "Geleneksel dokumanın modern kesimle birleşmesi; şehrin müzik ve tasarım sahnesi bu melezliği dışarı taşıdı.",
        en: "Traditional weave meeting modern cut; the city's music and design scene carried the hybrid outward.",
      },
      image: "nigeria-lagos",
    },
  ],
  "south-africa": [
    {
      name: { tr: "Shweshwe", en: "Shweshwe" },
      era: { tr: "19. yy", en: "19th c." },
      desc: {
        tr: "Asitle baskılanan, çivit ya da kahve zeminli küçük geometrik desenli pamuklu. Sertliği yıkandıkça açılır.",
        en: "A cotton printed with acid on an indigo or brown ground in small geometric motifs. Its stiffness softens with washing.",
      },
      image: "south-africa-shweshwe",
    },
    {
      name: { tr: "Ndebele renk geometrisi", en: "Ndebele colour geometry" },
      era: { tr: "20. yy başı", en: "Early 20th c." },
      desc: {
        tr: "Ev duvarlarına çizilen keskin hatlı renk blokları boncuk işine ve kumaşa geçti; her blok bir sözcük gibi okunur.",
        en: "The hard-edged colour blocks painted on house walls passed into beadwork and cloth; each block reads like a word.",
      },
      image: "south-africa-geometry",
    },
    {
      name: { tr: "Boncuk işi", en: "Beadwork" },
      era: { tr: "Geleneksel", en: "Traditional" },
      desc: {
        tr: "Renk ve dizilim mesaj taşır: yaş, evlilik durumu ve bağlılık boncuğun dilinde yazılır.",
        en: "Colour and sequence carry a message: age, marital status and allegiance are written in the language of the bead.",
      },
      image: "south-africa-beadwork",
    },
    {
      name: { tr: "Madiba gömleği", en: "The Madiba shirt" },
      era: { tr: "1990'lar", en: "1990s" },
      desc: {
        tr: "Takım elbisenin yerine geçen desenli ipek gömlek; resmî kıyafetin Batılı olmak zorunda olmadığını söyleyen bir tercih.",
        en: "A patterned silk shirt worn in place of a suit: a choice saying formal dress need not be Western.",
      },
      image: "south-africa-madiba",
    },
  ],
  "united-states": [
    {
      name: { tr: "Blucin", en: "Blue jeans" },
      era: { tr: "1873, patent", en: "1873, patent" },
      desc: {
        tr: "Perçinle güçlendirilmiş pamuklu denim iş pantolonu. Madencinin cebi yırtılmasın diye patentlendi; yüz yıl sonra dünyanın ortak kıyafeti oldu.",
        en: "A cotton denim work trouser strengthened with rivets. Patented so a miner's pocket would not tear; a century later, the world's common garment.",
      },
      image: "us-jeans",
    },
    {
      name: { tr: "Bomber ceket", en: "Bomber jacket" },
      era: { tr: "1930-50, hava kuvvetleri", en: "1930s-50s, air forces" },
      desc: {
        tr: "Kokpitte ısıtma olmadığı için deri ve koyun postundan yapıldı; sonra naylon ve lastik bel geldi, ceket sokağa indi.",
        en: "Made in leather and shearling because cockpits had no heating; nylon and a ribbed waist came later and took the jacket to the street.",
      },
      image: "us-bomber",
    },
    {
      name: { tr: "Chino", en: "Chinos" },
      era: { tr: "19. yy sonu, askerî", en: "Late 19th c., military" },
      desc: {
        tr: "Hafif pamuklu twill üniforma pantolonu. Tropik görevler için geliştirildi, savaş sonrası kampüs gardırobuna geçti.",
        en: "A light cotton twill uniform trouser. Developed for tropical postings, it moved to the campus wardrobe after the war.",
      },
      image: "united-states-chino",
    },
    {
      name: {
        tr: "Sokak stili ve sneaker",
        en: "Street style and the sneaker",
      },
      era: {
        tr: "1970'ler sonrası, New York",
        en: "After the 1970s, New York",
      },
      desc: {
        tr: "Spor ayakkabının spordan çıkıp kimlik nesnesine dönüşmesi; hip hop ve kaykay sahneleri bunu tasarımcı podyumuna taşıdı.",
        en: "The trainer leaving sport to become an object of identity; hip hop and skate scenes carried it to the designer runway.",
      },
    },
  ],
  canada: [
    {
      name: { tr: "Hudson battaniye kaban", en: "Point blanket coat" },
      era: { tr: "18. yy, kürk ticareti", en: "18th c., the fur trade" },
      desc: {
        tr: "Kalın yün battaniyeden dikilen kaban. Kenarındaki kısa çizgiler battaniyenin ağırlığını gösterirdi, ticarette ölçü birimiydi.",
        en: "A coat cut from a heavy wool blanket. The short bars woven at the edge marked its weight and served as a unit in trade.",
      },
      image: "canada-blanket",
    },
    {
      name: { tr: "Kanada smokini", en: "The Canadian tuxedo" },
      era: { tr: "20. yy ortası", en: "Mid-20th c." },
      desc: {
        tr: "Üstü de altı da denim olan kombin. Başta alay konusuydu, sonra ülkenin kendi esprisine sahip çıkmasıyla bir duruşa dönüştü.",
        en: "Denim on top and denim below. It began as a joke and became a stance once the country adopted its own punchline.",
      },
      image: "canada-tuxedo",
    },
    {
      name: { tr: "Mukluk ve mokasen", en: "Mukluk and moccasin" },
      era: {
        tr: "Geleneksel, Kuzey halkları",
        en: "Traditional, northern peoples",
      },
      desc: {
        tr: "Yumuşak tabanlı, dikişi suya dayanıklı kış ayakkabısı. Kar üstünde sessiz yürümek için tasarlandı.",
        en: "A soft-soled winter boot with water-resistant seams, designed for walking silently on snow.",
      },
      image: "canada-mukluk",
    },
    {
      name: { tr: "Kat kat kış", en: "Layering for real winter" },
      era: { tr: "Geleneksel", en: "Traditional" },
      desc: {
        tr: "-30°C'de kıyafet estetik değil sistemdir: nem atan iç katman, yalıtan orta katman, rüzgâr kesen dış katman.",
        en: "At -30°C clothing is a system, not an aesthetic: a wicking layer, an insulating layer and a windproof shell.",
      },
      image: "canada-layers",
    },
  ],
  mexico: [
    {
      name: { tr: "Rebozo", en: "Rebozo" },
      era: { tr: "16. yy", en: "16th c." },
      desc: {
        tr: "Uzun dokuma şal. Omuzda örtü, belde kuşak, sırtta bebek taşıyıcı — tek parça, birçok iş.",
        en: "A long woven shawl. A wrap on the shoulder, a sash at the waist, a sling on the back: one piece, many jobs.",
      },
      image: "mexico-rebozo",
    },
    {
      name: { tr: "Huipil", en: "Huipil" },
      era: { tr: "Kolomb öncesi", en: "Pre-Columbian" },
      desc: {
        tr: "Dikdörtgen dokumaların birleştirilmesiyle yapılan bol bluz. İşlemesi giyenin köyünü ve medeni hâlini söyler.",
        en: "A loose blouse made by joining rectangular weaves. Its embroidery says which village the wearer is from and whether she is married.",
      },
      image: "mexico-huipil",
    },
    {
      name: { tr: "Guayabera", en: "Guayabera" },
      era: { tr: "19. yy, Karayipler", en: "19th c., the Caribbean" },
      desc: {
        tr: "Dört cepli, dikey pileli keten gömlek. Sıcakta resmî görünmenin yolu: pantolonun içine sokulmaz.",
        en: "A linen shirt with four pockets and vertical pleats. The way to look formal in heat: it is never tucked in.",
      },
      image: "mexico-guayabera",
    },
    {
      name: { tr: "Sarape dokuması", en: "Sarape weaving" },
      era: { tr: "18. yy, Saltillo", en: "18th c., Saltillo" },
      desc: {
        tr: "Ortadan yarıklı, keskin renk geçişli battaniye-pelerin. Geçişler ipliğin tezgâhta renk değiştirmesiyle yapılır.",
        en: "A blanket-cape slit at the centre with sharp colour transitions, made by changing the thread on the loom.",
      },
      image: "mexico-sarape",
    },
  ],
  brazil: [
    {
      name: { tr: "Havlu kumaş ve plaj", en: "Terry cloth and the beach" },
      era: { tr: "20. yy ortası, Rio", en: "Mid-20th c., Rio" },
      desc: {
        tr: "Plajın şehre karışması: kıyı kıyafetinin gün içinde sokağa taşınması Rio'da normalleşti.",
        en: "The beach bleeding into the city: wearing shore clothing through the day became normal in Rio.",
      },
      image: "brazil-terry",
    },
    {
      name: { tr: "Havaianas tipi parmak arası", en: "The rubber flip-flop" },
      era: { tr: "1962", en: "1962" },
      desc: {
        tr: "Japon tatami sandaletinden uyarlanan kauçuk terlik; ucuzluğu ve dayanıklılığıyla ulusal ayakkabı oldu.",
        en: "A rubber sandal adapted from the Japanese tatami sandal; cheap and durable, it became the national shoe.",
      },
      image: "brazil-flipflop",
    },
    {
      name: { tr: "Tropikalizm renkleri", en: "Tropicália colour" },
      era: { tr: "1960'lar", en: "1960s" },
      desc: {
        tr: "Müzik ve sanattan doğan akım; kıyafette doygun renk ve desen çarpışmasını meşrulaştırdı.",
        en: "A movement born in music and art; in dress it licensed saturated colour and clashing pattern.",
      },
      image: "brazil-tropicalia",
    },
    {
      name: { tr: "Karnaval işçiliği", en: "Carnival craft" },
      era: { tr: "19. yy'dan beri", en: "Since the 19th c." },
      desc: {
        tr: "Mahalle atölyelerinde yıl boyu süren kostüm üretimi; boncuk, tüy ve işlemede ciddi bir zanaat birikimi oluşturdu.",
        en: "Costume made year-round in neighbourhood workshops; it built a serious body of skill in beadwork, feather and embroidery.",
      },
      image: "brazil-carnival",
    },
  ],
  japan: [
    {
      name: { tr: "Kimono kesimi", en: "The kimono cut" },
      era: {
        tr: "Heian dönemi, 8-12. yy",
        en: "The Heian period, 8th-12th c.",
      },
      desc: {
        tr: "Düz dikdörtgen parçalardan kurulan, bedene göre kesilmeyen giysi. Kumaş israf edilmez; beden kumaşa uyar.",
        en: "A garment built from flat rectangles and never cut to the body. No cloth is wasted; the body fits the cloth.",
      },
      image: "japan-kimono",
    },
    {
      name: { tr: "Haori", en: "Haori" },
      era: { tr: "Edo dönemi", en: "The Edo period" },
      desc: {
        tr: "Kimononun üstüne giyilen kısa, önü açık ceket. Astarına gizli desen işlenirdi — gösteriş yasaklandığı için içeri saklandı.",
        en: "A short open-fronted jacket worn over a kimono. Hidden patterns were worked into the lining: display was banned, so it went inside.",
      },
      image: "japan-haori",
    },
    {
      name: { tr: "Sashiko ve boro", en: "Sashiko and boro" },
      era: { tr: "Edo dönemi", en: "The Edo period" },
      desc: {
        tr: "Onarım dikişinin süse dönüşmesi. Yıpranan kumaş atılmaz, üst üste dikilerek güçlendirilir; desen bu tamirden doğar.",
        en: "Repair stitching turned into decoration. Worn cloth is not thrown away but layered and strengthened; the pattern comes out of the mending.",
      },
      image: "japan-sashiko",
    },
    {
      name: { tr: "Selvedge denim", en: "Selvedge denim" },
      era: { tr: "20. yy ortası, Okayama", en: "Mid-20th c., Okayama" },
      desc: {
        tr: "Dar mekikli tezgâhlarda dokunan, kenarı kendinden kapalı denim. Amerika terk edince Japonya tezgâhları sürdürdü.",
        en: "Denim woven on narrow shuttle looms with a self-finished edge. When America gave up the looms, Japan kept them running.",
      },
      image: "japan-selvedge",
    },
  ],
  "south-korea": [
    {
      name: { tr: "Hanbok", en: "Hanbok" },
      era: { tr: "Üç Krallık dönemi", en: "The Three Kingdoms period" },
      desc: {
        tr: "Kısa üst (jeogori) ve yüksek belli geniş etek (chima). Silüet vücudu değil, hareketi ve çizgiyi önceler.",
        en: "A short jacket (jeogori) over a high-waisted full skirt (chima). The silhouette follows movement and line, not the body.",
      },
      image: "south-korea-hanbok",
    },
    {
      name: { tr: "Bojagi", en: "Bojagi" },
      era: { tr: "Choson dönemi", en: "The Joseon period" },
      desc: {
        tr: "Artan kumaş parçalarının birleştirilmesiyle yapılan sarma bezi. İsraf etmeme mantığının estetiğe dönüşmesi.",
        en: "A wrapping cloth pieced from leftover fabric: thrift turned into an aesthetic.",
      },
      image: "south-korea-bojagi",
    },
    {
      name: { tr: "Katmanlı minimalizm", en: "Layered minimalism" },
      era: { tr: "2000'ler sonrası, Seul", en: "After the 2000s, Seoul" },
      desc: {
        tr: "Bol kesim, nötr renk ve üst üste katman; sokak stili sahnesinin dünyaya yayılan dili.",
        en: "Loose cuts, neutral colour and layer upon layer: the language the street-style scene exported.",
      },
      image: "south-korea-minimal",
    },
    {
      name: { tr: "Norigae", en: "Norigae" },
      era: { tr: "Choson dönemi", en: "The Joseon period" },
      desc: {
        tr: "Hanbokun önüne asılan püsküllü süs. Taşıdığı taş ve düğüm, sahibinin dileğini ve statüsünü anlatırdı.",
        en: "A tasselled ornament hung at the front of a hanbok. Its stone and knot spoke of the wearer's wish and standing.",
      },
      image: "south-korea-norigae",
    },
  ],
  china: [
    {
      name: { tr: "Qipao", en: "Qipao" },
      era: { tr: "1920'ler, Şanghay", en: "1920s, Shanghai" },
      desc: {
        tr: "Mançu cübbesinden türeyen, vücudu saran dik yakalı elbise. Şanghay'da modernleşen kadının kıyafeti oldu.",
        en: "A high-collared, body-skimming dress derived from a Manchu robe. In Shanghai it became the dress of the modernising woman.",
      },
      image: "china-qipao",
    },
    {
      name: { tr: "İpek ve brokar", en: "Silk and brocade" },
      era: { tr: "Antik dönemden beri", en: "Since antiquity" },
      desc: {
        tr: "İpek böcekçiliği binlerce yıl devlet sırrıydı. Dokuma tezgâhında altın ipliğin desene girmesi brokarı doğurdu.",
        en: "Sericulture was a state secret for millennia. Running gold thread into the pattern on the loom produced brocade.",
      },
      image: "china-brocade",
    },
    {
      name: { tr: "Düğüm ve kurbağa ilik", en: "Frog fastening" },
      era: { tr: "Geleneksel", en: "Traditional" },
      desc: {
        tr: "Kumaş şeritten örülen düğme ve ilmek. Metal düğme yerine geçer, giysinin kendi kumaşından yapılır.",
        en: "A knotted button and loop braided from fabric strip. It replaces a metal button and is made from the garment's own cloth.",
      },
      image: "china-frog",
    },
    {
      name: { tr: "Mao yakası", en: "The Mao collar" },
      era: { tr: "20. yy ortası", en: "Mid-20th c." },
      desc: {
        tr: "Dik, kapalı, yakasız üst. Üniformadan çıkıp uluslararası tasarımda minimal bir kesim olarak kullanıldı.",
        en: "A standing, closed, lapel-less top. It left the uniform and reappeared in international design as a minimal cut.",
      },
      image: "china-mao",
    },
  ],
  india: [
    {
      name: { tr: "Sari", en: "Sari" },
      era: { tr: "Antik dönemden beri", en: "Since antiquity" },
      desc: {
        tr: "Dikişsiz, beş-dokuz metrelik tek parça kumaş. Bağlama biçimi bölgeye göre değişir; yüzden fazla yöntem kayıtlı.",
        en: "A single unstitched length of five to nine metres. How it is draped changes by region; more than a hundred methods are recorded.",
      },
      image: "india-sari",
    },
    {
      name: { tr: "Paisley (buta)", en: "Paisley (buta)" },
      era: { tr: "Keşmir, 17. yy", en: "Kashmir, 17th c." },
      desc: {
        tr: "Kıvrık uçlu damla motifi. Keşmir şallarıyla Avrupa'ya gitti; İskoçya'da kopyalandığı kasabanın adıyla anılır oldu.",
        en: "A teardrop with a curled tip. It travelled to Europe on Kashmir shawls and took the name of the Scottish town that copied it.",
      },
      image: "india-paisley",
    },
    {
      name: { tr: "Nehru yaka", en: "The Nehru collar" },
      era: { tr: "20. yy ortası", en: "Mid-20th c." },
      desc: {
        tr: "Dik, kısa, devrik olmayan yaka. Yerel ceketin uluslararası kıyafete eklediği kesim.",
        en: "A short standing collar that does not fold over: the cut a local jacket added to international dress.",
      },
      image: "india-nehru",
    },
    {
      name: { tr: "Blok baskı", en: "Block printing" },
      era: { tr: "Rajasthan, yüzyıllardır", en: "Rajasthan, for centuries" },
      desc: {
        tr: "Elle oyulmuş ahşap kalıpla, renk renk üst üste basma. Her renk ayrı kalıp ve ayrı geçiş demek.",
        en: "Printing colour over colour with hand-carved wooden blocks. Each colour means another block and another pass.",
      },
      image: "india-block",
    },
  ],
  australia: [
    {
      name: { tr: "Yağlı bez kaban", en: "Oilskin coat" },
      era: { tr: "19. yy", en: "19th c." },
      desc: {
        tr: "Keten ya da pamuğun bezir yağıyla doyurulmasıyla yapılan su geçirmez kaban; çiftlikten şehre geçti.",
        en: "A waterproof coat made by saturating linen or cotton with oil; it came from the station to the city.",
      },
      image: "australia-oilskin",
    },
    {
      name: { tr: "Geniş kenarlı şapka", en: "The broad-brim hat" },
      era: { tr: "19. yy", en: "19th c." },
      desc: {
        tr: "Güneşten korunma aracı. Keçeleştirilmiş tavşan kılından yapılır, kenarı yağmuru omzun dışına atacak açıdadır.",
        en: "Protection from the sun. Made of felted rabbit fur, the brim is angled to throw rain clear of the shoulder.",
      },
      image: "australia-hat",
    },
    {
      name: { tr: "Koyun derisi bot", en: "The sheepskin boot" },
      era: { tr: "20. yy, sörf kıyısı", en: "20th c., the surf coast" },
      desc: {
        tr: "Sörfçülerin sudan çıkınca ayaklarını ısıtmak için giydiği içi yünlü bot; plajdan gündelik hayata geçti.",
        en: "A fleece-lined boot surfers pulled on to warm their feet out of the water; it moved from the beach into daily life.",
      },
      image: "australia-sheepskin",
    },
    {
      name: { tr: "Sörf ve şehir karışımı", en: "Surf meets city" },
      era: { tr: "20. yy sonu", en: "Late 20th c." },
      desc: {
        tr: "Kıyı ile iş merkezinin aynı gün içinde yaşanması; keten gömlek ile düzgün pantolonun yan yana durmasının sebebi bu.",
        en: "Coast and business district lived in the same day; that is why a linen shirt sits beside a proper trouser here.",
      },
      image: "australia-surf",
    },
  ],
  scotland: [
    {
      name: { tr: "Tartan", en: "Tartan" },
      era: {
        tr: "Antik; klan kaydı 19. yy",
        en: "Ancient; clan record 19th c.",
      },
      desc: {
        tr: "Aynı renk dizisinin hem atkıda hem çözgüde tekrarlanmasıyla çıkan kare. Önce bölgesel bir dokumaydı; klanla eşleştirilmesi on dokuzuncu yüzyılda yazıya geçti.",
        en: "A check that appears when the same colour sequence repeats in both warp and weft. It was regional cloth first; the pairing with clans was written down in the nineteenth century.",
      },
      image: "scotland-tartan",
    },
    {
      name: { tr: "Tweed", en: "Tweed" },
      era: { tr: "19. yy, Dış Hebridler", en: "19th c., the Outer Hebrides" },
      desc: {
        tr: "Ada yününün evde, ayakla çalışan tezgâhta dokunması. Sık ve tüylü yüzeyi rüzgârı keser; üretim biçimi yasayla korunuyor.",
        en: "Island wool woven at home on a treadle loom. Its dense, hairy surface breaks the wind, and the way it is made is protected by law.",
      },
      image: "scotland-tweed",
    },
    {
      name: { tr: "Kaz ayağı", en: "Houndstooth" },
      era: {
        tr: "1800'ler, İskoç Sınır Bölgesi",
        en: "1800s, the Scottish Borders",
      },
      desc: {
        tr: "İki renk ipliğin dört-dört dokunmasıyla çıkan kırık kare. Kır kıyafetiydi; 1930'larda şehir modasına taşındı.",
        en: "The broken check that appears when two colours are woven four-and-four. It was country cloth; the 1930s brought it into town.",
      },
      image: "uk-houndstooth",
    },
    {
      name: { tr: "Fair Isle örgüsü", en: "Fair Isle knitting" },
      era: { tr: "19. yy, Shetland", en: "19th c., Shetland" },
      desc: {
        tr: "Sıra sıra, her sırada en çok iki renk kullanılan desenli örgü. Arkada taşınan iplik ikinci bir kat oluşturur, bu yüzden daha sıcak tutar.",
        en: "Patterned knitting worked in bands, never more than two colours in a row. The yarn carried behind makes a second layer, which is why it holds more warmth.",
      },
      image: "scotland-fairisle",
    },
  ],
  ireland: [
    {
      name: { tr: "Aran kazağı", en: "The Aran sweater" },
      era: {
        tr: "20. yy başı, Aran Adaları",
        en: "Early 20th c., the Aran Islands",
      },
      desc: {
        tr: "Halat, baklava ve sepet örgüsünün kabartma hâlinde çalışıldığı ağır yün kazak. Motiflerin sabit bir anlam sözlüğü olduğu iddiası sonradan uyduruldu.",
        en: "A heavy wool sweater worked in raised cable, diamond and basket stitch. The claim that the motifs form a fixed dictionary of meanings was invented later.",
      },
      image: "ireland-aran",
    },
    {
      name: { tr: "Donegal tweed", en: "Donegal tweed" },
      era: { tr: "19. yy, Donegal", en: "19th c., Donegal" },
      desc: {
        tr: "Harmana boyalı yün parçaları katılarak dokunan, yüzeyine renkli düğümler serpilmiş kumaş. Uzaktan tek renk, yakından benekli görünür.",
        en: "Cloth woven from a blend with dyed wool mixed in, leaving coloured flecks across the surface. One colour from a distance, speckled up close.",
      },
      image: "ireland-donegal",
    },
    {
      name: { tr: "İrlanda keteni", en: "Irish linen" },
      era: { tr: "18. yy, Belfast", en: "18th c., Belfast" },
      desc: {
        tr: "Keten bitkisinin lifinden eğrilen, yıkandıkça yumuşayan kumaş. Ada bir dönem dünyanın en büyük üreticisiydi; ince gömleklik geleneği oradan kaldı.",
        en: "Cloth spun from flax fibre that softens with every wash. The island was once the world's largest producer, and the fine shirting tradition remains from it.",
      },
      image: "ireland-linen",
    },
    {
      name: { tr: "Claddagh", en: "The Claddagh" },
      era: { tr: "17. yy, Galway", en: "17th c., Galway" },
      desc: {
        tr: "İki elin taçlı bir kalbi tuttuğu yüzük. Takılış yönü nişanlı mı evli mi olunduğunu söyler; mücevherin kıyafet gibi bilgi taşıması.",
        en: "A ring of two hands holding a crowned heart. Which way it is worn says whether the wearer is engaged or married: jewellery carrying information the way clothing does.",
      },
      image: "ireland-claddagh",
    },
  ],
  greece: [
    {
      name: { tr: "Khiton ve drapaj", en: "Chiton and drapery" },
      era: { tr: "Antik dönem", en: "Antiquity" },
      desc: {
        tr: "Dikdörtgen kumaşın kesilmeden, iğne ve kuşakla bedene tutturulması. Giysiyi kalıp değil, kumaşın kendi ağırlığı biçimlendirir.",
        en: "A rectangle of cloth fixed to the body with pins and a belt, never cut. The garment is shaped by the weight of the cloth, not by a pattern.",
      },
      image: "greece-chiton",
    },
    {
      name: { tr: "Deri sandalet", en: "The leather sandal" },
      era: { tr: "Antik dönemden beri", en: "Since antiquity" },
      desc: {
        tr: "Tek parça deriden kesilip örülen, kalıpsız ayakkabı. Ayağa zamanla oturur; eskidikçe daha iyi olması tasarımın parçasıdır.",
        en: "A shoe cut and woven from one piece of leather, with no last. It settles onto the foot over time; getting better as it wears is part of the design.",
      },
      image: "greece-sandal",
    },
    {
      name: { tr: "Fustanella", en: "Fustanella" },
      era: { tr: "19. yy", en: "19th c." },
      desc: {
        tr: "Çok pileli, dizde biten beyaz etek. Dağ birliklerinin giysisiyken bağımsızlık sonrası ulusal kıyafet hâline geldi.",
        en: "A heavily pleated white skirt ending at the knee. Worn by mountain fighters, it became national dress after independence.",
      },
      image: "greece-fustanella",
    },
    {
      name: { tr: "Ada beyazı", en: "Island white" },
      era: { tr: "Geleneksel", en: "Traditional" },
      desc: {
        tr: "Kireç badanadan giysiye geçen bir renk tercihi. Beyaz ısıyı geri verir; adada estetik olan şey önce serinlikti.",
        en: "A colour choice that passed from lime wash to clothing. White throws the heat back; on the island what reads as aesthetic was first about staying cool.",
      },
      image: "greece-white",
    },
  ],
  portugal: [
    {
      name: { tr: "Azulejo geometrisi", en: "Azulejo geometry" },
      era: { tr: "16. yy'dan beri", en: "Since the 16th c." },
      desc: {
        tr: "Mavi-beyaz karo yüzeyin tekrar eden geometrisi. Duvardan kumaşa geçti; aynı modül baskıda da sonsuza kadar uzatılabiliyor.",
        en: "The repeating geometry of a blue-and-white tiled surface. It moved from wall to cloth; the same module extends forever in print as well.",
      },
      image: "portugal-azulejo",
    },
    {
      name: { tr: "Burel yünü", en: "Burel wool" },
      era: { tr: "Serra da Estrela, geleneksel", en: "Serra da Estrela, traditional" },
      desc: {
        tr: "Dokunduktan sonra dövülüp keçeleştirilen kalın dağ yünü. Rüzgârı keser, yağmuru bir süre tutar; çoban kumaşıydı.",
        en: "Thick mountain wool fulled into felt after weaving. It cuts the wind and holds off rain for a while; it was the shepherd's cloth.",
      },
      image: "portugal-burel",
    },
    {
      name: { tr: "Viana işlemesi", en: "Viana embroidery" },
      era: { tr: "19. yy, Minho", en: "19th c., the Minho" },
      desc: {
        tr: "Koyu zemin üzerine yoğun renkli iplikle işlenen halk nakışı. Bir zamanlar işlenen mendil, yazılamayan mektubun yerini tutardı.",
        en: "Folk needlework in dense coloured thread on a dark ground. An embroidered handkerchief once stood in for a letter that could not be written.",
      },
      image: "portugal-viana",
    },
    {
      name: { tr: "Mantar malzemesi", en: "Cork as material" },
      era: { tr: "20. yy sonu", en: "Late 20th c." },
      desc: {
        tr: "Mantar meşesinin kabuğundan elde edilen, deri gibi kullanılan hafif tabaka. Kabuk soyulur, ağaç kesilmez; dokuz yılda yeniden oluşur.",
        en: "A light sheet made from cork oak bark and used like leather. The bark is stripped, the tree is not felled; it grows back over nine years.",
      },
      image: "portugal-cork",
    },
  ],
  vietnam: [
    {
      name: { tr: "Áo dài", en: "Ao dai" },
      era: { tr: "18. yy saray; bugünkü hâli 1930'lar", en: "18th-c. court; present form 1930s" },
      desc: {
        tr: "Yanlardan belden aşağı yırtmaçlı uzun tunik ve altına geniş pantolon. Gövdeyi tamamen örter ama hareketi hiç kısıtlamaz.",
        en: "A long tunic slit up both sides from the waist, worn over wide trousers. It covers the body completely yet never restricts movement.",
      },
      image: "vietnam-aodai",
    },
    {
      name: { tr: "Nón lá", en: "Non la" },
      era: { tr: "Geleneksel", en: "Traditional" },
      desc: {
        tr: "Bambu kasnak üzerine dikilen palmiye yaprağından konik şapka. Güneşi de yağmuru da keser; ters çevrilince sepet olur.",
        en: "A conical hat of palm leaf stitched over a bamboo frame. It turns both sun and rain; upside down it becomes a basket.",
      },
      image: "vietnam-nonla",
    },
    {
      name: { tr: "Áo bà ba", en: "Ao ba ba" },
      era: { tr: "19. yy, Mekong deltası", en: "19th c., the Mekong delta" },
      desc: {
        tr: "Önden düğmeli, yanları yırtmaçlı sade gömlek. Deltada çalışanın kıyafeti; süsü yok, kolaylığı var.",
        en: "A plain front-buttoned shirt with slits at the sides. The working garment of the delta: no ornament, only ease.",
      },
      image: "vietnam-aobaba",
    },
    {
      name: { tr: "Vạn Phúc ipeği", en: "Van Phuc silk" },
      era: { tr: "Hanoi yakını, yüzyıllardır", en: "Near Hanoi, for centuries" },
      desc: {
        tr: "Köy tezgâhlarında dokunan ince ipek. Deseni boya değil dokuma verir: ipliğin yönü değişince ışık da değişir.",
        en: "Fine silk woven on village looms. The pattern comes from the weave, not from dye: change the direction of the thread and the light changes with it.",
      },
      image: "vietnam-silk",
    },
  ],
  argentina: [
    {
      name: { tr: "Bombacha", en: "Bombacha" },
      era: { tr: "19. yy, Pampa", en: "19th c., the Pampas" },
      desc: {
        tr: "Bol kesilip bilekte daralan binici pantolonu. Bolluk eyerde rahatlık, dar bilek ise çizmeye girebilmek içindir.",
        en: "A riding trouser cut full and tapered at the ankle. The fullness is comfort in the saddle; the narrow ankle is so it enters the boot.",
      },
      image: "argentina-bombacha",
    },
    {
      name: { tr: "Rastra", en: "Rastra" },
      era: { tr: "19. yy", en: "19th c." },
      desc: {
        tr: "Madenî paralarla kaplanmış geniş deri kemer. Hem beli destekler hem de sahibinin birikimini üzerinde taşımasının yoluydu.",
        en: "A wide leather belt faced with coins. It supports the back and was also how a man carried his savings on him.",
      },
      image: "argentina-rastra",
    },
    {
      name: { tr: "Poncho", en: "Poncho" },
      era: { tr: "Kolomb öncesi; 19. yy'da ova kıyafeti", en: "Pre-Columbian; plains dress by the 19th c." },
      desc: {
        tr: "Ortasından baş geçecek kadar yırtılmış tek parça dokuma. Kolu bağlamaz, bu yüzden at üstünde giyilebilir.",
        en: "A single woven piece slit at the centre for the head. It leaves the arms free, which is why it can be worn on horseback.",
      },
      image: "argentina-poncho",
    },
    {
      name: { tr: "Tango ayakkabısı", en: "The tango shoe" },
      era: { tr: "20. yy başı, Buenos Aires", en: "Early 20th c., Buenos Aires" },
      desc: {
        tr: "Bilekten bantla tutturulan, tabanı dönmeye izin verecek kadar kaygan topuklu ayakkabı. Dansın gereği kalıbı belirlemiş.",
        en: "A heeled shoe held by an ankle strap, with a sole slick enough to allow a pivot. The demand of the dance set the shape.",
      },
      image: "argentina-tango",
    },
  ],
};

/** Ülkenin stil imzaları; yazılmamışsa undefined. */
export function getCountrySignatures(slug: string) {
  return countrySignatures[slug];
}

// --- Ek diller (zh/hi/es/ar), modül yüklenirken birleştiriliyor ---
import { signatureExtras1 } from "./country-signatures-i18n-1";
import { signatureExtras2 } from "./country-signatures-i18n-2";

const signatureExtras = { ...signatureExtras1, ...signatureExtras2 };

for (const [slug, signatures] of Object.entries(countrySignatures)) {
  const extra = signatureExtras[slug];
  if (!extra) continue;
  signatures.forEach((signature, i) => {
    const ex = extra[i];
    if (!ex) return;
    Object.assign(signature.name, ex.name);
    Object.assign(signature.era, ex.era);
    Object.assign(signature.desc, ex.desc);
  });
}
