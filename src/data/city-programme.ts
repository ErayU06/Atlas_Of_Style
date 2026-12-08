import type { LocalizedText } from "@/types/country";

/**
 * Şehirde ne yapılır, ne yenir, nereye gidilir.
 *
 * YASAL SINIR — bu dosyaya yazarken:
 * - Özel ticari işletme adı YOK: restoran, kafe, bar, otel, dükkân, tur
 *   şirketi, marka. Bir yeri tarif ederken semtini, caddesini ya da
 *   çarşısını yaz.
 * - Serbest olan: cadde, semt, meydan, park, sahil, kamu müzesi, tarihî
 *   anıt, halka açık çarşı ve pazar, manzara noktası, toplu taşıma hattı.
 * - Yemek adları ve tarifleri telifli değildir; bir yemeği anlatmak
 *   serbest. Ama belirli bir lokantayı önerme.
 * - Metinler özgün yazılır; rehber kitaplardan ya da ansiklopedilerden
 *   cümle kopyalanmaz.
 * - Fiyat, çalışma saati ve "en iyi" iddiası yazılmaz: eskir ve tartışmaya
 *   açıktır. Şehir sayfasında bilgilerin değişebileceği notu gösteriliyor.
 *
 * Diller: şu an tr ve en. LocalizedText'te diğer dört dil opsiyonel ve
 * İngilizce'ye düşüyor, bu yüzden zh/hi/es/ar sonraki geçişte eklenebilir.
 */

export interface CityEntry {
  name: LocalizedText;
  desc: LocalizedText;
  /**
   * `public/images/city/<ad>.jpg` dosyasının adı, uzantısız ve klasörsüz.
   *
   * **2026-12-08'den beri 276 kaydın hepsinde dolu.** Alan yine de
   * opsiyonel: görseli olmayan kayıt metin olarak çıkıyor, boş kutu
   * düşmüyor. Ülke seviyesindeki `TravelEntry.image` ile aynı kalıp.
   * Ad kalıbı: `<şehir>-<do|fo|pl>-<ingilizce-adın-ilk-dört-kelimesi>`.
   */
  image?: string;
}

export interface CityProgramme {
  /** Orada ne yapılır — deneyimler, alışkanlıklar, günlük ritim. */
  doThere: CityEntry[];
  /** Geleneksel yemekler — yemeğin kendisi, lokanta değil. */
  food: CityEntry[];
  /** Gidilmesi gereken yerler — kamuya açık yer ve anıtlar. */
  places: CityEntry[];
}

export const cityProgrammes: Record<string, CityProgramme> = {
  istanbul: {
    doThere: [
      {
        name: {
          tr: "Boğaz vapuruna bin",
          en: "Take a ferry across the Bosphorus",
        },
        desc: {
          tr: "Şehri anlamanın en ucuz yolu. Üst güvertede çay iç, iki kıtayı yirmi dakikada geç, martılara simit at.",
          en: "The cheapest way to understand the city. Drink tea on the upper deck, cross two continents in twenty minutes, feed the gulls.",
        },
        image: "istanbul-do-take-a-ferry-across",
      },
      {
        name: { tr: "Sabah çarşı turu", en: "Walk the covered bazaars early" },
        desc: {
          tr: "Kapalıçarşı ve Mısır Çarşısı açılır açılmaz git; kalabalık basmadan esnafla konuşabilir, dokuma ve bakır işçiliğine yakından bakabilirsin.",
          en: "Go to the Grand Bazaar and the Spice Bazaar as they open; before the crowds you can talk to traders and look closely at the weaving and copperwork.",
        },
        image: "istanbul-do-walk-the-covered-bazaars",
      },
      {
        name: {
          tr: "Tepe tepe yürü",
          en: "Walk the hills, not the main roads",
        },
        desc: {
          tr: "Balat ve Fener'in renkli cepheleri, Kuzguncuk'un ahşap evleri, Galata'nın dik sokakları: şehrin dokusu ana caddelerde değil, yokuşlarda.",
          en: "The painted fronts of Balat and Fener, the timber houses of Kuzguncuk, the steep lanes of Galata: the texture of the city is on the slopes, not the avenues.",
        },
        image: "istanbul-do-walk-the-hills-not",
      },
      {
        name: {
          tr: "Akşamüstü sahil yürüyüşü",
          en: "Walk the shoreline at dusk",
        },
        desc: {
          tr: "Caddebostan'dan Moda'ya ya da Ortaköy'den Bebek'e sahil yolu; balıkçılar, çay bahçeleri ve karşı kıyının ışıkları.",
          en: "The shore road from Caddebostan to Moda, or Ortaköy to Bebek: anglers, tea gardens and the lights of the opposite shore.",
        },
        image: "istanbul-do-walk-the-shoreline-at",
      },
    ],
    food: [
      {
        name: { tr: "Mantı", en: "Mantı" },
        desc: {
          tr: "Kıymayla doldurulmuş küçücük hamur parçaları; sarımsaklı yoğurt ve kızdırılmış tereyağı-pul biberle gelir.",
          en: "Tiny dough parcels filled with spiced meat, served under garlicky yoghurt and browned butter with red pepper.",
        },
        image: "istanbul-fo-mant",
      },
      {
        name: { tr: "Balık ekmek", en: "Fish sandwich" },
        desc: {
          tr: "Izgara uskumru, yarım ekmek, soğan, maydanoz ve bol limon. Boğaz kıyısında ayakta yenir.",
          en: "Grilled mackerel in half a loaf with onion, parsley and plenty of lemon. Eaten standing, by the water.",
        },
        image: "istanbul-fo-fish-sandwich",
      },
      {
        name: { tr: "Menemen", en: "Menemen" },
        desc: {
          tr: "Domates, yeşil biber ve yumurtanın tavada ağır ağır pişirilmişi. Kahvaltının değişmezi, ekmekle sıyrılır.",
          en: "Tomato, green pepper and egg cooked slowly in a pan. A breakfast constant, wiped up with bread.",
        },
        image: "istanbul-fo-menemen",
      },
      {
        name: { tr: "Künefe", en: "Künefe" },
        desc: {
          tr: "İki kat tel kadayıf arasında erimiş tuzsuz peynir, üzerine şerbet ve antep fıstığı. Sıcak servis edilir.",
          en: "Melted unsalted cheese between two layers of shredded pastry, soaked in syrup and topped with pistachio. Served hot.",
        },
        image: "istanbul-fo-k-nefe",
      },
    ],
    places: [
      {
        name: { tr: "Tarihî Yarımada", en: "The Historic Peninsula" },
        desc: {
          tr: "Ayasofya, Sultanahmet Camii, Topkapı Sarayı ve Yerebatan Sarnıcı yürüme mesafesinde. Yarım gün değil, tam gün ayır.",
          en: "Hagia Sophia, the Blue Mosque, Topkapı Palace and the Basilica Cistern are all within walking distance. Allow a full day, not half.",
        },
        image: "istanbul-pl-the-historic-peninsula",
      },
      {
        name: { tr: "Süleymaniye ve çevresi", en: "Süleymaniye and around" },
        desc: {
          tr: "Mimar Sinan'ın en dengeli yapısı ve avlusundan Haliç manzarası. Çevresindeki medrese sokakları sessiz kalır.",
          en: "Sinan's most balanced building, with a view over the Golden Horn from its courtyard. The old college streets around it stay quiet.",
        },
        image: "istanbul-pl-s-leymaniye-and-around",
      },
      {
        name: { tr: "Kadıköy ve Moda", en: "Kadıköy and Moda" },
        desc: {
          tr: "Anadolu yakasının yürünen yüzü: balık pazarı, kitapçı sokakları, sahil parkı ve tarihî tramvay hattı.",
          en: "The walkable face of the Asian side: the fish market, the bookshop streets, the seafront park and the heritage tram line.",
        },
        image: "istanbul-pl-kad-k-y-and",
      },
      {
        name: { tr: "Adalar", en: "The Princes' Islands" },
        desc: {
          tr: "Vapurla bir saat. Motorlu taşıt yok; ahşap köşkler, çam ormanı ve sessizlik var.",
          en: "An hour by ferry. No private cars; timber mansions, pine woods and quiet instead.",
        },
        image: "istanbul-pl-the-princes-islands",
      },
    ],
  },
  cappadocia: {
    doThere: [
      {
        name: {
          tr: "Şafakta vadiye in",
          en: "Walk into a valley at first light",
        },
        desc: {
          tr: "Kızıl Vadi ve Güvercinlik Vadisi patikaları sabah serinliğinde yürünür; balonlar tepende yükselirken aşağıda yalnız kalırsın.",
          en: "The Red Valley and Pigeon Valley paths are best walked in the cool of the morning; the balloons rise overhead while you have the floor of the valley to yourself.",
        },
        image: "cappadocia-do-walk-into-a-valley",
      },
      {
        name: {
          tr: "Kaya oyma kiliseleri gez",
          en: "See the rock-cut churches",
        },
        desc: {
          tr: "Tüf kayaya oyulmuş şapellerin içindeki fresklere bak; birçoğu bin yıllık ve hâlâ renkli.",
          en: "Look at the frescoes inside chapels carved into soft tuff; many are a thousand years old and still hold their colour.",
        },
        image: "cappadocia-do-see-the-rock-cut",
      },
      {
        name: {
          tr: "Yeraltı şehrine in",
          en: "Go down into an underground city",
        },
        desc: {
          tr: "Derinkuyu ve Kaymaklı kat kat aşağı iner: ahır, mutfak, havalandırma bacaları. Dar yerler sevmiyorsan düşün.",
          en: "Derinkuyu and Kaymaklı descend level by level: stables, kitchens, ventilation shafts. Think twice if you dislike tight spaces.",
        },
        image: "cappadocia-do-go-down-into-an",
      },
      {
        name: { tr: "Çömlekçiyi izle", en: "Watch a potter work" },
        desc: {
          tr: "Avanos'ta Kızılırmak'ın kırmızı kilinden ayak çarkıyla çömlek çevrilir; atölyeler izlemeye açık.",
          en: "In Avanos pots are turned on a kick wheel from the red clay of the Kızılırmak river; the workshops are open to watch.",
        },
        image: "cappadocia-do-watch-a-potter-work",
      },
    ],
    food: [
      {
        name: { tr: "Testi kebabı", en: "Pottery kebab" },
        desc: {
          tr: "Et ve sebze kil testide fırınlanır, sofrada testi kırılarak açılır.",
          en: "Meat and vegetables baked in a sealed clay pot, which is cracked open at the table.",
        },
        image: "cappadocia-fo-pottery-kebab",
      },
      {
        name: { tr: "Gözleme", en: "Gözleme" },
        desc: {
          tr: "İncecik açılmış hamurun peynir, ıspanak ya da patatesle doldurulup sacda pişirilmişi.",
          en: "Thin hand-rolled dough filled with cheese, spinach or potato and cooked on a griddle.",
        },
        image: "cappadocia-fo-g-zleme",
      },
      {
        name: { tr: "Kuru fasulye", en: "Kuru fasulye" },
        desc: {
          tr: "Domates ve biberle ağır ateşte pişen beyaz fasulye; pilav ve turşuyla gelir.",
          en: "White beans stewed slowly with tomato and pepper, served with rice and pickles.",
        },
        image: "cappadocia-fo-kuru-fasulye",
      },
      {
        name: { tr: "Pekmez", en: "Grape molasses" },
        desc: {
          tr: "Üzüm şırasının kaynatılarak koyulaştırılmışı; tahinle karıştırılıp kahvaltıda ekmeğe sürülür.",
          en: "Grape must boiled down until thick; mixed with tahini and spread on bread at breakfast.",
        },
        image: "cappadocia-fo-grape-molasses",
      },
    ],
    places: [
      {
        name: {
          tr: "Göreme ve açık hava müzesi",
          en: "Göreme and its open-air museum",
        },
        desc: {
          tr: "Peribacalarının en yoğun olduğu yer; kaya kiliseleri bir vadi içinde toplanmış.",
          en: "Where the fairy chimneys stand thickest, with the rock churches gathered in one valley.",
        },
        image: "cappadocia-pl-g-reme-and-its",
      },
      {
        name: { tr: "Uçhisar Kalesi", en: "Uçhisar Castle" },
        desc: {
          tr: "Bölgenin en yüksek kaya kütlesi; tepesinden bütün vadiler birden görünür.",
          en: "The highest rock mass in the region; from the top you see every valley at once.",
        },
        image: "cappadocia-pl-u-hisar-castle",
      },
      {
        name: { tr: "Ihlara Vadisi", en: "Ihlara Valley" },
        desc: {
          tr: "Dik kanyonun dibinde dere boyunca yürünür, duvarlarında oyma kiliseler sıralanır.",
          en: "A walk along the stream at the bottom of a steep canyon, with carved churches set into the walls.",
        },
        image: "cappadocia-pl-ihlara-valley",
      },
      {
        name: { tr: "Paşabağ", en: "Paşabağ" },
        desc: {
          tr: "Çok başlı peribacalarının bulunduğu vadi; keşiş hücreleri bacaların içine oyulmuş.",
          en: "The valley of multi-headed fairy chimneys, with hermit cells carved inside the cones.",
        },
        image: "cappadocia-pl-pa-aba",
      },
    ],
  },
  mugla: {
    doThere: [
      {
        name: { tr: "Tekneyle koy koy dolaş", en: "Hop between coves by boat" },
        desc: {
          tr: "Günübirlik teknelerle sadece denizden ulaşılan koylara gidilir; çoğunda ne yol ne yapı var.",
          en: "Day boats reach coves you cannot drive to; many have neither a road nor a building.",
        },
        image: "mugla-do-hop-between-coves-by",
      },
      {
        name: {
          tr: "Likya Yolu'nda yürü",
          en: "Walk a stretch of the Lycian Way",
        },
        desc: {
          tr: "Dağ ile deniz arasında uzanan işaretli patika; bir günlük bölümünü yürümek yeter.",
          en: "A waymarked path running between mountain and sea; a single day section is enough to feel it.",
        },
        image: "mugla-do-walk-a-stretch-of",
      },
      {
        name: { tr: "Antik tiyatroda otur", en: "Sit in an ancient theatre" },
        desc: {
          tr: "Kaunos ve Knidos'un deniz gören taş basamaklarında oturmak, kazı alanını gezmekten daha çok şey anlatır.",
          en: "Sitting on the sea-facing stone tiers at Kaunos or Knidos tells you more than walking the dig.",
        },
        image: "mugla-do-sit-in-an-ancient",
      },
      {
        name: { tr: "Pazar gününe denk getir", en: "Time it for market day" },
        desc: {
          tr: "Her ilçenin haftalık kurulan pazarı var: zeytinyağı, badem ezmesi, el dokuması bez ve sebze.",
          en: "Each district has a weekly market: olive oil, almond paste, hand-woven cloth and vegetables.",
        },
        image: "mugla-do-time-it-for-market",
      },
    ],
    food: [
      {
        name: { tr: "Çökertme kebabı", en: "Çökertme kebab" },
        desc: {
          tr: "İnce kıyılmış et, elma dilim patates, sarımsaklı yoğurt ve tereyağlı domates sosu kat kat dizilir.",
          en: "Thinly sliced meat layered with fried potato, garlic yoghurt and a buttery tomato sauce.",
        },
        image: "mugla-fo-kertme-kebab",
      },
      {
        name: { tr: "Otlu kahvaltı", en: "Wild herb breakfast" },
        desc: {
          tr: "Şevketibostan, turp otu ve ebegümeci gibi kır otlarının zeytinyağıyla haşlanıp limonla servis edilmesi.",
          en: "Wild greens such as golden thistle, radish leaf and mallow, boiled, dressed with olive oil and lemon.",
        },
        image: "mugla-fo-wild-herb-breakfast",
      },
      {
        name: { tr: "Deniz börülcesi", en: "Sea beans" },
        desc: {
          tr: "Kayalık kıyıda yetişen tuzlu bitkinin haşlanıp sarımsaklı zeytinyağıyla meze yapılmışı.",
          en: "A salty coastal plant, boiled and dressed with garlic and olive oil as a meze.",
        },
        image: "mugla-fo-sea-beans",
      },
      {
        name: { tr: "Badem helvası", en: "Almond halva" },
        desc: {
          tr: "Datça bademiyle yapılan, irmikli helvadan daha yoğun ve yağlı bir tatlı.",
          en: "A dense, rich sweet made with Datça almonds, heavier than the semolina kind.",
        },
        image: "mugla-fo-almond-halva",
      },
    ],
    places: [
      {
        name: { tr: "Bodrum Kalesi", en: "Bodrum Castle" },
        desc: {
          tr: "Liman ağzındaki 15. yüzyıl haçlı kalesi; içinde sualtı arkeolojisi koleksiyonu var.",
          en: "A fifteenth-century crusader castle at the harbour mouth, holding a collection of underwater archaeology.",
        },
        image: "mugla-pl-bodrum-castle",
      },
      {
        name: { tr: "Datça Yarımadası", en: "The Datça Peninsula" },
        desc: {
          tr: "Dar bir kara parçası üzerinde badem ve zeytin bahçeleri, iki yanda ayrı denizler.",
          en: "Almond and olive groves on a narrow spit of land, with a different sea on each side.",
        },
        image: "mugla-pl-the-dat-a-peninsula",
      },
      {
        name: { tr: "Ölüdeniz ve Babadağ", en: "Ölüdeniz and Babadağ" },
        desc: {
          tr: "Kapalı lagün ile arkasındaki dik dağ; yamaç paraşütü buradan kalkar.",
          en: "The enclosed lagoon with a steep mountain behind it, from which paragliders launch.",
        },
        image: "mugla-pl-l-deniz-and-babada",
      },
      {
        name: { tr: "Kayaköy", en: "Kayaköy" },
        desc: {
          tr: "Yirminci yüzyıl başında boşaltılmış taş köy; çatısız evleri yamaca yayılmış.",
          en: "A stone village emptied in the early twentieth century, its roofless houses spread across a hillside.",
        },
        image: "mugla-pl-kayak-y",
      },
    ],
  },
  "new-york": {
    doThere: [
      {
        name: { tr: "Köprüden yürüyerek geç", en: "Cross a bridge on foot" },
        desc: {
          tr: "Brooklyn Köprüsü'nün ahşap yaya yolu ya da Williamsburg Köprüsü; şehri en iyi tarif eden yürüyüş.",
          en: "The timber walkway of the Brooklyn Bridge, or the Williamsburg Bridge: the walk that explains the city best.",
        },
        image: "new-york-do-cross-a-bridge-on",
      },
      {
        name: { tr: "Yüksek hattı yürü", en: "Walk the elevated line" },
        desc: {
          tr: "Terk edilmiş demiryolunun üstüne kurulmuş park, bloklar arasından ikinci kat yüksekliğinde geçer.",
          en: "A park built on a disused freight line, running between the blocks at second-floor height.",
        },
        image: "new-york-do-walk-the-elevated-line",
      },
      {
        name: {
          tr: "Metroyla mahalle değiştir",
          en: "Change neighbourhood by subway",
        },
        desc: {
          tr: "Tek hat boyunca üç durakta üç ayrı şehir var; Queens'te öğle, Harlem'de akşam yemeği başka ülkeler.",
          en: "Three stops on one line can be three cities; lunch in Queens and dinner in Harlem are different countries.",
        },
        image: "new-york-do-change-neighbourhood-by-subway",
      },
      {
        name: {
          tr: "Parkta bir öğleden sonra geçir",
          en: "Spend an afternoon in a park",
        },
        desc: {
          tr: "Central Park'ın kuzey ucu ya da Brooklyn'deki Prospect Park; turist yoğunluğu olmadan şehrin kendi hâli.",
          en: "The north end of Central Park, or Prospect Park in Brooklyn: the city as it is, without the crowds.",
        },
        image: "new-york-do-spend-an-afternoon-in",
      },
    ],
    food: [
      {
        name: { tr: "New York usulü pizza dilimi", en: "New York slice" },
        desc: {
          tr: "Geniş, ince ve esnek; ikiye katlanıp ayakta yenir.",
          en: "Wide, thin and foldable; eaten standing, bent down the middle.",
        },
        image: "new-york-fo-new-york-slice",
      },
      {
        name: { tr: "Simit ve krem peynir", en: "Bagel with cream cheese" },
        desc: {
          tr: "Haşlanıp fırınlanan hamurun yoğun dokusu; yanında tütsülenmiş somon ve kapari.",
          en: "Dough boiled then baked, giving a dense chew; often with smoked salmon and capers.",
        },
        image: "new-york-fo-bagel-with-cream-cheese",
      },
      {
        name: { tr: "Pastırmalı çavdar sandviç", en: "Pastrami on rye" },
        desc: {
          tr: "Salamura edilip tütsülenen etin dilimlenip çavdar ekmeği arasında hardalla verilmesi.",
          en: "Brined and smoked beef, sliced thick between rye bread with mustard.",
        },
        image: "new-york-fo-pastrami-on-rye",
      },
      {
        name: { tr: "Cheesecake", en: "New York cheesecake" },
        desc: {
          tr: "Yoğun, ağır ve sade; meyve sosu olmadan servis edilmesi makbul.",
          en: "Dense, heavy and plain; best served without fruit sauce.",
        },
        image: "new-york-fo-new-york-cheesecake",
      },
    ],
    places: [
      {
        name: {
          tr: "Metropolitan Sanat Müzesi",
          en: "The Metropolitan Museum of Art",
        },
        desc: {
          tr: "Tek ziyarette bitmez. Bir bölüm seç ve orada kal.",
          en: "You cannot finish it in one visit. Pick one wing and stay there.",
        },
        image: "new-york-pl-the-metropolitan-museum-of",
      },
      {
        name: { tr: "Grand Central Terminal", en: "Grand Central Terminal" },
        desc: {
          tr: "Ana salonun tavanındaki yıldız haritası ve alt kattaki fısıltı galerisi.",
          en: "The star map on the main concourse ceiling, and the whispering gallery on the lower level.",
        },
        image: "new-york-pl-grand-central-terminal",
      },
      {
        name: { tr: "Brooklyn kıyı parkı", en: "Brooklyn Bridge Park" },
        desc: {
          tr: "Nehrin karşı kıyısından Manhattan siluetinin tamamı görünür.",
          en: "The whole Manhattan skyline, seen from the far bank of the river.",
        },
        image: "new-york-pl-brooklyn-bridge-park",
      },
      {
        name: { tr: "Staten Island vapuru", en: "The Staten Island Ferry" },
        desc: {
          tr: "Ücretsiz. Körfezi geçerken Özgürlük Heykeli'ne en yakın bakış.",
          en: "Free of charge, and the closest view of the Statue of Liberty from the water.",
        },
        image: "new-york-pl-the-staten-island-ferry",
      },
    ],
  },
  "los-angeles": {
    doThere: [
      {
        name: {
          tr: "Kanyonda yürüyüş yap",
          en: "Hike a canyon in the morning",
        },
        desc: {
          tr: "Runyon ya da Griffith Park patikaları; sabah sisin üstüne çıkınca şehir bir anda görünür.",
          en: "The Runyon or Griffith Park trails; climb above the morning marine layer and the city appears at once.",
        },
        image: "los-angeles-do-hike-a-canyon-in",
      },
      {
        name: { tr: "Sahil bisiklet yolunu sür", en: "Ride the beach path" },
        desc: {
          tr: "Santa Monica'dan güneye uzanan asfalt şerit kesintisiz kilometrelerce gider.",
          en: "The paved strip running south from Santa Monica carries on uninterrupted for miles.",
        },
        image: "los-angeles-do-ride-the-beach-path",
      },
      {
        name: { tr: "Mimari gez", en: "Look at the houses" },
        desc: {
          tr: "Tepelere serpilmiş yirminci yüzyıl ortası evleri; çoğu dışarıdan, yoldan bakılarak görülür.",
          en: "Mid-century houses scattered across the hills; most are seen from the road, from outside.",
        },
        image: "los-angeles-do-look-at-the-houses",
      },
      {
        name: { tr: "Çiftçi pazarına git", en: "Go to a farmers' market" },
        desc: {
          tr: "Hafta sonu kurulan pazarlarda avokado, turunçgil ve çiçek; şehrin gerçek mutfağı burada.",
          en: "Weekend markets with avocado, citrus and flowers: the city's real kitchen.",
        },
        image: "los-angeles-do-go-to-a-farmers",
      },
    ],
    food: [
      {
        name: { tr: "Taco", en: "Taco" },
        desc: {
          tr: "Mısır tortilla üzerine ızgara et, soğan, kişniş ve limon. Sokak yemeğinin temeli.",
          en: "Grilled meat on a corn tortilla with onion, coriander and lime. The base of the street food here.",
        },
        image: "los-angeles-fo-taco",
      },
      {
        name: { tr: "Burrito", en: "Burrito" },
        desc: {
          tr: "Fasulye, pirinç, et ve sosun un tortillaya sıkıca sarılmışı; tek başına bir öğün.",
          en: "Beans, rice, meat and salsa wrapped tightly in a flour tortilla; a meal on its own.",
        },
        image: "los-angeles-fo-burrito",
      },
      {
        name: { tr: "Avokadolu kızarmış ekmek", en: "Avocado toast" },
        desc: {
          tr: "Burada moda değil alışkanlık: ekşi maya ekmek, ezilmiş avokado, limon ve tuz.",
          en: "Not a fashion here but a habit: sourdough, crushed avocado, lemon and salt.",
        },
        image: "los-angeles-fo-avocado-toast",
      },
      {
        name: { tr: "Kore usulü ızgara", en: "Korean barbecue" },
        desc: {
          tr: "Masada kendi etini pişirme geleneği; yanında küçük tabaklarla turşular gelir.",
          en: "Grilling your own meat at the table, with a spread of small pickled dishes alongside.",
        },
        image: "los-angeles-fo-korean-barbecue",
      },
    ],
    places: [
      {
        name: { tr: "Griffith Rasathanesi", en: "Griffith Observatory" },
        desc: {
          tr: "Tepeden bütün havzayı gören bakış; girişi ücretsiz, akşamüstü git.",
          en: "A view over the whole basin from the hill; entry is free, go late in the day.",
        },
        image: "los-angeles-pl-griffith-observatory",
      },
      {
        name: { tr: "Venice ve Abbot Kinney", en: "Venice and Abbot Kinney" },
        desc: {
          tr: "Kanallar, tahta iskele ve arkasındaki düşük katlı sokaklar.",
          en: "The canals, the boardwalk and the low-rise streets behind them.",
        },
        image: "los-angeles-pl-venice-and-abbot-kinney",
      },
      {
        name: { tr: "Getty Center", en: "The Getty Center" },
        desc: {
          tr: "Tepeye kurulmuş müze; bahçeleri ve manzarası koleksiyonu kadar önemli.",
          en: "A museum set on a ridge, where the gardens and the view matter as much as the collection.",
        },
        image: "los-angeles-pl-the-getty-center",
      },
      {
        name: { tr: "Olvera Caddesi", en: "Olvera Street" },
        desc: {
          tr: "Şehrin kurulduğu yerdeki tarihî meydan ve üstü örtülü çarşı.",
          en: "The historic plaza where the city began, with its covered market lane.",
        },
        image: "los-angeles-pl-olvera-street",
      },
    ],
  },
  miami: {
    doThere: [
      {
        name: { tr: "Deco cephelerini yürü", en: "Walk the Deco facades" },
        desc: {
          tr: "Ocean Drive ve arka sokaklarındaki 1930'lar yapıları; sabah ışığında pastel renkler en iyi görünür.",
          en: "The 1930s buildings on Ocean Drive and the streets behind it; the pastels read best in morning light.",
        },
        image: "miami-do-walk-the-deco-facades",
      },
      {
        name: { tr: "Kıyı boyu bisiklet", en: "Cycle the shoreline" },
        desc: {
          tr: "Kumsalın arkasındaki yol boyunca güneye inmek; rüzgâr hep arkadan gelir.",
          en: "Follow the road behind the sand southwards; the wind is usually at your back.",
        },
        image: "miami-do-cycle-the-shoreline",
      },
      {
        name: {
          tr: "Küçük Havana'da domino izle",
          en: "Watch dominoes in Little Havana",
        },
        desc: {
          tr: "Calle Ocho üzerindeki parkta masalar hep dolu; kahve kokusu ve müzik sokağa taşar.",
          en: "The tables in the park on Calle Ocho are always full; coffee and music spill onto the street.",
        },
        image: "miami-do-watch-dominoes-in-little",
      },
      {
        name: { tr: "Mangrovda kürek çek", en: "Paddle the mangroves" },
        desc: {
          tr: "Körfezin sığ kollarında kano ve kürek sörfü; şehir hemen arkanda ama ses yok.",
          en: "Canoe or paddleboard in the shallow arms of the bay; the city is right behind you but silent.",
        },
        image: "miami-do-paddle-the-mangroves",
      },
    ],
    food: [
      {
        name: { tr: "Cuban sandwich", en: "Cuban sandwich" },
        desc: {
          tr: "Jambon, kızarmış domuz, peynir, turşu ve hardalın preslenmiş ekmek arasında ısıtılmışı.",
          en: "Ham, roast pork, cheese, pickle and mustard pressed and warmed in a flat loaf.",
        },
        image: "miami-fo-cuban-sandwich",
      },
      {
        name: { tr: "Croqueta", en: "Croqueta" },
        desc: {
          tr: "Jambonlu ya da tavuklu yoğun beşamelin panelenip kızartılmışı; iki lokmalık.",
          en: "Thick ham or chicken béchamel, breaded and fried; two bites each.",
        },
        image: "miami-fo-croqueta",
      },
      {
        name: { tr: "Cafe cubano", en: "Cafe cubano" },
        desc: {
          tr: "Şekerle birlikte çekilen yoğun espresso; küçük fincanda ve paylaşılarak içilir.",
          en: "Espresso whipped with sugar as it brews, served in small cups and shared.",
        },
        image: "miami-fo-cafe-cubano",
      },
      {
        name: { tr: "Stone crab", en: "Stone crab" },
        desc: {
          tr: "Mevsiminde yenen yengeç kıskacı; soğuk servis edilir, hardallı sosla gelir.",
          en: "Crab claws eaten in season, served cold with a mustard sauce.",
        },
        image: "miami-fo-stone-crab",
      },
    ],
    places: [
      {
        name: {
          tr: "Ocean Drive ve Art Deco bölgesi",
          en: "Ocean Drive and the Art Deco district",
        },
        desc: {
          tr: "Dünyanın en yoğun Art Deco yapı topluluklarından biri, hepsi birkaç blokta.",
          en: "One of the densest concentrations of Art Deco building anywhere, all within a few blocks.",
        },
        image: "miami-pl-ocean-drive-and-the",
      },
      {
        name: { tr: "Küçük Havana", en: "Little Havana" },
        desc: {
          tr: "Calle Ocho boyunca puro atölyeleri, meyve suyu tezgâhları ve sokak müziği.",
          en: "Cigar workshops, fruit juice stands and street music along Calle Ocho.",
        },
        image: "miami-pl-little-havana",
      },
      {
        name: { tr: "Vizcaya", en: "Vizcaya" },
        desc: {
          tr: "Körfez kıyısında yirminci yüzyıl başı malikâne ve biçimsel bahçeleri.",
          en: "An early twentieth-century estate on the bay, with formal gardens.",
        },
        image: "miami-pl-vizcaya",
      },
      {
        name: { tr: "Everglades", en: "The Everglades" },
        desc: {
          tr: "Şehirden bir saat; sığ su, testere otu ve timsah. Yarım günlük kaçış.",
          en: "An hour from the city: shallow water, sawgrass and alligators. A half-day escape.",
        },
        image: "miami-pl-the-everglades",
      },
    ],
  },
  beijing: {
    doThere: [
      {
        name: { tr: "Hutonglara dal", en: "Get lost in the hutongs" },
        desc: {
          tr: "Gri tuğla duvarlar arasındaki dar sokaklar; avlu kapılarının eşik taşları ve kapı tokmakları hanenin eski rütbesini söyler.",
          en: "Narrow lanes between grey brick walls; the door drums and studs of each courtyard gate once announced the household's rank.",
        },
        image: "beijing-do-get-lost-in-the",
      },
      {
        name: {
          tr: "Surda bir bölüm yürü",
          en: "Walk one section of the wall",
        },
        desc: {
          tr: "Şehre uzak, onarılmamış bölümler daha dik ama bomboş; yarım gün ayır.",
          en: "The unrestored sections further from the city are steeper but empty; allow half a day.",
        },
        image: "beijing-do-walk-one-section-of",
      },
      {
        name: { tr: "Sabah parkına gir", en: "Visit a park at dawn" },
        desc: {
          tr: "Tapınak parklarında sabah altıda tai chi, halk dansı, kaligrafi ve koro aynı anda olur.",
          en: "At six in the morning the temple parks hold tai chi, folk dancing, water calligraphy and choirs all at once.",
        },
        image: "beijing-do-visit-a-park-at",
      },
      {
        name: { tr: "Pekin operası izle", en: "See a Peking opera excerpt" },
        desc: {
          tr: "Kostüm, makyaj ve jestin kendi dili var; kısa bir sahne bile sistemi gösterir.",
          en: "Costume, make-up and gesture form their own language; even a short scene shows the system.",
        },
        image: "beijing-do-see-a-peking-opera",
      },
    ],
    food: [
      {
        name: { tr: "Pekin ördeği", en: "Peking duck" },
        desc: {
          tr: "Derisi çıtır olana dek fırınlanan ördek, ince krep, pırasa ve tatlı fasulye sosuyla dürülür.",
          en: "Duck roasted until the skin crisps, rolled in thin pancakes with spring onion and sweet bean sauce.",
        },
        image: "beijing-fo-peking-duck",
      },
      {
        name: { tr: "Zhajiangmian", en: "Zhajiangmian" },
        desc: {
          tr: "Elde çekilen erişte, fermente fasulye soslu kıyma ve çiğ sebze şeritleriyle karıştırılır.",
          en: "Hand-pulled noodles tossed with minced pork in fermented bean sauce and raw vegetable strips.",
        },
        image: "beijing-fo-zhajiangmian",
      },
      {
        name: { tr: "Jianbing", en: "Jianbing" },
        desc: {
          tr: "Sacda açılan krep: yumurta, otlar, acı sos ve çıtır bir kat. Sabah yemeği.",
          en: "A griddle crêpe with egg, herbs, chilli sauce and a crisp sheet folded inside. A breakfast food.",
        },
        image: "beijing-fo-jianbing",
      },
      {
        name: { tr: "Buzlu şekerli meyve", en: "Tanghulu" },
        desc: {
          tr: "Şişe dizilmiş alıç ya da meyvenin eriyik şekere batırılıp donmaya bırakılmışı.",
          en: "Hawthorn or other fruit on a skewer, dipped in molten sugar and left to set.",
        },
        image: "beijing-fo-tanghulu",
      },
    ],
    places: [
      {
        name: { tr: "Yasak Şehir", en: "The Forbidden City" },
        desc: {
          tr: "Eksen boyunca avludan avluya ilerleyen saray; kuzey kapısından çık, karşıdaki tepeye tırman.",
          en: "A palace advancing courtyard by courtyard along one axis; leave by the north gate and climb the hill opposite.",
        },
        image: "beijing-pl-the-forbidden-city",
      },
      {
        name: { tr: "Gök Tapınağı", en: "The Temple of Heaven" },
        desc: {
          tr: "Yuvarlak tapınak ve çevresindeki geniş park; mimari kadar park kullanımı da görülmeli.",
          en: "The round hall and the wide park around it; how the park is used matters as much as the architecture.",
        },
        image: "beijing-pl-the-temple-of-heaven",
      },
      {
        name: { tr: "Yazlık Saray", en: "The Summer Palace" },
        desc: {
          tr: "Göl, uzun üstü kapalı galeri ve tepedeki yapılar; yürüyerek dolaşılır.",
          en: "A lake, a long covered walkway and buildings on the hill; best covered on foot.",
        },
        image: "beijing-pl-the-summer-palace",
      },
      {
        name: { tr: "798 sanat bölgesi", en: "The 798 art district" },
        desc: {
          tr: "Eski fabrika yapılarının galeriye dönüştürüldüğü alan; endüstriyel mimari olduğu gibi duruyor.",
          en: "Former factory halls turned into galleries, with the industrial structure left as it was.",
        },
        image: "beijing-pl-the-798-art-district",
      },
    ],
  },
  shanghai: {
    doThere: [
      {
        name: {
          tr: "Nehir kıyısını iki yakadan yürü",
          en: "Walk both riverbanks",
        },
        desc: {
          tr: "Batı yakada yirminci yüzyıl başı taş cepheler, doğu yakada cam kuleler; aynı nehir iki yüzyıl.",
          en: "Early twentieth-century stone fronts on the west bank, glass towers on the east: one river, two centuries.",
        },
        image: "shanghai-do-walk-both-riverbanks",
      },
      {
        name: { tr: "Lilong sokaklarına gir", en: "Step into a lilong lane" },
        desc: {
          tr: "Taş kapılı sıra evlerin arasındaki dar geçitler; bambu sırıklarda çamaşır, kapı önünde sandalye.",
          en: "Narrow passages between stone-gated terraces; laundry on bamboo poles, chairs set out by the doors.",
        },
        image: "shanghai-do-step-into-a-lilong",
      },
      {
        name: {
          tr: "Çınarlı sokaklarda bisiklet",
          en: "Cycle the plane-tree streets",
        },
        desc: {
          tr: "Eski imtiyaz bölgesinin gölgeli ızgara sokakları; düz ve sakin.",
          en: "The shaded grid of the former concession area: flat, quiet and easy.",
        },
        image: "shanghai-do-cycle-the-plane-tree",
      },
      {
        name: { tr: "Su kasabasına git", en: "Take a day in a water town" },
        desc: {
          tr: "Şehirden bir saat; kanal, taş köprü ve tekne. Hafta içi git.",
          en: "An hour from the city: canals, stone bridges and boats. Go on a weekday.",
        },
        image: "shanghai-do-take-a-day-in",
      },
    ],
    food: [
      {
        name: { tr: "Xiaolongbao", en: "Xiaolongbao" },
        desc: {
          tr: "Buharda pişen ince hamurun içinde et ve jöleden eriyen çorba; kaşıkla yenir.",
          en: "Steamed parcels of thin dough holding meat and a broth that melts from jelly; eat them with a spoon.",
        },
        image: "shanghai-fo-xiaolongbao",
      },
      {
        name: { tr: "Shengjianbao", en: "Shengjianbao" },
        desc: {
          tr: "Alt yüzü tavada kızartılan, üstü buharda pişen mayalı bohça; susam ve yeşil soğanla.",
          en: "A leavened bun fried crisp on the base and steamed on top, with sesame and spring onion.",
        },
        image: "shanghai-fo-shengjianbao",
      },
      {
        name: { tr: "Kızarmış erişte", en: "Fried noodles" },
        desc: {
          tr: "Kalın erişte, koyu soya ve yeşil sebze; şehrin en yaygın öğle yemeği.",
          en: "Thick noodles with dark soy and greens: the city's most common lunch.",
        },
        image: "shanghai-fo-fried-noodles",
      },
      {
        name: { tr: "Hongshao rou", en: "Red-braised pork" },
        desc: {
          tr: "Domuz göbeğinin soya, şeker ve şarapla koyu bir sosa dönene dek ağır pişirilmesi.",
          en: "Pork belly braised slowly with soy, sugar and wine until the sauce turns dark and glossy.",
        },
        image: "shanghai-fo-red-braised-pork",
      },
    ],
    places: [
      {
        name: { tr: "Bund", en: "The Bund" },
        desc: {
          tr: "Nehir boyunca sıralanmış yirminci yüzyıl başı banka ve ticaret binaları.",
          en: "A line of early twentieth-century bank and trading houses along the river.",
        },
        image: "shanghai-pl-the-bund",
      },
      {
        name: { tr: "Yu Bahçesi", en: "Yu Garden" },
        desc: {
          tr: "On altıncı yüzyıl bahçesi: kaya düzenlemeleri, göletler ve zikzak köprüler.",
          en: "A sixteenth-century garden of rockeries, ponds and zigzag bridges.",
        },
        image: "shanghai-pl-yu-garden",
      },
      {
        name: {
          tr: "Eski imtiyaz bölgesi",
          en: "The former French Concession",
        },
        desc: {
          tr: "Çınar ağaçlı sokaklar, art deco apartmanlar ve bahçeli villalar.",
          en: "Plane-tree streets, art deco apartment blocks and villas behind garden walls.",
        },
        image: "shanghai-pl-the-former-french-concession",
      },
      {
        name: { tr: "Tianzifang", en: "Tianzifang" },
        desc: {
          tr: "Dar lilong sokaklarının atölye ve galerilere dönüştüğü bir blok.",
          en: "A block where the narrow lilong lanes have become workshops and galleries.",
        },
        image: "shanghai-pl-tianzifang",
      },
    ],
  },
  guangzhou: {
    doThere: [
      {
        name: { tr: "Sabah çayına otur", en: "Sit down to morning tea" },
        desc: {
          tr: "Yincha geleneği: küçük tabaklar, çay ve uzun bir sabah. Acelesi olanın işi değil.",
          en: "The yum cha habit: small plates, tea and a long morning. Not for anyone in a hurry.",
        },
        image: "guangzhou-do-sit-down-to-morning",
      },
      {
        name: {
          tr: "Qilou kemeraltında yürü",
          en: "Walk under the qilou arcades",
        },
        desc: {
          tr: "Üst katların kaldırım üstüne taşmasıyla oluşan sürekli gölgelik; yağmurda da yürünür.",
          en: "A continuous shaded walkway formed where upper floors overhang the pavement; walkable in rain too.",
        },
        image: "guangzhou-do-walk-under-the-qilou",
      },
      {
        name: {
          tr: "Nehir boyu akşam yürüyüşü",
          en: "Evening walk along the river",
        },
        desc: {
          tr: "İnci Nehri kıyısı akşam serininde canlanır; köprüler ve karşı kıyı aydınlanır.",
          en: "The Pearl River bank comes alive in the evening cool, with the bridges and far bank lit.",
        },
        image: "guangzhou-do-evening-walk-along-the",
      },
      {
        name: {
          tr: "Şahmerdan ağacının altında dur",
          en: "Stop under a banyan",
        },
        desc: {
          tr: "Hava kökleriyle kaldırımı saran devasa ağaçlar şehrin kendi gölgelik sistemi.",
          en: "Vast trees whose aerial roots take over the pavement: the city's own shade system.",
        },
        image: "guangzhou-do-stop-under-a-banyan",
      },
    ],
    food: [
      {
        name: { tr: "Dim sum", en: "Dim sum" },
        desc: {
          tr: "Buharda ve tavada pişen onlarca küçük tabak; karides, domuz, lotus yaprağında pirinç.",
          en: "Dozens of small steamed and fried plates: prawn, pork, rice in lotus leaf.",
        },
        image: "guangzhou-fo-dim-sum",
      },
      {
        name: { tr: "Cheung fun", en: "Cheung fun" },
        desc: {
          tr: "İnce pirinç hamurunun rulo yapılıp tatlı soya sosuyla servis edilmesi.",
          en: "Thin rice sheets rolled and served with a sweetened soy sauce.",
        },
        image: "guangzhou-fo-cheung-fun",
      },
      {
        name: { tr: "Beyaz kesim tavuk", en: "White cut chicken" },
        desc: {
          tr: "Az pişirilip soğutulan bütün tavuk; zencefil ve yeşil soğan ezmesiyle.",
          en: "A whole chicken gently poached and cooled, served with a ginger and spring onion paste.",
        },
        image: "guangzhou-fo-white-cut-chicken",
      },
      {
        name: { tr: "Çift kaynatılmış çorba", en: "Double-boiled soup" },
        desc: {
          tr: "Saatlerce buhar üstünde pişen berrak çorba; yemeğin başında içilir.",
          en: "A clear soup cooked for hours over steam, drunk at the start of the meal.",
        },
        image: "guangzhou-fo-double-boiled-soup",
      },
    ],
    places: [
      {
        name: { tr: "Shamian Adası", en: "Shamian Island" },
        desc: {
          tr: "Nehir üzerinde küçük bir ada; ağaçlı bulvarlar ve on dokuzuncu yüzyıl Avrupa mimarisi.",
          en: "A small island in the river, with tree-lined avenues and nineteenth-century European buildings.",
        },
        image: "guangzhou-pl-shamian-island",
      },
      {
        name: {
          tr: "Chen Klan Atası Salonu",
          en: "The Chen Clan Ancestral Hall",
        },
        desc: {
          tr: "Ahşap oyma, seramik çatı figürleri ve taş işçiliğinin bir arada görüldüğü yapı.",
          en: "A building where wood carving, ceramic roof figures and stone work all come together.",
        },
        image: "guangzhou-pl-the-chen-clan-ancestral",
      },
      {
        name: { tr: "Yuexiu Parkı", en: "Yuexiu Park" },
        desc: {
          tr: "Şehrin en büyük parkı; eski sur kalıntıları ve beş keçi heykeli içinde.",
          en: "The city's largest park, holding the old wall remains and the five-goat sculpture.",
        },
        image: "guangzhou-pl-yuexiu-park",
      },
      {
        name: { tr: "Liwan eski sokakları", en: "The old lanes of Liwan" },
        desc: {
          tr: "Kemeraltı çarşılar, tatlıcı sokakları ve geleneksel ahşap cepheler.",
          en: "Arcade shopping streets, dessert lanes and traditional timber fronts.",
        },
        image: "guangzhou-pl-the-old-lanes-of",
      },
    ],
  },
  delhi: {
    doThere: [
      {
        name: { tr: "Eski şehirde yürü", en: "Walk the old city" },
        desc: {
          tr: "Dar sokaklar, baharat çarşısı ve üst üste binmiş kabloların altında yoğun bir kalabalık; erken saatte git.",
          en: "Narrow lanes, the spice market and a dense crowd under layers of cable; go early.",
        },
        image: "delhi-do-walk-the-old-city",
      },
      {
        name: { tr: "Bahçeli türbeleri gez", en: "Visit the garden tombs" },
        desc: {
          tr: "Mughal türbeleri biçimsel bahçelerin ortasında durur; şehrin en sessiz yerleri.",
          en: "Mughal tombs stand at the centre of formal gardens: the quietest places in the city.",
        },
        image: "delhi-do-visit-the-garden-tombs",
      },
      {
        name: { tr: "Metroyla güneye in", en: "Take the metro south" },
        desc: {
          tr: "Yeni şehrin geniş bulvarları ile eski şehrin yoğunluğu arasında yirmi dakika var.",
          en: "Twenty minutes separate the wide avenues of the new city from the density of the old.",
        },
        image: "delhi-do-take-the-metro-south",
      },
      {
        name: { tr: "Akşam müziği dinle", en: "Hear evening music" },
        desc: {
          tr: "Türbe avlularında perşembe akşamları kavvali söylenir; oturup dinlemek yeterli.",
          en: "Qawwali is sung in shrine courtyards on Thursday evenings; sitting and listening is enough.",
        },
        image: "delhi-do-hear-evening-music",
      },
    ],
    food: [
      {
        name: { tr: "Chaat", en: "Chaat" },
        desc: {
          tr: "Çıtır hamur, patates, nohut, yoğurt ve ekşi-tatlı soslardan kurulan sokak atıştırmalığı.",
          en: "A street snack built from crisp dough, potato, chickpeas, yoghurt and sweet-sour sauces.",
        },
        image: "delhi-fo-chaat",
      },
      {
        name: { tr: "Butter chicken", en: "Butter chicken" },
        desc: {
          tr: "Tandırda pişen tavuğun domates, tereyağı ve kremalı sosta dinlendirilmesi.",
          en: "Tandoor-cooked chicken finished in a sauce of tomato, butter and cream.",
        },
        image: "delhi-fo-butter-chicken",
      },
      {
        name: { tr: "Chole bhature", en: "Chole bhature" },
        desc: {
          tr: "Baharatlı nohut yahnisi ve yanında kabaran kızarmış ekmek; öğle yemeği.",
          en: "A spiced chickpea stew with a large puffed fried bread alongside; a lunch dish.",
        },
        image: "delhi-fo-chole-bhature",
      },
      {
        name: { tr: "Kulfi", en: "Kulfi" },
        desc: {
          tr: "Sütün uzun süre kaynatılarak koyulaştırılıp dondurulması; dondurmadan daha yoğun.",
          en: "Milk reduced by long boiling then frozen; denser than ice cream.",
        },
        image: "delhi-fo-kulfi",
      },
    ],
    places: [
      {
        name: { tr: "Kızıl Kale", en: "The Red Fort" },
        desc: {
          tr: "Kızıl kumtaşından surlar ve içinde mermer salonlar; on yedinci yüzyıl.",
          en: "Red sandstone walls enclosing marble halls; seventeenth century.",
        },
        image: "delhi-pl-the-red-fort",
      },
      {
        name: { tr: "Humayun Türbesi", en: "Humayun's Tomb" },
        desc: {
          tr: "Bahçe içindeki Mughal türbe mimarisinin ilk büyük örneği.",
          en: "The first great example of the Mughal garden tomb.",
        },
        image: "delhi-pl-humayun-s-tomb",
      },
      {
        name: { tr: "Kutub Minar", en: "Qutub Minar" },
        desc: {
          tr: "On ikinci yüzyıldan kalma oyma yazılı tuğla minare ve çevresindeki kalıntılar.",
          en: "A twelfth-century brick minaret covered in carved inscription, with ruins around it.",
        },
        image: "delhi-pl-qutub-minar",
      },
      {
        name: { tr: "Lodi Bahçeleri", en: "Lodi Gardens" },
        desc: {
          tr: "Beş yüzyıllık türbelerin dağıldığı geniş park; sabah yürüyüşü için.",
          en: "A wide park scattered with five-hundred-year-old tombs; good for a morning walk.",
        },
        image: "delhi-pl-lodi-gardens",
      },
    ],
  },
  mumbai: {
    doThere: [
      {
        name: { tr: "Deniz kıyısında yürü", en: "Walk the sea wall at sunset" },
        desc: {
          tr: "Marine Drive'ın kavisi akşamüstü baştan sona yürünür; herkes aynı yöne bakar.",
          en: "The curve of Marine Drive is walked end to end in the evening, everyone facing the same way.",
        },
        image: "mumbai-do-walk-the-sea-wall",
      },
      {
        name: { tr: "Yerel trene bin", en: "Ride a local train" },
        desc: {
          tr: "Şehrin damarı; yoğun saat dışında bin, kapıdan şehri izle.",
          en: "The city's artery. Board outside rush hour and watch the city from the doorway.",
        },
        image: "mumbai-do-ride-a-local-train",
      },
      {
        name: { tr: "Adadaki mağaraları gör", en: "See the island caves" },
        desc: {
          tr: "Limandan tekneyle bir saat; kayaya oyulmuş tapınaklar ve dev kabartmalar.",
          en: "An hour by boat from the harbour: temples cut into rock, with colossal reliefs.",
        },
        image: "mumbai-do-see-the-island-caves",
      },
      {
        name: {
          tr: "Çamaşırhane kıyısını izle",
          en: "Look down on the open-air laundry",
        },
        desc: {
          tr: "Şehir ölçeğinde elde yıkama alanı; köprüden bakılır.",
          en: "Hand washing at city scale, seen from the bridge above.",
        },
        image: "mumbai-do-look-down-on-the",
      },
    ],
    food: [
      {
        name: { tr: "Vada pav", en: "Vada pav" },
        desc: {
          tr: "Baharatlı patates köftesinin nohut unlu hamurda kızartılıp ekmek arasına konması.",
          en: "A spiced potato ball fried in chickpea batter and put inside a soft roll.",
        },
        image: "mumbai-fo-vada-pav",
      },
      {
        name: { tr: "Pav bhaji", en: "Pav bhaji" },
        desc: {
          tr: "Ezilmiş sebze yahnisinin tereyağlı ekmekle servis edilmesi.",
          en: "A mashed vegetable stew served with buttered bread.",
        },
        image: "mumbai-fo-pav-bhaji",
      },
      {
        name: { tr: "Bhel puri", en: "Bhel puri" },
        desc: {
          tr: "Patlamış pirinç, soğan, kişniş ve tatlı-ekşi soslar; sahilde kâğıt külahta.",
          en: "Puffed rice, onion, coriander and sweet-sour sauces, in a paper cone on the seafront.",
        },
        image: "mumbai-fo-bhel-puri",
      },
      {
        name: { tr: "Bombay sandviç", en: "Bombay sandwich" },
        desc: {
          tr: "İnce dilim ekmek arasında patates, pancar, salatalık ve nane çatnisi.",
          en: "Thin bread layered with potato, beetroot, cucumber and mint chutney.",
        },
        image: "mumbai-fo-bombay-sandwich",
      },
    ],
    places: [
      {
        name: { tr: "Marine Drive", en: "Marine Drive" },
        desc: {
          tr: "Körfezi saran kavisli yol ve arkasındaki art deco apartman sırası.",
          en: "The curving road around the bay, with a row of art deco apartment blocks behind it.",
        },
        image: "mumbai-pl-marine-drive",
      },
      {
        name: { tr: "Elephanta Mağaraları", en: "The Elephanta Caves" },
        desc: {
          tr: "Adada kayaya oyulmuş tapınak kompleksi ve üç yüzlü dev kabartma.",
          en: "A rock-cut temple complex on an island, with a colossal three-faced relief.",
        },
        image: "mumbai-pl-the-elephanta-caves",
      },
      {
        name: { tr: "Kala Ghoda", en: "Kala Ghoda" },
        desc: {
          tr: "Müze, galeri ve on dokuzuncu yüzyıl taş yapılarının toplandığı bölge.",
          en: "The district where the museums, galleries and nineteenth-century stone buildings gather.",
        },
        image: "mumbai-pl-kala-ghoda",
      },
      {
        name: {
          tr: "Sanjay Gandhi Milli Parkı",
          en: "Sanjay Gandhi National Park",
        },
        desc: {
          tr: "Şehir sınırları içinde orman ve iki bin yıllık kaya oyma mağaralar.",
          en: "Forest inside the city limits, with rock-cut caves two thousand years old.",
        },
        image: "mumbai-pl-sanjay-gandhi-national-park",
      },
    ],
  },
  bangalore: {
    doThere: [
      {
        name: { tr: "Park sabahı geçir", en: "Spend a morning in a park" },
        desc: {
          tr: "Geniş botanik bahçelerde yürüyüş; şehrin iklimi bunu yılın her günü mümkün kılar.",
          en: "A walk in the wide botanical gardens; the climate here allows it on any day of the year.",
        },
        image: "bangalore-do-spend-a-morning-in",
      },
      {
        name: { tr: "Filtre kahve molası ver", en: "Stop for filter coffee" },
        desc: {
          tr: "Metal bardakla gelen, sütlü ve köpürtülerek soğutulan yoğun kahve. Günde iki kez.",
          en: "Strong milky coffee served in a metal tumbler, cooled by pouring between vessels. Twice a day.",
        },
        image: "bangalore-do-stop-for-filter-coffee",
      },
      {
        name: { tr: "Göl kenarında yürü", en: "Walk around a lake" },
        desc: {
          tr: "Şehre dağılmış onlarca gölden biri; kuş gözlemi ve sabah koşusu için kullanılıyor.",
          en: "One of the many lakes scattered through the city, used for birdwatching and morning runs.",
        },
        image: "bangalore-do-walk-around-a-lake",
      },
      {
        name: { tr: "Pazar sokağına gir", en: "Visit the flower market" },
        desc: {
          tr: "Sabahın erken saatlerinde kilo ile çiçek satılır; renk ve koku yoğun.",
          en: "Flowers sold by weight in the early morning; the colour and scent are intense.",
        },
        image: "bangalore-do-visit-the-flower-market",
      },
    ],
    food: [
      {
        name: { tr: "Masala dosa", en: "Masala dosa" },
        desc: {
          tr: "Fermente pirinç hamurunun ince ve çıtır pişirilip baharatlı patatesle doldurulması.",
          en: "Fermented rice batter cooked thin and crisp, folded around spiced potato.",
        },
        image: "bangalore-fo-masala-dosa",
      },
      {
        name: { tr: "Idli ve sambar", en: "Idli and sambar" },
        desc: {
          tr: "Buharda pişen yumuşak pirinç keki ve yanında mercimekli sebze çorbası.",
          en: "Soft steamed rice cakes with a lentil and vegetable broth.",
        },
        image: "bangalore-fo-idli-and-sambar",
      },
      {
        name: { tr: "Bisi bele bath", en: "Bisi bele bath" },
        desc: {
          tr: "Pirinç, mercimek ve sebzenin baharatla birlikte pişirildiği tek kap yemek.",
          en: "Rice, lentils and vegetables cooked together with spice in a single pot.",
        },
        image: "bangalore-fo-bisi-bele-bath",
      },
      {
        name: { tr: "Mysore pak", en: "Mysore pak" },
        desc: {
          tr: "Nohut unu, şeker ve sadeyağdan yapılan, ağızda dağılan tatlı.",
          en: "A sweet of chickpea flour, sugar and ghee that crumbles in the mouth.",
        },
        image: "bangalore-fo-mysore-pak",
      },
    ],
    places: [
      {
        name: { tr: "Lalbagh Botanik Bahçesi", en: "Lalbagh Botanical Garden" },
        desc: {
          tr: "İki yüz yıllık bahçe, cam sera ve tepedeki kaya oluşumu.",
          en: "A two-hundred-year-old garden with a glasshouse and a rock outcrop on the hill.",
        },
        image: "bangalore-pl-lalbagh-botanical-garden",
      },
      {
        name: { tr: "Cubbon Parkı", en: "Cubbon Park" },
        desc: {
          tr: "Şehir merkezinde geniş ağaçlık alan; çevresinde kamu binaları.",
          en: "A broad wooded space in the centre, ringed by public buildings.",
        },
        image: "bangalore-pl-cubbon-park",
      },
      {
        name: { tr: "Bangalore Sarayı", en: "Bangalore Palace" },
        desc: {
          tr: "On dokuzuncu yüzyıl yapısı; ahşap iç mekân ve kuleli cephe.",
          en: "A nineteenth-century building with a timbered interior and turreted front.",
        },
        image: "bangalore-pl-bangalore-palace",
      },
      {
        name: { tr: "Nandi Tepeleri", en: "Nandi Hills" },
        desc: {
          tr: "Şehirden bir saat; sabah sisinin üstüne çıkılan tepe yolu.",
          en: "An hour from the city: a hill road that climbs above the morning mist.",
        },
        image: "bangalore-pl-nandi-hills",
      },
    ],
  },
  sydney: {
    doThere: [
      {
        name: { tr: "Kıyı yürüyüşü yap", en: "Walk a coastal path" },
        desc: {
          tr: "Bondi'den Coogee'ye uzanan kumtaşı patika; koylar, havuzlar ve uçurum kenarı.",
          en: "The sandstone path from Bondi to Coogee: coves, rock pools and clifftop.",
        },
        image: "sydney-do-walk-a-coastal-path",
      },
      {
        name: { tr: "Limanı vapurla geç", en: "Cross the harbour by ferry" },
        desc: {
          tr: "Toplu taşıma kartıyla binilen vapurlar limanın en iyi manzarasını ücretine göre verir.",
          en: "The commuter ferries give the best harbour view there is, for the price of a travel card.",
        },
        image: "sydney-do-cross-the-harbour-by",
      },
      {
        name: { tr: "Okyanus havuzunda yüz", en: "Swim in an ocean pool" },
        desc: {
          tr: "Kayaya oyulmuş, dalgayla dolan halk havuzları kıyı boyunca sıralanır.",
          en: "Public pools cut into the rock and filled by the waves, set all along the coast.",
        },
        image: "sydney-do-swim-in-an-ocean",
      },
      {
        name: { tr: "Hafta sonu pazarına git", en: "Go to a weekend market" },
        desc: {
          tr: "Eski tramvay deposu ve liman çevresindeki pazarlarda zanaat, kitap ve yiyecek.",
          en: "Markets in a former tram depot and around the harbour, with craft, books and food.",
        },
        image: "sydney-do-go-to-a-weekend",
      },
    ],
    food: [
      {
        name: { tr: "Sabah kahvaltısı", en: "The café breakfast" },
        desc: {
          tr: "Avokado, haşlanmış yumurta ve ekşi maya ekmek; şehrin kendi icadı sayılan tabak.",
          en: "Avocado, poached egg and sourdough: a plate the city claims as its own.",
        },
        image: "sydney-fo-the-caf-breakfast",
      },
      {
        name: { tr: "Meat pie", en: "Meat pie" },
        desc: {
          tr: "Kısa hamurda kıyma ve koyu sos; elde yenir, üstüne domates sosu gezdirilir.",
          en: "Minced beef in thick gravy inside short pastry; eaten in the hand, with tomato sauce on top.",
        },
        image: "sydney-fo-meat-pie",
      },
      {
        name: { tr: "Barramundi", en: "Barramundi" },
        desc: {
          tr: "Beyaz etli yerel balık; ızgara ya da tavada, limonla.",
          en: "A local white-fleshed fish, grilled or pan-fried with lemon.",
        },
        image: "sydney-fo-barramundi",
      },
      {
        name: { tr: "Lamington", en: "Lamington" },
        desc: {
          tr: "Küp kek dilimlerinin çikolataya batırılıp hindistan cevizine bulanması.",
          en: "Cubes of sponge dipped in chocolate and rolled in desiccated coconut.",
        },
        image: "sydney-fo-lamington",
      },
    ],
    places: [
      {
        name: { tr: "Liman kıyısı", en: "The harbour foreshore" },
        desc: {
          tr: "Royal Botanic Garden'dan Mrs Macquarie's Point'e yürüyüş; limanın tamamı görünür.",
          en: "The walk from the Royal Botanic Garden to Mrs Macquarie's Point, taking in the whole harbour.",
        },
        image: "sydney-pl-the-harbour-foreshore",
      },
      {
        name: { tr: "The Rocks", en: "The Rocks" },
        desc: {
          tr: "Şehrin en eski mahallesi; kumtaşı depolar ve dar geçitler.",
          en: "The oldest quarter: sandstone warehouses and narrow cut-through lanes.",
        },
        image: "sydney-pl-the-rocks",
      },
      {
        name: { tr: "Bondi ve kıyı havuzları", en: "Bondi and the rock pools" },
        desc: {
          tr: "Geniş kumsal ve güney ucundaki deniz havuzu.",
          en: "The wide beach, with the sea pool at its southern end.",
        },
        image: "sydney-pl-bondi-and-the-rock",
      },
      {
        name: { tr: "Blue Mountains", en: "The Blue Mountains" },
        desc: {
          tr: "Şehirden iki saat; okaliptüs buharından mavileşen vadiler ve kumtaşı uçurumlar.",
          en: "Two hours out: sandstone cliffs and valleys made blue by eucalyptus haze.",
        },
        image: "sydney-pl-the-blue-mountains",
      },
    ],
  },
  melbourne: {
    doThere: [
      {
        name: { tr: "Ara sokakları yürü", en: "Walk the laneways" },
        desc: {
          tr: "Mavi taş döşeli dar geçitler; kahve kokusu ve demir merdivenler.",
          en: "Narrow bluestone passages with the smell of coffee and iron stairways.",
        },
        image: "melbourne-do-walk-the-laneways",
      },
      {
        name: { tr: "Tramvayla şehri dolaş", en: "Ride the city tram" },
        desc: {
          tr: "Merkez halkasında ücretsiz; oturup durakları saymak şehri öğretir.",
          en: "Free within the central loop; sitting and counting the stops teaches you the grid.",
        },
        image: "melbourne-do-ride-the-city-tram",
      },
      {
        name: { tr: "Yarrayı takip et", en: "Follow the Yarra" },
        desc: {
          tr: "Nehir boyunca yürüyüş ve bisiklet yolu kesintisiz; kürekçiler sabah erken çıkar.",
          en: "A continuous path along the river; the rowers are out early.",
        },
        image: "melbourne-do-follow-the-yarra",
      },
      {
        name: { tr: "Kapalı pazarda dolaş", en: "Browse a covered market" },
        desc: {
          tr: "On dokuzuncu yüzyıldan kalma kapalı pazar; peynir, şarküteri ve deli sıraları.",
          en: "A nineteenth-century covered market with rows of cheese, charcuterie and deli stalls.",
        },
        image: "melbourne-do-browse-a-covered-market",
      },
    ],
    food: [
      {
        name: { tr: "Flat white", en: "Flat white" },
        desc: {
          tr: "İnce köpüklü sütle yapılan espresso; şehrin kahve kültürünün merkezinde.",
          en: "Espresso with finely textured milk, at the centre of the city's coffee culture.",
        },
        image: "melbourne-fo-flat-white",
      },
      {
        name: { tr: "Parma", en: "Chicken parma" },
        desc: {
          tr: "Panelenmiş tavuğun domates sosu ve peynirle fırınlanması; pub klasiği.",
          en: "Crumbed chicken baked with tomato sauce and cheese; a pub standard.",
        },
        image: "melbourne-fo-chicken-parma",
      },
      {
        name: { tr: "Dim sim", en: "Dim sim" },
        desc: {
          tr: "Yerelleşmiş, iri ve kalın hamurlu buharda börek; şehre özgü bir uyarlama.",
          en: "A large, thick-skinned steamed dumpling; a local adaptation found here.",
        },
        image: "melbourne-fo-dim-sim",
      },
      {
        name: { tr: "Vanilya dilimi", en: "Vanilla slice" },
        desc: {
          tr: "İki kat milföy arasında yoğun muhallebi ve üstünde şekerli glaze.",
          en: "Thick custard between two sheets of puff pastry, with icing on top.",
        },
        image: "melbourne-fo-vanilla-slice",
      },
    ],
    places: [
      {
        name: {
          tr: "Federation Meydanı ve çevresi",
          en: "Federation Square and around",
        },
        desc: {
          tr: "Şehrin buluşma noktası; karşısında on dokuzuncu yüzyıl tren garı.",
          en: "The city's meeting point, facing the nineteenth-century railway station.",
        },
        image: "melbourne-pl-federation-square-and-around",
      },
      {
        name: {
          tr: "Royal Exhibition Building",
          en: "The Royal Exhibition Building",
        },
        desc: {
          tr: "1880 sergi yapısı ve çevresindeki Carlton Bahçeleri.",
          en: "An 1880 exhibition hall standing in the Carlton Gardens.",
        },
        image: "melbourne-pl-the-royal-exhibition-building",
      },
      {
        name: { tr: "Queen Victoria Market", en: "Queen Victoria Market" },
        desc: {
          tr: "Açık ve kapalı bölümleriyle şehrin en büyük pazarı.",
          en: "The city's largest market, with both open and covered halls.",
        },
        image: "melbourne-pl-queen-victoria-market",
      },
      {
        name: { tr: "Great Ocean Road", en: "The Great Ocean Road" },
        desc: {
          tr: "Şehirden batıya uzanan kıyı yolu; kireçtaşı kuleleri ve sarp kıyı.",
          en: "The coast road running west: limestone stacks and a steep shoreline.",
        },
        image: "melbourne-pl-the-great-ocean-road",
      },
    ],
  },
  cairns: {
    doThere: [
      {
        name: { tr: "Resife çık", en: "Go out to the reef" },
        desc: {
          tr: "Limandan kalkan teknelerle mercan resifinde şnorkel ya da dalış; tam gün sürer.",
          en: "Boats from the harbour take you snorkelling or diving on the coral reef; it takes a full day.",
        },
        image: "cairns-do-go-out-to-the",
      },
      {
        name: { tr: "Yağmur ormanına tırman", en: "Climb into the rainforest" },
        desc: {
          tr: "Dağ yamacındaki tropik orman yürüyüş yollarıyla kesilmiş; şelaleler patikanın üstünde.",
          en: "The tropical forest on the mountain slope is cut with walking tracks, with waterfalls along them.",
        },
        image: "cairns-do-climb-into-the-rainforest",
      },
      {
        name: { tr: "Esplanade boyunca yürü", en: "Walk the Esplanade" },
        desc: {
          tr: "Gelgitle açılan çamur düzlüğü kuş gözlemi için iyi; yürüyüş yolu kıyıyı takip eder.",
          en: "The tidal mudflat is good for birdwatching, with the path following the shore.",
        },
        image: "cairns-do-walk-the-esplanade",
      },
      {
        name: { tr: "Yayla trenine bin", en: "Take the tableland train" },
        desc: {
          tr: "Dik yamacı tırmanan tarihî demiryolu; tüneller ve şelale duraklarıyla.",
          en: "A historic railway climbing the escarpment, with tunnels and waterfall stops.",
        },
        image: "cairns-do-take-the-tableland-train",
      },
    ],
    food: [
      {
        name: { tr: "Barramundi", en: "Barramundi" },
        desc: {
          tr: "Tropik sularda yetişen beyaz etli balık; ızgara ve limonla.",
          en: "A white-fleshed fish from tropical waters, grilled and served with lemon.",
        },
        image: "cairns-fo-barramundi",
      },
      {
        name: { tr: "Mud crab", en: "Mud crab" },
        desc: {
          tr: "Mangrov yengecinin buharda pişirilip biberli sosla verilmesi.",
          en: "Mangrove crab steamed and served with a peppery sauce.",
        },
        image: "cairns-fo-mud-crab",
      },
      {
        name: { tr: "Tropik meyve tabağı", en: "Tropical fruit plate" },
        desc: {
          tr: "Mango, papaya, çarkıfelek ve ejderha meyvesi; mevsiminde hepsi yerel.",
          en: "Mango, papaya, passionfruit and dragon fruit; in season all of it is local.",
        },
        image: "cairns-fo-tropical-fruit-plate",
      },
      {
        name: { tr: "Damper", en: "Damper" },
        desc: {
          tr: "Mayasız sade ekmeğin közde pişirilmesi; kamp geleneği.",
          en: "A plain unleavened bread baked in coals; a camping tradition.",
        },
        image: "cairns-fo-damper",
      },
    ],
    places: [
      {
        name: { tr: "Büyük Set Resifi", en: "The Great Barrier Reef" },
        desc: {
          tr: "Dünyanın en büyük mercan sistemi; günübirlik teknelerle ulaşılır.",
          en: "The largest coral system in the world, reached by day boat.",
        },
        image: "cairns-pl-the-great-barrier-reef",
      },
      {
        name: { tr: "Daintree yağmur ormanı", en: "The Daintree Rainforest" },
        desc: {
          tr: "Dünyanın en eski tropik ormanlarından biri; kıyıya kadar iner.",
          en: "One of the oldest tropical forests on earth, running right down to the coast.",
        },
        image: "cairns-pl-the-daintree-rainforest",
      },
      {
        name: { tr: "Kuranda", en: "Kuranda" },
        desc: {
          tr: "Yayladaki orman köyü; trenle çıkılır, teleferikle inilir.",
          en: "A forest village on the tableland: up by train, down by cableway.",
        },
        image: "cairns-pl-kuranda",
      },
      {
        name: { tr: "Atherton Yaylası", en: "The Atherton Tableland" },
        desc: {
          tr: "Krater gölleri, şelaleler ve volkanik toprakta çiftlikler.",
          en: "Crater lakes, waterfalls and farmland on volcanic soil.",
        },
        image: "cairns-pl-the-atherton-tableland",
      },
    ],
  },
  rio: {
    doThere: [
      {
        name: { tr: "Sahil mozaiğini yürü", en: "Walk the mosaic promenade" },
        desc: {
          tr: "Dalga desenli taş döşeme kilometrelerce gider; sabah herkes koşar, akşam yürür.",
          en: "The wave-patterned stone pavement runs for miles; everyone runs on it in the morning and walks at dusk.",
        },
        image: "rio-do-walk-the-mosaic-promenade",
      },
      {
        name: { tr: "Granit tepeye çık", en: "Ride up a granite peak" },
        desc: {
          tr: "Teleferikle iki aşamada çıkılır; körfezin ve şehrin tamamı tek karede.",
          en: "A cable car climbs in two stages; the bay and the whole city in one frame.",
        },
        image: "rio-do-ride-up-a-granite",
      },
      {
        name: { tr: "Basamaklara otur", en: "Sit on the tiled steps" },
        desc: {
          tr: "Renkli karo kaplı merdiven; iki mahalleyi birbirine bağlar, herkes basamakta oturur.",
          en: "A staircase covered in coloured tile linking two neighbourhoods; everyone sits on the steps.",
        },
        image: "rio-do-sit-on-the-tiled",
      },
      {
        name: {
          tr: "Pazar günü sahili kapat",
          en: "Take the beach road on Sunday",
        },
        desc: {
          tr: "Pazarları kıyı yolu trafiğe kapanır; bisiklet ve yürüyüş için şehrin kendi günü.",
          en: "On Sundays the shore road closes to cars; the city takes it back for bikes and walking.",
        },
        image: "rio-do-take-the-beach-road",
      },
    ],
    food: [
      {
        name: { tr: "Feijoada", en: "Feijoada" },
        desc: {
          tr: "Siyah fasulye ve çeşitli etlerin uzun pişirilmesi; pirinç, portakal ve manyok unuyla.",
          en: "Black beans and several cuts of meat cooked long, with rice, orange and cassava flour.",
        },
        image: "rio-fo-feijoada",
      },
      {
        name: { tr: "Pão de queijo", en: "Pão de queijo" },
        desc: {
          tr: "Manyok nişastası ve peynirle yapılan, dışı çıtır içi lastiksi küçük ekmek.",
          en: "Small breads of cassava starch and cheese, crisp outside and chewy within.",
        },
        image: "rio-fo-p-o-de-queijo",
      },
      {
        name: { tr: "Açaí", en: "Açaí" },
        desc: {
          tr: "Dondurulmuş palmiye meyvesinin ezilip kâse içinde soğuk servis edilmesi.",
          en: "Frozen palm fruit blended and served cold in a bowl.",
        },
        image: "rio-fo-a-a",
      },
      {
        name: { tr: "Coxinha", en: "Coxinha" },
        desc: {
          tr: "Tavuklu harcın damla biçiminde şekillendirilip panelenip kızartılması.",
          en: "Shredded chicken shaped into a teardrop, crumbed and fried.",
        },
        image: "rio-fo-coxinha",
      },
    ],
    places: [
      {
        name: { tr: "Sugarloaf ve körfez", en: "Sugarloaf and the bay" },
        desc: {
          tr: "Körfez ağzındaki çıplak granit kütle; teleferikle çıkılır.",
          en: "The bare granite mass at the mouth of the bay, reached by cable car.",
        },
        image: "rio-pl-sugarloaf-and-the-bay",
      },
      {
        name: { tr: "Copacabana ve Ipanema", en: "Copacabana and Ipanema" },
        desc: {
          tr: "Birbirini izleyen iki kumsal; aralarındaki kayalık burun gün batımı noktası.",
          en: "Two beaches in sequence, with the rocky point between them as the sunset spot.",
        },
        image: "rio-pl-copacabana-and-ipanema",
      },
      {
        name: { tr: "Tijuca Ormanı", en: "Tijuca Forest" },
        desc: {
          tr: "Şehrin içinde elle yeniden dikilmiş yağmur ormanı; patikalar ve şelaleler.",
          en: "A hand-replanted rainforest inside the city, with trails and waterfalls.",
        },
        image: "rio-pl-tijuca-forest",
      },
      {
        name: { tr: "Botanik Bahçesi", en: "The Botanical Garden" },
        desc: {
          tr: "İki yüz yıllık bahçe; imparatorluk palmiyeleri sırası ve orkide evi.",
          en: "A two-hundred-year-old garden with an avenue of imperial palms and an orchid house.",
        },
        image: "rio-pl-the-botanical-garden",
      },
    ],
  },
  "sao-paulo": {
    doThere: [
      {
        name: {
          tr: "Bulvarı baştan sona yürü",
          en: "Walk the avenue end to end",
        },
        desc: {
          tr: "Paulista Bulvarı pazarları trafiğe kapanır; müze, park ve sokak müziği arka arkaya.",
          en: "Avenida Paulista closes to traffic on Sundays: museums, parks and street music one after another.",
        },
        image: "sao-paulo-do-walk-the-avenue-end",
      },
      {
        name: { tr: "Belediye pazarına git", en: "Visit the municipal market" },
        desc: {
          tr: "Vitray pencereli kapalı pazar; meyve tezgâhları ve üst kat yemek sıraları.",
          en: "A covered market with stained glass windows, fruit stalls below and eating counters above.",
        },
        image: "sao-paulo-do-visit-the-municipal-market",
      },
      {
        name: { tr: "Mimarlığa bak", en: "Look at the modernism" },
        desc: {
          tr: "Yirminci yüzyıl ortası betonarme yapılar şehrin her yerinde; kavisli bloklar ve açık zeminler.",
          en: "Mid-century concrete is everywhere here: curved slabs and open ground floors.",
        },
        image: "sao-paulo-do-look-at-the-modernism",
      },
      {
        name: {
          tr: "Mahalle mahalle ye",
          en: "Eat your way between districts",
        },
        desc: {
          tr: "Japon, İtalyan ve Arap göçmen mahalleleri hâlâ ayrı mutfaklar sürdürüyor.",
          en: "Japanese, Italian and Arab immigrant districts still keep separate kitchens.",
        },
        image: "sao-paulo-do-eat-your-way-between",
      },
    ],
    food: [
      {
        name: { tr: "Pastel", en: "Pastel" },
        desc: {
          tr: "İnce hamurun peynir ya da etle doldurulup kızartılması; pazar yemeği.",
          en: "Thin dough filled with cheese or meat and deep fried; a market food.",
        },
        image: "sao-paulo-fo-pastel",
      },
      {
        name: { tr: "Mortadella sandviç", en: "Mortadella sandwich" },
        desc: {
          tr: "Kalın dilimlenmiş mortadellanın ekmek arasına yığılması; pazarın imzası.",
          en: "Thickly sliced mortadella piled into bread; the market's signature.",
        },
        image: "sao-paulo-fo-mortadella-sandwich",
      },
      {
        name: { tr: "Virado à paulista", en: "Virado à paulista" },
        desc: {
          tr: "Fasulye, pirinç, manyok unu, kızarmış muz ve et; şehre özgü tabak.",
          en: "Beans, rice, cassava flour, fried banana and meat: the city's own plate.",
        },
        image: "sao-paulo-fo-virado-paulista",
      },
      {
        name: { tr: "Coxinha", en: "Coxinha" },
        desc: {
          tr: "Tavuklu harcın kızartılmış hâli; her köşede bulunur.",
          en: "Fried chicken croquettes, found on every corner.",
        },
        image: "sao-paulo-fo-coxinha",
      },
    ],
    places: [
      {
        name: { tr: "Paulista Bulvarı", en: "Avenida Paulista" },
        desc: {
          tr: "Şehrin omurgası; müzeler, parklar ve yüksek yapılar aynı eksende.",
          en: "The spine of the city: museums, parks and towers on one axis.",
        },
        image: "sao-paulo-pl-avenida-paulista",
      },
      {
        name: { tr: "Ibirapuera Parkı", en: "Ibirapuera Park" },
        desc: {
          tr: "Modernist pavyonlarla çevrili büyük park; göl ve koşu yolları.",
          en: "A large park ringed by modernist pavilions, with a lake and running paths.",
        },
        image: "sao-paulo-pl-ibirapuera-park",
      },
      {
        name: { tr: "Belediye Pazarı", en: "The Municipal Market" },
        desc: {
          tr: "1930'lardan kalma kapalı pazar yapısı.",
          en: "A covered market hall dating from the 1930s.",
        },
        image: "sao-paulo-pl-the-municipal-market",
      },
      {
        name: { tr: "Liberdade", en: "Liberdade" },
        desc: {
          tr: "Japon göçmen mahallesi; fenerli sokaklar ve hafta sonu pazarı.",
          en: "The Japanese immigrant district, with lantern-hung streets and a weekend market.",
        },
        image: "sao-paulo-pl-liberdade",
      },
    ],
  },
  manaus: {
    doThere: [
      {
        name: {
          tr: "Suların buluşmasını gör",
          en: "See the meeting of the waters",
        },
        desc: {
          tr: "İki nehir kilometrelerce yan yana akar, karışmadan; tekneyle gidilir.",
          en: "Two rivers run side by side for miles without mixing; reached by boat.",
        },
        image: "manaus-do-see-the-meeting-of",
      },
      {
        name: { tr: "Opera binasına gir", en: "Step inside the opera house" },
        desc: {
          tr: "Ormanın ortasında Avrupa'dan getirilmiş malzemeyle kurulmuş on dokuzuncu yüzyıl yapısı.",
          en: "A nineteenth-century building raised in the middle of the forest from materials shipped from Europe.",
        },
        image: "manaus-do-step-inside-the-opera",
      },
      {
        name: { tr: "Nehir limanında dolaş", en: "Walk the river port" },
        desc: {
          tr: "Yüzer iskeleler, hamaklı yolcu tekneleri ve yük; şehrin ulaşımı nehirden.",
          en: "Floating docks, hammock-slung passenger boats and cargo: the city travels by river.",
        },
        image: "manaus-do-walk-the-river-port",
      },
      {
        name: { tr: "Ormanda bir gün geçir", en: "Spend a day in the forest" },
        desc: {
          tr: "Şehirden kısa teknelerle ulaşılan patikalar; sabah erken kuş sesi yoğun.",
          en: "Trails reached by short boat rides from the city; the birdsong is loudest early.",
        },
        image: "manaus-do-spend-a-day-in",
      },
    ],
    food: [
      {
        name: { tr: "Tacacá", en: "Tacacá" },
        desc: {
          tr: "Manyok suyu, karides ve uyuşturucu etkili jambu otuyla yapılan sıcak çorba.",
          en: "A hot broth of cassava liquor, dried shrimp and the tingling jambu leaf.",
        },
        image: "manaus-fo-tacac",
      },
      {
        name: { tr: "Tambaqui", en: "Tambaqui" },
        desc: {
          tr: "İri nehir balığının kaburgalarının ızgarada pişirilmesi.",
          en: "The ribs of a large river fish, cooked over charcoal.",
        },
        image: "manaus-fo-tambaqui",
      },
      {
        name: { tr: "Pirarucu", en: "Pirarucu" },
        desc: {
          tr: "Dünyanın en büyük tatlı su balıklarından biri; tuzlanıp kurutularak da kullanılır.",
          en: "One of the largest freshwater fish; also salted and dried for keeping.",
        },
        image: "manaus-fo-pirarucu",
      },
      {
        name: { tr: "Cupuaçu", en: "Cupuaçu" },
        desc: {
          tr: "Kakao akrabası tropik meyve; suyu ve tatlısı yapılır.",
          en: "A tropical fruit related to cacao, used for juice and desserts.",
        },
        image: "manaus-fo-cupua-u",
      },
    ],
    places: [
      {
        name: { tr: "Teatro Amazonas", en: "Teatro Amazonas" },
        desc: {
          tr: "Kubbesi renkli karolarla kaplı 1896 opera binası.",
          en: "An 1896 opera house with a dome covered in coloured tile.",
        },
        image: "manaus-pl-teatro-amazonas",
      },
      {
        name: { tr: "Suların buluşması", en: "The meeting of the waters" },
        desc: {
          tr: "Siyah ve kahverengi iki nehrin yan yana aktığı doğal olay.",
          en: "Where a black river and a brown river run side by side without mixing.",
        },
        image: "manaus-pl-the-meeting-of-the",
      },
      {
        name: { tr: "Belediye pazarı", en: "The municipal market" },
        desc: {
          tr: "Nehir kıyısındaki dökme demir pazar yapısı; balık ve orman meyveleri.",
          en: "A cast-iron market hall on the riverbank, with fish and forest fruit.",
        },
        image: "manaus-pl-the-municipal-market",
      },
      {
        name: { tr: "Ormandaki yürüyüş yolları", en: "The forest reserves" },
        desc: {
          tr: "Şehre yakın korunan alanlarda askılı köprüler ve gözlem kuleleri.",
          en: "Protected areas near the city with canopy walkways and observation towers.",
        },
        image: "manaus-pl-the-forest-reserves",
      },
    ],
  },
  vancouver: {
    doThere: [
      {
        name: { tr: "Deniz duvarını bisikletle geç", en: "Cycle the seawall" },
        desc: {
          tr: "Parkı çevreleyen kesintisiz kıyı yolu; bir yanda okyanus, bir yanda orman.",
          en: "An uninterrupted path around the park: ocean on one side, forest on the other.",
        },
        image: "vancouver-do-cycle-the-seawall",
      },
      {
        name: { tr: "Dağa çık", en: "Go up a mountain" },
        desc: {
          tr: "Şehirden yarım saatte teleferik ya da patika; kar ve manzara aynı gün.",
          en: "Half an hour from the city by cable car or trail: snow and a view on the same day.",
        },
        image: "vancouver-do-go-up-a-mountain",
      },
      {
        name: { tr: "Pazar adasına geç", en: "Cross to the market island" },
        desc: {
          tr: "Küçük yolcu teknesiyle geçilen ada; kapalı pazar ve atölyeler.",
          en: "An island reached by small passenger ferry, with a covered market and workshops.",
        },
        image: "vancouver-do-cross-to-the-market",
      },
      {
        name: { tr: "Yağmurda yürü", en: "Walk in the rain" },
        desc: {
          tr: "Şehir yağmura göre kurulmuş; saçaklar, kapalı geçitler ve orman kokusu.",
          en: "The city is built for rain: canopies, covered walks and the smell of wet forest.",
        },
        image: "vancouver-do-walk-in-the-rain",
      },
    ],
    food: [
      {
        name: { tr: "Somon", en: "Salmon" },
        desc: {
          tr: "Izgara, tütsülenmiş ya da sedir tahtasında pişirilmiş; kıyının temel balığı.",
          en: "Grilled, smoked or cooked on a cedar plank: the fish of this coast.",
        },
        image: "vancouver-fo-salmon",
      },
      {
        name: { tr: "Japadog", en: "Japadog" },
        desc: {
          tr: "Sosisli sandviçin Japon malzemeleriyle uyarlanması; sokak tezgâhı yemeği.",
          en: "A hot dog adapted with Japanese ingredients; a street-cart food.",
        },
        image: "vancouver-fo-japadog",
      },
      {
        name: { tr: "Nanaimo bar", en: "Nanaimo bar" },
        desc: {
          tr: "Pişirilmeden hazırlanan üç katlı tatlı: bisküvi tabanı, krema ve çikolata.",
          en: "A no-bake three-layer bar: biscuit base, custard cream and chocolate.",
        },
        image: "vancouver-fo-nanaimo-bar",
      },
      {
        name: { tr: "Dim sum", en: "Dim sum" },
        desc: {
          tr: "Kıyının Çinli topluluğu sayesinde şehrin en güçlü mutfak geleneklerinden biri.",
          en: "Thanks to the coast's Chinese community, one of the strongest food traditions here.",
        },
        image: "vancouver-fo-dim-sum",
      },
    ],
    places: [
      {
        name: { tr: "Stanley Parkı", en: "Stanley Park" },
        desc: {
          tr: "Şehrin ucunda yarımada; yağmur ormanı, plajlar ve deniz duvarı.",
          en: "A peninsula at the edge of the city: rainforest, beaches and the seawall.",
        },
        image: "vancouver-pl-stanley-park",
      },
      {
        name: { tr: "Granville Adası", en: "Granville Island" },
        desc: {
          tr: "Eski sanayi alanında kapalı pazar, tiyatro ve atölyeler.",
          en: "A covered market, theatres and workshops on a former industrial site.",
        },
        image: "vancouver-pl-granville-island",
      },
      {
        name: {
          tr: "Capilano ve Lynn kanyonları",
          en: "The North Shore canyons",
        },
        desc: {
          tr: "Askılı köprüler, dere yatakları ve dev sedirler.",
          en: "Suspension bridges, creek beds and giant cedars.",
        },
        image: "vancouver-pl-the-north-shore-canyons",
      },
      {
        name: { tr: "Gastown", en: "Gastown" },
        desc: {
          tr: "Şehrin en eski bölgesi; arnavut kaldırımı ve demir döküm cepheler.",
          en: "The oldest part of the city: cobbles and cast-iron fronts.",
        },
        image: "vancouver-pl-gastown",
      },
    ],
  },
  toronto: {
    doThere: [
      {
        name: {
          tr: "Mahalle mahalle ye",
          en: "Eat your way across neighbourhoods",
        },
        desc: {
          tr: "Bir metro hattında onlarca mutfak; şehir göçle kurulmuş ve bunu saklamıyor.",
          en: "Dozens of cuisines on one subway line; the city was built by migration and does not hide it.",
        },
        image: "toronto-do-eat-your-way-across",
      },
      {
        name: { tr: "Vadiye in", en: "Descend into a ravine" },
        desc: {
          tr: "Şehrin altından geçen vadi ağı; birkaç adım aşağı in, trafik sesi kaybolur.",
          en: "A network of ravines runs beneath the city; a few steps down and the traffic disappears.",
        },
        image: "toronto-do-descend-into-a-ravine",
      },
      {
        name: { tr: "Adalara vapurla geç", en: "Ferry to the islands" },
        desc: {
          tr: "On beş dakikalık geçiş; adadan şehrin tam cephesi görünür.",
          en: "A fifteen-minute crossing; from the island you see the city head on.",
        },
        image: "toronto-do-ferry-to-the-islands",
      },
      {
        name: { tr: "Kapalı pazarda dolaş", en: "Browse the covered market" },
        desc: {
          tr: "İki yüz yıllık pazar yapısı; peynir, et ve hamur işi sıraları.",
          en: "A two-hundred-year-old market hall with rows of cheese, meat and baking.",
        },
        image: "toronto-do-browse-the-covered-market",
      },
    ],
    food: [
      {
        name: { tr: "Peameal bacon sandviç", en: "Peameal bacon sandwich" },
        desc: {
          tr: "Mısır unuyla kaplanmış salamura domuz filetosunun ekmek arasında verilmesi.",
          en: "Brined pork loin rolled in cornmeal, served in a soft bun.",
        },
        image: "toronto-fo-peameal-bacon-sandwich",
      },
      {
        name: { tr: "Poutine", en: "Poutine" },
        desc: {
          tr: "Patates kızartması, taze peynir ve sıcak et sosu; ülkenin ortak yemeği.",
          en: "Chips, fresh cheese curds and hot gravy: the country's shared dish.",
        },
        image: "toronto-fo-poutine",
      },
      {
        name: { tr: "Butter tart", en: "Butter tart" },
        desc: {
          tr: "Tereyağı, şeker ve yumurtanın küçük tart kabuğunda pişirilmesi.",
          en: "Butter, sugar and egg baked in a small pastry shell.",
        },
        image: "toronto-fo-butter-tart",
      },
      {
        name: { tr: "Roti", en: "Roti" },
        desc: {
          tr: "Karayip göçünün getirdiği, körili harcın ince ekmeğe sarılması.",
          en: "Brought by Caribbean migration: curried filling rolled in a thin flatbread.",
        },
        image: "toronto-fo-roti",
      },
    ],
    places: [
      {
        name: { tr: "Toronto Adaları", en: "The Toronto Islands" },
        desc: {
          tr: "Araçsız adalar; plajlar, kanallar ve şehir manzarası.",
          en: "Car-free islands with beaches, channels and the skyline view.",
        },
        image: "toronto-pl-the-toronto-islands",
      },
      {
        name: { tr: "St Lawrence Market", en: "St Lawrence Market" },
        desc: {
          tr: "On dokuzuncu yüzyıl pazar yapısı ve hafta sonu çiftçi bölümü.",
          en: "A nineteenth-century market hall with a weekend farmers' section.",
        },
        image: "toronto-pl-st-lawrence-market",
      },
      {
        name: { tr: "Distillery District", en: "The Distillery District" },
        desc: {
          tr: "Viktorya dönemi sanayi yapılarının korunduğu araçsız bölge.",
          en: "A car-free quarter of preserved Victorian industrial buildings.",
        },
        image: "toronto-pl-the-distillery-district",
      },
      {
        name: { tr: "Kensington Market", en: "Kensington Market" },
        desc: {
          tr: "Düşük katlı, renkli ve karışık bir mahalle; yürünerek gezilir.",
          en: "A low-rise, colourful and mixed neighbourhood, covered on foot.",
        },
        image: "toronto-pl-kensington-market",
      },
    ],
  },
  montreal: {
    doThere: [
      {
        name: {
          tr: "Dış merdivenlere bak",
          en: "Look at the outdoor staircases",
        },
        desc: {
          tr: "Kaldırımdan birinci kata kıvrılan dökme demir merdivenler şehrin imzası.",
          en: "Cast-iron staircases curling from the pavement to the first floor are the city's signature.",
        },
        image: "montreal-do-look-at-the-outdoor",
      },
      {
        name: { tr: "Tepeye çık", en: "Climb the hill" },
        desc: {
          tr: "Şehrin ortasındaki tepeden bütün ada ve nehir görünür; yürüyerek çıkılır.",
          en: "From the hill in the middle of the city you see the whole island and the river; walk up.",
        },
        image: "montreal-do-climb-the-hill",
      },
      {
        name: { tr: "Yeraltı şehrini kullan", en: "Use the underground city" },
        desc: {
          tr: "Kışın metro etrafında kilometrelerce kapalı geçit; dışarı çıkmadan şehir gezilir.",
          en: "In winter, miles of covered passage around the metro let you cross the city without going outside.",
        },
        image: "montreal-do-use-the-underground-city",
      },
      {
        name: { tr: "Pazara git", en: "Go to a public market" },
        desc: {
          tr: "Yıl boyu açık halk pazarları; ilkbaharda akçaağaç şurubu sıraları kurulur.",
          en: "Public markets open year-round; in spring the maple syrup stalls appear.",
        },
        image: "montreal-do-go-to-a-public",
      },
    ],
    food: [
      {
        name: { tr: "Poutine", en: "Poutine" },
        desc: {
          tr: "Patates, taze peynir ve et sosu; eyaletin kendi icadı.",
          en: "Chips, fresh cheese curds and gravy: invented in this province.",
        },
        image: "montreal-fo-poutine",
      },
      {
        name: { tr: "Montreal usulü simit", en: "Montreal-style bagel" },
        desc: {
          tr: "Baldan tatlandırılmış suda haşlanıp odun fırınında pişirilen, daha ince ve tatlı simit.",
          en: "Boiled in honeyed water and baked in a wood oven; thinner and sweeter than other bagels.",
        },
        image: "montreal-fo-montreal-style-bagel",
      },
      {
        name: { tr: "Tourtière", en: "Tourtière" },
        desc: {
          tr: "Baharatlı kıymanın kapalı turta hamurunda pişirilmesi; kış yemeği.",
          en: "Spiced minced meat baked in a covered pie; a winter dish.",
        },
        image: "montreal-fo-tourti-re",
      },
      {
        name: { tr: "Akçaağaç şurubu tatlıları", en: "Maple sugar sweets" },
        desc: {
          tr: "İlkbaharda kaynatılan özsuyun karda dondurulup çubuğa sarılması.",
          en: "Sap boiled in spring, poured on snow to set and rolled onto a stick.",
        },
        image: "montreal-fo-maple-sugar-sweets",
      },
    ],
    places: [
      {
        name: { tr: "Eski Montreal", en: "Old Montreal" },
        desc: {
          tr: "Taş döşeli sokaklar, on yedinci yüzyıldan kalma yapılar ve eski liman.",
          en: "Stone-paved streets, buildings from the seventeenth century and the old port.",
        },
        image: "montreal-pl-old-montreal",
      },
      {
        name: { tr: "Mont Royal", en: "Mont Royal" },
        desc: {
          tr: "Şehrin ortasındaki tepe parkı; kış kızak, yaz piknik.",
          en: "The hill park at the centre: sledging in winter, picnics in summer.",
        },
        image: "montreal-pl-mont-royal",
      },
      {
        name: { tr: "Jean-Talon Pazarı", en: "Jean-Talon Market" },
        desc: {
          tr: "Kuzey Amerika'nın en büyük açık pazarlarından biri.",
          en: "One of the largest open-air markets in North America.",
        },
        image: "montreal-pl-jean-talon-market",
      },
      {
        name: { tr: "Plateau Mont-Royal", en: "Plateau Mont-Royal" },
        desc: {
          tr: "Renkli cepheler, dış merdivenler ve ağaçlı sokaklar.",
          en: "Painted fronts, outdoor staircases and tree-lined streets.",
        },
        image: "montreal-pl-plateau-mont-royal",
      },
    ],
  },
  paris: {
    doThere: [
      {
        name: { tr: "Nehir kıyısını yürü", en: "Walk the riverbanks" },
        desc: {
          tr: "Seine boyunca alt rıhtımlar yayaya açık; köprü köprü şehir değişir.",
          en: "The lower quays along the Seine are open to walkers; the city changes bridge by bridge.",
        },
        image: "paris-do-walk-the-riverbanks",
      },
      {
        name: { tr: "Pasajlara gir", en: "Walk the covered passages" },
        desc: {
          tr: "On dokuzuncu yüzyıl camlı geçitleri; mozaik zemin, demir çatı ve eski vitrinler.",
          en: "Nineteenth-century glass-roofed arcades: mosaic floors, iron roofs and old shopfronts.",
        },
        image: "paris-do-walk-the-covered-passages",
      },
      {
        name: { tr: "Parkta otur", en: "Sit in a park" },
        desc: {
          tr: "Metal sandalyeler taşınabilir; kendi yerini seçip saatlerce oturmak burada normal.",
          en: "The metal chairs can be moved; choosing your own spot and staying for hours is normal here.",
        },
        image: "paris-do-sit-in-a-park",
      },
      {
        name: { tr: "Pazar sabahı çarşıya git", en: "Go to a street market" },
        desc: {
          tr: "Haftada iki gün kurulan sokak pazarları; peynir, sebze ve balık tezgâhları.",
          en: "Street markets set up twice a week: cheese, vegetable and fish stalls.",
        },
        image: "paris-do-go-to-a-street",
      },
    ],
    food: [
      {
        name: { tr: "Baget", en: "Baguette" },
        desc: {
          tr: "Dışı çıtır, içi gevşek; günlük alınır, aynı gün bitirilir.",
          en: "Crisp outside, open within; bought daily and finished the same day.",
        },
        image: "paris-fo-baguette",
      },
      {
        name: { tr: "Croissant", en: "Croissant" },
        desc: {
          tr: "Katmanlı tereyağlı hamur; sabah ve sade, dolgusuz olanı makbul.",
          en: "Laminated butter dough; taken in the morning, plain and unfilled.",
        },
        image: "paris-fo-croissant",
      },
      {
        name: { tr: "Soğan çorbası", en: "Onion soup" },
        desc: {
          tr: "Uzun kavrulan soğan, et suyu ve üstünde kızarmış ekmek ile eriyen peynir.",
          en: "Long-caramelised onion in broth, with toast and melted cheese on top.",
        },
        image: "paris-fo-onion-soup",
      },
      {
        name: { tr: "Steak frites", en: "Steak frites" },
        desc: {
          tr: "İnce dilim et ve ince patates kızartması; bistro düzeninin temeli.",
          en: "A thin cut of beef with thin chips: the base of the bistro order.",
        },
        image: "paris-fo-steak-frites",
      },
    ],
    places: [
      {
        name: { tr: "Louvre ve Tuileries", en: "The Louvre and the Tuileries" },
        desc: {
          tr: "Tek günde bitmez; bir bölüm seç, sonra bahçede otur.",
          en: "Not finishable in a day; pick one wing, then sit in the garden afterwards.",
        },
        image: "paris-pl-the-louvre-and-the",
      },
      {
        name: { tr: "Marais", en: "The Marais" },
        desc: {
          tr: "On yedinci yüzyıl konakları, dar sokaklar ve meydanın kemeraltı.",
          en: "Seventeenth-century mansions, narrow streets and the arcades of the square.",
        },
        image: "paris-pl-the-marais",
      },
      {
        name: { tr: "Montmartre", en: "Montmartre" },
        desc: {
          tr: "Tepedeki dar sokaklar, merdivenler ve şehir üstüne bakan sahanlık.",
          en: "Narrow lanes and stairways on the hill, with a terrace looking over the city.",
        },
        image: "paris-pl-montmartre",
      },
      {
        name: { tr: "Père-Lachaise", en: "Père-Lachaise" },
        desc: {
          tr: "Ağaçlı mezarlık; taş işçiliği ve dik patikalarıyla bir park gibi gezilir.",
          en: "A wooded cemetery walked like a park, for its stonework and steep paths.",
        },
        image: "paris-pl-p-re-lachaise",
      },
    ],
  },
  tokyo: {
    doThere: [
      {
        name: { tr: "Sabah erken yürü", en: "Walk early in the morning" },
        desc: {
          tr: "Şehir altıda sessiz; tapınak avluları ve nehir kenarı boş, ışık yumuşak.",
          en: "The city is quiet at six: shrine courtyards and riverbanks empty, the light soft.",
        },
        image: "tokyo-do-walk-early-in-the",
      },
      {
        name: {
          tr: "Tek hattı sonuna kadar git",
          en: "Ride one line to the end",
        },
        desc: {
          tr: "Döngü hattının her durağı ayrı bir şehir gibi; inip inip bakmak yeterli.",
          en: "Every stop on the loop line is a different city; getting off and looking is enough.",
        },
        image: "tokyo-do-ride-one-line-to",
      },
      {
        name: {
          tr: "İkinci el sokaklarını tara",
          en: "Comb the second-hand streets",
        },
        desc: {
          tr: "Koenji ve Shimokitazawa'nın dar sokakları raf raf arşiv giysiyle dolu.",
          en: "The narrow streets of Koenji and Shimokitazawa are shelf after shelf of archive clothing.",
        },
        image: "tokyo-do-comb-the-second-hand",
      },
      {
        name: { tr: "Bahçede bir saat geçir", en: "Spend an hour in a garden" },
        desc: {
          tr: "Ücretli şehir bahçeleri sessizdir; çay evi, gölet ve mevsime göre değişen ağaçlar.",
          en: "The paid city gardens are quiet: a tea house, a pond and trees that change with the season.",
        },
        image: "tokyo-do-spend-an-hour-in",
      },
    ],
    food: [
      {
        name: { tr: "Suşi", en: "Sushi" },
        desc: {
          tr: "Sirkeli pirinç üstüne ince kesilmiş balık; sabah tezgâhında en tazesi.",
          en: "Thinly cut fish over vinegared rice; freshest at a morning counter.",
        },
        image: "tokyo-fo-sushi",
      },
      {
        name: { tr: "Ramen", en: "Ramen" },
        desc: {
          tr: "Erişte ve uzun kaynatılmış et suyu; her mahallenin kendi tarzı var.",
          en: "Noodles in long-simmered broth; every district has its own style.",
        },
        image: "tokyo-fo-ramen",
      },
      {
        name: { tr: "Tempura", en: "Tempura" },
        desc: {
          tr: "İnce hamurda kızartılan deniz ürünü ve sebze; hafif ve yağsız olanı makbul.",
          en: "Seafood and vegetables fried in a light batter; the mark of quality is that it is not greasy.",
        },
        image: "tokyo-fo-tempura",
      },
      {
        name: { tr: "Monjayaki", en: "Monjayaki" },
        desc: {
          tr: "Sulu hamurun masadaki sacda karıştırılarak pişirilmesi; şehre özgü.",
          en: "A loose batter cooked and scraped on a table griddle; particular to this city.",
        },
        image: "tokyo-fo-monjayaki",
      },
    ],
    places: [
      {
        name: { tr: "Senso-ji ve Asakusa", en: "Senso-ji and Asakusa" },
        desc: {
          tr: "Şehrin en eski tapınağı ve ona giden üstü kapalı çarşı sokağı.",
          en: "The city's oldest temple and the covered market street leading to it.",
        },
        image: "tokyo-pl-senso-ji-and-asakusa",
      },
      {
        name: {
          tr: "Meiji Jingu ve Yoyogi",
          en: "Meiji Jingu and Yoyogi Park",
        },
        desc: {
          tr: "Şehrin ortasında elle dikilmiş orman ve içindeki tapınak.",
          en: "A hand-planted forest in the middle of the city, with a shrine inside it.",
        },
        image: "tokyo-pl-meiji-jingu-and-yoyogi",
      },
      {
        name: { tr: "Yanaka", en: "Yanaka" },
        desc: {
          tr: "Savaştan sağ çıkmış düşük katlı mahalle; ahşap evler ve mezarlık yolu.",
          en: "A low-rise district that survived the war: timber houses and a cemetery lane.",
        },
        image: "tokyo-pl-yanaka",
      },
      {
        name: { tr: "Sumida kıyısı", en: "The Sumida riverside" },
        desc: {
          tr: "Nehir boyunca yürüyüş yolu, köprüler ve ilkbaharda kiraz ağaçları.",
          en: "A path along the river, its bridges and the cherry trees in spring.",
        },
        image: "tokyo-pl-the-sumida-riverside",
      },
    ],
  },
};

/** Şehrin programı; henüz yazılmamışsa undefined. */
export function getCityProgramme(slug: string) {
  return cityProgrammes[slug];
}

// --- Ek diller (zh/hi/es/ar), modül yüklenirken birleştiriliyor ---
import { programmeExtras1 } from "./city-programme-i18n-1";
import { programmeExtras2 } from "./city-programme-i18n-2";

const programmeExtras = { ...programmeExtras1, ...programmeExtras2 };

for (const [slug, programme] of Object.entries(cityProgrammes)) {
  const extra = programmeExtras[slug];
  if (!extra) continue;
  for (const section of ["doThere", "food", "places"] as const) {
    programme[section].forEach((entry, i) => {
      const ex = extra[section][i];
      if (!ex) return;
      Object.assign(entry.name, ex.name);
      Object.assign(entry.desc, ex.desc);
    });
  }
}
