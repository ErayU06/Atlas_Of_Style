import type { LocalizedText } from "@/types/country";
import type { TravelIconName } from "./travel-icons";

/**
 * Ülke düzeyinde gezi rehberi: ne zaman gidilir, ne yenir, ne yapılır.
 *
 * Şehir programından (`city-programme.ts`) farkı ölçek: orası bir şehrin
 * günlük rotası, burası ülkenin tamamı için mevsim ve öne çıkanlar. 25
 * ülkenin yalnızca dokuzunda şehir var; bu dosya kalanların da bir gezi
 * tarafı olmasını sağlıyor.
 *
 * YASAL SINIR (city-programme.ts ile aynı):
 * - Özel ticari işletme adı yazılmaz: dükkân, kafe, restoran, otel, bar.
 *   Cadde, semt, park, halka açık müze, antik alan, milli park ve pazar
 *   adları serbesttir.
 * - Yemek adı telif taşımaz; "en iyi", "kaçırılmaz" gibi iddia cümleleri
 *   kurulmaz, fiyat ve çalışma saati verilmez.
 * - Ay tavsiyeleri iklim ve kalabalık üzerinden; garanti değil eğilim.
 */

/** Bir ayın o ülke için durumu. */
export type MonthRating = "ideal" | "ok" | "avoid";

export interface TravelEntry {
  name: LocalizedText;
  desc: LocalizedText;
  /**
   * `public/images/food/<ad>.jpg` ya da `public/images/place/<ad>.jpg`
   * dosyasının adı, uzantısız ve klasörsüz. Opsiyonel: görseli olmayan
   * kayıt metin olarak çıkıyor, bir yere boş kutu düşmüyor.
   */
  image?: string;
  /**
   * Görgü notlarında satırın simgesi. İlk üç not sabit sırayı izlediği
   * için yazılmıyor; dördüncüden sonrası konusuna göre buradan geliyor.
   * Sözlük `src/data/travel-icons.ts` içinde.
   */
  icon?: TravelIconName;
}

export interface CountryTravel {
  /** Ocak'tan Aralık'a 12 değer. */
  months: MonthRating[];
  /** Önerilen ayın indeksi (0 = Ocak). */
  bestMonth: number;
  /** Ay şeridinin altındaki iki üç cümlelik gerekçe. */
  whenNote: LocalizedText;
  /**
   * Yemek ve duraklar yalnızca şehri olmayan ülkelerde yazılıyor. Şehri olan
   * dokuz ülkede bu iş `city-programme.ts` üzerinden şehir şehir yapıldığı
   * için burada yalnızca ay şeridi var; iki alan da o yüzden opsiyonel.
   */
  food?: TravelEntry[];
  doThere?: TravelEntry[];
  /**
   * Kültür ve görgü notları: gidilince işe yarayan davranış kuralları.
   * Ağırlık giyim tarafında — ibadet yerlerinde örtünme, ev âdeti, tören
   * kıyafeti — çünkü uygulamanın asıl konusu o. Her ülkede yazılı.
   *
   * Yazarken: durum anlatılır, insan tarif edilmez. "Şurada şu beklenir"
   * denir, "bu ülkenin insanı şöyledir" denmez.
   */
  etiquette?: TravelEntry[];
}

const I = "ideal" as const;
const O = "ok" as const;
const A = "avoid" as const;

export const countryTravel: Record<string, CountryTravel> = {
  greece: {
    months: [A, A, O, O, I, I, A, A, I, I, O, A],
    bestMonth: 8,
    whenNote: {
      tr: "Mayıs ortasıyla Haziran ortası ve Eylül'den Ekim başına kadar olan aralık en dengeli dönem. Eylül'de deniz hâlâ sıcak, kalabalık dağılmış, ışık yumuşamış olur. Temmuz ve Ağustos'ta sıcağın yanına meltemi rüzgârı ekleniyor; rüzgâr sert estiğinde feribot seferleri iptal edilebiliyor. Kasım'dan Mart'a adalarda pek çok yer kapalı.",
      en: "Mid-May to mid-June, and September into early October, are the steadiest windows. In September the sea is still warm, the crowds have thinned and the light has softened. July and August add the meltemi wind to the heat; when it blows hard, ferries can be cancelled. From November to March much of the islands is shut.",
    },
    etiquette: [
      {
        name: { tr: "Manastır kıyafeti", en: "Dress at a monastery" },
        desc: {
          tr: "Omuz ve diz kapalı olmadan girilmiyor; kadınlardan pantolon yerine etek isteniyor ve girişte ödünç veriliyor. Kural manastırlarda kiliselerden daha sıkı.",
          en: "You are not let in with shoulders or knees bare, and women are asked for a skirt rather than trousers, lent at the gate. The rule is stricter at monasteries than at churches.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Tanımadığın biriyle el sıkışılır; tanıdıkla iki yanaktan öpüşülür, sağdan başlanır. Dükkâna girerken selam vermek bekleniyor, doğrudan soru sormak kaba duruyor.",
          en: "A handshake with someone you do not know, two cheek kisses with someone you do, starting from the right. A greeting is expected on entering a shop; opening with a question instead reads as abrupt.",
        },
      },
      {
        name: { tr: "Hesap ve bahşiş", en: "The bill and the tip" },
        desc: {
          tr: "Yemekler ortaya gelir ve hesap kişi başına bölünmez, toplam paylaşılır. Servis çoğu yerde dâhil; yüzde beş on ya da yuvarlama yeterli. Ekmek ve örtü için küçük bir kuver çıkabiliyor.",
          en: "Dishes come to the middle and the bill is split as a whole rather than per person. Service is usually included, so five to ten per cent or rounding up is enough. A small cover charge for bread may appear.",
        },
      },
      {
        icon: "hand",
        name: { tr: "Avuç içi", en: "The open palm" },
        desc: {
          tr: "Beş parmağı açıp avucu birine doğru uzatmak hakaret sayılıyor. El sallarken avuç içini kendine çevirmek daha güvenli.",
          en: "Holding an open palm with the fingers spread towards someone is an insult. Waving with the palm turned towards yourself is safer.",
        },
      },
      {
        icon: "clock",
        name: { tr: "Siesta saati", en: "The afternoon pause" },
        desc: {
          tr: "Öğleden sonra üç ile beş arası küçük dükkânlar kapalı olabiliyor ve bu saatte telefon açılmıyor. Programı buna göre kurmak gerekiyor.",
          en: "Between three and five in the afternoon small shops may be shut and calls are not made. It is worth planning around it.",
        },
      },
      {
        icon: "table",
        name: { tr: "Sofrada paylaşım", en: "Sharing at the table" },
        desc: {
          tr: "Yemekler ortaya gelir ve herkes aynı tabaklardan alır; kendi porsiyonunu sipariş etmek beklenmiyor. Hesap da çoğu zaman bölünmeden ödeniyor.",
          en: "Dishes arrive in the middle and everyone eats from the same plates; ordering your own portion is not the expectation. The bill is often paid whole rather than split.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Horiatiki", en: "Horiatiki" },
        desc: {
          tr: "Köy salatası: domates, salatalık, soğan, kapari, zeytin ve üstünde dilimlenmemiş bütün bir feta. İçinde marul yoktur.",
          en: "The village salad: tomato, cucumber, onion, capers, olives and a whole slab of feta on top, left unsliced. There is no lettuce in it.",
        },
        image: "greece-horiatiki",
      },
      {
        name: { tr: "Mousakas", en: "Moussaka" },
        desc: {
          tr: "Patlıcan, kıyma ve beşamelin kat kat dizilip fırınlandığı tepsi yemeği. Dinlendirilip ılık yenir.",
          en: "Aubergine, minced meat and béchamel layered in a tray and baked. It is rested and eaten warm rather than hot.",
        },
        image: "greece-moussaka",
      },
      {
        name: { tr: "Souvlaki ve gyros", en: "Souvlaki and gyros" },
        desc: {
          tr: "Şişte ya da döner şişte pişen et, pide ekmeğine sarılır: domates, soğan, yoğurt sosu ve içine konan patates kızartması.",
          en: "Meat from a skewer or a vertical spit, wrapped in flatbread with tomato, onion, yoghurt sauce and chips tucked inside.",
        },
        image: "greece-souvlaki",
      },
      {
        name: { tr: "Spanakopita", en: "Spanakopita" },
        desc: {
          tr: "Ispanak ve beyaz peynirin ince yufka arasına serildiği börek. Sabah da yenir, yolda da.",
          en: "Spinach and white cheese between thin sheets of pastry. Eaten at breakfast and on the move alike.",
        },
        image: "greece-spanakopita",
      },
      {
        name: { tr: "Izgara ahtapot", en: "Grilled octopus" },
        desc: {
          tr: "Güneşte kurutulduktan sonra kömürde pişirilen ahtapot; üstüne zeytinyağı ve kekik. Limanlarda mutat bir meze.",
          en: "Octopus dried in the sun then cooked over charcoal, finished with olive oil and oregano. A standing order in harbour towns.",
        },
        image: "greece-octopus",
      },
      {
        name: { tr: "Loukoumades", en: "Loukoumades" },
        desc: {
          tr: "Kızartılıp bal ve tarçınla servis edilen küçük hamur topları. Sıcak çıkar, hemen yenir.",
          en: "Small balls of dough fried and served with honey and cinnamon. They come out hot and are eaten straight away.",
        },
        image: "greece-loukoumades",
      },
    ],
    doThere: [
      {
        name: { tr: "Akropolis ve Plaka'da sabah yürüyüşü", en: "A morning walk on the Acropolis and into Plaka" },
        desc: {
          tr: "Kapı açılır açılmaz çıkmak hem sıcaktan hem kalabalıktan kurtarır. İniş yolunda Plaka ve Anafiotika'nın dar sokakları var.",
          en: "Going up as the gate opens spares you both the heat and the crowd. The way down runs through the narrow lanes of Plaka and Anafiotika.",
        },
        image: "greece-akropolis",
      },
      {
        name: { tr: "Varvakios halk pazarı", en: "The Varvakios market" },
        desc: {
          tr: "Atina'nın merkez hali: balık, et, baharat ve kuruyemiş. Şehrin mutfağının nereden beslendiği burada görünüyor.",
          en: "Athens' central market: fish, meat, spice and dried fruit. It shows where the city's cooking actually comes from.",
        },
        image: "greece-the-varvakios-market",
      },
      {
        name: { tr: "Delfi antik alanı", en: "The sanctuary at Delphi" },
        desc: {
          tr: "Parnassos'un eteğinde, vadiye bakan taraçalara kurulmuş alan. Atina'dan günübirlik gidilebiliyor.",
          en: "A site built on terraces over the valley on the slope of Parnassos. It can be done as a day trip from Athens.",
        },
        image: "greece-the-sanctuary-at-delphi",
      },
      {
        name: { tr: "Meteora'da kaya üstü manastırlar", en: "The clifftop monasteries of Meteora" },
        desc: {
          tr: "Dik kaya sütunlarının tepesine kurulmuş yapılar. Aralarında yürüyüş patikaları var; araçla dolaşmak zorunlu değil.",
          en: "Buildings set on top of sheer rock pillars. Footpaths connect them, so you do not have to drive between them.",
        },
        image: "greece-meteora",
      },
      {
        name: { tr: "Selanik'te Ano Poli", en: "Ano Poli in Thessaloniki" },
        desc: {
          tr: "Yangından kurtulmuş yukarı mahalle: ahşap cumbalar, Bizans surları ve körfeze bakan bir sırt.",
          en: "The upper quarter that survived the fire: timber bay windows, Byzantine walls and a ridge looking over the gulf.",
        },
        image: "greece-ano-poli-in-thessaloniki",
      },
      {
        name: { tr: "Samarya Boğazı yürüyüşü", en: "Walking the Samaria Gorge" },
        desc: {
          tr: "Girit'te bütün gün süren, denize inen boğaz yürüyüşü. Mayıs ile Ekim arasında açık oluyor.",
          en: "A full-day walk down a gorge to the sea in Crete. It is open roughly between May and October.",
        },
        image: "greece-walking-the-samaria-gorge",
      },
      {
        name: { tr: "Feribotla ada atlamak", en: "Island hopping by ferry" },
        desc: {
          tr: "Adalar arası hatlar tek bir adada kalmak yerine birkaçını birleştirmeyi mümkün kılıyor. Rüzgârlı günlerde program esnek tutulmalı.",
          en: "Inter-island lines let you string several islands together instead of staying on one. On windy days keep the plan loose.",
        },
        image: "greece-island-hopping-by-ferry",
      },
    ],
  },
  portugal: {
    months: [A, O, O, I, I, I, O, O, I, I, O, A],
    bestMonth: 4,
    whenNote: {
      tr: "Nisan-Haziran ile Eylül-Ekim arası en rahat dönem; Mayıs'ta yeşil hâlâ taze, kalabalık oluşmamış, hava 20-25 derece. Haziran ortasında Lizbon'da sokak kutlamaları var, ızgara sardalya mevsimi de o zaman. Nazaré'nin dev dalgaları ise tam tersi: Ekim'den Mart'a kadar.",
      en: "April to June and September to October are the easiest stretches; in May the green is still fresh, the crowds have not formed and it sits at 20-25°C. Mid-June brings street celebrations to Lisbon, and that is also grilled-sardine season. The big waves at Nazaré run the other way round, from October to March.",
    },
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Kiliseye omuz ve diz kapalı girilir. Plaj kıyafeti sahilde kalır, kasabada üstüne bir şey giyilir. Lizbon ve Porto'nun kaygan kaldırım taşları ince topuğu ve düz tabanı cezalandırıyor; tutuşlu ayakkabı şart.",
          en: "Shoulders and knees are covered in a church. Beachwear stays on the beach; something goes over it in town. The polished cobbles of Lisbon and Porto punish a thin heel and a smooth sole, so shoes with grip matter.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Kadınlar arasında ve karışık selamlaşmada iki yanak öpücüğü, sağdan başlanarak; iki erkek arasında el sıkışma. Dükkâna, asansöre ve bekleme odasına girerken bom dia ya da boa tarde denir.",
          en: "Two cheek kisses starting from the right between women and in mixed company, a handshake between two men. Bom dia or boa tarde is said on entering a shop, a lift or a waiting room.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Yüzde beş ile on arası ya da yuvarlama yeterli. Kahve ve pasta için bozukluk bırakılıyor.",
          en: "Five to ten per cent, or simply rounding up, is enough. Small change is left for a coffee and a pastry.",
        },
      },
      {
        icon: "table",
        name: { tr: "Masaya gelen tabaklar", en: "What arrives at the table" },
        desc: {
          tr: "Sipariş etmeden gelen ekmek, zeytin ve peynir ücretli; dokunmazsan hesaba yazılmıyor. İstemiyorsan geri göndermek normal.",
          en: "Bread, olives and cheese arrive unordered and are charged for; untouched, they come off the bill. Sending them back is perfectly normal.",
        },
      },
      {
        icon: "music",
        name: { tr: "Fado dinlerken", en: "While fado is played" },
        desc: {
          tr: "Şarkı başlayınca konuşma kesilir ve fotoğraf çekilmez. Alkış parça bitince gelir.",
          en: "When the singing starts, conversation stops and no photographs are taken. Applause comes at the end of the piece.",
        },
      },
      {
        icon: "language",
        name: { tr: "İspanyolca", en: "Speaking Spanish" },
        desc: {
          tr: "Portekizce bilmiyorsan İngilizce denemek, İspanyolca konuşmaktan daha iyi karşılanıyor. İki dili karıştırmak hoş bir varsayım sayılmıyor.",
          en: "If you have no Portuguese, trying English lands better than speaking Spanish. Treating the two as interchangeable is not a welcome assumption.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Bacalhau", en: "Bacalhau" },
        desc: {
          tr: "Tuzlanmış morina. Yılın her günü için ayrı bir tarifi olduğu söylenir; en yaygını patates ve yumurtayla karıştırılan à brás.",
          en: "Salt cod. It is said to have a recipe for every day of the year; the most common is à brás, shredded with potato and egg.",
        },
        image: "portugal-bacalhau",
      },
      {
        name: { tr: "Pastel de nata", en: "Pastel de nata" },
        desc: {
          tr: "Çıtır yufka kabuk içinde yumurtalı krema, üstü ateşte kararmış. Üzerine tarçın ekmek isteğe bağlı.",
          en: "Egg custard in a crisp pastry shell, the top scorched in the oven. Cinnamon on top is optional.",
        },
        image: "portugal-nata",
      },
      {
        name: { tr: "Francesinha", en: "Francesinha" },
        desc: {
          tr: "Porto'nun katmanlı sıcak sandviçi: et, peynir, üstüne dökülen bira bazlı sos. Tek başına bir öğün.",
          en: "Porto's layered hot sandwich: meat, cheese and a beer-based sauce poured over it. A meal on its own.",
        },
        image: "portugal-francesinha",
      },
      {
        name: { tr: "Caldo verde", en: "Caldo verde" },
        desc: {
          tr: "İnce kıyılmış lahana ve patates çorbası, içinde bir dilim baharatlı sucuk. Kuzeyin kış yemeği.",
          en: "A soup of finely shredded cabbage and potato with a slice of spiced sausage. The north's winter dish.",
        },
        image: "portugal-caldo-verde",
      },
      {
        name: { tr: "Izgara sardalya", en: "Grilled sardines" },
        desc: {
          tr: "Kömürde pişirilip ekmek üstünde yenen sardalya. Haziran'da sokak kutlamalarının kokusu budur.",
          en: "Sardines cooked over charcoal and eaten on bread. In June this is what the street celebrations smell of.",
        },
        image: "portugal-sardinhas",
      },
      {
        name: { tr: "Arroz de marisco", en: "Arroz de marisco" },
        desc: {
          tr: "Sulu bırakılan deniz mahsulü pilavı; tencereyle gelir, ortadan paylaşılır.",
          en: "Seafood rice kept deliberately soupy; it arrives in the pot and is shared from the middle.",
        },
        image: "portugal-arroz-marisco",
      },
    ],
    doThere: [
      {
        name: { tr: "Alfama'da tramvay hattını yürümek", en: "Walking the tram line through Alfama" },
        desc: {
          tr: "Lizbon'un en eski mahallesinde raylar dar sokaklardan geçiyor. Yol boyunca miradouro denen seyir terasları var.",
          en: "In Lisbon's oldest quarter the rails run through narrow lanes. Along the way are the viewing terraces called miradouros.",
        },
        image: "portugal-walking-the-tram-line",
      },
      {
        name: { tr: "Sintra'da saraylar ve orman", en: "Palaces and forest at Sintra" },
        desc: {
          tr: "Lizbon'un hemen kuzeyinde, nemli bir mikro iklimde kurulmuş tepe yerleşimi. Yürüyerek dolaşmak araçla dolaşmaktan kolay.",
          en: "A hill settlement just north of Lisbon, set in a damp microclimate. Getting around on foot is easier than by car.",
        },
        image: "portugal-palaces-and-forest-at",
      },
      {
        name: { tr: "Porto'da Ribeira ve Douro", en: "Ribeira and the Douro in Porto" },
        desc: {
          tr: "Nehir kıyısındaki eski mahalle ve iki katlı demir köprü. Nehrin yukarısında bağların teraslandığı vadi başlıyor.",
          en: "The old riverside quarter and the two-level iron bridge. Upriver the valley of terraced vineyards begins.",
        },
        image: "portugal-ribeira-and-the-douro",
      },
      {
        name: { tr: "Ulusal Çini Müzesi", en: "The National Tile Museum" },
        desc: {
          tr: "Lizbon'da azulejonun beş yüz yıllık seyrini gösteren koleksiyon. Bu uygulamadaki Portekiz imzasının karşılığı.",
          en: "A Lisbon collection tracing five centuries of azulejo. The counterpart to Portugal's signature in this app.",
        },
        image: "portugal-the-national-tile-museum",
      },
      {
        name: { tr: "Óbidos'un surları", en: "The walls of Óbidos" },
        desc: {
          tr: "Tamamı surla çevrili küçük kasaba; duvarın üstünden tur atılabiliyor. Korkuluk yok, kenardan yürünmez.",
          en: "A small town entirely within its walls, which can be walked around on top. There is no railing, so keep off the edge.",
        },
        image: "portugal-the-walls-of-bidos",
      },
      {
        name: { tr: "Algarve'de kayalık koylar", en: "The cliff coves of the Algarve" },
        desc: {
          tr: "Güney kıyısında kumtaşı falezler ve denizden girilen mağaralar. Koylara çoğu zaman tekneyle ulaşılıyor.",
          en: "Sandstone cliffs and sea caves along the south coast. Most of the coves are reached by boat.",
        },
        image: "portugal-the-cliff-coves-of",
      },
      {
        name: { tr: "Nazaré'de dev dalga sezonu", en: "Big-wave season at Nazaré" },
        desc: {
          tr: "Deniz altındaki kanyon dalgaları olağanüstü yükseltiyor. Falezin üstündeki burçtan izlenir; Ekim-Mart arası.",
          en: "An undersea canyon drives the waves to extraordinary heights. They are watched from the headland fort, October to March.",
        },
        image: "portugal-big-wave-season-at",
      },
    ],
  },
  vietnam: {
    months: [O, I, I, I, O, A, A, A, A, O, O, O],
    bestMonth: 2,
    whenNote: {
      tr: "Ülke 1.650 kilometre uzunluğunda, tek bir cevabı yok: kuzey Ekim-Nisan, orta kesim Şubat-Mayıs, güney Aralık-Nisan arası kuru. Üç bölgeyi aynı seyahatte tutturmak istiyorsan Mart aşağı yukarı tek ay. Eylül-Kasım orta kesimde taşkın dönemi; Haziran-Ağustos ülke genelinde sıcak ve yağışlı.",
      en: "The country runs 1,650 km, so there is no single answer: the north is October to April, the centre February to May, the south dry from December to April. If you want all three regions in one trip, March is more or less the only month. September to November is flood season in the centre; June to August is hot and wet nationwide.",
    },
    etiquette: [
      {
        name: { tr: "Tapınakta ve evde giyim", en: "Dress at a temple and in a home" },
        desc: {
          tr: "Tapınağa ve eve girerken ayakkabı çıkarılıyor, tapınakta omuz ve diz kapalı oluyor. Sunağa sırtını dönerek oturmaktan kaçınılıyor.",
          en: "Shoes come off at a temple and at a home, and shoulders and knees stay covered inside a temple. You avoid sitting with your back to the altar.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Hafif bir baş eğme ve gülümseme her yerde işe yarıyor; şehirde el sıkışma da yaygın, yaşça büyüğe iki elle. Hitapta ad yalnız kullanılmıyor, önüne yaşa göre bir akrabalık sözcüğü geliyor.",
          en: "A slight bow of the head and a smile work everywhere; a handshake is common in the cities, given with two hands to someone older. A name is not used on its own: a kinship word that matches the person's age goes in front of it.",
        },
      },
      {
        name: { tr: "Hesap ve bahşiş", en: "The bill and the tip" },
        desc: {
          tr: "Sokak tezgâhında ve küçük lokantada bahşiş âdetten değil, üstü yuvarlanır. Otel ve turistik restoranda hesaba yüzde beş on servis eklenebiliyor; eklenmişse ayrıca bırakmaya gerek yok.",
          en: "At a street stall or a small eatery a tip is not the custom; the change is rounded. In hotels and tourist restaurants a service charge of five to ten per cent may be added, and when it is there is no need to leave more.",
        },
      },
      {
        icon: "avoid",
        name: { tr: "Başa dokunmak", en: "Touching the head" },
        desc: {
          tr: "Yetişkinin ya da çocuğun başına dokunulmuyor; baş vücudun en saygıdeğer yeri sayılıyor. Ayakla bir şey göstermek de hoş karşılanmıyor.",
          en: "You do not touch anyone's head, child or adult; the head is held to be the most respected part of the body. Pointing at something with a foot is likewise not welcome.",
        },
      },
      {
        icon: "hand",
        name: { tr: "İki elle", en: "With both hands" },
        desc: {
          tr: "Para, hediye ve kart iki elle veriliyor. Yaşça büyüğe bir şey uzatırken bu daha belirgin.",
          en: "Money, gifts and cards are passed with both hands. With an older person it matters more.",
        },
      },
      {
        icon: "price",
        name: { tr: "Pazarlık", en: "Haggling" },
        desc: {
          tr: "Sokak pazarında ve hediyelik tezgâhında pazarlık normal; fiyat etiketi olan dükkânda değil. Gülümseyerek ve ısrar etmeden yapılıyor.",
          en: "Haggling is normal at a street market and a souvenir stall, but not in a shop with marked prices. It is done with a smile and without pressing.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Phở", en: "Pho" },
        desc: {
          tr: "Saatlerce kaynatılmış kemik suyu ve pirinç eriştesi. Kuzeyde sade ve berrak, güneyde daha tatlı, yanında bir tabak taze ot.",
          en: "Bone broth simmered for hours over rice noodles. Plain and clear in the north, sweeter in the south, with a plate of fresh herbs alongside.",
        },
        image: "vietnam-pho",
      },
      {
        name: { tr: "Bánh mì", en: "Banh mi" },
        desc: {
          tr: "Fransız bagetinin ince kabuklu yerel hâli; içine ciğer ezmesi, et, turşu sebze ve kişniş giriyor.",
          en: "The local, thin-crusted version of the French baguette, filled with pâté, meat, pickled vegetables and coriander.",
        },
        image: "vietnam-banh-mi",
      },
      {
        name: { tr: "Bún chả", en: "Bun cha" },
        desc: {
          tr: "Kömürde pişmiş domuz, soğuk erişte ve ayrı kâsede sulandırılmış sos. Hanoi'nin öğle yemeği.",
          en: "Charcoal-grilled pork, cold noodles and a thinned dipping sauce in a separate bowl. Hanoi's lunch.",
        },
        image: "vietnam-bun-cha",
      },
      {
        name: { tr: "Cao lầu", en: "Cao lau" },
        desc: {
          tr: "Yalnızca Hội An'da yapılan kalın erişte; suyunun belirli bir kuyudan geldiği söylenir.",
          en: "A thick noodle made only in Hoi An; its water is said to come from one particular well.",
        },
        image: "vietnam-cao-lau",
      },
      {
        name: { tr: "Gỏi cuốn", en: "Goi cuon" },
        desc: {
          tr: "Pirinç kâğıdına sarılmış, kızartılmamış taze rulo: erişte, ot, karides. Fıstık soslu yenir.",
          en: "Fresh, unfried rolls in rice paper: noodles, herbs, prawn. Eaten with a peanut sauce.",
        },
        image: "vietnam-goi-cuon",
      },
      {
        name: { tr: "Cà phê trứng", en: "Ca phe trung" },
        desc: {
          tr: "Yumurta sarısı ve yoğunlaştırılmış sütün çırpılıp koyu kahvenin üstüne konduğu Hanoi içeceği. Kahveden çok tatlı.",
          en: "A Hanoi drink of egg yolk whipped with condensed milk and set over strong coffee. Closer to a dessert than to coffee.",
        },
        image: "vietnam-ca-phe-trung",
      },
    ],
    doThere: [
      {
        name: { tr: "Hanoi Eski Mahalle", en: "Hanoi's Old Quarter" },
        desc: {
          tr: "Her sokağın bir zanaata ayrıldığı eski ızgara. Göl çevresi sabah erken yürüyüş ve jimnastik saatidir.",
          en: "An old grid where each street was given over to one trade. The lakeside is for early-morning walking and exercise.",
        },
        image: "vietnam-hanoi-s-old-quarter",
      },
      {
        name: { tr: "Lan Hạ koyunda tekne", en: "A boat in Lan Ha Bay" },
        desc: {
          tr: "Hạ Long'un hemen güneyindeki, aynı kireçtaşı adacıklarına sahip ama belirgin biçimde sakin koy.",
          en: "The bay just south of Ha Long, with the same limestone islets but noticeably quieter.",
        },
        image: "vietnam-a-boat-in-lan",
      },
      {
        name: { tr: "Hội An eski kenti", en: "The old town of Hoi An" },
        desc: {
          tr: "Araç girmeyen sokaklar, fenerler ve köprü. Ölçüye dikiş geleneği hâlâ sürüyor; birkaç gün kalmak gerekiyor.",
          en: "Car-free streets, lanterns and the bridge. The tradition of sewing to measure continues, and it takes a few days.",
        },
        image: "vietnam-the-old-town-of",
      },
      {
        name: { tr: "Huế'de sitadel", en: "The citadel at Hue" },
        desc: {
          tr: "Hendekle çevrili imparatorluk şehri ve içindeki yasak bölge. Nehir boyunca anıt mezarlar var.",
          en: "A moated imperial city with a forbidden enclosure inside it. Tombs line the river beyond.",
        },
        image: "vietnam-the-citadel-at-hue",
      },
      {
        name: { tr: "Ninh Bình'de kürekli sandal", en: "A rowed boat at Ninh Binh" },
        desc: {
          tr: "Pirinç tarlalarının arasından yükselen kireçtaşı kayalıklar ve mağaralardan geçen sandal yolu. Kürek çoğu zaman ayakla çekiliyor.",
          en: "Limestone peaks rising out of rice fields and a boat route through caves. The rowing is often done with the feet.",
        },
        image: "vietnam-a-rowed-boat-at",
      },
      {
        name: { tr: "Kuzeyde pirinç terasları", en: "Rice terraces in the north" },
        desc: {
          tr: "Sa Pa ve Hà Giang çevresinde dağ yamacına oyulmuş basamaklar. Eylül'de hasat öncesi sarıya dönüyor.",
          en: "Steps cut into mountain slopes around Sa Pa and Ha Giang. They turn gold before the September harvest.",
        },
        image: "vietnam-rice-terraces-in-the",
      },
      {
        name: { tr: "Vạn Phúc ipek köyü", en: "The silk village of Van Phuc" },
        desc: {
          tr: "Hanoi'nin kenarında, tezgâhların hâlâ çalıştığı köy. Bu uygulamadaki Vietnam imzasının yerinde karşılığı.",
          en: "A village on the edge of Hanoi where the looms still run. The place behind Vietnam's signature in this app.",
        },
        image: "vietnam-the-silk-village-of",
      },
    ],
  },
  argentina: {
    months: [A, A, I, I, O, O, O, O, O, I, I, O],
    bestMonth: 10,
    whenNote: {
      tr: "Güney yarımküre, mevsimler ters. En dengeli dönem Ekim-Kasım ve Mart-Nisan. Kasım'da Buenos Aires jakaranda ağaçlarıyla mora dönüyor, Patagonya sezonu açılmış, sıcaklar henüz başlamamış oluyor. Patagonya yalnızca Kasım-Mart arası gerçekten açık; balina Haziran-Aralık. Ocak-Şubat'ta Buenos Aires hem çok sıcak hem boş, çünkü şehirli tatilde.",
      en: "Southern hemisphere, so the seasons invert. The steadiest windows are October-November and March-April. In November Buenos Aires turns purple with jacaranda, the Patagonian season has opened and the heat has not arrived. Patagonia is only really open November to March; whales run June to December. In January and February Buenos Aires is both very hot and empty, because the city is away.",
    },
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Şehirde şort yetişkinde seyrek; uzun pantolon ve sade bir üst her yere giriyor. Kiliseye omuz kapalı gidilir. Tango salonunda ayakkabı yanında taşınır ve içeride değiştirilir, sokakta giyilen tabanla pistte dans edilmiyor.",
          en: "Shorts are rare on adults in the city; long trousers and a plain top go anywhere. Shoulders are covered in a church. At a tango hall shoes are carried in and changed there; a sole worn on the street is not danced on.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Yanaktan tek öpücük olağan ve erkekler arasında da geçerli. Tanışmada ve ayrılışta herkesle tek tek yapılıyor.",
          en: "A single kiss on the cheek is ordinary and holds between men too. It is done with each person on arriving and on leaving.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Yüzde on nakit bırakılıyor; kartla eklenmesi çoğu yerde mümkün değil. Hesapta cubierto adında bir masa ücreti ayrıca çıkabiliyor.",
          en: "Ten per cent in cash, since adding it to the card is often not possible. The bill may also carry a cubierto, a separate cover charge.",
        },
      },
      {
        icon: "drink",
        name: { tr: "Mate kuralları", en: "The rules of mate" },
        desc: {
          tr: "Pipet karıştırılmaz, kabak sırayla aynı yönde dolaşır. Uzatılınca teşekkür etmek sıradan çıktığın anlamına geliyor.",
          en: "The straw is not stirred and the gourd goes round in order. Saying thank you when it reaches you means you are leaving the round.",
        },
      },
      {
        icon: "clock",
        name: { tr: "Akşam saati", en: "The hour of dinner" },
        desc: {
          tr: "Akşam yemeği dokuz buçuk ile on arasında başlıyor; sekizde lokanta çoğunlukla boş oluyor. Davete tam saatinde gitmek erken sayılıyor.",
          en: "Dinner starts between half past nine and ten, and at eight a dining room is usually empty. Arriving at an invitation on the hour counts as early.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Asado", en: "Asado" },
        desc: {
          tr: "Bir yemekten çok bir gün: ateş yavaş kurulur, etler sırayla girer, sofra saatlerce dağılmaz.",
          en: "A day more than a dish: the fire is built slowly, cuts go on in order and the table does not break up for hours.",
        },
        image: "argentina-asado",
      },
      {
        name: { tr: "Empanada", en: "Empanada" },
        desc: {
          tr: "Bölgeye göre değişen küçük börek; kenarının nasıl kıvrıldığı içinde ne olduğunu söyler. Salta'nınki küçük ve baharatlı.",
          en: "A small pasty that changes by region; the way the edge is folded tells you what is inside. Salta's are small and spiced.",
        },
        image: "argentina-empanada",
      },
      {
        name: { tr: "Milanesa", en: "Milanesa" },
        desc: {
          tr: "Galeta ununa bulanıp kızartılan ince et. Üstüne domates sosu ve peynir gelirse adı napolitana oluyor.",
          en: "Thin beef crumbed and fried. With tomato sauce and cheese on top it takes the name napolitana.",
        },
        image: "argentina-milanesa",
      },
      {
        name: { tr: "Choripán", en: "Choripan" },
        desc: {
          tr: "Kömürde pişmiş chorizo, ortadan yarılmış ekmek ve üstüne chimichurri. Sokağın ve stadın yemeği.",
          en: "Charcoal-grilled chorizo in a split roll with chimichurri over it. The food of the street and the stadium.",
        },
        image: "argentina-choripan",
      },
      {
        name: { tr: "Provoleta", en: "Provoleta" },
        desc: {
          tr: "Kalın dilim provolone peynirinin ızgarada kabuk bağlayıncaya kadar eritilmesi. Asado'nun açılışı.",
          en: "A thick slice of provolone melted on the grill until it forms a crust. The opening of an asado.",
        },
        image: "argentina-provoleta",
      },
      {
        name: { tr: "Mate", en: "Mate" },
        desc: {
          tr: "İçecekten çok bir ritüel: aynı kabak ve aynı pipet sırayla dolaşır. Uzatıldığında teşekkür etmek sırayı bitirmek demektir.",
          en: "A ritual more than a drink: one gourd and one straw go round in turn. Saying thank you when it is handed to you means you are done.",
        },
        image: "argentina-mate",
      },
    ],
    doThere: [
      {
        name: { tr: "Pazar günü San Telmo", en: "San Telmo on a Sunday" },
        desc: {
          tr: "Buenos Aires'te sokağa taşan antikacı ve zanaat pazarı; arnavut kaldırımı boyunca kilometrelerce sürüyor.",
          en: "An antique and craft market that spills into the street in Buenos Aires, running for blocks along the cobbles.",
        },
        image: "argentina-san-telmo-on-a",
      },
      {
        name: { tr: "Bir milongaya gitmek", en: "Going to a milonga" },
        desc: {
          tr: "Tango gösterisi değil, halka açık dans gecesi. Bakışla davet edilir; izlemek de kabul gören bir katılım biçimi.",
          en: "Not a tango show but a public dance night. Invitations are made by eye, and watching counts as taking part.",
        },
        image: "argentina-going-to-a-milonga",
      },
      {
        name: { tr: "Iguazú şelaleleri", en: "The Iguazu falls" },
        desc: {
          tr: "Orman içinde iki yüzü aşkın düşüşten oluşan sistem. Yürüyüş yolları hem üstten hem alttan geçiyor.",
          en: "A system of more than two hundred drops inside the forest. Walkways run both above and below them.",
        },
        image: "argentina-the-iguazu-falls",
      },
      {
        name: { tr: "Perito Moreno buzulu", en: "The Perito Moreno glacier" },
        desc: {
          tr: "Göle inen ve önü düzenli olarak çöken buzul. Terasların üstünden saatlerce beklenip kopuş izleniyor.",
          en: "A glacier that runs into the lake and calves at its face. People wait on the walkways for hours to watch it break.",
        },
        image: "argentina-the-perito-moreno-glacier",
      },
      {
        name: { tr: "El Chaltén'den yürüyüş", en: "Walking from El Chalten" },
        desc: {
          tr: "Kasabadan doğrudan başlayan patikalar; araç gerekmiyor. Rüzgâr günü belirler, sabah erken çıkmak şart.",
          en: "Trails that start straight from the village, with no car needed. The wind decides the day, so leave early.",
        },
        image: "argentina-walking-from-el-chalten",
      },
      {
        name: { tr: "Mendoza'da bağ bölgesi", en: "The vineyard country at Mendoza" },
        desc: {
          tr: "And Dağları'nın eteğinde, kar suyuyla sulanan yüksek rakımlı bağlar. Arkada Aconcagua duruyor.",
          en: "High-altitude vineyards at the foot of the Andes, irrigated with snowmelt. Aconcagua stands behind them.",
        },
        image: "argentina-the-vineyard-country-at",
      },
      {
        name: { tr: "Quebrada de Humahuaca", en: "Quebrada de Humahuaca" },
        desc: {
          tr: "Kuzeyde, katmanları farklı renklerde görünen bir vadi ve boyunca dizilmiş yüksek köyler.",
          en: "A northern valley whose strata read in different colours, with high villages strung along it.",
        },
        image: "argentina-quebrada-de-humahuaca",
      },
    ],
  },
  italy: {
    months: [A, A, O, I, I, O, A, A, I, I, O, A],
    bestMonth: 8,
    whenNote: {
      tr: "Nisan-Mayıs ve Eylül-Ekim en dengeli dönem. Ağustos'ta ülkenin kendisi tatile çıkıyor: şehirlerde pek çok esnaf kepenk indiriyor, kıyı ise doluyor. Temmuz-Ağustos'ta Roma'nın güneyi ve iç kesim 35 dereceyi aşıyor; kuzeyde göller serin kalıyor.",
      en: "April-May and September-October are the steadiest. In August the country itself goes on holiday: in the cities many shutters come down while the coast fills up. July and August push Rome's south and the interior past 35°C, though the northern lakes stay cool.",
    },
    etiquette: [
      {
        name: { tr: "Kilisede kıyafet", en: "Dress in a church" },
        desc: {
          tr: "Omuz ve diz kapalı olmadan içeri alınmıyor; büyük kiliselerde kapıda uyarı levhası var. Atkı taşımak en pratik çözüm.",
          en: "You are not let in with shoulders or knees bare, and the larger churches post this at the door. Carrying a scarf is the practical answer.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Dükkâna, asansöre ve lokantaya girerken buongiorno ya da buonasera denir. Tanımadığın biriyle el sıkışılır; ciao ve iki yanak öpücüğü yalnızca tanıdıkla kullanılıyor.",
          en: "Buongiorno or buonasera is said on entering a shop, a lift or a restaurant. A handshake with someone you do not know; ciao and two cheek kisses are for people you already know.",
        },
      },
      {
        name: { tr: "Masa ücreti", en: "The cover charge" },
        desc: {
          tr: "Hesapta coperto diye bir masa ücreti çıkabiliyor; bahşiş değil, servis karşılığı. Üstüne ayrıca bırakmak gerekmiyor.",
          en: "The bill may carry a coperto, a cover charge rather than a tip. Nothing extra is needed on top of it.",
        },
      },
      {
        icon: "coffee",
        name: { tr: "Kahve saati", en: "When coffee is drunk" },
        desc: {
          tr: "Sütlü kahve sabah içeceği sayılır; öğleden sonra espresso içilir. Ayakta barda içmek oturmaktan ucuz.",
          en: "Milky coffee is a morning drink; after lunch it is espresso. Drinking standing at the bar costs less than sitting down.",
        },
      },
      {
        icon: "table",
        name: { tr: "Yemek sırası", en: "The order of a meal" },
        desc: {
          tr: "Makarna ana yemek değil, ondan önce gelen ayrı bir aşama. Yanında ekmekle yenmez.",
          en: "Pasta is not the main course but a separate stage before it, and is not eaten with bread on the side.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Napoli pizzası", en: "Neapolitan pizza" },
        desc: {
          tr: "İnce ortası, şişmiş kenarı ve odun ateşinde doksan saniyede pişmesiyle tanımlı. Çatalla yenmesi ayıp değil; kenarından katlanması da.",
          en: "Defined by a thin middle, a puffed rim and ninety seconds in a wood oven. Eating it with a fork is no sin, and nor is folding it.",
        },
        image: "italy-pizza",
      },
      {
        name: { tr: "Taze makarna ve ragù", en: "Fresh pasta and ragù" },
        desc: {
          tr: "Yumurtalı hamurun elde açıldığı kuzey geleneği. Ragù saatlerce kısık ateşte durur ve geniş şeritli makarnaya tutunur.",
          en: "The northern tradition of egg dough rolled by hand. The ragù sits on a low flame for hours and clings to broad ribbons of pasta.",
        },
        image: "italy-ragu",
      },
      {
        name: { tr: "Risotto", en: "Risotto" },
        desc: {
          tr: "Nişastası yavaş yavaş çıkarılan kısa taneli pirinç. Akışkan kalması gerekir; tabakta durduğunda hafifçe yayılır.",
          en: "Short-grain rice whose starch is drawn out slowly. It should stay fluid and spread a little when it settles on the plate.",
        },
        image: "italy-risotto",
      },
      {
        name: { tr: "Cacio e pepe", en: "Cacio e pepe" },
        desc: {
          tr: "Üç malzeme: makarna, koyun peyniri, karabiber. Sos, haşlama suyunun nişastasıyla kuruluyor; zorluğu da burada.",
          en: "Three ingredients: pasta, sheep's cheese, black pepper. The sauce is built from the starch in the cooking water, which is where the difficulty lies.",
        },
        image: "italy-cacio",
      },
      {
        name: { tr: "Gelato", en: "Gelato" },
        desc: {
          tr: "Dondurmadan daha az hava, daha az yağ ve daha yüksek sıcaklıkta servis. Bu yüzden tadı daha yoğun gelir.",
          en: "Less air than ice cream, less fat, and served warmer. That is why the flavour reads stronger.",
        },
        image: "italy-gelato",
      },
      {
        name: { tr: "Aperitivo", en: "Aperitivo" },
        desc: {
          tr: "Akşamüstü içilen acımsı içecek ve yanında gelen küçük tabaklar. Yemek değil, yemeğe geçiş ritüeli.",
          en: "A bitter drink in the early evening and the small plates that come with it. Not a meal but the ritual of moving towards one.",
        },
        image: "italy-aperitivo",
      },
    ],
    doThere: [
      {
        name: { tr: "Roma'da antik merkez", en: "The ancient centre of Rome" },
        desc: {
          tr: "Forum, Kolezyum ve Pantheon yürüme mesafesinde. Pantheon'un kubbesindeki açıklık hâlâ tek ışık kaynağı.",
          en: "The Forum, the Colosseum and the Pantheon are within walking distance. The opening in the Pantheon's dome is still its only light source.",
        },
        image: "italy-roma",
      },
      {
        name: { tr: "Floransa'da Uffizi ve Duomo", en: "The Uffizi and the Duomo in Florence" },
        desc: {
          tr: "Rönesans resminin ana koleksiyonu ve kalıpsız dökülmüş kubbe. Kubbeye çıkış dar ve basamaklı.",
          en: "The core collection of Renaissance painting and a dome raised without formwork. The climb inside it is narrow and stepped.",
        },
        image: "italy-firenze",
      },
      {
        name: { tr: "Venedik'te erken sabah", en: "Early morning in Venice" },
        desc: {
          tr: "Günübirlikçiler gelmeden önceki iki saat şehri bambaşka gösteriyor. Vaporetto hattı sabah seyrek ve sessiz.",
          en: "The two hours before the day visitors arrive show a different city. The vaporetto runs sparse and quiet in the morning.",
        },
        image: "italy-venezia",
      },
      {
        name: { tr: "Pompeii", en: "Pompeii" },
        desc: {
          tr: "Külün altında kalmış sokaklar, dükkân tezgâhları ve duvar yazıları. Gölge az, erken saat ve su şart.",
          en: "Streets, shop counters and wall writing preserved under ash. There is little shade, so go early and carry water.",
        },
        image: "italy-pompei",
      },
      {
        name: { tr: "Amalfi kıyı yolu", en: "The Amalfi coast road" },
        desc: {
          tr: "Kayalığa oyulmuş virajlı yol ve basamaklarla inilen kasabalar. Otobüs sürmekten rahat; park yeri yok denecek kadar az.",
          en: "A winding road cut into the cliff and towns reached by steps. The bus is easier than driving; parking is all but nonexistent.",
        },
        image: "italy-amalfi",
      },
      {
        name: { tr: "Toskana'da tepe kasabaları", en: "Hill towns in Tuscany" },
        desc: {
          tr: "Siena, San Gimignano ve çevresi; surlu meydanlar ve kule siluetleri. Aralarındaki yol manzaranın kendisi.",
          en: "Siena, San Gimignano and their surroundings: walled squares and skylines of towers. The road between them is the view itself.",
        },
        image: "italy-toscana",
      },
      {
        name: { tr: "Milano'da Brera", en: "Brera in Milan" },
        desc: {
          tr: "Tasarım ve yayıncılığın toplandığı mahalle; dar sokaklar, avlular ve resim galerisi. Nisan'da tasarım haftası şehri doldurur.",
          en: "The quarter where design and publishing gather: narrow streets, courtyards and the picture gallery. In April design week fills the city.",
        },
        image: "italy-brera",
      },
    ],
  },
  germany: {
    months: [A, A, O, O, I, I, O, O, I, O, A, O],
    bestMonth: 4,
    whenNote: {
      tr: "Mayıs-Haziran ve Eylül en rahat dönem: uzun günler, 20 derece civarı, bahçeler açık. Kasım yılın en kasvetli ayı; gün erken kararıyor. Aralık'ta Noel pazarları kuruluyor, bu soğuğu göze almaya değer tek kış sebebi.",
      en: "May-June and September are the easiest: long days, around 20°C, gardens open. November is the bleakest month, with the light going early. In December the Christmas markets appear, the one winter reason worth taking the cold for.",
    },
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Gündelik giyim sade ve işlevsel; gösteriş dikkat çekiyor. Operaya ve tiyatroya giyinilerek gidilir. Kiliseye omuz kapalı girilir. Oktoberfest'te geleneksel kıyafet ciddiye alınıyor, kostüm kalitesinde olanı hoş karşılanmıyor.",
          en: "Everyday dress is plain and functional; display draws attention. People dress up for the opera and the theatre. Shoulders are covered in a church. At Oktoberfest the traditional outfit is taken seriously and a costume-grade version is not welcome.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Sıkı bir el sıkışma ve göz teması bekleniyor; odaya girenle tek tek tokalaşılıyor. Hitap soyadla ve Herr ya da Frau ile başlıyor; adla ve senli benli konuşmaya karşı taraf geçmeden geçilmiyor.",
          en: "A firm handshake with eye contact is expected, and the person entering a room shakes hands with everyone in turn. Address starts with the surname and Herr or Frau; first names and the informal you wait until the other person offers them.",
        },
      },
      {
        name: { tr: "Hesap ve bahşiş", en: "The bill and the tip" },
        desc: {
          tr: "Ödeme masada yapılıyor ve bahşiş bırakılmıyor, ödenecek toplam söyleniyor: on sekiz euroluk hesapta yirmi denir. Yüzde beş on yeterli. Hesap kişi başına bölünebiliyor, istemek olağan. Küçük işletmelerin bir kısmı hâlâ yalnızca nakit alıyor.",
          en: "You pay at the table and do not leave the tip behind: you say the total you want to pay, so eighteen euros becomes twenty. Five to ten per cent is enough. The bill can be split per person and asking for that is normal. Some small places still take cash only.",
        },
      },
      {
        icon: "clock",
        name: { tr: "Dakiklik", en: "Punctuality" },
        desc: {
          tr: "Randevuya ve davete söylenen saatte gidilir; on dakika gecikme açıklama gerektiriyor. Tren ve otobüs de aynı mantıkla çalışıyor.",
          en: "You arrive at the hour given, for an appointment or an invitation; ten minutes late calls for an explanation. Trains and buses run on the same logic.",
        },
      },
      {
        icon: "quiet",
        name: { tr: "Pazar sessizliği", en: "Quiet on Sunday" },
        desc: {
          tr: "Pazar günü market ve çoğu dükkân kapalı; apartmanda matkap, çamaşır makinesi ve yüksek ses hoş karşılanmıyor. Alışverişi cumartesiden yapmak gerekiyor.",
          en: "On Sunday supermarkets and most shops are shut, and drilling, laundry or loud sound in a block of flats is not welcome. You shop on Saturday instead.",
        },
      },
      {
        icon: "flag",
        name: { tr: "Kırmızı ışık", en: "The red light" },
        desc: {
          tr: "Yaya ışığı kırmızıyken, araç gelmiyor olsa bile karşıya geçilmiyor; özellikle çocuk varken uyarı alırsın. Bisiklet yoluna basmamak da aynı derecede önemli.",
          en: "You do not cross on a red pedestrian light even with no car in sight, and you will be told so if children are around. Keeping off the bike lane matters just as much.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Ekmek çeşitliliği", en: "The range of bread" },
        desc: {
          tr: "Üç yüzden fazla kayıtlı ekmek türü var; çoğu çavdarlı ve ekşi mayalı. Akşam yemeği çoğu evde soğuk ekmek sofrası.",
          en: "More than three hundred registered kinds, most of them rye and sourdough. In many homes the evening meal is a cold table of bread.",
        },
        image: "germany-brot",
      },
      {
        name: { tr: "Bratwurst", en: "Bratwurst" },
        desc: {
          tr: "Bölgeye göre boyu ve baharatı değişen ızgara sosis. Nürnberg'inki parmak kadar, Türingiya'nınki uzun.",
          en: "A grilled sausage whose size and spicing change by region. Nuremberg's is finger-sized, Thuringia's long.",
        },
        image: "germany-bratwurst",
      },
      {
        name: { tr: "Schnitzel", en: "Schnitzel" },
        desc: {
          tr: "İnce dövülüp galeta ununa bulanmış et; kabuğun etten ayrı durması makbul sayılıyor.",
          en: "Meat beaten thin and crumbed; the crust standing slightly away from the meat is considered the mark of a good one.",
        },
        image: "germany-schnitzel",
      },
      {
        name: { tr: "Spätzle", en: "Spätzle" },
        desc: {
          tr: "Güneybatının yumurtalı hamur eriştesi; tahtadan kaynar suya kazınarak yapılıyor. Peynirlisi başlı başına bir yemek.",
          en: "The egg noodle of the south-west, scraped from a board into boiling water. The cheese version is a meal on its own.",
        },
        image: "germany-spaetzle",
      },
      {
        name: { tr: "Patates salatası", en: "Potato salad" },
        desc: {
          tr: "Kuzeyde mayonezli, güneyde et suyu ve sirkeyle. İki tarif arasındaki sınır ülkenin kendi şakası.",
          en: "Mayonnaise in the north, stock and vinegar in the south. The border between the two recipes is one of the country's own jokes.",
        },
        image: "germany-kartoffelsalat",
      },
      {
        name: { tr: "Currywurst", en: "Currywurst" },
        desc: {
          tr: "Dilimlenmiş sosisin üstüne domates sosu ve köri tozu. Savaş sonrası Berlin'de doğmuş bir sokak yemeği.",
          en: "Sliced sausage under tomato sauce and curry powder. A street dish born in post-war Berlin.",
        },
        image: "germany-currywurst",
      },
    ],
    doThere: [
      {
        name: { tr: "Berlin'de Müze Adası", en: "Museum Island in Berlin" },
        desc: {
          tr: "Spree'nin ortasındaki adada beş müze yan yana. Çevresinde duvarın ayakta bırakılmış parçaları yürüyerek gezilebiliyor.",
          en: "Five museums side by side on an island in the Spree. The stretches of the Wall left standing nearby can be walked.",
        },
        image: "germany-museum-island-in-berlin",
      },
      {
        name: { tr: "Dessau'da Bauhaus yapıları", en: "The Bauhaus buildings at Dessau" },
        desc: {
          tr: "Okulun kendi binası ve usta evleri; bu uygulamadaki Alman imzasının ortaya çıktığı yer. İçeri girilebiliyor.",
          en: "The school's own building and the masters' houses, where this app's German signature came from. You can go inside.",
        },
        image: "germany-the-bauhaus-buildings-at",
      },
      {
        name: { tr: "Ren vadisi", en: "The Rhine valley" },
        desc: {
          tr: "Nehre bakan bağ terasları ve sırtlardaki kaleler. Tekneyle ya da nehir boyu trenle geçilebiliyor.",
          en: "Terraced vineyards over the river and castles along the ridges. It can be done by boat or by the train that follows the bank.",
        },
        image: "germany-the-rhine-valley",
      },
      {
        name: { tr: "Münih'te İngiliz Bahçesi", en: "The English Garden in Munich" },
        desc: {
          tr: "Şehir merkezindeki geniş park; içinden geçen yapay dalgada sörf yapılıyor. Yaz akşamları bahçe sofralarıyla doluyor.",
          en: "A large park in the city centre with a standing wave people surf. On summer evenings it fills with garden tables.",
        },
        image: "germany-the-english-garden-in",
      },
      {
        name: { tr: "Kara Orman'da yürüyüş", en: "Walking in the Black Forest" },
        desc: {
          tr: "İşaretli patika ağı yüzlerce kilometre; köyden köye yürünebiliyor. Sis ve iğne yapraklı örtü adını açıklıyor.",
          en: "Hundreds of kilometres of waymarked path, village to village. The mist and the conifer cover explain the name.",
        },
        image: "germany-walking-in-the-black",
      },
      {
        name: { tr: "Hamburg'da depo mahallesi", en: "The warehouse district in Hamburg" },
        desc: {
          tr: "Kanal üstüne kurulmuş tuğla depolar ve köprüler. Liman hâlâ çalışıyor; sabah feribotuyla içinden geçilebiliyor.",
          en: "Brick warehouses and bridges built over canals. The port still works, and the morning ferry runs right through it.",
        },
        image: "germany-the-warehouse-district-in",
      },
      {
        name: { tr: "Saksonya İsviçresi", en: "Saxon Switzerland" },
        desc: {
          tr: "Dresden'in yakınında kumtaşı kuleleri ve aralarına asılmış köprü. Tırmanış ve yürüyüş rotaları iç içe.",
          en: "Sandstone towers near Dresden with a bridge slung between them. Climbing and walking routes run into each other.",
        },
        image: "germany-saxon-switzerland",
      },
    ],
  },
  spain: {
    months: [A, O, O, I, I, O, A, A, I, I, O, A],
    bestMonth: 4,
    whenNote: {
      tr: "Nisan-Mayıs ve Eylül-Ekim en dengeli dönem. Temmuz-Ağustos'ta iç kesim ve güney 40 dereceyi görüyor, öğle ile akşamüstü arası şehirler boşalıyor. Kuzey kıyısı yazın bile serin ve yağmurlu; ülkenin iki ayrı iklimi olduğunu unutmamak gerekiyor.",
      en: "April-May and September-October are the steadiest. In July and August the interior and the south hit 40°C and the cities empty between midday and late afternoon. The north coast stays cool and wet even in summer; the country really has two climates.",
    },
    etiquette: [
      {
        name: { tr: "Katedral kıyafeti", en: "Dress in a cathedral" },
        desc: {
          tr: "Omuz ve diz kapalı olmadan girilmiyor; güneyde sıcakta bile bu kural uygulanıyor. İnce bir atkı yeterli.",
          en: "You are not admitted with shoulders or knees bare, and the rule holds in the southern heat too. A thin scarf covers it.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Tanıştırılırken kadınlar arasında ve karışık selamlaşmada iki yanak öpücüğü, soldan başlanarak; iki erkek arasında el sıkışma. Dükkâna ve asansöre girerken hola ya da buenos días deniyor.",
          en: "On being introduced, two cheek kisses starting from the left between women and in mixed company, a handshake between two men. Hola or buenos días is said on entering a shop or a lift.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Zorunlu değil; hesabı yuvarlamak ya da birkaç euro bırakmak yeterli. Kahve ve tapas için bozukluk âdet.",
          en: "Not obligatory: rounding the bill or leaving a couple of euros covers it. Small change is the habit for a coffee or tapas.",
        },
      },
      {
        icon: "clock",
        name: { tr: "Yemek saatleri", en: "Meal times" },
        desc: {
          tr: "Öğle yemeği ikide, akşam yemeği dokuz buçukta başlıyor. Sekizde açık lokanta aramak çoğu yerde sonuç vermiyor.",
          en: "Lunch starts at two and dinner at half past nine. Looking for a kitchen open at eight rarely works outside the tourist streets.",
        },
      },
      {
        icon: "quiet",
        name: { tr: "Gürültü", en: "Volume" },
        desc: {
          tr: "Barda ve sokakta konuşma sesi yüksektir, bu kabalık sayılmıyor. Buna karşılık gece geç saatte binaların avlusunda sessizlik bekleniyor.",
          en: "Voices are loud in a bar and on the street, and that is not rudeness. In the courtyard of a building late at night, though, quiet is expected.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Jamón ibérico", en: "Jamón ibérico" },
        desc: {
          tr: "Yıllarca kurutulan jambon, kâğıt inceliğinde kesiliyor. Meşe palamuduyla beslenen domuzun yağı oda sıcaklığında erir.",
          en: "Ham cured for years and sliced paper-thin. From acorn-fed pigs, its fat melts at room temperature.",
        },
        image: "spain-jamon",
      },
      {
        name: { tr: "Tortilla española", en: "Tortilla española" },
        desc: {
          tr: "Patates ve yumurtadan yapılan kalın omlet. Ortasının akışkan mı pişmiş mi olacağı ülkeyi ikiye bölen bir tartışma.",
          en: "A thick omelette of potato and egg. Whether the middle should run or be set is an argument that divides the country.",
        },
        image: "spain-tortilla",
      },
      {
        name: { tr: "Paella", en: "Paella" },
        desc: {
          tr: "Valensiya kökenli, geniş ve sığ tavada pişen pirinç. Dibinde tutan kıtır tabaka aranan kısmı; öğlen yenir, akşam değil.",
          en: "Rice from Valencia cooked in a wide, shallow pan. The crust that catches at the bottom is the part people want, and it is eaten at lunch, not dinner.",
        },
        image: "spain-paella",
      },
      {
        name: { tr: "Gazpacho", en: "Gazpacho" },
        desc: {
          tr: "Çiğ domates, salatalık, biber ve ekmekten yapılan soğuk çorba. Endülüs'ün sıcağına verilmiş pratik bir cevap.",
          en: "A cold soup of raw tomato, cucumber, pepper and bread. A practical answer to the heat of Andalusia.",
        },
        image: "spain-gazpacho",
      },
      {
        name: { tr: "Pulpo a la gallega", en: "Pulpo a la gallega" },
        desc: {
          tr: "Haşlanıp dilimlenen ahtapot, tahta tabakta kaya tuzu ve kırmızı biberle. Galiçya'nın pazar yemeği.",
          en: "Octopus boiled and sliced, served on a wooden plate with coarse salt and paprika. Galicia's market dish.",
        },
        image: "spain-pulpo",
      },
      {
        name: { tr: "Churros ve sıcak çikolata", en: "Churros with hot chocolate" },
        desc: {
          tr: "Kızarmış hamur çubukları ve bardakta koyu çikolata. Kahvaltıda da yenir, gece yarısından sonra da.",
          en: "Fried dough sticks and thick chocolate in a cup. Eaten at breakfast and also well after midnight.",
        },
        image: "spain-churros",
      },
    ],
    doThere: [
      {
        name: { tr: "Granada'da Elhamra", en: "The Alhambra in Granada" },
        desc: {
          tr: "Avlular, su kanalları ve oyma alçı. Bu uygulamadaki geometri imzalarının aynı ailesi; bilet önceden gerekiyor.",
          en: "Courtyards, water channels and carved plaster. The same family as the geometry signatures in this app; the ticket must be bought ahead.",
        },
        image: "spain-alhambra",
      },
      {
        name: { tr: "Córdoba'da Mezquita", en: "The Mezquita in Córdoba" },
        desc: {
          tr: "Çift katlı kemerlerin orman gibi sıralandığı yapı. Yanındaki avluda portakal ağaçları sıra sıra duruyor.",
          en: "A building where double-tier arches stand like a forest. The courtyard beside it is planted in rows of orange trees.",
        },
        image: "spain-mezquita",
      },
      {
        name: { tr: "Barselona'da Gotik Mahalle", en: "The Gothic Quarter in Barcelona" },
        desc: {
          tr: "Dar sokaklar, küçük meydanlar ve Roma surunun kalıntıları. Yukarıda Park Güell'den şehir ve deniz birlikte görünüyor.",
          en: "Narrow lanes, small squares and the remains of the Roman wall. Higher up, Park Güell shows the city and the sea together.",
        },
        image: "spain-gotic",
      },
      {
        name: { tr: "Madrid'de Prado ve Retiro", en: "The Prado and the Retiro in Madrid" },
        desc: {
          tr: "Koleksiyondan çıkıp parka geçmek on dakika. Retiro'da kayık gölü ve cam köşk var.",
          en: "Ten minutes from the collection into the park. The Retiro has a boating lake and a glass pavilion.",
        },
        image: "spain-the-prado-and-the",
      },
      {
        name: { tr: "Camino'nun bir etabı", en: "One stage of the Camino" },
        desc: {
          tr: "Bütün yolu yürümek gerekmiyor; işaretli etaplardan biri bir günde tamamlanabiliyor. Sarı oklar rotayı gösteriyor.",
          en: "You do not have to walk the whole way; one waymarked stage fits into a day. Yellow arrows mark the route.",
        },
        image: "spain-one-stage-of-the",
      },
      {
        name: { tr: "Sevilla'da Alcázar", en: "The Alcázar in Seville" },
        desc: {
          tr: "Hâlâ kullanılan saray ve arkasındaki bahçeler. Çini yüzeyler Fas'takilerle aynı geometrik dili konuşuyor.",
          en: "A palace still in use and the gardens behind it. Its tiled surfaces speak the same geometric language as Morocco's.",
        },
        image: "spain-alcazar",
      },
      {
        name: { tr: "San Sebastián'da pintxo gezisi", en: "A pintxo walk in San Sebastián" },
        desc: {
          tr: "Eski şehirde tezgâh tezgâh dolaşıp ayakta tek lokma yemek. Bir yerde oturulmuyor, sırada bekleniyor.",
          en: "Working counter to counter in the old town, eating one bite standing. You do not settle anywhere; you move along.",
        },
        image: "spain-a-pintxo-walk-in",
      },
    ],
  },
  "united-kingdom": {
    months: [A, A, O, O, I, I, O, O, I, O, A, A],
    bestMonth: 4,
    whenNote: {
      tr: "Mayıs-Haziran yılın en kuru ve en uzun günlü dönemi; bahçeler de o zaman açılıyor. Eylül ikinci iyi aralık. Kasım-Şubat'ta gün dörtte kararıyor ve yağmur sürekli. Yağmurluk mevsim fark etmeksizin çantada kalmalı.",
      en: "May and June are the driest stretch and the one with the longest days, and the gardens open then too. September is the second window. From November to February the light goes at four and the rain is constant. A waterproof stays in the bag whatever the season.",
    },
    etiquette: [
      {
        name: { tr: "Kıyafet kodu", en: "Dress codes" },
        desc: {
          tr: "Bazı kulüp, tiyatro ve lokantalarda yazılı kıyafet kuralı var; spor ayakkabı ve şort kapıda geri çevrilebiliyor. Gideceğin yere önceden bakmak gerekiyor.",
          en: "Some clubs, theatres and dining rooms keep a written dress code, and trainers or shorts can be turned away at the door. It is worth checking before you go.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "El sıkışma kısa; öpüşme ve sarılma yakın arkadaşa ayrılmış, tanışmada beklenmiyor. Hava durumu bir konu değil, selamın devamı. Teşekkür çok sık söyleniyor ve söylenmemesi fark ediliyor.",
          en: "The handshake is brief; kissing and hugging are kept for close friends and are not expected on first meeting. The weather is not a topic but a continuation of the greeting. Thanks are said very often, and not saying them is noticed.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Oturarak yenen restoranda yüzde on iki buçuk; pub'da içki için bahşiş verilmez. Hesapta service charge varsa üstüne eklenmiyor.",
          en: "Around twelve and a half per cent where you sit down to eat; no tip for a drink at the bar. If a service charge is on the bill, nothing is added.",
        },
      },
      {
        name: { tr: "Sıra", en: "The queue" },
        desc: {
          tr: "Durakta, barda, kasada sıra kutsal sayılır ve sessizce oluşur. Önden geçmek en hızlı gerilim yaratma yolu.",
          en: "At a stop, a bar or a till the queue is taken seriously and forms without discussion. Going ahead of it is the fastest way to cause friction.",
        },
      },
      {
        name: { tr: "Pub düzeni", en: "How a pub works" },
        desc: {
          tr: "Masaya servis gelmez; bara gidip sipariş verilir ve orada ödenir. Grupta sırayla ısmarlamak âdet.",
          en: "No one comes to the table; you order and pay at the bar. In a group, people buy rounds in turn.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Sunday roast", en: "Sunday roast" },
        desc: {
          tr: "Pazar öğlen fırında et, kavrulmuş patates ve Yorkshire pudingi. Bir yemekten çok haftalık bir buluşma.",
          en: "Roast meat, roast potatoes and Yorkshire pudding on a Sunday afternoon. A weekly gathering more than a dish.",
        },
        image: "uk-sunday-roast",
      },
      {
        name: { tr: "Fish and chips", en: "Fish and chips" },
        desc: {
          tr: "Hamura batırılıp kızartılan beyaz balık ve kalın patates. Kâğıttan, sirke dökerek yemek âdet.",
          en: "White fish in batter with thick-cut chips. The custom is to eat it from the paper with vinegar poured over.",
        },
        image: "uk-fish-chips",
      },
      {
        name: { tr: "Full breakfast", en: "The full breakfast" },
        desc: {
          tr: "Yumurta, sosis, domuz pastırması, fasulye, domates ve mantar aynı tabakta. Günün tek öğünü olarak tasarlanmış.",
          en: "Egg, sausage, bacon, beans, tomato and mushroom on one plate. Designed as the only meal of the day.",
        },
        image: "uk-full-breakfast",
      },
      {
        name: { tr: "Afternoon tea", en: "Afternoon tea" },
        desc: {
          tr: "Çayın yanında scone, kaymak ve reçel. Kaymağın mı reçelin mi önce süreceği bölgesel bir anlaşmazlık.",
          en: "Tea with scones, clotted cream and jam. Whether the cream or the jam goes on first is a regional disagreement.",
        },
        image: "uk-afternoon-tea",
      },
      {
        name: { tr: "Etli turta", en: "Savoury pie" },
        desc: {
          tr: "Hamur içinde uzun pişmiş et ve sos; genelde bira ile yoğrulmuş dolgu. Kışın pub yemeği.",
          en: "Slow-cooked meat and gravy in pastry, the filling often built with ale. The winter pub dish.",
        },
        image: "uk-pie",
      },
      {
        name: { tr: "Köri", en: "Curry" },
        desc: {
          tr: "Güney Asya mutfağının yerelleşmiş hâli; bazı tarifler doğrudan bu adalarda ortaya çıkmış. Cuma akşamının alışkanlığı.",
          en: "South Asian cooking localised, with some recipes invented on these islands outright. A Friday-night habit.",
        },
        image: "uk-curry",
      },
    ],
    doThere: [
      {
        name: { tr: "Londra'da ücretsiz müzeler", en: "The free museums of London" },
        desc: {
          tr: "Büyük koleksiyonların çoğunda giriş ücretsiz. Bir günde bitirmeye çalışmak yerine iki salon seçmek daha iyi sonuç veriyor.",
          en: "Most of the big collections are free to enter. Choosing two rooms works better than trying to finish one in a day.",
        },
        image: "uk-the-free-museums-of",
      },
      {
        name: { tr: "Göller Bölgesi'nde yürüyüş", en: "Walking in the Lake District" },
        desc: {
          tr: "Göl kıyısı ve sırt rotaları iç içe; patikalar taş duvarlarla ayrılmış. Hava saat başı değişiyor.",
          en: "Lakeside and ridge routes run into each other, the paths divided by stone walls. The weather changes by the hour.",
        },
        image: "uk-walking-in-the-lake",
      },
      {
        name: { tr: "Cotswolds köyleri", en: "The Cotswolds villages" },
        desc: {
          tr: "Sarı kireçtaşından evler ve kırlardan geçen işaretli patikalar. Köyler arası yürüyerek gidilebilecek mesafede.",
          en: "Houses of yellow limestone and waymarked paths across the fields. The villages are close enough to walk between.",
        },
        image: "uk-the-cotswolds-villages",
      },
      {
        name: { tr: "Snowdonia", en: "Snowdonia" },
        desc: {
          tr: "Galler'in kuzeyinde buzul vadileri ve taş ocağı kasabaları. Zirveye dişli trenle de çıkılabiliyor.",
          en: "Glacial valleys and quarry towns in north Wales. A rack railway also runs to the summit.",
        },
        image: "uk-snowdonia",
      },
      {
        name: { tr: "Bath'ta Roma hamamları", en: "The Roman baths at Bath" },
        desc: {
          tr: "Hâlâ sıcak su veren doğal kaynağın üstüne kurulmuş yapı. Çevresindeki şehir baştan sona aynı taştan.",
          en: "A complex built over a spring that still runs hot. The city around it is made of one stone throughout.",
        },
        image: "uk-the-roman-baths-at",
      },
      {
        name: { tr: "Cornwall kıyı patikası", en: "The Cornwall coast path" },
        desc: {
          tr: "Falez boyunca kesintisiz yürüyüş hattı; koylara inip çıkıyor. Rüzgâr yönü günün zorluğunu belirliyor.",
          en: "An unbroken walking line along the cliffs, dropping into coves and climbing out. The wind direction decides how hard the day is.",
        },
        image: "uk-the-cornwall-coast-path",
      },
      {
        name: { tr: "York surları", en: "The walls of York" },
        desc: {
          tr: "Şehri çevreleyen duvarın üstünde yürünebiliyor; iki saatte tur tamamlanıyor. İçeride ortaçağdan kalma dar sokaklar var.",
          en: "The wall around the city can be walked on top, a circuit of about two hours. Inside are narrow medieval lanes.",
        },
        image: "uk-the-walls-of-york",
      },
    ],
  },
  scotland: {
    months: [A, A, O, O, I, I, O, O, I, O, A, A],
    bestMonth: 4,
    whenNote: {
      tr: "Mayıs ve Eylül en iyisi: gün uzun, yağmur görece az ve tatarcık sürüsü henüz yok ya da bitmiş oluyor. Haziran sonundan Ağustos'a kadar Highlands'te midge denen minik sinek akşamüstleri dayanılmaz olabiliyor; rüzgârlı yerler rahat. Ağustos'ta Edinburgh festivallerle doluyor, konaklama erken tükeniyor.",
      en: "May and September are best: long days, relatively little rain, and the midges either not yet out or finished. From late June to August the midge can make late afternoons in the Highlands unbearable, though windy spots stay clear. In August Edinburgh fills with festivals and beds go early.",
    },
    etiquette: [
      {
        name: { tr: "Kilt", en: "The kilt" },
        desc: {
          tr: "Kilt bir kostüm değil, düğün ve tören kıyafeti. Giymek isteyen kiralayabiliyor ama şakaya çevirmek hoş karşılanmıyor.",
          en: "A kilt is formal dress for weddings and ceremonies, not a costume. It can be hired, but treating it as a joke does not go down well.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "El sıkışma kısa ve mesafe korunuyor; öpüşme beklenmiyor. Küçük kasabada ve patikada karşılaşınca selam vermek âdetten, göz kaçırmak soğuk duruyor. Şaka ve iğneleme sohbetin sıradan parçası, alınganlık beklenmiyor.",
          en: "The handshake is brief and the distance stays; kissing is not expected. In a small town or on a path a greeting in passing is the custom, and looking away reads as cold. Teasing is an ordinary part of conversation and taking offence at it is not expected.",
        },
      },
      {
        name: { tr: "Hesap ve bahşiş", en: "The bill and the tip" },
        desc: {
          tr: "Oturarak yenen restoranda yüzde on; hesapta servis yazıyorsa ayrıca bırakılmıyor. Pub'da bara gidilip orada ödeniyor ve içki için bahşiş verilmiyor. Taksi ve kuaförde yuvarlama yeterli.",
          en: "Ten per cent in a restaurant where you sit down, and nothing extra if service is already on the bill. In a pub you order and pay at the bar, and drinks are not tipped. Rounding up is enough in a taxi or at a hairdresser.",
        },
      },
      {
        icon: "flag",
        name: { tr: "Hangi isim", en: "Which name" },
        desc: {
          tr: "İskoçya için İngiltere denmez; Britanya ya da İskoçya doğru olanı. Bu bir incelik değil, temel bir ayrım.",
          en: "Scotland is not England; Britain or Scotland is the right word. This is not a nicety but a basic distinction.",
        },
      },
      {
        icon: "rounds",
        name: { tr: "Sırayla ısmarlama", en: "Buying rounds" },
        desc: {
          tr: "Pub'da grupta herkes sırayla bütün masaya ısmarlıyor. Sıranı atlamak fark ediliyor.",
          en: "In a pub, each person in the group buys for the whole table in turn. Skipping your round is noticed.",
        },
      },
      {
        icon: "outdoors",
        name: { tr: "Yürüyüş hakkı", en: "The right to roam" },
        desc: {
          tr: "Yasa açık araziye girmeye izin veriyor ama sorumluluk da yüklüyor: kapılar kapatılır, sürüye yaklaşılmaz, çöp geri taşınır.",
          en: "The law allows access to open land but attaches responsibility: gates are closed, livestock is left alone and rubbish is carried out.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Haggis, neeps ve tatties", en: "Haggis, neeps and tatties" },
        desc: {
          tr: "Yulaf, iç organ ve baharatla doldurulmuş sakatat yemeği; yanında şalgam ve patates püresi. Tadı tahmin edilenden daha yumuşak.",
          en: "Offal bound with oats and spice, served with mashed turnip and potato. Milder than people expect.",
        },
        image: "scotland-haggis",
      },
      {
        name: { tr: "Cullen skink", en: "Cullen skink" },
        desc: {
          tr: "Tütsülenmiş mezgit, patates ve sütle yapılan koyu çorba. Kuzeydoğu kıyısının balıkçı yemeği.",
          en: "A thick soup of smoked haddock, potato and milk. The fishing dish of the north-east coast.",
        },
        image: "scotland-cullen-skink",
      },
      {
        name: { tr: "Tütsülenmiş somon", en: "Smoked salmon" },
        desc: {
          tr: "Soğuk tütsüleme geleneği yüzyıllar öncesine dayanıyor. İnce dilimlenip ekşi mayalı ekmekle yeniyor.",
          en: "A cold-smoking tradition that goes back centuries. Sliced thin and eaten with sourdough.",
        },
        image: "scotland-smoked-salmon",
      },
      {
        name: { tr: "Scotch broth", en: "Scotch broth" },
        desc: {
          tr: "Arpa, kök sebze ve kuzu etiyle uzun kaynatılan çorba. Kış boyunca ocakta duran türden.",
          en: "Barley, root vegetables and lamb simmered long. The kind of pot that stays on the stove through winter.",
        },
        image: "scotland-scotch-broth",
      },
      {
        name: { tr: "Shortbread", en: "Shortbread" },
        desc: {
          tr: "Un, tereyağı ve şekerden ibaret kalın kurabiye. Oranı üçe ikiye bir; başka malzeme girmiyor.",
          en: "A thick biscuit of nothing but flour, butter and sugar, in a ratio of three to two to one.",
        },
        image: "scotland-shortbread",
      },
      {
        name: { tr: "Yulaf lapası", en: "Porridge" },
        desc: {
          tr: "Tuzla pişirilen yulaf; şekerle yenmesi görece yeni bir alışkanlık. Soğuk sabahın yakıtı.",
          en: "Oats cooked with salt; eating it sweet is a relatively recent habit. Fuel for a cold morning.",
        },
        image: "scotland-porridge",
      },
    ],
    doThere: [
      {
        name: { tr: "Edinburgh'da Eski Şehir ve Arthur's Seat", en: "Edinburgh's Old Town and Arthur's Seat" },
        desc: {
          tr: "Kaleden aşağı inen sırt ve iki yanına açılan dar geçitler. Şehrin içindeki sönmüş yanardağa bir saatte çıkılıyor.",
          en: "A ridge running down from the castle with narrow closes opening off it. The extinct volcano inside the city takes about an hour to climb.",
        },
        image: "scotland-edinburgh-s-old-town",
      },
      {
        name: { tr: "Skye Adası", en: "The Isle of Skye" },
        desc: {
          tr: "Dişli kaya sırtları, deniz kayalıkları ve ani sis. Yollar tek şeritli; geçiş ceplerinde sıra beklemek gerekiyor.",
          en: "Serrated ridges, sea cliffs and sudden mist. The roads are single-track, so you wait your turn in the passing places.",
        },
        image: "scotland-the-isle-of-skye",
      },
      {
        name: { tr: "Glencoe", en: "Glencoe" },
        desc: {
          tr: "Buzulun oyduğu geniş vadi; yol boyunca dağlar iki yandan kapanıyor. Yürüyüş rotaları yolun kenarından başlıyor.",
          en: "A broad glacial valley where the mountains close in on both sides. The walking routes start at the roadside.",
        },
        image: "scotland-glencoe",
      },
      {
        name: { tr: "West Highland Way", en: "The West Highland Way" },
        desc: {
          tr: "Bir haftalık işaretli yürüyüş hattı. Tamamı yapılmadan bir ya da iki günlük etapları da yürünebiliyor.",
          en: "A waymarked route of about a week. Single days or two-day stages can be walked without doing the whole thing.",
        },
        image: "scotland-the-west-highland-way",
      },
      {
        name: { tr: "Orkney'de neolitik alanlar", en: "The neolithic sites on Orkney" },
        desc: {
          tr: "Piramitlerden eski taş yerleşimler ve çemberler. Ada rüzgârlı ve ağaçsız; mesafeler kısa.",
          en: "Stone settlements and circles older than the pyramids. The islands are windy and treeless, and the distances short.",
        },
        image: "scotland-the-neolithic-sites-on",
      },
      {
        name: { tr: "Loch Lomond", en: "Loch Lomond" },
        desc: {
          tr: "Glasgow'a en yakın büyük göl; kıyı yolu ve adalar. Tren bırakıp yürümek için elverişli.",
          en: "The large loch nearest Glasgow, with a shore road and islands. Easy to reach by train and continue on foot.",
        },
        image: "scotland-loch-lomond",
      },
      {
        name: { tr: "Harris ve Lewis", en: "Harris and Lewis" },
        desc: {
          tr: "Dokumacıların evlerinde tezgâh başında çalıştığı adalar; bu uygulamadaki tweed imzasının geldiği yer. Plajları beklenmedik biçimde açık renk.",
          en: "Islands where weavers still work at looms in their own homes, the source of this app's tweed signature. The beaches are unexpectedly pale.",
        },
        image: "scotland-harris-and-lewis",
      },
    ],
  },
  ireland: {
    months: [A, A, O, O, I, I, O, O, I, O, A, A],
    bestMonth: 5,
    whenNote: {
      tr: "Mayıs ve Haziran yılın en kuru ve en uzun günlü dönemi; Haziran'da akşam onda hâlâ aydınlık oluyor. Eylül ikinci iyi aralık. Kış boyunca yağmur sürekli ama sert değil; sıcaklık nadiren sıfırın altına iniyor. Batı kıyısında hava günde birkaç kez değişiyor.",
      en: "May and June are the driest stretch with the longest days; in June it is still light at ten in the evening. September is the second window. Winter rain is constant but not harsh, and the temperature rarely drops below zero. On the west coast the weather turns several times a day.",
    },
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Hava bir günde dört kez değişiyor; su geçirmez bir dış katman şemsiyeden işe yarıyor, çünkü rüzgâr şemsiyeyi ters çeviriyor. Kiliseye omuz kapalı girilir. Pub'a gidilirken özel bir kıyafet gerekmiyor, çoğu yerde kapı kuralı yok.",
          en: "The weather turns four times in a day; a waterproof outer layer beats an umbrella, because the wind inverts umbrellas. Shoulders are covered in a church. Nothing special is needed for a pub, and most have no door policy.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "El sıkışma kısa; öpüşme yakın arkadaşa ayrılmış. \"How are you\" bir soru değil selam, uzun cevap beklenmiyor. Yabancıyla sohbet açmak olağan; kuyrukta ya da otobüste konuşulması rahatsızlık sayılmıyor.",
          en: "The handshake is brief and kissing is for close friends. \"How are you\" is a greeting rather than a question and no long answer is expected. Striking up a conversation with a stranger is ordinary, and being spoken to in a queue or on a bus is not an intrusion.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Restoranda yüzde on; barda içki için verilmiyor. Hesapta servis yazıyorsa üstüne eklenmiyor.",
          en: "Ten per cent in a restaurant; nothing for a drink at the bar. If service is on the bill, nothing is added.",
        },
      },
      {
        icon: "rounds",
        name: { tr: "Sırayla ısmarlama", en: "Buying rounds" },
        desc: {
          tr: "Grupta sırayla bütün masaya içki ısmarlanıyor; kendine almak ve oturmak tuhaf karşılanıyor. İçmesen de sıranı almak kabul görür.",
          en: "In a group, drinks are bought for the whole table in turn; getting your own and sitting down looks odd. Taking your round counts even if you are not drinking.",
        },
      },
      {
        icon: "flag",
        name: { tr: "Hangi ülke", en: "Which country" },
        desc: {
          tr: "Cumhuriyet ile Kuzey İrlanda ayrı; ikisini birbirinin yerine kullanmak dikkatli yaklaşılan bir konu. Emin değilsen ada demek güvenli.",
          en: "The Republic and Northern Ireland are separate, and using one for the other touches a careful subject. Saying the island is the safe option.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Irish stew", en: "Irish stew" },
        desc: {
          tr: "Kuzu, patates, soğan ve havuçla uzun pişirilen güveç. Baharatı az, süresi uzun.",
          en: "Lamb, potato, onion and carrot cooked long. Little seasoning, plenty of time.",
        },
        image: "ireland-stew",
      },
      {
        name: { tr: "Soda bread", en: "Soda bread" },
        desc: {
          tr: "Mayasız, karbonat ve ekşi sütle kabaran ekmek. Yoğurma istemiyor; aynı gün yenmek üzere yapılıyor.",
          en: "Bread raised with bicarbonate and sour milk rather than yeast. It needs no kneading and is made to be eaten the same day.",
        },
        image: "ireland-soda-bread",
      },
      {
        name: { tr: "Deniz mahsulü çorbası", en: "Seafood chowder" },
        desc: {
          tr: "Sütle yapılan koyu çorba; içinde midye, balık ve patates. Batı kıyısında her limanın kendi oranı var.",
          en: "A thick milk-based soup with mussels, fish and potato. Every harbour on the west coast has its own proportions.",
        },
        image: "ireland-chowder",
      },
      {
        name: { tr: "Boxty", en: "Boxty" },
        desc: {
          tr: "Hem rendelenmiş hem haşlanmış patatesten yapılan tavada pişen ekmek. Kuzeyin kahvaltı parçası.",
          en: "A pan bread made from both grated and boiled potato. A breakfast item in the north.",
        },
        image: "ireland-boxty",
      },
      {
        name: { tr: "İstiridye", en: "Oysters" },
        desc: {
          tr: "Batı kıyısının soğuk sularından; Eylül'de hasat mevsimi açılıyor. Siyah ekmek ve limonla yeniyor.",
          en: "From the cold water of the west coast, with the season opening in September. Eaten with brown bread and lemon.",
        },
        image: "ireland-oysters",
      },
      {
        name: { tr: "Full Irish", en: "The full Irish" },
        desc: {
          tr: "Yumurta, sosis, pastırma ve iki tür kanlı sucuğun aynı tabakta buluştuğu kahvaltı. Öğlene kadar yetiyor.",
          en: "Egg, sausage, bacon and two kinds of pudding on one plate. It lasts until the afternoon.",
        },
        image: "ireland-full-irish",
      },
    ],
    doThere: [
      {
        name: { tr: "Dublin'de kütüphane ve kanal yolu", en: "The library and the canal in Dublin" },
        desc: {
          tr: "Üniversitenin uzun salonu ve el yazması koleksiyonu; sonrasında kanal boyunca yürüyüş. Şehir yürüyerek geçilecek büyüklükte.",
          en: "The university's long room and its manuscript collection, then a walk along the canal. The city is small enough to cross on foot.",
        },
        image: "ireland-the-library-and-the",
      },
      {
        name: { tr: "Wild Atlantic Way", en: "The Wild Atlantic Way" },
        desc: {
          tr: "Batı kıyısı boyunca uzanan işaretli rota; tamamı iki bin beş yüz kilometre. Bir bölümünü seçmek daha anlamlı.",
          en: "A waymarked route along the entire west coast, some two and a half thousand kilometres. Choosing one section makes more sense.",
        },
        image: "ireland-the-wild-atlantic-way",
      },
      {
        name: { tr: "Moher Falezleri", en: "The Cliffs of Moher" },
        desc: {
          tr: "Okyanusa iki yüz metre dik inen kıyı. Rüzgâr kuvvetli; işaretli hattın dışına çıkılmıyor.",
          en: "A coast that drops two hundred metres straight to the ocean. The wind is strong and you stay inside the marked line.",
        },
        image: "ireland-the-cliffs-of-moher",
      },
      {
        name: { tr: "Connemara", en: "Connemara" },
        desc: {
          tr: "Turbalık, göl ve taş duvarla bölünmüş arazi. Burada hâlâ günlük hayatta İrlandaca konuşuluyor.",
          en: "Bog, lake and land divided by stone wall. Irish is still spoken here in daily life.",
        },
        image: "ireland-connemara",
      },
      {
        name: { tr: "Aran Adaları", en: "The Aran Islands" },
        desc: {
          tr: "Feribotla ulaşılan üç ada; bisikletle dolaşılıyor. Bu uygulamadaki Aran kazağı imzasının geldiği yer.",
          en: "Three islands reached by ferry and covered by bicycle. The source of this app's Aran sweater signature.",
        },
        image: "ireland-the-aran-islands",
      },
      {
        name: { tr: "Ring of Kerry", en: "The Ring of Kerry" },
        desc: {
          tr: "Yarımadayı dolaşan halka yol; dağ geçidi ve kıyı art arda geliyor. Otobüsler saat yönünde gidiyor, tersine sürmek rahat.",
          en: "A loop road around the peninsula, mountain pass and coast in turn. The coaches go clockwise, so driving the other way is easier.",
        },
        image: "ireland-the-ring-of-kerry",
      },
      {
        name: { tr: "Donegal", en: "Donegal" },
        desc: {
          tr: "Kuzeybatıda falezler, kumullar ve dokuma atölyeleri. Bu uygulamadaki Donegal tweed imzasının yeri.",
          en: "Cliffs, dunes and weaving workshops in the north-west. The place behind this app's Donegal tweed signature.",
        },
        image: "ireland-donegal",
      },
    ],
  },
  norway: {
    months: [O, O, O, A, O, I, I, I, O, A, A, O],
    bestMonth: 5,
    whenNote: {
      tr: "Fiyortlar için Haziran-Ağustos: Haziran'da gece yarısı güneşi başlıyor, yollar açılıyor ve Temmuz kadar kalabalık olmuyor. Kuzey ışığı Eylül sonundan Mart'a kadar, kuzeyde ve açık gecelerde. Nisan-Mayıs ile Ekim-Kasım ara mevsim: dağ yollarının çoğu kapalı, pek çok yer dışarıdan izleniyor.",
      en: "June to August for the fjords: in June the midnight sun begins, the roads open and it is not yet as busy as July. The northern lights run from late September to March, in the north and on clear nights. April-May and October-November are shoulder season, with most mountain roads shut.",
    },
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Kötü hava diye bir şey yok, yanlış kıyafet var: yün iç katman, yalıtım ve su geçirmez dış kabuk. Pamuk ıslanınca soğutuyor. Giyim sade; gösterişli olan dikkat çekiyor. Eve girerken ayakkabı kapıda çıkarılıyor.",
          en: "There is no bad weather, only the wrong clothes: a wool base, an insulating middle and a waterproof shell. Cotton chills you once it is wet. Dress is understated and anything showy draws attention. Shoes come off at the door of a house.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "El sıkışma ve bir baş selamı yeterli; sarılma ve öpüşme yakın çevreye ait. Toplu taşımada boş koltuk varken yanına oturulmaz ve sohbet açılmaz, bu kabalık değil mesafe. Patikada karşılaşınca selam verilir, orada kural tersine dönüyor.",
          en: "A handshake and a nod are enough; hugging and kissing belong to the close circle. On public transport nobody sits beside you while seats are free and nobody starts a conversation, which is distance rather than rudeness. On a hiking path you greet whoever you pass; there the rule reverses.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Beklenmiyor, çünkü ücretler buna göre ayarlanmış. Memnunsan hesabı yuvarlamak yeterli.",
          en: "Not expected, because wages are set accordingly. Rounding the bill is enough if you were pleased.",
        },
      },
      {
        icon: "shoes",
        name: { tr: "Evde ayakkabı", en: "Shoes indoors" },
        desc: {
          tr: "Eve ayakkabıyla girilmiyor, kışın kapıda çıkarılıyor. Bu kural resmî davetlerde de geçerli.",
          en: "Shoes come off at the door, in winter without exception. The rule holds at formal invitations too.",
        },
      },
      {
        icon: "outdoors",
        name: { tr: "Doğada yürüme hakkı", en: "The right to roam" },
        desc: {
          tr: "Yasa açık araziye girmeye ve kamp kurmaya izin veriyor; karşılığında eve ne götürdüysen geri taşıyorsun. Çöp bırakmak en ağır ihlal.",
          en: "The law allows walking and camping on open land; in return you carry out whatever you carried in. Leaving rubbish is the worst breach of it.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Gravlaks", en: "Gravlaks" },
        desc: {
          tr: "Tuz, şeker ve dereotuyla kürlenmiş somon; pişirilmiyor. Hardallı sosla ince dilim yeniyor.",
          en: "Salmon cured with salt, sugar and dill, never cooked. Eaten in thin slices with a mustard sauce.",
        },
        image: "norway-gravlaks",
      },
      {
        name: { tr: "Brunost", en: "Brunost" },
        desc: {
          tr: "Peynir altı suyunun karamelize olana kadar kaynatılmasıyla yapılan kahverengi peynir. Tuzlu ve tatlı aynı anda; rendeyle ince kesiliyor.",
          en: "A brown cheese made by boiling whey until it caramelises. Salty and sweet at once, shaved thin with a slicer.",
        },
        image: "norway-brunost",
      },
      {
        name: { tr: "Fårikål", en: "Fårikål" },
        desc: {
          tr: "Koyun eti ve lahananın bütün karabiberle üst üste dizilip uzun pişirilmesi. Sonbaharın resmî yemeği sayılıyor.",
          en: "Mutton and cabbage layered with whole peppercorns and cooked long. Treated as the official dish of autumn.",
        },
        image: "norway-farikal",
      },
      {
        name: { tr: "Kjøttkaker", en: "Kjøttkaker" },
        desc: {
          tr: "Kalın köfteler, kahverengi sos ve bezelye. Ev yemeğinin karşılığı; kantinlerde de aynı.",
          en: "Thick meat patties with brown gravy and peas. The byword for home cooking, and the same in canteens.",
        },
        image: "norway-kjottkaker",
      },
      {
        name: { tr: "Kalp şeklinde waffle", en: "Heart-shaped waffle" },
        desc: {
          tr: "İnce, yumuşak ve kalp dilimli; kaymak ve reçelle. Kahve molasının ayrılmaz parçası.",
          en: "Thin, soft and in joined hearts, served with sour cream and jam. Inseparable from the coffee break.",
        },
        image: "norway-vaffel",
      },
      {
        name: { tr: "Karides", en: "Prawns" },
        desc: {
          tr: "Teknede haşlanıp rıhtımda kovayla satılan küçük karides. Ekmek, mayonez ve limonla açık havada soyularak yeniyor.",
          en: "Small prawns boiled on the boat and sold by the bucket on the quay. Peeled outdoors and eaten with bread, mayonnaise and lemon.",
        },
        image: "norway-reker",
      },
    ],
    doThere: [
      {
        name: { tr: "Geiranger ve Nærøy fiyortları", en: "The Geiranger and Nærøy fjords" },
        desc: {
          tr: "Dar, dik ve derin iki fiyort; duvarlarından şelaleler iniyor. Araba yerine feribottan bakmak daha iyi.",
          en: "Two narrow, sheer, deep fjords with waterfalls coming down the walls. Better seen from the ferry than from a car.",
        },
        image: "norway-the-geiranger-and-n",
      },
      {
        name: { tr: "Bergen'de Bryggen", en: "Bryggen in Bergen" },
        desc: {
          tr: "Rıhtımdaki ahşap ticaret evleri sırası ve arkalarındaki dar geçitler. Şehir yılın üçte ikisinde yağmurlu.",
          en: "A row of wooden trading houses on the wharf with narrow passages behind them. The city is wet two thirds of the year.",
        },
        image: "norway-bryggen-in-bergen",
      },
      {
        name: { tr: "Lofoten Adaları", en: "The Lofoten Islands" },
        desc: {
          tr: "Denizden dik çıkan granit duvarlar, balıkçı kulübeleri ve kurutma sehpaları. Yazın gece olmuyor.",
          en: "Granite walls rising straight from the sea, fishing cabins and drying racks. In summer the night never comes.",
        },
        image: "norway-the-lofoten-islands",
      },
      {
        name: { tr: "Preikestolen yürüyüşü", en: "The walk to Preikestolen" },
        desc: {
          tr: "Fiyorda altı yüz metre yükseklikten bakan düz kaya platformu. Gidiş dönüş dört saat; korkuluk yok.",
          en: "A flat rock platform six hundred metres above the fjord. Four hours there and back, with no railing.",
        },
        image: "norway-the-walk-to-preikestolen",
      },
      {
        name: { tr: "Tromsø'da kuzey ışığı", en: "Northern lights at Tromsø" },
        desc: {
          tr: "Kutup dairesinin üstünde, şehirden çıkıp karanlığa gitmek gerekiyor. Bulut ihtimali görüntüden daha belirleyici.",
          en: "Above the Arctic Circle, which means leaving the city for the dark. Cloud cover decides more than the aurora does.",
        },
        image: "norway-northern-lights-at-troms",
      },
      {
        name: { tr: "Oslo'da heykel parkı ve adalar", en: "The sculpture park and islands in Oslo" },
        desc: {
          tr: "Ücretsiz açık hava parkı ve fiyorttaki adalara giden şehir feribotu. İkisi aynı güne sığıyor.",
          en: "A free open-air park and the city ferry out to the islands in the fjord. Both fit into one day.",
        },
        image: "norway-the-sculpture-park-and",
      },
      {
        name: { tr: "Atlantik Yolu", en: "The Atlantic Road" },
        desc: {
          tr: "Adacıkları birbirine bağlayan köprülerden oluşan kıyı yolu. Fırtınalı günlerde dalga yolun üstünden aşıyor.",
          en: "A coastal road of bridges linking small islands. On stormy days the waves come over it.",
        },
        image: "norway-the-atlantic-road",
      },
    ],
  },
  morocco: {
    months: [O, O, I, I, I, O, A, A, O, I, I, O],
    bestMonth: 3,
    whenNote: {
      tr: "Mart-Mayıs ve Ekim-Kasım en dengeli dönem. Temmuz-Ağustos'ta Marakeş ve çöl 45 dereceyi görebiliyor; aynı günlerde Atlantik kıyısı serin ve rüzgârlı kalıyor. Kışın Atlas Dağları karlı, geceler çölde sıfıra iniyor. Ramazan ayında çalışma saatleri ve lokanta düzeni değişiyor.",
      en: "March-May and October-November are the steadiest. In July and August Marrakesh and the desert can reach 45°C, while the Atlantic coast stays cool and windy on the same days. In winter the Atlas is under snow and desert nights fall to zero. During Ramadan opening hours and the rhythm of eating change.",
    },
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Omuz ve diz kapalı giyinmek her yerde daha rahat ettiriyor, özellikle küçük şehirlerde. Kıyı tatil yerlerinde kural daha gevşek.",
          en: "Covered shoulders and knees make everywhere easier, small towns especially. On the coastal resorts the expectation is looser.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Selam sağ elle ve yumuşak bir tutuşla veriliyor; ardından eli kalbe götürmek yaygın. Karşı cinsten biriyle tokalaşmak her yerde âdet değil: el uzatılmasını beklemek en güvenlisi. Hâl hatır sorulmadan konuya girilmiyor.",
          en: "A greeting is given with the right hand and a soft grip, often followed by bringing the hand to the heart. Shaking hands across genders is not the custom everywhere: waiting for the hand to be offered is safest. Nobody comes to the point before asking how you are.",
        },
      },
      {
        name: { tr: "Hesap ve bahşiş", en: "The bill and the tip" },
        desc: {
          tr: "Lokantada yüzde on, kahvede bozukluk yuvarlanıyor. Çarşıda pazarlık sürecin parçası ve ilk fiyat son fiyat değil; almayacaksan uzun pazarlığa girmemek daha nazik. Rehberlik ya da yol gösterme teklifi çoğu zaman ücretli, baştan sormak gerekiyor.",
          en: "Ten per cent in a restaurant and rounded coins in a café. In the souk haggling is part of the process and the first price is not the last; it is more courteous not to bargain long for something you will not buy. An offer to guide you or show the way is usually paid, so ask at the start.",
        },
      },
      {
        icon: "sacred",
        name: { tr: "Camiye giriş", en: "Entering a mosque" },
        desc: {
          tr: "Çalışan camilere gayrimüslimler genelde alınmıyor; Kazablanka'daki büyük cami belirgin bir istisna. Medresesi ve avlusu gezilebilen yapılar ayrı.",
          en: "Working mosques are generally not open to non-Muslims, with the great mosque in Casablanca a clear exception. Buildings whose courtyard or school can be visited are a separate matter.",
        },
      },
      {
        icon: "hand",
        name: { tr: "Sağ el", en: "The right hand" },
        desc: {
          tr: "Yemek, para verme ve selamlaşma sağ elle yapılıyor. Ortak tabaktan sol elle almak hoş karşılanmıyor.",
          en: "Eating, handing money and greeting are done with the right hand. Taking from a shared dish with the left is not welcome.",
        },
      },
      {
        icon: "photo",
        name: { tr: "Fotoğraf", en: "Photographs" },
        desc: {
          tr: "İnsanı, özellikle çalışanı ve çocukları çekmeden önce izin isteniyor. Pazarda tezgâhın fotoğrafı için de aynısı geçerli.",
          en: "You ask before photographing people, workers and children above all. The same applies to a market stall.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Tajine", en: "Tagine" },
        desc: {
          tr: "Konik kapaklı toprak kapta buharını kaybetmeden pişen yemek. Et, kuru meyve ve baharat saatlerce birlikte duruyor.",
          en: "A dish cooked in a conical earthenware lid that keeps the steam in. Meat, dried fruit and spice sit together for hours.",
        },
        image: "morocco-tagine",
      },
      {
        name: { tr: "Kuskus", en: "Couscous" },
        desc: {
          tr: "Buharda üç kez pişirilen irmik; üstüne sebze ve et. Geleneksel olarak Cuma günü yeniyor.",
          en: "Semolina steamed three times with vegetables and meat on top. Traditionally eaten on a Friday.",
        },
        image: "morocco-couscous",
      },
      {
        name: { tr: "Harira", en: "Harira" },
        desc: {
          tr: "Domates, mercimek ve nohutla yapılan koyu çorba. Oruç ayında iftarın ilk kaşığı.",
          en: "A thick soup of tomato, lentil and chickpea. In the fasting month it is the first spoonful of the evening.",
        },
        image: "morocco-harira",
      },
      {
        name: { tr: "Pastilla", en: "Pastilla" },
        desc: {
          tr: "İnce yufka içinde etli dolgu, üstünde pudra şekeri ve tarçın. Tatlı ile tuzlunun aynı tabakta durması şaşırtıyor.",
          en: "A meat filling in thin pastry, dusted with icing sugar and cinnamon. Sweet and savoury on one plate surprises people.",
        },
        image: "morocco-pastilla",
      },
      {
        name: { tr: "Nane çayı", en: "Mint tea" },
        desc: {
          tr: "Yeşil çay, taze nane ve bol şeker; yüksekten dökülerek köpürtülüyor. İkram reddedilmiyor.",
          en: "Green tea, fresh mint and plenty of sugar, poured from a height to foam. The offer is not refused.",
        },
        image: "morocco-mint-tea",
      },
      {
        name: { tr: "Msemen ve baghrir", en: "Msemen and baghrir" },
        desc: {
          tr: "Katmerli tava ekmeği ve gözenekli krep. İkisi de tereyağı ve balla, kahvaltıda.",
          en: "A layered pan bread and a crêpe full of holes. Both with butter and honey, at breakfast.",
        },
        image: "morocco-msemen",
      },
    ],
    doThere: [
      {
        name: { tr: "Marakeş'te medina", en: "The medina of Marrakesh" },
        desc: {
          tr: "Surlarla çevrili eski şehir ve akşamüstü canlanan büyük meydan. Sokaklar haritaya uymuyor; kaybolmak rotanın parçası.",
          en: "A walled old city and the great square that comes alive in the late afternoon. The lanes do not match the map; getting lost is part of it.",
        },
        image: "morocco-the-medina-of-marrakesh",
      },
      {
        name: { tr: "Fes'te tabakhaneler", en: "The tanneries of Fez" },
        desc: {
          tr: "Taş havuzlarda yüzyıllardır aynı yöntemle deri işleniyor. Bu uygulamadaki babuş imzasının çıktığı yer; koku keskin.",
          en: "Leather worked in stone vats by the same method for centuries. The source of this app's babouche signature, and the smell is sharp.",
        },
        image: "morocco-the-tanneries-of-fez",
      },
      {
        name: { tr: "Chefchaouen", en: "Chefchaouen" },
        desc: {
          tr: "Rif Dağları'nda, duvarları maviye boyanmış kasaba. Yokuş çok; sabah ışığı dar sokaklarda en iyisi.",
          en: "A town in the Rif mountains with its walls painted blue. It is steep, and the morning light in the lanes is the best of it.",
        },
        image: "morocco-chefchaouen",
      },
      {
        name: { tr: "Erg Chebbi kumulları", en: "The Erg Chebbi dunes" },
        desc: {
          tr: "Sahra'nın kenarında yüz elli metreye çıkan kum tepeleri. Gündüz sıcak, gece soğuk; katman şart.",
          en: "Sand hills reaching a hundred and fifty metres at the edge of the Sahara. Hot by day and cold at night, so layer up.",
        },
        image: "morocco-the-erg-chebbi-dunes",
      },
      {
        name: { tr: "Ait Ben Haddou", en: "Ait Ben Haddou" },
        desc: {
          tr: "Kerpiçten yapılmış, tepeye doğru tırmanan surlu yerleşim. Her yağmurdan sonra elden geçiriliyor.",
          en: "A fortified settlement of rammed earth climbing a hillside. It is repaired after every rain.",
        },
        image: "morocco-ait-ben-haddou",
      },
      {
        name: { tr: "Essaouira", en: "Essaouira" },
        desc: {
          tr: "Sürekli rüzgâr alan Atlantik limanı; surlar, balıkçı tekneleri ve sörf. Yazın iç kesimden kaçanların yeri.",
          en: "An Atlantic port in constant wind: ramparts, fishing boats and surf. Where people escape the interior in summer.",
        },
        image: "morocco-essaouira",
      },
      {
        name: { tr: "Todra Boğazı", en: "The Todra Gorge" },
        desc: {
          tr: "İki yüz metre yükselen kaya duvarlarının arasından geçen dar vadi. Dibinde su ve palmiye var.",
          en: "A narrow valley between rock walls two hundred metres high, with water and palms at the bottom.",
        },
        image: "morocco-the-todra-gorge",
      },
    ],
  },
  nigeria: {
    months: [I, O, O, A, A, A, A, A, A, O, I, I],
    bestMonth: 10,
    whenNote: {
      tr: "Kasım-Şubat kuru sezon ve gitmek için tek makul aralık. Aralık-Ocak'ta Sahra'dan gelen harmattan tozu havayı puslandırıyor ama sıcaklığı düşürüyor. Nisan-Ekim yağmur mevsimi; güneyde yollar zorlanıyor, kuzey daha kurak kalıyor. Aralık aynı zamanda diasporanın döndüğü ay: şehirler kalabalık ve hareketli.",
      en: "November to February is the dry season and the only sensible window. In December and January the harmattan dust off the Sahara hazes the air but brings the temperature down. April to October is the rains, when roads in the south struggle while the north stays drier. December is also the month the diaspora returns, so the cities are crowded and lively.",
    },
    etiquette: [
      {
        name: { tr: "Tören kıyafeti", en: "Dressing for an occasion" },
        desc: {
          tr: "Düğün ve kutlamada gösterişli giyinmek bekleniyor; sade kalmak ev sahibine saygısızlık gibi okunabiliyor. Davet edilen aynı kumaştan dikilmiş kıyafet de isteyebiliyor.",
          en: "At a wedding or a celebration, dressing up is expected and dressing down can read as a slight to the host. Guests are sometimes asked to have an outfit made from the same cloth.",
        },
      },
      {
        name: { tr: "Selamlaşmaya ayrılan zaman", en: "The time a greeting takes" },
        desc: {
          tr: "Konuya girmeden önce hâl hatır soruluyor; bunu atlayıp doğrudan isteğe geçmek kaba bulunuyor. Yaşça büyükle selamlaşma daha uzun sürüyor.",
          en: "You ask after someone before coming to the point, and going straight to the request reads as rude. With an older person the greeting takes longer still.",
        },
      },
      {
        name: { tr: "Hesap ve bahşiş", en: "The bill and the tip" },
        desc: {
          tr: "Otel ve büyük lokantada hesaba servis ve vergi eklenebiliyor, fişe bakmak gerekiyor. Eklenmemişse yüzde beş on. Pazarda pazarlık olağan. Kart her yerde geçmiyor, yanında nakit bulundurmak işi kolaylaştırıyor.",
          en: "Hotels and larger restaurants may add service and tax to the bill, so the receipt is worth reading. Where it is not added, five to ten per cent. Haggling is normal in a market. Cards are not taken everywhere and carrying cash makes things easier.",
        },
      },
      {
        icon: "people",
        name: { tr: "Yaşa saygı", en: "Deference to age" },
        desc: {
          tr: "Büyüklere adla değil, aunty ya da uncle gibi hitapla sesleniliyor. Yoruba geleneğinde selamlaşırken hafifçe eğilmek ya da diz kırmak yaygın.",
          en: "Older people are addressed as aunty or uncle rather than by name. In Yoruba custom a slight bow or bend of the knee goes with the greeting.",
        },
      },
      {
        icon: "photo",
        name: { tr: "Fotoğraf", en: "Photographs" },
        desc: {
          tr: "Havalimanı, köprü, askerî ve resmî binaların fotoğrafı yasak. İnsanı çekmeden önce de izin isteniyor.",
          en: "Photographing airports, bridges, military and government buildings is prohibited. You also ask before photographing a person.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Jollof pilavı", en: "Jollof rice" },
        desc: {
          tr: "Domates, biber ve soğan harcında pişen pilav. Hangi ülkenin daha iyi yaptığı Batı Afrika'nın en eski tartışması.",
          en: "Rice cooked in a base of tomato, pepper and onion. Which country makes it best is West Africa's oldest argument.",
        },
        image: "nigeria-jollof",
      },
      {
        name: { tr: "Egusi çorbası", en: "Egusi soup" },
        desc: {
          tr: "Öğütülmüş kabak çekirdeğiyle koyulaştırılan, yeşillikli güveç. Dövülmüş yam ile elle yeniyor.",
          en: "A stew thickened with ground melon seed and full of greens. Eaten by hand with pounded yam.",
        },
        image: "nigeria-egusi",
      },
      {
        name: { tr: "Suya", en: "Suya" },
        desc: {
          tr: "Yer fıstığı ve baharat karışımına bulanıp şişte kızartılan ince et. Akşam sokak tezgâhlarının yemeği.",
          en: "Thin meat rubbed in a peanut and spice mix and grilled on skewers. The food of the evening street stall.",
        },
        image: "nigeria-suya",
      },
      {
        name: { tr: "Moin moin", en: "Moin moin" },
        desc: {
          tr: "Börülcenin ezilip yaprağa sarılarak buharda pişirilmesi. Kahvaltıda da yan yemek olarak da çıkıyor.",
          en: "Beans blended, wrapped in leaves and steamed. It appears at breakfast and as a side alike.",
        },
        image: "nigeria-moin-moin",
      },
      {
        name: { tr: "Puff-puff", en: "Puff-puff" },
        desc: {
          tr: "Mayalı hamurun kızartılmış yuvarlakları; dışı kıtır, içi hafif tatlı. Her kutlamada tepsiyle duruyor.",
          en: "Fried rounds of yeasted dough, crisp outside and lightly sweet within. A tray of them sits at every celebration.",
        },
        image: "nigeria-puff-puff",
      },
      {
        name: { tr: "Pepper soup", en: "Pepper soup" },
        desc: {
          tr: "Berrak ama çok acı et ya da balık çorbası. Hasta olana da verilir, geceye de eşlik eder.",
          en: "A clear but fiercely hot broth of meat or fish. Given to the unwell and drunk late at night alike.",
        },
        image: "nigeria-pepper-soup",
      },
    ],
    doThere: [
      {
        name: { tr: "Lagos'ta sanat ve müzik sahnesi", en: "The art and music scene in Lagos" },
        desc: {
          tr: "Galeriler, kayıt stüdyoları ve tasarım atölyeleri adanın iki yakasına yayılmış. Trafik mesafeden önemli; saat seçimi şart.",
          en: "Galleries, recording rooms and design studios spread across both sides of the lagoon. Traffic matters more than distance, so pick your hour.",
        },
        image: "nigeria-the-art-and-music",
      },
      {
        name: { tr: "Osun-Osogbo kutsal korusu", en: "The Osun-Osogbo sacred grove" },
        desc: {
          tr: "Nehir boyunca uzanan orman ve içindeki heykeller; dünya mirası listesinde. İbadet alanı olduğu için sessizlik ve izin esas.",
          en: "Forest along the river with sculptures inside it, on the world heritage list. It is a place of worship, so quiet and permission come first.",
        },
        image: "nigeria-the-osun-osogbo-sacred",
      },
      {
        name: { tr: "Yankari milli parkı", en: "Yankari national park" },
        desc: {
          tr: "Ülkenin en büyük yaban hayatı rezervi; fil sürüleri ve sıcak su kaynağı. Kuru sezonda hayvanlar su başına iniyor.",
          en: "The country's largest wildlife reserve, with elephant herds and a warm spring. In the dry season the animals come down to the water.",
        },
        image: "nigeria-yankari-national-park",
      },
      {
        name: { tr: "Zuma Kayası", en: "Zuma Rock" },
        desc: {
          tr: "Abuja yakınında ovadan tek parça yükselen üç yüz metrelik monolit. Yol kenarından bakılıyor; tırmanış serbest değil.",
          en: "A three-hundred-metre monolith rising alone from the plain near Abuja. Seen from the roadside; climbing is not open.",
        },
        image: "nigeria-zuma-rock",
      },
      {
        name: { tr: "Abeokuta'da Olumo Kayası", en: "Olumo Rock in Abeokuta" },
        desc: {
          tr: "Savaş zamanı sığınak olarak kullanılmış kaya oluşumu. Basamaklarla tepesine çıkılıyor, şehir bütün olarak görünüyor.",
          en: "A rock formation once used as shelter in wartime. Steps lead to the top, where the whole town is visible.",
        },
        image: "nigeria-olumo-rock-in-abeokuta",
      },
      {
        name: { tr: "Idanre tepeleri", en: "The Idanre hills" },
        desc: {
          tr: "Altı yüzü aşkın basamakla çıkılan tepelerde terk edilmiş eski yerleşim. Sabah serininde çıkmak gerekiyor.",
          en: "An abandoned old settlement on hills reached by more than six hundred steps. Climb it in the cool of the morning.",
        },
        image: "nigeria-the-idanre-hills",
      },
      {
        name: { tr: "Aralık'ta Calabar karnavalı", en: "The Calabar carnival in December" },
        desc: {
          tr: "Bir ay süren sokak geçit töreni; kostüm atölyeleri yıl boyu çalışıyor. Bu uygulamadaki tekstil imzalarının sokaktaki hâli.",
          en: "A month-long street parade whose costume workshops run all year. The textile signatures of this app, out on the street.",
        },
        image: "nigeria-the-calabar-carnival-in",
      },
    ],
  },
  "south-africa": {
    months: [O, O, I, I, O, O, O, O, I, I, O, A],
    bestMonth: 9,
    whenNote: {
      tr: "Güney yarımküre, mevsimler ters. Ülke geniş ve iki ayrı takvim işliyor: Kap bölgesinin yazı Kasım-Mart, safari içinse kuru sezon Mayıs-Eylül daha iyi, çünkü bitki seyrelir ve hayvanlar su başında toplanır. Eylül-Ekim ikisini birden tutturan aralık; Batı Kap'ta kır çiçekleri de o zaman açıyor. Aralık yerli tatil sezonu: fiyat ve kalabalık zirvede.",
      en: "Southern hemisphere, so the seasons invert. The country is large and runs two calendars: summer in the Cape is November to March, while for safari the dry season from May to September is better, because the bush thins and animals gather at water. September-October catches both, and the Western Cape wildflowers open then. December is the local holiday season, with prices and crowds at their peak.",
    },
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Gündüz rahat, akşam serin: Cape Town'da yazın bile bir katman gerekiyor ve rüzgâr sert esiyor. Güneş yakıcı, şapka ve kol kapatan bir şey işe yarıyor. Şehirde gösterişli takı ve telefonun görünür taşınmaması tavsiye ediliyor.",
          en: "Warm by day and cool by evening: even in summer Cape Town asks for a layer, and the wind is strong. The sun burns, so a hat and covered arms help. In the city it is advised not to carry showy jewellery or a phone in plain sight.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Bir şey sormadan önce günaydın ya da merhaba deniyor; doğrudan soruya geçmek sert karşılanıyor. On bir resmî dil var, İngilizce her yerde iş görüyor.",
          en: "You say good morning or hello before asking anything; going straight to the question lands badly. There are eleven official languages, and English works everywhere.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Restoranda yüzde on ile on beş arası; benzincide ve park yerinde yardım edene bozukluk veriliyor. Bu işler çoğu yerde bahşişle dönüyor.",
          en: "Ten to fifteen per cent in a restaurant, and small change for whoever helps at a petrol station or a car park. In many places that work runs on tips.",
        },
      },
      {
        name: { tr: "Braai daveti", en: "A braai invitation" },
        desc: {
          tr: "Braai'ye çağrılmak ciddi bir davet; içecek ya da et getirmek âdet. Saat esnek ama gelmemek öyle değil.",
          en: "Being asked to a braai is a real invitation, and bringing drink or meat is the custom. The hour is flexible; not turning up is not.",
        },
      },
      {
        name: { tr: "Geçmişten söz ederken", en: "Talking about the past" },
        desc: {
          tr: "Apartheid dönemi ve ırk konuları günlük hayatın içinde ama hafif bir sohbet konusu değil. Soru sormak sorun değil, hüküm vermek öyle.",
          en: "Apartheid and questions of race are part of daily life but are not light conversation. Asking is fine; pronouncing judgement is not.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Braai", en: "Braai" },
        desc: {
          tr: "Odun ateşinde et pişirme; mangaldan farkı yakıtı ve süresi. Bir yemek değil, davetin kendisi.",
          en: "Meat cooked over wood, differing from a barbecue in fuel and in time. Not a dish but the invitation itself.",
        },
        image: "safrica-braai",
      },
      {
        name: { tr: "Bobotie", en: "Bobotie" },
        desc: {
          tr: "Baharatlı kıymanın üstüne yumurtalı karışım dökülüp fırınlanması; içinde kuru meyve var. Tatlı ile baharatlı bir arada.",
          en: "Spiced mince under a baked egg topping, with dried fruit inside. Sweet and spiced together.",
        },
        image: "safrica-bobotie",
      },
      {
        name: { tr: "Boerewors", en: "Boerewors" },
        desc: {
          tr: "Kişniş ve baharatla yapılan, spiral sarılan uzun sosis. Braai ateşinin değişmez parçası.",
          en: "A long sausage spiced with coriander and coiled in a spiral. A fixture of the braai fire.",
        },
        image: "safrica-boerewors",
      },
      {
        name: { tr: "Bunny chow", en: "Bunny chow" },
        desc: {
          tr: "Ekmeğin içi oyulup köriyle doldurulması. Durban'da Hint işçi topluluğundan çıkmış bir sokak yemeği.",
          en: "A loaf hollowed out and filled with curry. A street dish that came out of the Indian community in Durban.",
        },
        image: "safrica-bunny-chow",
      },
      {
        name: { tr: "Biltong", en: "Biltong" },
        desc: {
          tr: "Sirke ve kişnişle kürlenip havada kurutulan et. Jerky değil: pişirilmiyor, tütsülenmiyor.",
          en: "Meat cured with vinegar and coriander then air-dried. Not jerky: it is neither cooked nor smoked.",
        },
        image: "safrica-biltong",
      },
      {
        name: { tr: "Malva pudingi", en: "Malva pudding" },
        desc: {
          tr: "Kayısı reçelli sıcak kek, üstüne krema sosu dökülüyor. Braai sonrası tatlısı.",
          en: "A warm apricot-jam sponge with cream sauce poured over. The pudding after a braai.",
        },
        image: "safrica-malva",
      },
    ],
    doThere: [
      {
        name: { tr: "Cape Town'da Masa Dağı", en: "Table Mountain in Cape Town" },
        desc: {
          tr: "Şehrin arkasında düz tepeli dağ; yürüyerek ya da teleferikle çıkılıyor. Rüzgâr teleferiği sık kapatıyor, planı esnek tut.",
          en: "A flat-topped mountain behind the city, reached on foot or by cable car. Wind closes the cable car often, so keep the plan loose.",
        },
        image: "safrica-table-mountain-in-cape",
      },
      {
        name: { tr: "Ümit Burnu ve kıyı yolu", en: "The Cape of Good Hope and the coast road" },
        desc: {
          tr: "Yarımada boyunca kayalığa oyulmuş yol, penguen kolonisi ve burnun ucu. Bir günde tamamlanıyor.",
          en: "A road cut into the cliff along the peninsula, a penguin colony and the point itself. It fits into one day.",
        },
        image: "safrica-the-cape-of-good",
      },
      {
        name: { tr: "Kruger milli parkı", en: "Kruger national park" },
        desc: {
          tr: "Kendi aracınla girilebilen büyük park; yollar işaretli ve kamp alanları kapalı. Sabah ve akşamüstü hayvan en hareketli.",
          en: "A large park you can drive yourself, with marked roads and fenced camps. Animals are most active early and late.",
        },
        image: "safrica-kruger-national-park",
      },
      {
        name: { tr: "Garden Route", en: "The Garden Route" },
        desc: {
          tr: "Kıyı boyunca ormanlar, lagünler ve kumullar. Araba kiralamadan yapılması zor bir rota.",
          en: "Forest, lagoon and dune along the coast. A route that is hard to do without a car.",
        },
        image: "safrica-the-garden-route",
      },
      {
        name: { tr: "Drakensberg'de yürüyüş", en: "Walking in the Drakensberg" },
        desc: {
          tr: "Bazalt duvarlar, şelaleler ve kaya resimleri. Yaz öğleden sonraları ani fırtına geliyor; erken yürümek şart.",
          en: "Basalt walls, waterfalls and rock paintings. Summer afternoons bring sudden storms, so walk early.",
        },
        image: "safrica-walking-in-the-drakensberg",
      },
      {
        name: { tr: "Robben Adası", en: "Robben Island" },
        desc: {
          tr: "Cape Town açığında, hapishaneye dönüştürülmüş ada. Ulaşım feribotla ve hava şartına bağlı.",
          en: "An island off Cape Town turned into a prison. Reached by ferry and dependent on the weather.",
        },
        image: "safrica-robben-island",
      },
      {
        name: { tr: "Namaqualand'da kır çiçekleri", en: "The wildflowers of Namaqualand" },
        desc: {
          tr: "Ağustos-Eylül'de yarı çöl birkaç hafta boyunca baştan başa çiçek açıyor. Çiçekler güneş görünce açılıyor; öğleye doğru gitmeli.",
          en: "In August and September the semi-desert flowers end to end for a few weeks. The blooms open with the sun, so go towards midday.",
        },
        image: "safrica-the-wildflowers-of-namaqualand",
      },
    ],
  },
  mexico: {
    months: [I, I, I, O, A, A, A, A, A, O, I, O],
    bestMonth: 10,
    whenNote: {
      tr: "Kasım-Nisan kuru sezon. Ekim sonu ile Kasım başında Ölüler Günü var: mezarlıklar ve meydanlar gece boyu açık kalıyor, bu yüzden Kasım hem havası hem takvimi en iyi ay. Mayıs-Ekim yağmur mevsimi; Karayip kıyısında Ağustos-Ekim kasırga penceresi. İç kesim iki binin üstünde, yazın bile akşamlar serin; sadece kıyı sürekli sıcak.",
      en: "November to April is the dry season. The Day of the Dead falls at the end of October and start of November, with cemeteries and squares open through the night, which makes November the best month for both weather and calendar. May to October is the rains, and the Caribbean coast has a hurricane window from August to October. The interior sits above two thousand metres, so evenings stay cool even in summer; only the coast is hot throughout.",
    },
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Kiliseye omuz ve diz kapalı girilir; Guadalupe gibi hac yerlerinde bu daha sıkı. Plaj kıyafeti sahilde kalıyor. Yayla şehirlerinde gündüz sıcak, güneş battıktan sonra hızla soğuyor; ince bir katman gerekiyor.",
          en: "Shoulders and knees are covered in a church, and more strictly at a pilgrimage site such as Guadalupe. Beachwear stays at the beach. In the highland cities the day is warm and the temperature drops fast after sunset, so a light layer is needed.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Tanışırken ve ayrılırken herkesle tek tek selamlaşılıyor; gruba toptan el sallamak eksik kalıyor. Kadınlarla ve tanıdıklar arasında yanaktan tek öpücük olağan.",
          en: "You greet and take leave of each person individually; one wave at the group falls short. A single kiss on the cheek is ordinary with women and between people who know each other.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Restoranda yüzde on ile on beş arası; market poşetini taşıyana ve park görevlisine bozukluk veriliyor. Nakit bulundurmak gerekiyor.",
          en: "Ten to fifteen per cent in a restaurant, and small change for whoever bags your shopping or watches the car. You need to carry cash.",
        },
      },
      {
        icon: "festival",
        name: { tr: "Ölüler Günü", en: "Day of the Dead" },
        desc: {
          tr: "Bu bir yas değil anma günü, ama yine de özel bir gün. Mezarlıkta aileleri ve sunakları fotoğraflamadan önce izin isteniyor.",
          en: "It is a day of remembrance rather than mourning, but a private one all the same. In the cemetery you ask before photographing families or altars.",
        },
      },
      {
        icon: "clock",
        name: { tr: "Esnek zaman", en: "Elastic time" },
        desc: {
          tr: "Sosyal davette söylenen saat yaklaşık; yarım saat sonra gelmek normal. İş randevusunda aynı esneklik geçerli değil.",
          en: "For a social invitation the hour given is approximate, and arriving half an hour later is normal. The same flexibility does not apply to a business appointment.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Al pastor taco", en: "Taco al pastor" },
        desc: {
          tr: "Dikey şişte pişen baharatlı domuz, ananasla birlikte iniyor; küçük mısır tortillaya konuyor. Lübnan göçmenlerinin getirdiği döner tekniğinin yerelleşmiş hâli.",
          en: "Spiced pork from a vertical spit, shaved down with pineapple onto small corn tortillas. A local turn on the spit technique Lebanese migrants brought.",
        },
        image: "mexico-al-pastor",
      },
      {
        name: { tr: "Mole poblano", en: "Mole poblano" },
        desc: {
          tr: "Yirmiyi aşkın malzemeyle yapılan koyu sos; içinde biber, baharat ve çikolata var. Hazırlığı bir güne yayılıyor.",
          en: "A dark sauce of more than twenty ingredients, chilli and spice and chocolate among them. Making it takes the better part of a day.",
        },
        image: "mexico-mole",
      },
      {
        name: { tr: "Tamal", en: "Tamales" },
        desc: {
          tr: "Mısır hamurunun yaprağa sarılıp buharda pişirilmesi. Sabah erken tezgâhlarda; yaprak yenmiyor.",
          en: "Corn dough wrapped in a leaf and steamed. Sold from early morning stalls; the leaf is not eaten.",
        },
        image: "mexico-tamales",
      },
      {
        name: { tr: "Pozole", en: "Pozole" },
        desc: {
          tr: "İri mısır taneleriyle yapılan çorba; masada turp, marul ve limonla kişiselleştiriliyor. Kutlama yemeği.",
          en: "A soup of large hominy kernels, finished at the table with radish, lettuce and lime. A celebration dish.",
        },
        image: "mexico-pozole",
      },
      {
        name: { tr: "Chiles en nogada", en: "Chiles en nogada" },
        desc: {
          tr: "Doldurulmuş biberin üstüne ceviz sosu ve nar. Yalnızca Ağustos-Eylül'de, malzemesi aynı anda bulunduğunda yapılıyor.",
          en: "A stuffed chilli under walnut sauce and pomegranate. Made only in August and September, when the ingredients overlap.",
        },
        image: "mexico-chiles-nogada",
      },
      {
        name: { tr: "Cochinita pibil", en: "Cochinita pibil" },
        desc: {
          tr: "Annatto ve acı portakalla marine edilip muz yaprağında toprak altında pişen domuz. Yucatán'ın yemeği.",
          en: "Pork marinated in annatto and sour orange, cooked underground in banana leaf. The dish of Yucatán.",
        },
        image: "mexico-cochinita",
      },
    ],
    doThere: [
      {
        name: { tr: "Mexico City'de Antropoloji Müzesi", en: "The Anthropology Museum in Mexico City" },
        desc: {
          tr: "Kolomb öncesi kültürlerin ana koleksiyonu; Chapultepec parkının içinde. Yarım gün ayırmak gerekiyor.",
          en: "The main collection of pre-Columbian cultures, inside Chapultepec park. Allow half a day.",
        },
        image: "mexico-the-anthropology-museum-in",
      },
      {
        name: { tr: "Teotihuacán", en: "Teotihuacan" },
        desc: {
          tr: "Şehrin kuzeyinde, iki büyük piramit ve aralarındaki geniş yol. Gölge yok; sabah erken ve şapkayla.",
          en: "Two great pyramids and the broad avenue between them, north of the city. There is no shade, so go early and wear a hat.",
        },
        image: "mexico-teotihuacan",
      },
      {
        name: { tr: "Oaxaca'da zanaat köyleri", en: "The craft villages around Oaxaca" },
        desc: {
          tr: "Dokuma, çömlek ve ahşap oyma köy köy ayrılmış; her biri tek işi yapıyor. Bu uygulamadaki rebozo ve huipil imzalarının yeri.",
          en: "Weaving, pottery and woodcarving divided village by village, each doing one thing. The home of this app's rebozo and huipil signatures.",
        },
        image: "mexico-the-craft-villages-around",
      },
      {
        name: { tr: "Chichén Itzá ve cenoteler", en: "Chichen Itza and the cenotes" },
        desc: {
          tr: "Piramit ve çevresindeki doğal yer altı su kuyuları. Öğleden önce gidip sıcakta suya girmek mantıklı sıra.",
          en: "The pyramid and the natural sinkholes around it. Going before midday and swimming in the heat is the sensible order.",
        },
        image: "mexico-chichen-itza-and-the",
      },
      {
        name: { tr: "Guanajuato sokakları", en: "The streets of Guanajuato" },
        desc: {
          tr: "Vadiye kurulmuş, renkli ve dik bir şehir; trafiğin bir kısmı yeraltı tünellerinden geçiyor. Yürümek merdiven demek.",
          en: "A steep, coloured city in a ravine, with part of the traffic running through tunnels underneath. Walking means stairs.",
        },
        image: "mexico-the-streets-of-guanajuato",
      },
      {
        name: { tr: "Bakır Kanyon treni", en: "The Copper Canyon train" },
        desc: {
          tr: "Sierra Madre'yi aşan hat; köprüler ve tüneller boyunca bir gün sürüyor. Kanyon sistemi Büyük Kanyon'dan geniş.",
          en: "A line crossing the Sierra Madre, a full day of bridges and tunnels. The canyon system is wider than the Grand Canyon.",
        },
        image: "mexico-the-copper-canyon-train",
      },
      {
        name: { tr: "Kral kelebek ormanları", en: "The monarch butterfly forests" },
        desc: {
          tr: "Kasım-Mart arasında milyonlarca kelebek köknar ormanına yerleşiyor; dallar ağırlıktan eğiliyor. Sessiz durmak gerekiyor.",
          en: "From November to March millions of butterflies settle in the fir forest, bending the branches with their weight. You keep quiet there.",
        },
        image: "mexico-the-monarch-butterfly-forests",
      },
    ],
  },
  "south-korea": {
    months: [A, A, O, I, I, O, A, A, O, I, I, A],
    bestMonth: 9,
    whenNote: {
      tr: "Nisan-Mayıs ve Ekim-Kasım. Nisanda kiraz çiçeği güneyden kuzeye bir hafta arayla ilerliyor; Ekim'de gökyüzü yılın en berrak hâline geliyor ve dağlar renk değiştiriyor. Haziran sonu-Temmuz muson, Ağustos hem nemli hem 33 derece. Kış kuru ama sert; kuzeyde eksi ona iniyor.",
      en: "April-May and October-November. In April the cherry blossom moves north a week at a time; in October the sky is at its clearest of the year and the mountains turn. Late June and July are the monsoon, and August is humid at 33°C. Winter is dry but hard, dropping to minus ten in the north.",
    },
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Giyim derli toplu; üstte kapalı kalmak, altta kısa olmak sorun değil, tersi dikkat çekiyor: derin dekolte ve açık omuz seyrek. Tapınakta omuz ve diz kapanıyor. Eve, hanok konağa ve yer sofralı lokantaya ayakkabıyla girilmediği için çıkarması kolay ayakkabı ve delik olmayan çorap işi kolaylaştırıyor.",
          en: "Dress is neat; covered on top and short below is unremarkable, the reverse less so: a deep neckline or a bare shoulder is rare. Shoulders and knees are covered at a temple. Shoes come off at homes, hanok houses and floor-seated restaurants, so shoes that slip off and socks without holes make life easier.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Hafif bir eğilme temel selam; el sıkışılacaksa sol el sağ bileği ya da dirseği destekliyor. Para, kart, hediye ve içecek iki elle veriliyor ve alınıyor. Yaş hitabı belirlediği için tanışmada yaşın sorulması merak değil, nasıl konuşulacağını bulma yolu.",
          en: "A slight bow is the basic greeting, and if hands are shaken the left hand supports the right wrist or elbow. Money, cards, gifts and drinks are given and taken with two hands. Age decides how people address one another, so being asked your age on meeting is not nosiness but a way of working out how to speak to you.",
        },
      },
      {
        name: { tr: "Hesap ve bahşiş", en: "The bill and the tip" },
        desc: {
          tr: "Bahşiş âdetten değil ve bırakılan para peşinden getirilebiliyor. Hesap masada değil çıkışta kasada ödeniyor. Grupta hesap bölünmek yerine genelde bir kişi tarafından ödeniyor, sıradaki buluşmada başkası ödüyor.",
          en: "Tipping is not the custom and money left behind may be brought after you. The bill is paid at the counter on the way out, not at the table. In a group one person usually pays the whole bill rather than splitting it, and someone else pays next time.",
        },
      },
      {
        name: { tr: "Ayakkabı", en: "Shoes" },
        desc: {
          tr: "Eve, geleneksel hanok konağa ve zeminde oturulan lokantalara ayakkabıyla girilmiyor. Girişte yükselti varsa sınır orası.",
          en: "Shoes come off at a home, a traditional hanok and restaurants where you sit on the floor. Where the floor steps up, that is the line.",
        },
      },
      {
        name: { tr: "İçki âdeti", en: "Pouring and drinking" },
        desc: {
          tr: "Kendi bardağını kendin doldurmazsın, karşındakininkini doldurursun. Büyüğünün yanında içerken baş hafifçe yana çevriliyor.",
          en: "You do not fill your own glass but the other person's. Drinking beside someone older, you turn your head slightly away.",
        },
      },
    ],
    food: [
      {
        name: { tr: "Kimchi", en: "Kimchi" },
        desc: {
          tr: "Tuzlanıp baharatlanarak fermente edilen sebze; yüzlerce çeşidi var. Her öğünde masada, yemek sayılmıyor.",
          en: "Vegetables salted, spiced and fermented, in hundreds of versions. On the table at every meal, and not counted as a dish.",
        },
        image: "korea-kimchi",
      },
      {
        name: { tr: "Bibimbap", en: "Bibimbap" },
        desc: {
          tr: "Pilavın üstüne ayrı ayrı dizilen sebzeler, et ve yumurta; acı biber ezmesiyle karıştırılıyor. Taş kapta dibi tutuyor.",
          en: "Vegetables, meat and egg arranged separately over rice and mixed in with chilli paste. In a stone bowl the base crisps.",
        },
        image: "korea-bibimbap",
      },
      {
        name: { tr: "Bulgogi ve galbi", en: "Bulgogi and galbi" },
        desc: {
          tr: "Masadaki ızgarada pişirilen marine et. Marul yaprağına sarıp sarımsak ve ezmeyle yemek âdet.",
          en: "Marinated meat cooked on a grill set into the table. The custom is to wrap it in lettuce with garlic and paste.",
        },
        image: "korea-bulgogi",
      },
      {
        name: { tr: "Tteokbokki", en: "Tteokbokki" },
        desc: {
          tr: "Silindir pirinç keklerinin acı-tatlı sosta pişmesi. Sokak tezgâhının en yaygın tabağı.",
          en: "Cylinders of rice cake simmered in a sweet-hot sauce. The commonest plate at a street stall.",
        },
        image: "korea-tteokbokki",
      },
      {
        name: { tr: "Samgyetang", en: "Samgyetang" },
        desc: {
          tr: "Ginseng ve pirinçle doldurulmuş bütün piliç çorbası. Yazın en sıcak günlerinde içiliyor; mantık sıcağı sıcakla karşılamak.",
          en: "A whole young chicken stuffed with ginseng and rice in broth. Eaten on the hottest days of summer, on the logic of meeting heat with heat.",
        },
        image: "korea-samgyetang",
      },
      {
        name: { tr: "Banchan", en: "Banchan" },
        desc: {
          tr: "Ana yemekle birlikte gelen küçük yan tabaklar; ücretsiz ve çoğu zaman tazeleniyor. Sayısı sofranın ciddiyetini gösteriyor.",
          en: "The small side dishes that come with the main, free and often refilled. How many there are shows how serious the table is.",
        },
        image: "korea-banchan",
      },
    ],
    doThere: [
      {
        name: { tr: "Seul'de Bukchon ve saraylar", en: "Bukchon and the palaces in Seoul" },
        desc: {
          tr: "Geleneksel hanok evlerinin sıralandığı yokuş mahalle ve yanındaki saray alanı. Hanbok giyenler saraya ücretsiz giriyor.",
          en: "A sloping quarter of traditional hanok houses beside the palace grounds. Anyone in hanbok enters the palace free.",
        },
        image: "korea-bukchon-and-the-palaces",
      },
      {
        name: { tr: "Gyeongju", en: "Gyeongju" },
        desc: {
          tr: "Eski başkent; höyük mezarlar, göl ve tapınaklar şehrin içine dağılmış. Duvarsız bir açık hava müzesi gibi.",
          en: "The old capital, with burial mounds, a lake and temples scattered through the town. Like an open-air museum without walls.",
        },
        image: "korea-gyeongju",
      },
      {
        name: { tr: "Jeju Adası ve Hallasan", en: "Jeju Island and Hallasan" },
        desc: {
          tr: "Volkanik ada; kıyı yürüyüş hatları ve ortadaki sönmüş krater. Deniz kadınlarının dalış geleneği hâlâ sürüyor.",
          en: "A volcanic island with coastal walking routes and an extinct crater at its centre. The tradition of the diving women continues.",
        },
        image: "korea-jeju-island-and-hallasan",
      },
      {
        name: { tr: "Busan'da Gamcheon ve sahil", en: "Gamcheon and the shore in Busan" },
        desc: {
          tr: "Yamaca basamak basamak kurulmuş renkli mahalle ve aşağıda balık hali. Şehir dağla deniz arasına sıkışmış.",
          en: "A coloured quarter stepped up the hillside with the fish market below. The city is wedged between mountain and sea.",
        },
        image: "korea-gamcheon-and-the-shore",
      },
      {
        name: { tr: "Seoraksan milli parkı", en: "Seoraksan national park" },
        desc: {
          tr: "Granit zirveler ve tapınaklar; Ekim'de yapraklar kuzeyden güneye renk değiştiriyor. Hafta sonu patikalar kalabalık.",
          en: "Granite peaks and temples, with the leaves turning from north to south in October. The paths are crowded at weekends.",
        },
        image: "korea-seoraksan-national-park",
      },
      {
        name: { tr: "Andong'da geleneksel köy", en: "The traditional village at Andong" },
        desc: {
          tr: "Hâlâ içinde yaşanan tarihî köy; ahşap evler ve nehir kıyısındaki yamaç. Maske dansı geleneği buradan.",
          en: "A historic village still lived in, of wooden houses on a bend of the river. The mask dance tradition comes from here.",
        },
        image: "korea-the-traditional-village-at",
      },
      {
        name: { tr: "Sınır bölgesi turu", en: "A tour of the border zone" },
        desc: {
          tr: "Seul'den yarım günde gidilen askersizleştirilmiş şerit. Kimlik zorunlu, rota ve fotoğraf kuralları katı.",
          en: "The demilitarised strip, half a day from Seoul. Identification is required and the rules on route and photography are strict.",
        },
        image: "korea-a-tour-of-the",
      },
    ],
  },
  // --- Şehri olan dokuz ülke: yalnızca ay şeridi -----------------------
  // Yemek ve duraklar burada tekrarlanmıyor; onlar şehir programında.
  turkiye: {
    months: [A, A, O, I, I, O, A, A, I, I, O, A],
    bestMonth: 4,
    whenNote: {
      tr: "Nisan-Mayıs ve Eylül-Ekim en dengeli dönem. Temmuz-Ağustos'ta kıyı hem 35 dereceyi hem kalabalığı birlikte getiriyor; İç Anadolu aynı günlerde kuru sıcak. Doğu'da kış sert geçiyor, Kapadokya karla bambaşka görünüyor. İstanbul her ay gezilebilir ama Kasım-Mart arası yağmurlu ve rüzgârlı.",
      en: "April-May and September-October are the steadiest. In July and August the coast brings 35°C and the crowds together, while central Anatolia is dry-hot on the same days. Winter is hard in the east, and Cappadocia looks like another place under snow. Istanbul works in any month, though November to March is wet and windy.",
    },
    food: [
      {
        name: { tr: "Mantı", en: "Mantı" },
        desc: {
          tr: "Avuç içine sığacak kadar küçük kıymalı hamurlar haşlanır, üstüne sarımsaklı yoğurt ve kızdırılmış tereyağı dökülür. Hamurun inceliği ev hanımının marifeti sayılır.",
          en: "Dough parcels small enough to sit in a palm, filled with minced meat, boiled and covered with garlic yoghurt and browned butter. How thin the dough is counts as the cook's signature.",
        },
        image: "turkiye-manti",
      },
      {
        name: { tr: "Lahmacun", en: "Lahmacun" },
        desc: {
          tr: "Kâğıt inceliğinde hamura kıyma, biber ve maydanoz sürülüp taş fırında dakikalar içinde pişirilir. Limon sıkılıp roka konur ve dürülerek yenir.",
          en: "Minced meat, pepper and parsley spread over paper-thin dough and baked in a stone oven in minutes. Lemon is squeezed over it, rocket is laid on, and it is rolled up to eat.",
        },
        image: "turkiye-lahmacun",
      },
      {
        name: { tr: "Menemen", en: "Menemen" },
        desc: {
          tr: "Sivri biber ve domates yağda ezilene kadar pişirilir, üstüne yumurta kırılır. Katı mı akışkan mı olacağı sofranın en eski tartışmasıdır.",
          en: "Long green peppers and tomatoes cooked down in oil until they collapse, with eggs broken in on top. Whether it should be set or runny is the oldest argument at the table.",
        },
        image: "turkiye-menemen",
      },
      {
        name: { tr: "Zeytinyağlılar", en: "The olive-oil dishes" },
        desc: {
          tr: "Enginar, taze fasulye, yaprak sarma ve imam bayıldı gibi sebze yemekleri zeytinyağıyla pişirilip soğuk yenir. Ege mutfağının omurgası budur ve çoğu etsizdir.",
          en: "Artichoke, green beans, stuffed vine leaves and stuffed aubergine, cooked in olive oil and eaten cold. This is the backbone of Aegean cooking and most of it has no meat in it.",
        },
        image: "turkiye-zeytinyagli",
      },
      {
        name: { tr: "Pide", en: "Pide" },
        desc: {
          tr: "Kayık biçiminde açılan hamurun içine kıyma, kaşar ya da pastırma konup fırınlanır. Dilimlenip elle alınır, çatal beklenmez.",
          en: "Dough opened into a boat shape and baked with minced meat, cheese or cured beef inside. It is cut into strips and picked up by hand; no one waits for a fork.",
        },
        image: "turkiye-pide",
      },
      {
        name: { tr: "Künefe", en: "Künefe" },
        desc: {
          tr: "Tel tel kadayıfın arasına tuzsuz peynir konup bakır tepside iki yüzü de kızartılır, sıcakken şerbetlenir. Peynirin uzaması tazeliğin işareti sayılır.",
          en: "Shredded pastry packed around unsalted cheese, fried on both sides in a copper tray and soaked in syrup while hot. Cheese that pulls into threads is read as the sign it was made fresh.",
        },
        image: "turkiye-kunefe",
      },
    ],
    doThere: [
      {
        name: { tr: "Sultanahmet'te erken saat", en: "Sultanahmet at an early hour" },
        desc: {
          tr: "Ayasofya, Topkapı ve Yerebatan birkaç yüz metreye sığıyor. Kapılar açılırken gitmek hem sırayı hem öğle kalabalığını atlatır; Topkapı'nın harem bölümü ayrı bilet ister.",
          en: "Hagia Sophia, Topkapı and the Basilica Cistern sit within a few hundred metres of one another. Arriving as the doors open skips both the queue and the midday crowd; the harem at Topkapı needs its own ticket.",
        },
        image: "turkiye-sultanahmet",
      },
      {
        name: { tr: "Kapalıçarşı ve Mısır Çarşısı", en: "The Grand Bazaar and the Spice Bazaar" },
        desc: {
          tr: "Altı yüz yıllık kapalı sokak ağı; halı, bakır ve kumaş hâlâ kendi hanlarında toplanıyor. Pazarlık âdetten sayılıyor, ilk fiyat nadiren son fiyat oluyor.",
          en: "A six-hundred-year-old network of covered streets, where carpet, copper and cloth still gather in their own courtyards. Haggling is expected, and the first price is rarely the last.",
        },
        image: "turkiye-kapalicarsi",
      },
      {
        name: { tr: "Boğaz'da vapur", en: "A ferry on the Bosphorus" },
        desc: {
          tr: "Şehir hattı vapurları turistik tekne değil, toplu taşıma: aynı kart geçiyor ve fiyatı birkaç katı ucuz. Üst güvertede oturmak yalıları ve iki kıtayı tek seferde gösteriyor.",
          en: "The city-line ferries are public transport rather than tour boats: the same travel card works and the fare is a fraction. Sitting on the top deck shows you the waterfront mansions and both continents in one crossing.",
        },
        image: "turkiye-bogaz",
      },
      {
        name: { tr: "Kapadokya vadileri", en: "The valleys of Cappadocia" },
        desc: {
          tr: "Güvercinlik, Kızılçukur ve Ihlara yürüyerek geçilebiliyor; kayaya oyulmuş kiliseler ve yeraltı şehirleri yol üstünde. Balon uçuşları rüzgâra bağlı, iptal ihtimali her zaman var.",
          en: "Pigeon, Red and Ihlara valleys can all be walked, with rock-cut churches and underground cities along the way. Balloon flights depend on the wind, and a cancellation is always possible.",
        },
        image: "turkiye-kapadokya",
      },
      {
        name: { tr: "Efes ve Bergama", en: "Ephesus and Pergamon" },
        desc: {
          tr: "Mermer caddesi, kütüphane cephesi ve yirmi beş bin kişilik tiyatro ayakta. Gölge yok denecek kadar az; şapka ve su yanında olmalı, sabah ya da ikindi daha kolay.",
          en: "The marble street, the library façade and a theatre for twenty-five thousand are still standing. There is almost no shade; take a hat and water, and go early or late in the day.",
        },
        image: "turkiye-efes",
      },
      {
        name: { tr: "Pamukkale ve Hierapolis", en: "Pamukkale and Hierapolis" },
        desc: {
          tr: "Kalker teraslar yukarı doğru çıplak ayakla yürünerek geçiliyor, ayakkabı yasak. Tepede antik kent ve kaynak havuzu var; öğleden sonra ışık travertenleri turuncuya çeviriyor.",
          en: "The limestone terraces are walked barefoot on the way up; shoes are not allowed. At the top are the ancient city and a spring-fed pool, and the afternoon light turns the terraces orange.",
        },
        image: "turkiye-pamukkale",
      },
      {
        name: { tr: "Likya kıyısı", en: "The Lycian coast" },
        desc: {
          tr: "Fethiye'den Antalya'ya uzanan kıyıda antik liman kentleri, kaya mezarları ve koylar sıralanıyor. Likya Yolu işaretli bir patika; tamamı haftalar sürse de günlük parçaları yürünebiliyor.",
          en: "Between Fethiye and Antalya the coast lines up ancient harbour towns, rock tombs and coves. The Lycian Way is a waymarked path; the whole thing takes weeks, but single days of it can be walked.",
        },
        image: "turkiye-likya",
      },
    ],
    etiquette: [
      {
        name: { tr: "Camide kıyafet", en: "Dress at a mosque" },
        desc: {
          tr: "Ayakkabı girişte çıkarılır, omuz ve diz kapalı olur, kadınlar başını örter. Örtü ve etek girişte ücretsiz veriliyor; getirmek gerekmiyor.",
          en: "Shoes come off at the door, shoulders and knees stay covered and women cover their hair. A scarf and a wrap skirt are handed out free at the entrance, so you need not bring one.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Tanışırken el sıkışılır; tanıdıkla iki yanaktan öpüşülür. Yaşça büyüğün eli öpülüp alna götürülüyor, özellikle bayramda. Karşı cinsten biriyle tokalaşmak her çevrede âdet değil, el uzatılmasını beklemek güvenli.",
          en: "A handshake on being introduced, two cheek kisses with someone you know. An elder's hand is kissed and touched to the forehead, especially at a religious holiday. Shaking hands across genders is not the custom in every circle, so waiting for the hand to be offered is safe.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Lokantada hesabın yüzde onu nakit bırakılır, kartla eklenmez. Taksi ve kahvede yuvarlamak yeter.",
          en: "In a restaurant, ten per cent in cash, left on the table rather than added to the card. Rounding up is enough for a taxi or a coffee.",
        },
      },
      {
        icon: "coffee",
        name: { tr: "Çay ikramı", en: "The offer of tea" },
        desc: {
          tr: "Dükkânda ya da evde gelen çay satış değil ağırlamadır. Kabul etmek nazik sayılır; içmek istemiyorsan teşekkür edip bırakmak da sorun değil.",
          en: "Tea in a shop or a home is hospitality, not a sale. Accepting is the polite move, and leaving the glass untouched after thanking them is fine too.",
        },
      },
      {
        icon: "shoes",
        name: { tr: "Evde ayakkabı", en: "Shoes indoors" },
        desc: {
          tr: "Eve ayakkabıyla girilmez; kapıda terlik hazır bekler. Bu kural ev sahibinin söylemesini beklemeden uygulanır.",
          en: "Shoes are not worn inside a home; slippers wait at the door. You do this without being asked.",
        },
      },
    ],
  },
  france: {
    months: [A, A, O, O, I, I, O, A, I, O, A, O],
    bestMonth: 8,
    whenNote: {
      tr: "Mayıs-Haziran ve Eylül. Ağustos'ta Parisliler şehri boşaltıyor: küçük esnafın çoğu kapalı, kıyı ise tam tersi dolu. Eylül'de bağ bozumu başlıyor, hava hâlâ ılık ve müze sıraları kısalıyor. Aralık'ta doğuda Noel pazarları kuruluyor; kış bunun dışında gri ve kısa günlü.",
      en: "May-June and September. In August Parisians empty the city: most small shops are shut while the coast is the opposite, packed. September brings the grape harvest, the air is still mild and the museum queues shorten. In December the Christmas markets appear in the east; otherwise winter is grey and short on daylight.",
    },
    food: [
      {
        name: { tr: "Kruvasan ve viennoiserie", en: "Croissant and viennoiserie" },
        desc: {
          tr: "Hamurun arasına kat kat tereyağı katlanıp dinlendirilir; iyi yapılanı dışı çıtır, içi bal peteği gibi delikli olur. Sabah ayakta, kahveyle alınır.",
          en: "Butter folded into dough layer by layer and left to rest; a good one is crisp outside and honeycombed inside. It is taken standing up in the morning, with coffee.",
        },
        image: "france-croissant",
      },
      {
        name: { tr: "Galette", en: "Galette" },
        desc: {
          tr: "Bretanya'nın karabuğday krebi: tuzlu, gri renkli ve ince. İçine yumurta, jambon ve peynir konup dört kenarı katlanır, tatlı krepin aksine öğün yerine geçer.",
          en: "Brittany's buckwheat crêpe: savoury, grey and thin. Egg, ham and cheese go in and the four edges are folded over; unlike the sweet crêpe it stands in for a meal.",
        },
        image: "france-galette",
      },
      {
        name: { tr: "Bœuf bourguignon", en: "Bœuf bourguignon" },
        desc: {
          tr: "Sığır eti kırmızı şarapta, soğan ve mantarla saatlerce ağır ateşte pişirilir. Burgonya'nın köy yemeğiyken restoran menülerine taşındı.",
          en: "Beef braised for hours in red wine with onions and mushrooms over a low flame. It began as Burgundy village cooking and moved onto restaurant menus.",
        },
        image: "france-boeuf",
      },
      {
        name: { tr: "Bouillabaisse", en: "Bouillabaisse" },
        desc: {
          tr: "Marsilya'nın balıkçı çorbası: satılmayan kaya balıkları, safran ve rezeneyle kaynatılır. Suyu önce ekmekle, balığı sonra ayrı tabakta gelir.",
          en: "Marseille's fishermen's soup: the rock fish that did not sell, simmered with saffron and fennel. The broth comes first with bread, the fish after it on its own plate.",
        },
        image: "france-bouillabaisse",
      },
      {
        name: { tr: "Eritilmiş peynir sofraları", en: "The melted-cheese table" },
        desc: {
          tr: "Alplerde kış yemeği: tekerlek peynir ateşte eritilip patates ve turşunun üstüne kazınır ya da tencerede eritilip ekmek batırılır. Masada birlikte pişirilir, servis beklenmez.",
          en: "Winter food in the Alps: a wheel of cheese melted at the fire and scraped over potatoes and pickles, or melted in a pot for bread to be dipped in. It is cooked at the table together; nobody waits to be served.",
        },
        image: "france-fromage-fondu",
      },
      {
        name: { tr: "Tarte Tatin", en: "Tarte Tatin" },
        desc: {
          tr: "Elmalar tereyağı ve şekerde karamelize edilip üstüne hamur örtülür, fırından çıkınca tepsi ters çevrilir. Adı, kazayla ters pişirdiği söylenen iki kız kardeşten gelir.",
          en: "Apples caramelised in butter and sugar, covered with pastry and turned out upside down after baking. It is named after two sisters said to have baked it the wrong way round by accident.",
        },
        image: "france-tarte-tatin",
      },
    ],
    doThere: [
      {
        name: { tr: "Louvre ve Orsay", en: "The Louvre and the Orsay" },
        desc: {
          tr: "İkisini aynı güne sıkıştırmak yorucu olur; Louvre bir kanadı, Orsay bir katı seçerek gezilir. Eski bir tren garı olan Orsay'de ondokuzuncu yüzyıl resmi tek çatı altında.",
          en: "Cramming both into one day is punishing; the Louvre is best done one wing at a time and the Orsay one floor at a time. The Orsay, a former railway station, holds the nineteenth century under one roof.",
        },
        image: "france-louvre",
      },
      {
        name: { tr: "Marais ve Seine kıyısı", en: "The Marais and the riverbank" },
        desc: {
          tr: "Marais'nin dar sokakları savaş öncesi dokuyu koruyor; Place des Vosges ve avlulu konaklar buradan geçiyor. Nehir kıyısının bir bölümü araca kapalı, yürüyerek Île de la Cité'ye bağlanıyor.",
          en: "The narrow streets of the Marais keep their pre-war grain, and Place des Vosges and the courtyard mansions sit along them. Part of the riverbank is closed to traffic and walks straight across to the Île de la Cité.",
        },
        image: "france-marais",
      },
      {
        name: { tr: "Versailles", en: "Versailles" },
        desc: {
          tr: "Saraydan çok bahçesi büyük: kanal, Trianon'lar ve kraliçenin köyü yürümekle bitmiyor, bisiklet kiralanabiliyor. Sarayın kendisi öğleye doğru çok kalabalıklaşıyor.",
          en: "The garden is the larger half: the canal, the Trianons and the queen's hamlet are too far to cover on foot, and bicycles can be hired. The palace itself grows very crowded towards midday.",
        },
        image: "france-versailles",
      },
      {
        name: { tr: "Loire şatoları", en: "The châteaux of the Loire" },
        desc: {
          tr: "Nehir boyunca onlarca Rönesans şatosu var; Chambord, Chenonceau ve Villandry en bilinenleri. Aralarında bisiklet yolu döşenmiş, iki şato bir güne rahat sığıyor.",
          en: "Dozens of Renaissance châteaux line the river, Chambord, Chenonceau and Villandry among the best known. A cycle route runs between them, and two castles fit comfortably into a day.",
        },
        image: "france-loire",
      },
      {
        name: { tr: "Provence köyleri", en: "The villages of Provence" },
        desc: {
          tr: "Luberon'daki taş köyler tepelere kurulu; aralarında araba gerekiyor, otobüs seyrek. Lavanta Haziran sonundan Temmuz ortasına kadar açıyor, Ağustos'ta çoğu biçilmiş oluyor.",
          en: "The stone villages of the Luberon sit on hilltops; a car is needed between them and buses are rare. Lavender flowers from late June to mid-July, and by August most of it has been cut.",
        },
        image: "france-provence",
      },
      {
        name: { tr: "Mont-Saint-Michel", en: "Mont-Saint-Michel" },
        desc: {
          tr: "Gelgit adasındaki manastır Avrupa'nın en büyük gelgit farklarından birine bakıyor. Su çekilince kum düzlüğü yürünebiliyor ama yalnız girmek tehlikeli; akşam kalabalık dağılınca ada boşalıyor.",
          en: "The abbey on its tidal island looks out over one of the largest tidal ranges in Europe. When the water pulls back the sand flats can be walked, though not alone — it is dangerous; in the evening the crowd thins and the island empties.",
        },
        image: "france-mont-saint-michel",
      },
      {
        name: { tr: "Pazar yerleri", en: "The market days" },
        desc: {
          tr: "Her kasabanın haftada bir ya da iki pazar günü var ve sabah erken kuruluyor, öğleye doğru toplanıyor. Peynir, zeytin ve mevsim sebzesi burada; kasabanın ritmini görmenin en kolay yolu bu.",
          en: "Every town has a market day once or twice a week, set up early and packed away by midday. Cheese, olives and whatever is in season are here, and it is the easiest way to see a town's rhythm.",
        },
        image: "france-marches",
      },
    ],
    etiquette: [
      {
        name: { tr: "Kilisede kıyafet", en: "Dress in a church" },
        desc: {
          tr: "İbadete açık kiliselerde omuz ve diz kapalı olur, şapka çıkarılır. Turistik olanlarda da ayin saatinde sessizlik bekleniyor.",
          en: "In churches still used for worship, shoulders and knees stay covered and hats come off. Even in the touristed ones, silence is expected during a service.",
        },
      },
      {
        name: { tr: "Önce selam", en: "Greet before you speak" },
        desc: {
          tr: "Dükkâna, fırına ya da asansöre girince önce bonjour denir, sonra konuşulur. Bunu atlamak sorunun kendisinden daha kaba bulunuyor.",
          en: "In a shop, a bakery or a lift you say bonjour first and ask afterwards. Skipping it reads as ruder than whatever you were going to ask.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Servis yasa gereği hesaba dahil; ayrıca bırakmak zorunlu değil. Memnun kaldıysan birkaç euro yuvarlanıyor.",
          en: "Service is included by law, so nothing extra is required. If you were pleased, a couple of euros is the usual gesture.",
        },
      },
      {
        icon: "table",
        name: { tr: "Sofra düzeni", en: "At the table" },
        desc: {
          tr: "Eller masanın üstünde durur, kucakta değil. Ekmek tabağa değil masaya konur ve yemekle birlikte yenir.",
          en: "Hands stay on the table rather than in your lap. Bread goes on the table rather than on a plate, and is eaten with the meal.",
        },
      },
      {
        icon: "shop",
        name: { tr: "Dükkânın düzeni", en: "How a shop works" },
        desc: {
          tr: "Pazarda ve manavda ürüne elle dokunulmuyor, satıcıdan isteniyor. Küçük dükkânda vitrindeki her şeyin bir sırası var ve sıra atlanmıyor. Çıkarken au revoir demek girerken bonjour demek kadar bekleniyor.",
          en: "At a market or a greengrocer you do not handle the produce yourself; you ask for it. In a small shop everything in the window has its turn and the queue is not jumped. Saying au revoir on the way out is expected as much as bonjour on the way in.",
        },
      },
    ],
  },
  japan: {
    months: [O, O, I, I, I, A, A, A, O, I, I, O],
    bestMonth: 10,
    whenNote: {
      tr: "Mart sonu-Nisan kiraz çiçeği, Kasım kırmızı akçaağaç. İkisi de en güzel ve en kalabalık dönem; Kasım biraz daha sakin ve gökyüzü daha berrak oluyor. Haziran tsuyu yağmur mevsimi, Ağustos nemli ve 35 derece, Eylül tayfun ihtimali taşıyor. Nisan sonu ile Mayıs başındaki Altın Hafta'da ülke içi ulaşım ve konaklama doluyor.",
      en: "Late March and April for cherry blossom, November for red maple. Both are the finest and the busiest; November is a little quieter and the sky is clearer. June is the tsuyu rains, August is humid at 35°C and September carries a typhoon risk. Over Golden Week at the end of April and start of May, domestic transport and rooms fill up.",
    },
    food: [
      {
        name: { tr: "Suşi", en: "Sushi" },
        desc: {
          tr: "Sirkelenmiş pirincin üstüne çiğ balık konur; ustanın işi balıktan çok pirincin sıcaklığı ve sıkılığıdır. Tezgâhta tek lokma, elle de alınabilir.",
          en: "Raw fish laid over vinegared rice; the craft is less in the fish than in the warmth and press of the rice. At the counter it is one mouthful, and taking it by hand is fine.",
        },
        image: "japan-sushi",
      },
      {
        name: { tr: "Ramen", en: "Ramen" },
        desc: {
          tr: "Saatlerce kaynatılan et ya da balık suyunda erişte; her bölgenin kendi suyu ve tuzu var. Hızlı yenir, sesli içilmesi kusur sayılmaz.",
          en: "Noodles in a broth simmered for hours from meat or fish; every region has its own stock and its own salt. It is eaten fast, and slurping is not a fault.",
        },
        image: "japan-ramen",
      },
      {
        name: { tr: "Okonomiyaki", en: "Okonomiyaki" },
        desc: {
          tr: "Lahana ve hamur karışımı sacda pişirilen kalın gözleme. Adı \"ne istersen\" demek; içine konacak malzemeyi yiyen seçer, çoğu yerde masadaki sacda kendi pişirir.",
          en: "A thick savoury pancake of cabbage and batter cooked on a hot plate. The name means \"what you like\": the eater picks what goes in, and in many places cooks it on the plate set into the table.",
        },
        image: "japan-okonomiyaki",
      },
      {
        name: { tr: "Tempura", en: "Tempura" },
        desc: {
          tr: "Karides ve sebze buz gibi sulu hamura batırılıp kısa sürede kızartılır; hamur ince ve neredeyse renksiz kalmalı. Tuz ya da hafif sosla yenir.",
          en: "Prawns and vegetables dipped in an ice-cold thin batter and fried briefly; the coating should stay light and almost colourless. It is eaten with salt or a light dipping sauce.",
        },
        image: "japan-tempura",
      },
      {
        name: { tr: "Soba", en: "Soba" },
        desc: {
          tr: "Karabuğday eriştesi; kışın sıcak suda, yazın soğuk ve tahta tepside, yanında batırılacak sosla gelir. Erişteyi kaynatan su sonunda içecek olarak sunulur.",
          en: "Buckwheat noodles; hot in broth in winter, cold on a wooden tray in summer with a sauce to dip them in. The water the noodles were boiled in is served at the end as a drink.",
        },
        image: "japan-soba",
      },
      {
        name: { tr: "Wagashi ve matça", en: "Wagashi and matcha" },
        desc: {
          tr: "Fasulye ezmesi ve pirinç unundan yapılan küçük tatlılar mevsime göre biçim ve renk değiştirir. Çayın acısını dengelemek için önce tatlı yenir.",
          en: "Small sweets of bean paste and rice flour that change shape and colour with the season. The sweet is eaten first, to balance the bitterness of the tea.",
        },
        image: "japan-wagashi",
      },
    ],
    doThere: [
      {
        name: { tr: "Kyoto tapınakları", en: "The temples of Kyoto" },
        desc: {
          tr: "Kinkaku-ji, Ryoan-ji ve Fushimi Inari'nin kapıları tek güne sığar ama sabah yedide başlamak gerekir. Fushimi'de yukarı tırmandıkça kalabalık azalıyor, tepeye kadar iki saat.",
          en: "Kinkaku-ji, Ryoan-ji and the gates of Fushimi Inari fit into one day if you start at seven. At Fushimi the crowd thins the higher you climb; the top is two hours up.",
        },
        image: "japan-kyoto",
      },
      {
        name: { tr: "Tokyo'da mahalle yürüyüşü", en: "Walking Tokyo by neighbourhood" },
        desc: {
          tr: "Şehri bütün olarak gezmek mümkün değil; Yanaka'nın eski ahşap sokakları, Shimokitazawa'nın ikinci el dükkânları ve Meiji Jingu ormanı ayrı günler ister. Metro her yere ulaşıyor.",
          en: "The city cannot be taken as a whole: the old wooden streets of Yanaka, the second-hand shops of Shimokitazawa and the forest around Meiji Jingu each want their own day. The metro reaches all of them.",
        },
        image: "japan-tokyo",
      },
      {
        name: { tr: "Shinkansen'le bölge değiştirmek", en: "Changing region by shinkansen" },
        desc: {
          tr: "Tokyo'dan Kyoto'ya iki saat on beş dakika, dakikası dakikasına. Çok şehir gezilecekse ülke dışından alınan demiryolu paketi tek tek biletten ucuza geliyor; rezervasyonsuz vagonlar da var.",
          en: "Tokyo to Kyoto is two hours fifteen, to the minute. If you are moving between several cities, the rail pass bought from abroad works out cheaper than single tickets, and there are unreserved carriages too.",
        },
        image: "japan-shinkansen",
      },
      {
        name: { tr: "Onsen", en: "The onsen" },
        desc: {
          tr: "Volkanik kaynak suyunda yıkanmak gündelik bir âdet. Havuza girmeden önce oturarak yıkanmak zorunlu, mayo giyilmiyor ve havlu suya sokulmuyor; dövme bazı yerlerde hâlâ kabul edilmiyor.",
          en: "Bathing in volcanic spring water is an everyday habit. You wash sitting down before entering, no swimwear is worn and the towel does not go into the water; tattoos are still refused in some places.",
        },
        image: "japan-onsen",
      },
      {
        name: { tr: "Nara ve Miyajima", en: "Nara and Miyajima" },
        desc: {
          tr: "İkisinde de geyikler serbest dolaşıyor ve kutsal sayılıyor; besleme bisküvisi satılıyor ama elde poşet taşımamak gerek. Miyajima'nın denizdeki kapısı gelgitle birlikte karada ya da suda kalıyor.",
          en: "Deer roam free in both and are treated as sacred; feeding biscuits are sold, but do not carry a bag in your hand. Miyajima's sea gate stands either in water or on dry sand depending on the tide.",
        },
        image: "japan-torii",
      },
      {
        name: { tr: "Mevsimi izlemek", en: "Following the season" },
        desc: {
          tr: "Kiraz çiçeği güneyden kuzeye ilerliyor, sonbahar yaprağı tersine iniyor; ikisinin de tarihi her yıl haftalık tahminlerle duyuruluyor. Parkta oturup bakmak başlı başına bir etkinlik sayılıyor.",
          en: "Cherry blossom travels south to north and the autumn leaf runs the other way; the dates for both are forecast week by week each year. Sitting in a park and looking at them counts as an occasion in itself.",
        },
        image: "japan-sakura",
      },
      {
        name: { tr: "Sanat adaları ve bahçeler", en: "The art islands and the gardens" },
        desc: {
          tr: "Seto İç Denizi'ndeki adalarda terk edilmiş evler ve madenler çağdaş sanat mekânına çevrilmiş; feribotla geziliyor. Kanazawa ve Okayama'nın yüzyıllık bahçeleri de aynı dikkatle düzenlenmiş.",
          en: "On the islands of the Seto Inland Sea, abandoned houses and mines have been turned into contemporary art spaces, reached by ferry. The centuries-old gardens of Kanazawa and Okayama are composed with the same care.",
        },
        image: "japan-garden",
      },
    ],
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Giyim sade ve derli toplu; gösterişli olan dikkat çekiyor. Eve, geleneksel konağa, tapınağın tahta zeminine ve bazı lokantalara ayakkabıyla girilmiyor — çıkarması kolay ayakkabı ve delik olmayan çorap günü kurtarıyor. Tapınakta omuz kapalı tutuluyor.",
          en: "Dress is plain and tidy; anything showy draws attention. Shoes do not go into a house, a traditional inn, the wooden floor of a temple or some restaurants, so shoes that slip off and socks without holes save the day. Shoulders are kept covered at a temple.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Eğilme selamı: ne kadar eğildiğin karşındakine göre değişiyor, ziyaretçiden hafif bir baş eğme bekleniyor ve fazlası aranmıyor. El sıkışma yaygın değil, karşı taraf uzatırsa yapılıyor. Kartvizit iki elle veriliyor, alınınca okunuyor ve hemen cebe konmuyor.",
          en: "The bow is the greeting: how far you bend depends on who is in front of you, and a slight nod of the head is all that is asked of a visitor. Handshakes are uncommon and happen only if the other person offers. A business card is given with two hands, read when received, and not put straight into a pocket.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Bahşiş verilmiyor ve bırakılan para çoğu zaman peşinden getiriliyor. İyi hizmetin karşılığı ücretin içinde sayılıyor.",
          en: "Tips are not given, and money left behind is usually brought after you. Good service is considered part of the price.",
        },
      },
      {
        icon: "shoes",
        name: { tr: "Ayakkabı", en: "Shoes" },
        desc: {
          tr: "Eve, geleneksel konağa, tapınağın tahta zeminine ve bazı lokantalara ayakkabıyla girilmiyor. Delik olmayan çorapla gezmek işi kolaylaştırıyor.",
          en: "Shoes come off at a home, a traditional inn, a temple's wooden floor and some restaurants. Socks without holes make the day easier.",
        },
      },
      {
        icon: "chopsticks",
        name: { tr: "Çubuklar", en: "Chopsticks" },
        desc: {
          tr: "Çubuklar pirince dik saplanmaz ve çubuktan çubuğa yemek geçirilmez; ikisi de cenaze töreniyle ilişkili. Kullanılmadığında tabağın kenarına yatırılıyor.",
          en: "Chopsticks are not stood upright in rice and food is not passed chopstick to chopstick; both belong to funeral rites. At rest they lie across the edge of the dish.",
        },
      },
      {
        icon: "quiet",
        name: { tr: "Sessizlik", en: "Quiet" },
        desc: {
          tr: "Trende ve metroda telefonla konuşulmuyor, ses kısık tutuluyor. Yürürken yemek yemek de pek yapılmıyor.",
          en: "No phone calls on a train or the metro, and voices stay low. Eating while walking is largely not done either.",
        },
      },
    ],
  },
  china: {
    months: [A, A, O, I, I, O, A, A, I, I, O, A],
    bestMonth: 8,
    whenNote: {
      tr: "Nisan-Mayıs ve Eylül-Ekim. 1-7 Ekim'deki ulusal tatilde trenler ve tanınmış yerler ülke ölçeğinde doluyor; o haftadan kaçınmak gerekiyor, aynısı Ocak ya da Şubat'taki Bahar Bayramı için de geçerli. Ülke kıtasal: kuzeyde kış eksi yirmiye iniyor, güneyde yaz nemli ve 35 derece oluyor.",
      en: "April-May and September-October. During the national holiday from 1 to 7 October, trains and the well-known sites fill up nationwide, so avoid that week; the same goes for Spring Festival in January or February. The country is continental: winter drops to minus twenty in the north while southern summers are humid at 35°C.",
    },
    food: [
      {
        name: { tr: "Pekin ördeği", en: "Peking duck" },
        desc: {
          tr: "Derisi havayla şişirilip kurutulan ördek fırında asılı pişirilir; masada ince dilimlenir. Deri, ince krep, pırasa ve koyu sosla sarılarak yenir.",
          en: "Duck inflated with air, dried and roasted hanging in the oven, then sliced thin at the table. The skin is wrapped in a thin pancake with spring onion and a dark sauce.",
        },
        image: "china-peking-duck",
      },
      {
        name: { tr: "Dim sum", en: "Dim sum" },
        desc: {
          tr: "Bambu sepetlerde buharda pişen küçük tabaklar sabah ve öğlen çayla gelir. Kantonca \"yam cha\" yani çay içmek denir; asıl olan sofrada geçirilen süredir.",
          en: "Small plates steamed in bamboo baskets, brought with tea through the morning and midday. In Cantonese it is called yam cha, drinking tea: the point is the time spent at the table.",
        },
        image: "china-dim-sum",
      },
      {
        name: { tr: "Mapo tofu", en: "Mapo tofu" },
        desc: {
          tr: "Siçuan'ın imzası: tofu, fermente bakla ezmesi ve Siçuan biberiyle pişer. Biber acıyı, Siçuan tanesi dilde uyuşmayı verir; ikisi birlikte \"málà\" diye anılır.",
          en: "Sichuan's signature: tofu cooked with fermented broad bean paste and Sichuan pepper. The chilli gives heat, the peppercorn gives a numbing tingle; together they are called málà.",
        },
        image: "china-mapo-tofu",
      },
      {
        name: { tr: "Xiaolongbao", en: "Xiaolongbao" },
        desc: {
          tr: "Buharda pişen küçük börekler içinde et suyu taşır: jöleleşmiş suyu hamura koyup pişirince sıvıya döner. Kaşıkta açıp suyunu içmeden ısırmamak gerekir.",
          en: "Small steamed parcels that carry broth inside: the stock is set to jelly, folded into the dough and turns liquid as it cooks. Open it on a spoon and drink the broth before biting.",
        },
        image: "china-xiaolongbao",
      },
      {
        name: { tr: "Hot pot", en: "Hot pot" },
        desc: {
          tr: "Masanın ortasındaki kaynar tencereye herkes kendi etini ve sebzesini daldırır. Tencere çoğu yerde ikiye bölünür: bir yanı acı, bir yanı sade.",
          en: "Everyone dips their own meat and vegetables into a pot boiling in the middle of the table. In most places the pot is split in two: one side fiery, one side plain.",
        },
        image: "china-hotpot",
      },
      {
        name: { tr: "El çekme erişte", en: "Hand-pulled noodles" },
        desc: {
          tr: "Tek parça hamur defalarca ikiye katlanıp çekilerek yüzlerce tele ayrılır. Kuzeybatıda sığır suyu, kişniş ve acı yağla gelir; sipariş verirken erişte kalınlığı seçilir.",
          en: "One piece of dough folded and pulled again and again until it becomes hundreds of strands. In the north-west it comes in beef broth with coriander and chilli oil, and you choose the thickness when you order.",
        },
        image: "china-lamian",
      },
    ],
    doThere: [
      {
        name: { tr: "Çin Seddi'nin sakin bölümleri", en: "The quiet stretches of the Great Wall" },
        desc: {
          tr: "Badaling kalabalık; Mutianyu ve Jinshanling çok daha boş ve manzara aynı. Jinshanling restore edilmemiş bölümleriyle yürüyüş parkuru gibi, birkaç saat sürüyor.",
          en: "Badaling is crowded; Mutianyu and Jinshanling are far emptier and the view is the same. Jinshanling, with its unrestored sections, is more like a hike and takes a few hours.",
        },
        image: "china-the-quiet-stretches-of",
      },
      {
        name: { tr: "Yasak Şehir ve hutonglar", en: "The Forbidden City and the hutongs" },
        desc: {
          tr: "Saray güneyden kuzeye tek yönlü geziliyor, bilet önceden ve pasaportla alınıyor. Kuzey kapısından çıkınca hutongların dar gri sokakları ve avlulu evler başlıyor.",
          en: "The palace is walked one way, south to north, and the ticket is bought in advance against a passport. Out of the north gate begin the narrow grey lanes of the hutongs and the courtyard houses.",
        },
        image: "china-the-forbidden-city-and",
      },
      {
        name: { tr: "Xi'an ve Terrakota Ordusu", en: "Xi'an and the Terracotta Army" },
        desc: {
          tr: "Sekiz bin asker hâlâ kazıldıkları çukurun içinde duruyor; üç hangardan birincisi en etkileyicisi. Şehrin Ming dönemi surları tam bir çember ve üstünde bisiklete binilebiliyor.",
          en: "Eight thousand soldiers still stand in the pits they were dug from, and the first of the three hangars is the one that lands. The city's Ming walls form a complete ring you can cycle along the top of.",
        },
        image: "china-xi-an-and-the",
      },
      {
        name: { tr: "Li nehri ve Yangshuo", en: "The Li River and Yangshuo" },
        desc: {
          tr: "Guilin'den Yangshuo'ya nehir boyunca kireçtaşı tepeler sıralanıyor; tekne dört beş saat sürüyor. Yangshuo'dan sonrası bisiklet ve tarla yolları, dağcılık için de biliniyor.",
          en: "Limestone hills line the river from Guilin down to Yangshuo, and the boat takes four or five hours. Past Yangshuo it is bicycles and field tracks, and the area is known for climbing too.",
        },
        image: "china-the-li-river-and",
      },
      {
        name: { tr: "Suzhou bahçeleri", en: "The gardens of Suzhou" },
        desc: {
          tr: "Dokuz klasik bahçe korunuyor; her biri kapalı bir avluda su, taş ve pencere çerçevesiyle manzara kuruyor. Küçük olanlar genellikle daha sakin ve tasarımı daha net okunuyor.",
          en: "Nine classical gardens survive, each composing a view out of water, rock and a window frame inside a closed courtyard. The smaller ones are usually quieter and their design reads more clearly.",
        },
        image: "china-the-gardens-of-suzhou",
      },
      {
        name: { tr: "Shanghai'ın iki yakası", en: "Shanghai's two banks" },
        desc: {
          tr: "Bir yakada yirminci yüzyıl başının taş cepheleri, karşıda son otuz yılın kuleleri. Eski Fransız mahallesinde çınar gölgeli sokaklar ve avlulu konutlar yürümeye uygun.",
          en: "On one bank the stone façades of the early twentieth century, on the other the towers of the last thirty years. In the old French quarter the plane-shaded streets and courtyard housing are made for walking.",
        },
        image: "china-shanghai-s-two-banks",
      },
      {
        name: { tr: "Chengdu ve çay evi âdeti", en: "Chengdu and the teahouse habit" },
        desc: {
          tr: "Parklardaki bambu sandalyeli çay evlerinde saatlerce oturmak şehrin kendi ritmi; bardak sürekli tazeleniyor. Panda üreme merkezi sabah erken en hareketli saatini yaşıyor.",
          en: "Sitting for hours in a park teahouse on a bamboo chair is the city's own rhythm, and the cup keeps being topped up. The panda breeding centre is at its liveliest early in the morning.",
        },
        image: "china-chengdu-and-the-teahouse",
      },
    ],
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Şehirde giyim serbest ve çeşitli; tapınak ve manastırda omuz ve diz kapanıyor, bazı yerlerde şapka çıkarılıyor. Kuzeyde kış sert, içerisi ise ısıtmalı: dışarıda kalın, içeride ince katman işe yarıyor. Güneşten korunmak için şemsiye yaygın ve tuhaf karşılanmıyor.",
          en: "Dress in the cities is free and varied; shoulders and knees are covered at a temple or monastery and hats come off in some. Winter in the north is hard while interiors are heated, so a thick layer outside over a thin one inside works. Using an umbrella against the sun is common and nobody finds it odd.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Hafif bir baş selamı ya da kısa bir el sıkışma yeterli; sarılma ve öpüşme beklenmiyor. Grupta en yaşlı ya da en kıdemli kişiyle önce selamlaşılıyor. Hitapta soyadı önce geliyor, yani Wang Wei'ye Bay Wang denir.",
          en: "A slight nod or a short handshake is enough; hugging and kissing are not expected. In a group the oldest or most senior person is greeted first. The family name comes first, so Wang Wei is addressed as Mr Wang.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Genel olarak beklenmiyor ve bazı yerlerde geri veriliyor. Turist otelleri ve rehberler bunun dışında kalıyor.",
          en: "Generally not expected, and in some places handed back. Tourist hotels and guides are the exception.",
        },
      },
      {
        icon: "pay",
        name: { tr: "Ödeme", en: "Paying" },
        desc: {
          tr: "Günlük ödemelerin neredeyse tamamı telefon uygulamasıyla; nakit kabul ediliyor ama para üstü sorun olabiliyor. Gitmeden ödeme yöntemini çözmek gerekiyor.",
          en: "Almost all daily payment goes through a phone app; cash is accepted but change can be a problem. Sort out how you will pay before you go.",
        },
      },
      {
        icon: "chopsticks",
        name: { tr: "Çubuklar", en: "Chopsticks" },
        desc: {
          tr: "Çubuklar pirince dik saplanmıyor; bu sunuyu hatırlattığı için hoş karşılanmıyor. Ortak tabaktan alırken servis çubuğu varsa o kullanılıyor.",
          en: "Chopsticks are not stood upright in rice, as it recalls an offering to the dead. Where serving chopsticks are provided, those are used for the shared dishes.",
        },
      },
      {
        icon: "hand",
        name: { tr: "İki elle kart", en: "Cards with both hands" },
        desc: {
          tr: "Kartvizit ve belge iki elle veriliyor, alınınca hemen cebe konmayıp okunuyor. Bu iş hayatında belirgin bir incelik.",
          en: "A business card or document is handed over with both hands, and is read rather than pocketed at once. In working life this is a noticed courtesy.",
        },
      },
    ],
  },
  india: {
    months: [I, I, O, A, A, A, A, A, A, O, I, I],
    bestMonth: 10,
    whenNote: {
      tr: "Kasım-Şubat kuzeyde ve ovalarda en rahat dönem. Nisan-Haziran arasında muson öncesi sıcaklar 45 dereceyi bulabiliyor; Haziran-Eylül muson. Güneyde ve Kerala'da muson takvimi farklı işliyor, orada Ekim-Mart daha güvenli. Ekim sonu ya da Kasım'daki Diwali'de şehirler aydınlanıyor ama ulaşım doluyor.",
      en: "November to February is the easiest in the north and on the plains. Between April and June the pre-monsoon heat can reach 45°C, and June to September is the monsoon. The south and Kerala run on a different monsoon calendar, where October to March is safer. At Diwali in late October or November the cities light up but transport fills.",
    },
    food: [
      {
        name: { tr: "Thali", en: "Thali" },
        desc: {
          tr: "Yuvarlak bir tepside küçük kâselerle gelen tam öğün: pirinç, ekmek, baklagil, sebze, turşu ve tatlı bir arada. Eyaletten eyalete içeriği baştan aşağı değişir.",
          en: "A whole meal on a round tray in small bowls: rice, bread, pulses, vegetables, pickle and something sweet at once. What is on it changes completely from state to state.",
        },
        image: "india-thali",
      },
      {
        name: { tr: "Masala dosa", en: "Masala dosa" },
        desc: {
          tr: "Pirinç ve mercimek hamuru bir gece mayalanıp sacda kâğıt inceliğinde pişirilir, içine baharatlı patates konur. Güneyin kahvaltısıdır, yanında hindistancevizi ezmesi gelir.",
          en: "Rice and lentil batter left overnight to ferment, then spread paper-thin on a griddle and folded over spiced potato. It is the breakfast of the south, served with coconut chutney.",
        },
        image: "india-dosa",
      },
      {
        name: { tr: "Biryani", en: "Biryani" },
        desc: {
          tr: "Baharatlı et ya da sebze basmati pirinciyle kat kat dizilip ağzı hamurla kapatılan tencerede buharında pişirilir. Her şehrin kendi tarifi ve o tarifi savunan bir tarafı var.",
          en: "Spiced meat or vegetables layered with basmati rice and steamed in a pot sealed shut with dough. Every city has its own version, and a side that will defend it.",
        },
        image: "india-biryani",
      },
      {
        name: { tr: "Chaat", en: "Chaat" },
        desc: {
          tr: "Sokak atıştırmalığı ailesi: çıtır hamur, patates, nohut, yoğurt, demirhindi ve nane sosu bir arada. Ekşi, tatlı, acı ve tuzlu aynı lokmada bulunur.",
          en: "A family of street snacks: crisp pastry, potato, chickpea, yoghurt, tamarind and mint sauce together. Sour, sweet, hot and salty all land in the same mouthful.",
        },
        image: "india-chaat",
      },
      {
        name: { tr: "Tandır ekmekleri", en: "The tandoor breads" },
        desc: {
          tr: "Naan, roti, paratha ve kulça: kimi kil fırının duvarına yapıştırılır, kimi sacda katlanarak pişer. Yemek çatalla değil, ekmeğin parçasıyla alınır.",
          en: "Naan, roti, paratha and kulcha: some slapped onto the wall of a clay oven, some folded and cooked on a griddle. Food is lifted with a piece of bread, not a fork.",
        },
        image: "india-tandoor",
      },
      {
        name: { tr: "Masala chai", en: "Masala chai" },
        desc: {
          tr: "Çay, süt, şeker, zencefil ve kakule birlikte kaynatılır, yükseklerden bardağa aktarılarak köpürtülür. Günün her saatinde ve küçük bardaklarda içilir.",
          en: "Tea, milk, sugar, ginger and cardamom boiled together, then poured from a height to froth it. It is drunk at any hour of the day and in small glasses.",
        },
        image: "india-chai",
      },
    ],
    doThere: [
      {
        name: { tr: "Agra ve Tac Mahal", en: "Agra and the Taj Mahal" },
        desc: {
          tr: "Gün doğumunda mermer pembeden beyaza dönüyor ve kalabalık en az o saatte. Cuma günü ibadete kapalı; az ötedeki Agra Kalesi'nden türbenin nehir üstündeki hâli görülüyor.",
          en: "At sunrise the marble turns from pink to white and the crowd is at its thinnest. It closes to visitors on Fridays; from Agra Fort nearby you see the tomb set above the river.",
        },
        image: "india-agra-and-the-taj",
      },
      {
        name: { tr: "Racastan şehirleri", en: "The cities of Rajasthan" },
        desc: {
          tr: "Jaipur pembe, Jodhpur mavi, Udaipur göl kenarında; aralarında tren ve otobüs işliyor. Saray ve kaleler çoğunlukla müzeye çevrilmiş, basamaklı kuyular da ücretsiz ya da çok ucuz.",
          en: "Jaipur is pink, Jodhpur blue, Udaipur on its lakes, with trains and buses between them. Most palaces and forts are now museums, and the stepwells are free or close to it.",
        },
        image: "india-the-cities-of-rajasthan",
      },
      {
        name: { tr: "Varanasi ghat'ları", en: "The ghats of Varanasi" },
        desc: {
          tr: "Ganj kıyısındaki basamaklarda yıkanma, çamaşır ve cenaze töreni aynı saatlerde sürüyor. Sabah kayıkla kıyıyı geçmek en sakin saat; yakma alanlarında fotoğraf çekilmiyor.",
          en: "On the steps along the Ganges, bathing, laundry and funeral rites all go on at the same hours. A boat along the bank at dawn is the calmest time, and photographs are not taken at the cremation grounds.",
        },
        image: "india-the-ghats-of-varanasi",
      },
      {
        name: { tr: "Kerala kanalları", en: "The Kerala backwaters" },
        desc: {
          tr: "Göl ve kanal ağında bambu çatılı teknelerle geziliyor; bir gece tekne üstünde kalınabiliyor. Daha ucuz ve sakin seçenek, yerlilerin kullandığı toplu taşıma feribotları.",
          en: "A network of lakes and canals travelled by bamboo-roofed boats, with the option of a night aboard. The cheaper and quieter choice is the public ferries the people who live there use.",
        },
        image: "india-the-kerala-backwaters",
      },
      {
        name: { tr: "Ajanta ve Ellora mağaraları", en: "The Ajanta and Ellora caves" },
        desc: {
          tr: "Kayaya oyulmuş onlarca tapınak; Ellora'daki Kailasa tek bir kayadan yukarıdan aşağı yontulmuş. Ajanta'nın duvar resimleri iki bin yıllık ve ışık içeride kasıtlı olarak çok az.",
          en: "Dozens of temples cut into rock, with the Kailasa at Ellora carved downward out of a single stone. The wall paintings at Ajanta are two thousand years old and the light inside is kept deliberately low.",
        },
        image: "india-the-ajanta-and-ellora",
      },
      {
        name: { tr: "Dağ trenleri", en: "The mountain railways" },
        desc: {
          tr: "Darjeeling, Nilgiri ve Kalka-Shimla hatları dar raylı ve yavaş; manzara için yapılmamış olsalar da en iyi manzara bunlarda. Biletler haftalar öncesinden tükenebiliyor.",
          en: "The Darjeeling, Nilgiri and Kalka-Shimla lines are narrow-gauge and slow; they were not built for the view but they have the best of it. Tickets can sell out weeks ahead.",
        },
        image: "india-the-mountain-railways",
      },
      {
        name: { tr: "Hampi", en: "Hampi" },
        desc: {
          tr: "Devrilmiş granit bloklar arasında yayılmış bir imparatorluk başkentinin kalıntıları; alan çok geniş, bisikletle gezilir. Gün batımında tepeden bakmak yaygın bir âdet.",
          en: "The remains of an imperial capital spread among tumbled granite boulders; the site is wide and best covered by bicycle. Watching the sunset from one of the hills is the common habit.",
        },
        image: "india-hampi",
      },
    ],
    etiquette: [
      {
        name: { tr: "Tapınak kıyafeti", en: "Dress at a temple" },
        desc: {
          tr: "Ayakkabı girişte çıkarılıyor, omuz ve diz kapalı oluyor; bazı tapınaklarda deri eşya da dışarıda bırakılıyor. Sih gurdwaralarında herkes başını örtüyor.",
          en: "Shoes come off at the entrance and shoulders and knees stay covered; some temples also ask you to leave leather outside. At a Sikh gurdwara everyone covers their head.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Avuçları birleştirip namaste demek her durumda işe yarıyor ve dokunma gerektirmiyor. Kadınlarla tokalaşma karşı taraf elini uzatmadıkça yapılmıyor.",
          en: "Palms together with namaste works in any situation and needs no contact. You do not offer a handshake to a woman unless she extends her hand first.",
        },
      },
      {
        name: { tr: "Hesap ve bahşiş", en: "The bill and the tip" },
        desc: {
          tr: "Büyük restoranda hesaba servis ücreti eklenebiliyor; eklenmişse ayrıca bahşiş gerekmiyor, eklenmemişse yüzde beş on. Küçük lokantada ve sokak tezgâhında beklenmiyor. Taksi ve otoda yolculuktan önce fiyat konuşmak ya da taksimetre istemek karışıklığı önlüyor.",
          en: "A large restaurant may add a service charge; where it is added no tip is needed, and where it is not, five to ten per cent. It is not expected at a small eatery or a street stall. In a taxi or an auto, agreeing the fare before setting off, or asking for the meter, saves confusion.",
        },
      },
      {
        icon: "hand",
        name: { tr: "Sağ el", en: "The right hand" },
        desc: {
          tr: "Yemek yemek, para vermek ve bir şey uzatmak sağ elle yapılıyor. Sol el temizlik için ayrılmış sayılıyor.",
          en: "Eating, handing over money and passing anything are done with the right hand. The left is considered reserved for washing.",
        },
      },
      {
        icon: "headshake",
        name: { tr: "Baş hareketi", en: "The head movement" },
        desc: {
          tr: "Başın yana sallanması hayır değil; çoğu zaman anladım ya da olur demek. Hayır için net bir ifade bekleniyor.",
          en: "A side-to-side tilt of the head is not a no; it usually means understood or fine. For a refusal, something clearer is expected.",
        },
      },
    ],
  },
  brazil: {
    months: [O, O, O, I, I, O, O, O, I, I, O, O],
    bestMonth: 8,
    whenNote: {
      tr: "Güney yarımküre, mevsimler ters ve ülke kıta büyüklüğünde. Rio ve güneyde yaz Aralık-Mart: sıcak, nemli ve en kalabalık dönem; karnaval Şubat ya da Mart'ta oluyor. Nisan-Mayıs ile Eylül-Ekim daha dengeli. Amazon'da yağmur yıl boyu var, Haziran-Kasım görece kuru. Kuzeydoğu kıyısı neredeyse her ay sıcak.",
      en: "Southern hemisphere, so the seasons invert, and the country is the size of a continent. In Rio and the south, summer runs December to March: hot, humid and the busiest, with carnival falling in February or March. April-May and September-October are steadier. In the Amazon it rains all year, with June to November relatively dry. The north-east coast is warm in almost any month.",
    },
    food: [
      {
        name: { tr: "Feijoada", en: "Feijoada" },
        desc: {
          tr: "Siyah fasulye ve çeşitli domuz parçaları saatlerce birlikte pişer; yanında pirinç, portakal dilimi ve kavrulmuş manyok unu gelir. Geleneksel olarak öğlen ve haftanın ortasında yenir.",
          en: "Black beans and several cuts of pork cooked together for hours, served with rice, orange slices and toasted cassava flour. It is traditionally a midday meal, eaten mid-week.",
        },
        image: "brazil-feijoada",
      },
      {
        name: { tr: "Pão de queijo", en: "Pão de queijo" },
        desc: {
          tr: "Manyok nişastası ve peynirle yapılan küçük yuvarlak ekmekler; içi lastik gibi esner, dışı ince kabuk tutar. Un içermez, kahvaltıda sıcak yenir.",
          en: "Small round breads of cassava starch and cheese; the inside is springy and chewy, the outside takes a thin crust. There is no wheat in them, and they are eaten warm at breakfast.",
        },
        image: "brazil-pao-de-queijo",
      },
      {
        name: { tr: "Moqueca", en: "Moqueca" },
        desc: {
          tr: "Balık ya da karides hindistancevizi sütü, dendê yağı, domates ve kişnişle kil güveçte pişirilir. Bahia ile Espírito Santo bu yemeğin asıl hâli üzerine hâlâ tartışır.",
          en: "Fish or prawns cooked in a clay pot with coconut milk, dendê palm oil, tomato and coriander. Bahia and Espírito Santo still argue over which version is the real one.",
        },
        image: "brazil-moqueca",
      },
      {
        name: { tr: "Churrasco", en: "Churrasco" },
        desc: {
          tr: "Güneyin çoban geleneği: kalın et parçaları kaba tuzla şişe geçirilip köz üstünde yavaş çevrilir. Masaya şişle gelir, istediğin kadar kesilir.",
          en: "The south's herding tradition: thick cuts salted coarsely, run onto a skewer and turned slowly over embers. It comes to the table on the skewer and is carved as much as you want.",
        },
        image: "brazil-churrasco",
      },
      {
        name: { tr: "Açaí kâsesi", en: "Açaí bowl" },
        desc: {
          tr: "Amazon palmiyesinin donmuş meyvesi ezilip kâsede yenir. Kuzeyde tuzlu, balık ve manyokla; güney sahilinde tatlı, muz ve granolayla gelir.",
          en: "The frozen fruit of an Amazon palm, pulped and eaten from a bowl. In the north it is savoury, with fish and cassava; on the southern coast it is sweet, with banana and granola.",
        },
        image: "brazil-acai",
      },
      {
        name: { tr: "Brigadeiro", en: "Brigadeiro" },
        desc: {
          tr: "Yoğunlaştırılmış süt, kakao ve tereyağı koyulaşana kadar pişirilip yuvarlanır, çikolata tanesine bulanır. Doğum günü sofrasının değişmez parçasıdır.",
          en: "Condensed milk, cocoa and butter cooked down until thick, rolled into balls and coated in chocolate sprinkles. No birthday table is laid without it.",
        },
        image: "brazil-brigadeiro",
      },
    ],
    doThere: [
      {
        name: { tr: "Rio'nun kıyısı ve ormanı", en: "Rio's shoreline and its forest" },
        desc: {
          tr: "Copacabana ve Ipanema kumsalları şehrin ortak bahçesi; sabah yürüyüş, akşam voleybol. Tijuca şehrin içindeki yağmur ormanı, patikaları yarım günde yürünüyor.",
          en: "The beaches of Copacabana and Ipanema are the city's shared garden: walking in the morning, volleyball in the evening. Tijuca is rainforest inside the city, and its paths take half a day.",
        },
        image: "brazil-rio-s-shoreline-and",
      },
      {
        name: { tr: "Iguaçu Şelaleleri", en: "The Iguaçu Falls" },
        desc: {
          tr: "İki yüzü aşkın şelale Brezilya ve Arjantin arasında bölünmüş; Brezilya tarafı panoramayı, Arjantin tarafı içine girmeyi veriyor. İkisini görmek iki gün ve sınır geçişi demek.",
          en: "More than two hundred falls split between Brazil and Argentina; the Brazilian side gives the panorama, the Argentine side lets you walk into it. Seeing both means two days and a border crossing.",
        },
        image: "brazil-the-igua-u-falls",
      },
      {
        name: { tr: "Amazon nehri", en: "The Amazon river" },
        desc: {
          tr: "Manaus'tan hamakta yatılan nehir vapurlarıyla günlerce gidiliyor; rehberli kısa turlar da var. İki nehrin yan yana aktığı buluşma noktası şehrin hemen dışında.",
          en: "From Manaus the river boats run for days with a hammock for a bed, and there are shorter guided trips too. The meeting of two rivers that run side by side without mixing is just outside the city.",
        },
        image: "brazil-the-amazon-river",
      },
      {
        name: { tr: "Salvador ve Pelourinho", en: "Salvador and the Pelourinho" },
        desc: {
          tr: "Renkli sömürge evlerinin arasında perküsyon grupları sokakta prova yapıyor. Capoeira, candomblé ve Afro-Brezilya mutfağının merkezi burası; ülkenin kölelik tarihi de en açık burada anlatılıyor.",
          en: "Percussion groups rehearse in the street among the coloured colonial houses. This is the centre of capoeira, candomblé and Afro-Brazilian cooking, and the place where the country's history of slavery is told most plainly.",
        },
        image: "brazil-salvador-and-the-pelourinho",
      },
      {
        name: { tr: "Pantanal", en: "The Pantanal" },
        desc: {
          tr: "Dünyanın en büyük tatlı su sulak alanı ve vahşi yaşam görmek için Amazon'dan daha elverişli: ağaç seyrek, hayvan açıkta. Kurak mevsimde, Temmuz-Ekim arası, hayvanlar su kenarında toplanıyor.",
          en: "The largest freshwater wetland in the world, and better than the Amazon for actually seeing animals: the trees are sparse and the wildlife is in the open. In the dry season, July to October, the animals gather at the water.",
        },
        image: "brazil-the-pantanal",
      },
      {
        name: { tr: "Lençóis Maranhenses", en: "Lençóis Maranhenses" },
        desc: {
          tr: "Beyaz kum tepelerinin arasında yağmur sularıyla dolan binlerce göl oluşuyor. Göller ancak Temmuz-Eylül arasında dolu oluyor; dışında aynı yer kuru bir çöl.",
          en: "Thousands of lagoons form between white sand dunes, filled by the rain. They only hold water from July to September; outside that the same place is a dry desert.",
        },
        image: "brazil-len-is-maranhenses",
      },
      {
        name: { tr: "Karnaval ve sokak blokları", en: "Carnival and the street blocos" },
        desc: {
          tr: "Biletli geçit töreninin yanında sokakta ücretsiz çalan yüzlerce grup var; bunlara blocos deniyor ve herkese açık. Tarih her yıl değişiyor, Şubat ya da Mart'a denk geliyor.",
          en: "Alongside the ticketed parade there are hundreds of groups playing free in the street, called blocos, and open to anyone. The date moves each year and falls in February or March.",
        },
        image: "brazil-carnival-and-the-street",
      },
    ],
    etiquette: [
      {
        name: { tr: "Plaj kıyafeti", en: "Beachwear" },
        desc: {
          tr: "Mayo ve şort plajda ve sahil yolunda kalıyor; market ve lokantaya girerken üstüne bir şey giyiliyor. Bu Rio'da bile geçerli.",
          en: "Swimwear stays on the beach and the seafront; you put something on to enter a shop or a restaurant. That holds even in Rio.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Kadınlar arasında ve karışık selamlaşmada yanak öpücüğü; sayısı şehre göre değişiyor, Rio'da iki, São Paulo'da bir. İki erkek arasında el sıkışma ya da sırta vuruşlu bir kucaklaşma. Konuşurken mesafe kısa; geri çekilmek soğukluk gibi okunuyor.",
          en: "Cheek kisses between women and in mixed company, and the number changes by city: two in Rio, one in São Paulo. Between two men a handshake or a hug with a pat on the back. People stand close while talking, and stepping back reads as coldness.",
        },
      },
      {
        name: { tr: "Hesap", en: "The bill" },
        desc: {
          tr: "Hesaba genellikle yüzde on servis ekleniyor ve ödenmesi bekleniyor. Üstüne ayrıca bırakmak gerekmiyor.",
          en: "A ten per cent service charge is usually added and is expected to be paid. Nothing further is needed on top.",
        },
      },
      {
        icon: "hand",
        name: { tr: "El işareti", en: "A hand sign" },
        desc: {
          tr: "Başparmak ve işaret parmağıyla yapılan halka işareti kaba sayılıyor; tamam demek için başparmak kullanılıyor.",
          en: "The ring made with thumb and forefinger is an obscenity here; the thumbs-up is what means yes.",
        },
      },
      {
        icon: "people",
        name: { tr: "Yakınlık", en: "Closeness" },
        desc: {
          tr: "Konuşurken mesafe kısa, dokunmak ve kucaklamak olağan. Geri çekilmek mesafe koymak gibi okunabiliyor.",
          en: "People stand close, and touching and hugging are ordinary. Stepping back can read as putting up distance.",
        },
      },
    ],
  },
  "united-states": {
    months: [A, A, O, O, I, O, A, A, I, I, O, A],
    bestMonth: 8,
    whenNote: {
      tr: "Ülke bir kıta; tek bir cevap yok. Kuzeydoğu ve Ortabatı için Mayıs-Haziran ile Eylül-Ekim, Ekim'de sonbahar rengi. Güneybatı ve çöl kışın geziliyor, yazın 45 dereceyi buluyor. Florida ve Körfez kıyısında Haziran-Kasım kasırga mevsimi. Temmuz başındaki ve Kasım sonundaki tatillerde her yer pahalı ve dolu.",
      en: "The country is a continent; there is no single answer. For the north-east and midwest, May-June and September-October, with autumn colour in October. The south-west and the desert are winter travel and reach 45°C in summer. Florida and the Gulf coast have a hurricane season from June to November. Around the holidays in early July and late November, everywhere is expensive and full.",
    },
    food: [
      {
        name: { tr: "Barbekü", en: "Barbecue" },
        desc: {
          tr: "Et saatlerce düşük ısıda odun dumanında pişirilir. Teksas'ta sığır döşü sade tuz ve karabiberle, Carolina'da domuz sirkeli sosla; hangisinin asıl olduğu bitmeyen bir kavga.",
          en: "Meat cooked for hours at low heat in wood smoke. In Texas it is beef brisket with nothing but salt and pepper, in Carolina pork with a vinegar sauce; which one counts as the real thing is a fight with no end.",
        },
        image: "usa-barbecue",
      },
      {
        name: { tr: "Clam chowder", en: "Clam chowder" },
        desc: {
          tr: "New England'ın deniz tarağı çorbası: süt, patates ve tuzlu domuzla koyulaştırılır, kraker ufalanıp üstüne dökülür. Manhattan usulü domatesli olanı kuzeyde hakaret sayılır.",
          en: "New England's clam soup, thickened with milk, potato and salt pork, with crackers crumbled over it. The Manhattan version, made with tomato, is taken as an insult further north.",
        },
        image: "usa-clam-chowder",
      },
      {
        name: { tr: "Gumbo", en: "Gumbo" },
        desc: {
          tr: "Louisiana'nın güveci: un ve yağ koyu kahve rengi olana kadar kavrulur, üstüne bamya, biber ve deniz ürünü ya da sucuk eklenir. Batı Afrika, Fransız ve yerli mutfağın kesiştiği yer.",
          en: "Louisiana's stew: flour and fat stirred until the roux goes dark brown, then okra, peppers and either seafood or sausage. It is where West African, French and Indigenous cooking meet.",
        },
        image: "usa-gumbo",
      },
      {
        name: { tr: "Burger ve lokanta tabağı", en: "The burger and the diner plate" },
        desc: {
          tr: "Yol kenarı lokantası bir mutfak türü: ızgarada ezilen köfte, çırpılmış yumurta, krep ve dipsiz kahve. Sabah menüsü çoğu yerde gün boyu açıktır.",
          en: "The roadside diner is a cuisine of its own: a patty pressed onto the griddle, scrambled eggs, pancakes and bottomless coffee. In most of them the breakfast menu runs all day.",
        },
        image: "usa-burger",
      },
      {
        name: { tr: "Mısır ekmeği ve güney sofrası", en: "Cornbread and the Southern table" },
        desc: {
          tr: "Dökme demir tavada pişen mısır ekmeğinin yanında uzun pişmiş yeşil yapraklar, kırmızı bezelye ve kızarmış tavuk gelir. Kökeni köleleştirilmiş Afrikalıların mutfağına dayanır.",
          en: "Cornbread baked in a cast-iron pan, beside long-cooked greens, field peas and fried chicken. Its roots are in the cooking of enslaved Africans.",
        },
        image: "usa-cornbread",
      },
      {
        name: { tr: "Turtalar", en: "The pies" },
        desc: {
          tr: "Elmalı, balkabaklı, vişneli ya da pekanlı; her bölgenin ve her ailenin kendi hamur tarifi var. Şükran Günü sofrasında tatlı yerine tartışma konusu olur.",
          en: "Apple, pumpkin, cherry or pecan; every region and every family has its own crust. At the Thanksgiving table it functions less as dessert than as a subject of argument.",
        },
        image: "usa-pies",
      },
    ],
    doThere: [
      {
        name: { tr: "Batı'nın milli parkları", en: "The national parks of the West" },
        desc: {
          tr: "Grand Canyon, Zion, Yosemite ve Yellowstone birbirine araba mesafesinde değil ama aynı yol gezisine sığıyor. Yıllık park kartı birkaç parka girilecekse tek tek biletten ucuz; yaz aylarında giriş kotası uygulanabiliyor.",
          en: "The Grand Canyon, Zion, Yosemite and Yellowstone are not next door to each other, but they fit into one road trip. The annual parks pass costs less than single entries if you visit a few, and in summer some parks limit how many cars come in.",
        },
        image: "usa-the-national-parks-of",
      },
      {
        name: { tr: "New York'un parkları ve müzeleri", en: "New York's parks and museums" },
        desc: {
          tr: "Central Park boydan boya yürünebiliyor, High Line eski bir demiryolu hattı üstünde. Birkaç büyük müzede giriş ücreti şehir sakinleri için \"ne verirsen\"; ziyaretçiler için sabit.",
          en: "Central Park can be walked end to end and the High Line runs along a disused railway. At a few of the big museums admission is pay-what-you-wish for residents, though a fixed price for visitors.",
        },
        image: "usa-new-york-s-parks",
      },
      {
        name: { tr: "Yol gezisi", en: "The road trip" },
        desc: {
          tr: "Ülke ölçeğinde tren ağı zayıf; mesafeler araba ya da iç hatlarla kapanıyor. Pasifik kıyısındaki 1 numaralı yol ve eski 66 numaralı rota kendi başlarına birer gezi sayılıyor.",
          en: "The rail network is thin at national scale, so distances are covered by car or by domestic flights. Highway 1 along the Pacific and the old Route 66 are each treated as a trip in themselves.",
        },
        image: "usa-the-road-trip",
      },
      {
        name: { tr: "New Orleans", en: "New Orleans" },
        desc: {
          tr: "Fransız, İspanyol ve Afrika mirasının üst üste bindiği tek Amerikan şehri; caz burada doğdu ve sokakta hâlâ çalınıyor. Tramvay hatları şehrin eski mahallelerini birbirine bağlıyor.",
          en: "The one American city where French, Spanish and African inheritances sit on top of one another; jazz was born here and is still played in the street. The streetcar lines tie the old neighbourhoods together.",
        },
        image: "usa-new-orleans",
      },
      {
        name: { tr: "Washington'ın ücretsiz müzeleri", en: "Washington's free museums" },
        desc: {
          tr: "National Mall boyunca sıralanan ulusal müzelerin hemen hepsi ücretsiz; doğa tarihi, havacılık, Amerikan tarihi aynı çim alanın kenarında. Afro-Amerikan tarihi müzesi için zaman damgalı bilet gerekebiliyor.",
          en: "Nearly all the national museums along the National Mall are free: natural history, air and space, American history, all on the edge of the same lawn. The museum of African American history may need a timed ticket.",
        },
        image: "usa-washington-s-free-museums",
      },
      {
        name: { tr: "Chicago mimarisi", en: "Chicago architecture" },
        desc: {
          tr: "Gökdelen burada icat edildi ve yüz otuz yıllık örnekleri aynı sokakta duruyor. Nehir üstünden kalkan mimari tekne turları şehri aşağıdan anlatıyor; göl kıyısı boyunca bisiklet yolu var.",
          en: "The skyscraper was invented here and a hundred and thirty years of them stand on the same streets. The architecture boat tours on the river explain the city from below, and a cycle path runs the whole lakefront.",
        },
        image: "usa-chicago-architecture",
      },
      {
        name: { tr: "Güneyin müzik yolu", en: "The music road of the South" },
        desc: {
          tr: "Memphis, Nashville ve Mississippi deltası arasındaki hat blues, country ve soul'un doğduğu yerleri birbirine bağlıyor. Küçük kasaba müzeleri ve plak dükkânları büyük salonlardan daha çok şey anlatıyor.",
          en: "The line between Memphis, Nashville and the Mississippi delta ties together where blues, country and soul were born. The small-town museums and record shops say more than the big halls do.",
        },
        image: "usa-the-music-road-of",
      },
    ],
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Gündelik giyim çok serbest; spor ayakkabı neredeyse her yere giriyor. İki istisna var: bazı lokanta ve tiyatrolarda yazılı kıyafet kuralı, ve kilisede sadelik. Yazın içerisi klimadan buz gibi oluyor, dışarısı sıcak olsa bile yanına ince bir katman alınıyor.",
          en: "Everyday dress is very relaxed and trainers go almost everywhere. There are two exceptions: a written dress code at some restaurants and theatres, and modesty in a church. In summer interiors are freezing with air conditioning, so a light layer goes in the bag even when it is hot outside.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Sıkı bir el sıkışma ve göz teması; öpüşme beklenmiyor, sarılma yakın çevreye ait. Adla hitap tanışır tanışmaz başlıyor. Kasiyerin ya da yanındaki yolcunun \"how are you\" demesi sohbet açma değil selam; kısa bir karşılık yeterli.",
          en: "A firm handshake with eye contact; kissing is not expected and hugging belongs to the close circle. First names start from the moment you meet. A cashier or the passenger beside you saying \"how are you\" is a greeting rather than an opening for conversation, and a short answer is enough.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Restoranda yüzde on sekiz ile yirmi arası zorunlu sayılıyor; çalışanın gelirinin bir parçası. Bar, taksi, kuaför ve otel görevlisi için de geçerli.",
          en: "Eighteen to twenty per cent in a restaurant is treated as obligatory, since it forms part of the worker's income. The same goes for bars, taxis, hairdressers and hotel staff.",
        },
      },
      {
        name: { tr: "Etikette yazan fiyat", en: "The price on the label" },
        desc: {
          tr: "Raftaki fiyata satış vergisi dahil değil; kasada üstüne ekleniyor ve oran eyaletten eyalete değişiyor. Bahşişle birlikte hesap şaşırtabiliyor.",
          en: "Sales tax is not in the shelf price; it is added at the till and the rate changes from state to state. With the tip on top, the total can surprise you.",
        },
      },
      {
        name: { tr: "Kurallar eyalete göre", en: "Rules change by state" },
        desc: {
          tr: "Alkol satış saati, sigara ve hız sınırı eyaletten eyalete değişiyor; bir yerde serbest olan ötekinde değil. Sınırı geçerken varsaymamak gerekiyor.",
          en: "Alcohol hours, smoking and speed limits change from state to state, and what is allowed in one is not in the next. Crossing a line, do not assume.",
        },
      },
    ],
  },
  canada: {
    months: [O, O, A, A, O, I, I, I, I, O, A, O],
    bestMonth: 8,
    whenNote: {
      tr: "Haziran-Eylül ülkenin açık olduğu dönem; Eylül'de sivrisinek bitiyor, sonbahar rengi başlıyor ve kalabalık dağılıyor. Ekim sonundan Nisan'a kadar pek çok dağ yolu ve park kapalı. Kış sporu ve kuzey ışığı için Ocak-Mart uygun ama eksi yirmiye hazırlık şart. Mart-Nisan ile Kasım ara mevsim: ne kar ne yeşil.",
      en: "June to September is when the country is open; in September the mosquitoes finish, the colour starts and the crowds thin. From late October to April many mountain roads and parks are closed. January to March suits winter sport and the northern lights, but you have to be ready for minus twenty. March-April and November are the in-between: neither snow nor green.",
    },
    food: [
      {
        name: { tr: "Poutine", en: "Poutine" },
        desc: {
          tr: "Patates kızartmasının üstüne taze peynir topakları ve sıcak et sosu dökülür. Peynirin ısırınca çıtırdaması tazeliğin ölçüsü sayılır; Québec'in kır lokantalarında doğdu.",
          en: "Chips covered with fresh cheese curds and hot gravy. Curds that squeak when you bite them are the measure of freshness; it was born in the country diners of Québec.",
        },
        image: "canada-poutine",
      },
      {
        name: { tr: "Tourtière", en: "Tourtière" },
        desc: {
          tr: "Québec'in baharatlı kıymalı turtası: domuz ya da karışık et, tarçın ve karanfille hamur içinde fırınlanır. Noel gecesi sofrasının değişmez yemeğidir.",
          en: "Québec's spiced meat pie: pork or mixed meat baked in pastry with cinnamon and clove. It is the fixed dish of the Christmas Eve table.",
        },
        image: "canada-tourtiere",
      },
      {
        name: { tr: "Akçaağaç şurubu", en: "Maple syrup" },
        desc: {
          tr: "İlkbaharda ağaçtan akan öz kaynatılarak koyulaştırılır; kırk litre öz bir litre şurup eder. Mart ve Nisan'da kaynatma kulübeleri halka açılır, kar üstünde dondurularak yenir.",
          en: "Sap that runs from the tree in spring is boiled down; forty litres of sap make one of syrup. In March and April the sugar shacks open to visitors, and it is poured on snow to set and eaten.",
        },
        image: "canada-maple",
      },
      {
        name: { tr: "Butter tart", en: "Butter tart" },
        desc: {
          tr: "Küçük hamur kabuğun içinde tereyağı, şeker ve yumurta karışımı pişirilir. İçinin akışkan mı sıkı mı olacağı, kuru üzüm konup konmayacağı ülke çapında bir tartışmadır.",
          en: "Butter, sugar and egg baked inside a small pastry shell. Whether the filling should be runny or firm, and whether raisins belong in it, is a country-wide argument.",
        },
        image: "canada-butter-tart",
      },
      {
        name: { tr: "Montréal usulü simit", en: "The Montréal-style bagel" },
        desc: {
          tr: "New York'takinden küçük, daha tatlı ve ortası geniş: ballı suda haşlanıp odun fırınında pişirilir. Susam ya da haşhaşla kaplanır ve sıcak alınır.",
          en: "Smaller and sweeter than the New York kind, with a wide hole: boiled in honeyed water and baked in a wood-fired oven. It is coated in sesame or poppy seed and taken warm.",
        },
        image: "canada-bagel",
      },
      {
        name: { tr: "Nanaimo bar", en: "Nanaimo bar" },
        desc: {
          tr: "Üç katlı, fırınsız tatlı: altta kakaolu bisküvi tabanı, ortada vanilyalı krema, üstte çikolata. Adını British Columbia'daki bir kıyı kasabasından alır.",
          en: "A three-layer no-bake square: a cocoa biscuit base, a vanilla custard middle and chocolate on top. It takes its name from a coastal town in British Columbia.",
        },
        image: "canada-nanaimo",
      },
    ],
    doThere: [
      {
        name: { tr: "Banff ve Icefields Parkway", en: "Banff and the Icefields Parkway" },
        desc: {
          tr: "Banff'tan Jasper'a uzanan iki yüz otuz kilometrelik yol buzul, göl ve şelale arasından geçiyor. Yol boyunca yakıt istasyonu çok seyrek; depoyu baştan doldurmak gerekiyor.",
          en: "The two hundred and thirty kilometres from Banff to Jasper run between glaciers, lakes and waterfalls. Fuel stops along it are very few, so fill the tank before you start.",
        },
        image: "canada-banff-and-the-icefields",
      },
      {
        name: { tr: "Québec'in eski şehri", en: "Old Québec" },
        desc: {
          tr: "Kuzey Amerika'nın surlarla çevrili tek şehri; dar taş sokaklar ve on yedinci yüzyıl yapıları ayakta. Kışın kar ve ışıkla, yazın sokak müziğiyle aynı ölçüde canlı.",
          en: "The only walled city in North America, with narrow stone streets and seventeenth-century buildings still standing. It is as alive under snow and lights in winter as it is with street music in summer.",
        },
        image: "canada-old-qu-bec",
      },
      {
        name: { tr: "Kuzey ışıkları", en: "The northern lights" },
        desc: {
          tr: "Yellowknife ve Whitehorse çevresi yılın büyük bölümünde açık gökyüzü veriyor. Eylül-Nisan arası ve ay ışığının zayıf olduğu geceler en iyisi; şehir ışığından uzaklaşmak şart.",
          en: "The skies around Yellowknife and Whitehorse stay clear for much of the year. September to April, on nights when the moon is weak, is the best of it, and you have to get away from town lights.",
        },
        image: "canada-the-northern-lights",
      },
      {
        name: { tr: "Vancouver Adası", en: "Vancouver Island" },
        desc: {
          tr: "Feribotla geçiliyor; batı kıyısında yağmur ormanı ve uzun kumsallar, doğuda sakin kasabalar var. Balina gözlemi Mart'tan Ekim'e; kışın fırtına izlemek kendi başına bir sebep sayılıyor.",
          en: "Reached by ferry: rainforest and long beaches on the west coast, quiet towns on the east. Whale watching runs March to October, and in winter storm watching counts as a reason to go on its own.",
        },
        image: "canada-vancouver-island",
      },
      {
        name: { tr: "Sonbahar yaprakları", en: "The autumn leaves" },
        desc: {
          tr: "Akçaağaç Eylül sonundan Ekim ortasına kadar kırmızıya dönüyor; Québec'teki Laurentides ve Nova Scotia'daki Cabot Trail en bilinen rotalar. Renk haftası bölgeye göre on beş gün kayabiliyor.",
          en: "The maples turn red from late September to mid-October; the Laurentians in Québec and the Cabot Trail in Nova Scotia are the best-known routes. The week of colour can shift by a fortnight from region to region.",
        },
        image: "canada-the-autumn-leaves",
      },
      {
        name: { tr: "Göl ve kano", en: "Lakes and the canoe" },
        desc: {
          tr: "Ontario ve Manitoba'da binlerce gölü birbirine bağlayan kano rotaları var; tekne iki göl arasında sırtta taşınıyor. Algonquin gibi parklarda kamp yeri önceden rezerve ediliyor.",
          en: "In Ontario and Manitoba canoe routes link thousands of lakes, with the boat carried on your back between them. In parks like Algonquin the campsites are booked in advance.",
        },
        image: "canada-lakes-and-the-canoe",
      },
      {
        name: { tr: "Kışı dışarıda geçirmek", en: "Taking winter outdoors" },
        desc: {
          tr: "Donmuş kanalda paten, şehir parkında kar ayakkabısı ve buz balıkçılığı günlük etkinlik. Giyim katmanlı olmalı; eksi yirmide pamuk işe yaramıyor, yün ve sentetik gerekiyor.",
          en: "Skating on a frozen canal, snowshoeing in a city park and ice fishing are ordinary day-to-day outings. Dress in layers: at minus twenty cotton is no use and it has to be wool or synthetics.",
        },
        image: "canada-taking-winter-outdoors",
      },
    ],
    etiquette: [
      {
        name: { tr: "Kışa hazırlık", en: "Dressing for the cold" },
        desc: {
          tr: "Eksi yirmide kıyafet tercih değil güvenlik; katman, rüzgâr kesen dış kat ve kapalı ayakkabı gerekiyor. Yerliler bunu ciddiye almayanı uyarıyor.",
          en: "At minus twenty, clothing is safety rather than preference: layers, a windproof shell and closed boots. People will tell you if you are not taking it seriously.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "El sıkışma ve göz teması; Quebec'te tanıdıkla iki yanak öpücüğü de olağan. Özür dilemek sık ve çoğu zaman bir suçu değil nezaketi gösteriyor: biri sana çarpınca bile duyabilirsin. Sıra ve kişisel alan korunuyor.",
          en: "A handshake with eye contact, and in Quebec two cheek kisses with someone you know are ordinary too. Apologising is frequent and usually marks courtesy rather than fault: you may hear it even from the person who bumped into you. Queues and personal space are kept.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Restoranda yüzde on beş ile yirmi arası; ödeme ekranı seçenekleri kendisi öneriyor. Vergi de raf fiyatına dahil değil.",
          en: "Fifteen to twenty per cent in a restaurant, and the payment screen will suggest the options. Tax is likewise not in the shelf price.",
        },
      },
      {
        icon: "language",
        name: { tr: "Quebec'te dil", en: "Language in Quebec" },
        desc: {
          tr: "Montreal ve çevresinde konuşmaya bonjour ile başlamak fark yaratıyor; karşı taraf çoğu zaman İngilizceye geçiyor. Varsayarak İngilizce başlamak soğuk karşılanabiliyor.",
          en: "In and around Montreal, opening with bonjour changes the exchange, and the other person usually switches to English. Starting in English by default can land coldly.",
        },
      },
      {
        icon: "people",
        name: { tr: "Yerli halklar", en: "Indigenous peoples" },
        desc: {
          tr: "First Nations, Inuit ve Métis denir; eski terimler kullanılmıyor. Pek çok etkinlik toprağın kime ait olduğunun anılmasıyla başlıyor.",
          en: "First Nations, Inuit and Métis are the terms used; older words are not. Many events open by naming whose land it is.",
        },
      },
    ],
  },
  australia: {
    months: [A, A, I, I, I, O, O, O, I, I, O, A],
    bestMonth: 9,
    whenNote: {
      tr: "Güney yarımküre. Güneyde, yani Sydney ve Melbourne çevresinde ilkbahar Eylül-Kasım ile sonbahar Mart-Mayıs en dengeli dönem. Kuzey ise tropik: Kasım-Nisan yağmur ve nem mevsimi, Mayıs-Ekim kuru ve gezilebilir. Yani kuzey ile güney neredeyse zıt takvimle çalışıyor. Aralık-Ocak yerli tatil sezonu; iç bölgede sıcaklık 40 dereceyi aşıyor.",
      en: "Southern hemisphere. In the south, around Sydney and Melbourne, spring from September to November and autumn from March to May are the steadiest. The north is tropical: November to April is the wet and the humidity, May to October is dry and travellable. North and south therefore run on nearly opposite calendars. December and January are the local holidays, and the interior passes 40°C.",
    },
    food: [
      {
        name: { tr: "Et böreği", en: "The meat pie" },
        desc: {
          tr: "Avuç içine sığan, koyu soslu kıymayla doldurulmuş hamur. Ayakta, elde ve çoğu zaman üstüne domates sosu sıkılarak yenir; maç günü klasiğidir.",
          en: "A palm-sized pastry filled with minced meat in a dark gravy. It is eaten standing, in one hand, usually with tomato sauce squeezed over it; it is the classic of a match day.",
        },
        image: "australia-meat-pie",
      },
      {
        name: { tr: "Barramundi", en: "Barramundi" },
        desc: {
          tr: "Kuzeyin nehir ve haliçlerinde yaşayan beyaz etli balık; derisi çıtır olacak şekilde ızgarada pişirilir. Adı yerli bir dilde \"büyük pullu balık\" anlamına gelir.",
          en: "A white-fleshed fish from the rivers and estuaries of the north, grilled so the skin goes crisp. Its name comes from an Aboriginal language and means large-scaled fish.",
        },
        image: "australia-barramundi",
      },
      {
        name: { tr: "Lamington", en: "Lamington" },
        desc: {
          tr: "Kare kesilmiş sünger kek çikolataya batırılıp hindistancevizine bulanır, bazen ortasına reçel konur. Okul ve dernek pazarlarının para toplama tatlısıdır.",
          en: "Squares of sponge cake dipped in chocolate and rolled in desiccated coconut, sometimes with jam through the middle. It is the fundraising cake of school and community stalls.",
        },
        image: "australia-lamington",
      },
      {
        name: { tr: "Pavlova", en: "Pavlova" },
        desc: {
          tr: "Dışı gevrek, içi lokum gibi yumuşak beze; üstüne krema ve meyve konur. Yeni Zelanda ile kimin icadı olduğu üzerine yüz yıllık bir anlaşmazlık var.",
          en: "A meringue crisp outside and marshmallow-soft within, topped with cream and fruit. Who invented it is a hundred-year disagreement with New Zealand.",
        },
        image: "australia-pavlova",
      },
      {
        name: { tr: "Flat white", en: "Flat white" },
        desc: {
          tr: "Espressonun üstüne ince köpüklü buharlanmış süt: cappuccinodan az köpüklü, latteden küçük. Melbourne ve Sydney kahve kültürünün ihraç ettiği içecek budur.",
          en: "Espresso under steamed milk with a thin layer of microfoam: less foam than a cappuccino, smaller than a latte. This is the drink the coffee culture of Melbourne and Sydney sent out into the world.",
        },
        image: "australia-flat-white",
      },
      {
        name: { tr: "Yerli malzemeler", en: "Native ingredients" },
        desc: {
          tr: "Macadamia, parmak limon, akasya tohumu, kakadu eriği ve limon mersin kırk bin yıllık bir mutfaktan geliyor ve son yıllarda tabaklara geri döndü. Birçoğu yerli topluluklarca yetiştirilip toplanıyor.",
          en: "Macadamia, finger lime, wattleseed, kakadu plum and lemon myrtle come from a forty-thousand-year-old cuisine and have returned to restaurant plates in recent years. Much of it is grown and harvested by Aboriginal communities.",
        },
        image: "australia-native",
      },
    ],
    doThere: [
      {
        name: { tr: "Büyük Set Resifi", en: "The Great Barrier Reef" },
        desc: {
          tr: "Cairns ve Port Douglas'tan günübirlik tekneler kalkıyor; şnorkelle de dalışla da görülüyor. Kasımdan Mayısa denizanası mevsimi, o aylarda koruyucu tulum veriliyor.",
          en: "Day boats leave from Cairns and Port Douglas, and the reef can be seen with a snorkel as well as with tanks. November to May is stinger season, and a protective suit is handed out in those months.",
        },
        image: "australia-the-great-barrier-reef",
      },
      {
        name: { tr: "Uluru ve Kata Tjuta", en: "Uluru and Kata Tjuta" },
        desc: {
          tr: "Kayanın çevresini dolaşan on kilometrelik patika gün doğumunda yürünüyor. Anangu halkı için kutsal bir yer: tırmanmak 2019'dan beri kapalı ve bazı bölümlerin fotoğrafı çekilmiyor.",
          en: "A ten-kilometre path runs around the base and is walked at sunrise. It is a sacred place for the Anangu: climbing has been closed since 2019 and certain sections are not to be photographed.",
        },
        image: "australia-uluru-and-kata-tjuta",
      },
      {
        name: { tr: "Great Ocean Road", en: "The Great Ocean Road" },
        desc: {
          tr: "Melbourne'den batıya uzanan kıyı yolu kireçtaşı kuleleri, yağmur ormanı ve sörf kasabalarından geçiyor. İki gün ayırmak gerekiyor; tek güne sıkıştırılınca yolun kendisi dışında bir şey kalmıyor.",
          en: "The coast road west of Melbourne passes limestone stacks, rainforest and surf towns. Give it two days; squeezed into one, nothing is left of it but the driving.",
        },
        image: "australia-the-great-ocean-road",
      },
      {
        name: { tr: "Sydney'in kıyı yürüyüşleri", en: "Sydney's coastal walks" },
        desc: {
          tr: "Bondi'den Coogee'ye uzanan altı kilometrelik patika koyları ve deniz havuzlarını birbirine bağlıyor; iki saat sürüyor. Limanın iki yakası arasında feribot da toplu taşıma sayılıyor.",
          en: "The six-kilometre path from Bondi to Coogee strings together coves and ocean pools and takes about two hours. The harbour ferries between the two shores count as public transport.",
        },
        image: "australia-sydney-s-coastal-walks",
      },
      {
        name: { tr: "Tasmanya", en: "Tasmania" },
        desc: {
          tr: "Adanın beşte biri milli park; Cradle Mountain ve Freycinet en çok yürünenleri. Hava anakaradan çok daha serin ve bir günde dört mevsim değiştirebiliyor.",
          en: "A fifth of the island is national park, with Cradle Mountain and Freycinet the most walked. The weather is far cooler than on the mainland and can run through four seasons in a day.",
        },
        image: "australia-tasmania",
      },
      {
        name: { tr: "Daintree yağmur ormanı", en: "The Daintree rainforest" },
        desc: {
          tr: "Yüz sekiz milyon yıllık orman resife kadar iniyor; ikisinin yan yana durduğu tek yer burası. Nehirlerde timsah var, levhalar ciddiye alınmalı ve suya girilmiyor.",
          en: "A forest a hundred and eighty million years old runs right down to the reef; this is the one place the two meet. There are crocodiles in the rivers, the signs are to be taken seriously and you do not go into the water.",
        },
        image: "australia-the-daintree-rainforest",
      },
      {
        name: { tr: "Melbourne'ün ara sokakları", en: "Melbourne's laneways" },
        desc: {
          tr: "Şehir merkezinin içinde iki kişinin yan yana sığdığı bir ara sokak ağı var; kahve kültürü, küçük galeriler ve bağımsız dükkânlar buraya sığınmış. Tramvay şehir merkezinde ücretsiz.",
          en: "Inside the city centre runs a network of lanes wide enough for two people abreast, where the coffee culture, small galleries and independent shops have taken shelter. The tram is free within the central zone.",
        },
        image: "australia-melbourne-s-laneways",
      },
    ],
    etiquette: [
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Gündelik ve rahat; şort ve parmak arası terlik çoğu yere giriyor ama bazı bar ve lokantada akşam kuralı var. Mayo plajda kalıyor. Ultraviyole yazın tehlikeli boyutta: geniş kenarlı şapka, kol kapatan bir şey ve gölgede bile krem gerekiyor.",
          en: "Casual and relaxed; shorts and thongs go most places, though some bars and restaurants have an evening rule. Swimwear stays at the beach. Ultraviolet is dangerous in summer: a wide-brimmed hat, something over the arms and sunscreen even in the shade.",
        },
      },
      {
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "El sıkışma ve adla hitap; unvan kullanılmıyor. Taksiye binince öne oturmak olağan, arkaya geçmek mesafe koymak gibi okunuyor. \"How ya going\" bir soru değil selam. Resmiyet ve hava atmak hoş karşılanmıyor.",
          en: "A handshake and first names; titles are not used. Sitting in the front of a taxi is ordinary and taking the back seat reads as keeping your distance. \"How ya going\" is a greeting rather than a question. Formality and showing off are not well received.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Beklenmiyor; ücretler buna göre belirlenmiş. Memnunsan yuvarlamak ya da yüzde on yeterli.",
          en: "Not expected, as wages are set accordingly. Rounding up or ten per cent is enough if you were pleased.",
        },
      },
      {
        icon: "sacred",
        name: { tr: "Aborjin alanları", en: "Aboriginal sites" },
        desc: {
          tr: "Bazı kaya oluşumları ve bölgeler kutsal sayılıyor; tırmanma ve fotoğraf yasağı olabiliyor. Levhalara uymak kuralın kendisi.",
          en: "Some rock formations and areas are sacred, and climbing or photography can be prohibited. The signs are the rule itself.",
        },
      },
      {
        icon: "sun",
        name: { tr: "Güneş", en: "The sun" },
        desc: {
          tr: "Ultraviyole seviyesi yazın tehlikeli boyutta; güneş kremi, şapka ve gölge ciddiye alınıyor. Bulutlu günde de yanma oluyor.",
          en: "The ultraviolet level is dangerous in summer, so sunscreen, a hat and shade are taken seriously. You burn on an overcast day too.",
        },
      },
    ],
  },
};

export function getCountryTravel(slug: string) {
  return countryTravel[slug];
}

export function hasCountryTravel(slug: string) {
  return slug in countryTravel;
}

// --- Ek diller (zh/hi/es/ar), modül yüklenirken birleştiriliyor ---
import { travelExtras } from "./country-travel-i18n";

for (const [slug, travel] of Object.entries(countryTravel)) {
  const extra = travelExtras[slug];
  if (!extra) continue;
  Object.assign(travel.whenNote, extra.whenNote);
  for (const section of ["food", "doThere", "etiquette"] as const) {
    const entries = travel[section];
    const exEntries = extra[section];
    if (!entries || !exEntries) continue;
    entries.forEach((entry, i) => {
      const ex = exEntries[i];
      if (!ex) return;
      Object.assign(entry.name, ex.name);
      Object.assign(entry.desc, ex.desc);
    });
  }
}
