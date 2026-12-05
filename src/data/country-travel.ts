import type { LocalizedText } from "@/types/country";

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
        name: { tr: "Avuç içi", en: "The open palm" },
        desc: {
          tr: "Beş parmağı açıp avucu birine doğru uzatmak hakaret sayılıyor. El sallarken avuç içini kendine çevirmek daha güvenli.",
          en: "Holding an open palm with the fingers spread towards someone is an insult. Waving with the palm turned towards yourself is safer.",
        },
      },
      {
        name: { tr: "Sofrada paylaşım", en: "Sharing at the table" },
        desc: {
          tr: "Yemekler ortaya gelir ve herkes aynı tabaklardan alır; kendi porsiyonunu sipariş etmek beklenmiyor. Hesap da çoğu zaman bölünmeden ödeniyor.",
          en: "Dishes arrive in the middle and everyone eats from the same plates; ordering your own portion is not the expectation. The bill is often paid whole rather than split.",
        },
      },
      {
        name: { tr: "Siesta saati", en: "The afternoon pause" },
        desc: {
          tr: "Öğleden sonra üç ile beş arası küçük dükkânlar kapalı olabiliyor ve bu saatte telefon açılmıyor. Programı buna göre kurmak gerekiyor.",
          en: "Between three and five in the afternoon small shops may be shut and calls are not made. It is worth planning around it.",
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
      },
      {
        name: { tr: "Mousakas", en: "Moussaka" },
        desc: {
          tr: "Patlıcan, kıyma ve beşamelin kat kat dizilip fırınlandığı tepsi yemeği. Dinlendirilip ılık yenir.",
          en: "Aubergine, minced meat and béchamel layered in a tray and baked. It is rested and eaten warm rather than hot.",
        },
      },
      {
        name: { tr: "Souvlaki ve gyros", en: "Souvlaki and gyros" },
        desc: {
          tr: "Şişte ya da döner şişte pişen et, pide ekmeğine sarılır: domates, soğan, yoğurt sosu ve içine konan patates kızartması.",
          en: "Meat from a skewer or a vertical spit, wrapped in flatbread with tomato, onion, yoghurt sauce and chips tucked inside.",
        },
      },
      {
        name: { tr: "Spanakopita", en: "Spanakopita" },
        desc: {
          tr: "Ispanak ve beyaz peynirin ince yufka arasına serildiği börek. Sabah da yenir, yolda da.",
          en: "Spinach and white cheese between thin sheets of pastry. Eaten at breakfast and on the move alike.",
        },
      },
      {
        name: { tr: "Izgara ahtapot", en: "Grilled octopus" },
        desc: {
          tr: "Güneşte kurutulduktan sonra kömürde pişirilen ahtapot; üstüne zeytinyağı ve kekik. Limanlarda mutat bir meze.",
          en: "Octopus dried in the sun then cooked over charcoal, finished with olive oil and oregano. A standing order in harbour towns.",
        },
      },
      {
        name: { tr: "Loukoumades", en: "Loukoumades" },
        desc: {
          tr: "Kızartılıp bal ve tarçınla servis edilen küçük hamur topları. Sıcak çıkar, hemen yenir.",
          en: "Small balls of dough fried and served with honey and cinnamon. They come out hot and are eaten straight away.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Akropolis ve Plaka'da sabah yürüyüşü", en: "A morning walk on the Acropolis and into Plaka" },
        desc: {
          tr: "Kapı açılır açılmaz çıkmak hem sıcaktan hem kalabalıktan kurtarır. İniş yolunda Plaka ve Anafiotika'nın dar sokakları var.",
          en: "Going up as the gate opens spares you both the heat and the crowd. The way down runs through the narrow lanes of Plaka and Anafiotika.",
        },
      },
      {
        name: { tr: "Varvakios halk pazarı", en: "The Varvakios market" },
        desc: {
          tr: "Atina'nın merkez hali: balık, et, baharat ve kuruyemiş. Şehrin mutfağının nereden beslendiği burada görünüyor.",
          en: "Athens' central market: fish, meat, spice and dried fruit. It shows where the city's cooking actually comes from.",
        },
      },
      {
        name: { tr: "Delfi antik alanı", en: "The sanctuary at Delphi" },
        desc: {
          tr: "Parnassos'un eteğinde, vadiye bakan taraçalara kurulmuş alan. Atina'dan günübirlik gidilebiliyor.",
          en: "A site built on terraces over the valley on the slope of Parnassos. It can be done as a day trip from Athens.",
        },
      },
      {
        name: { tr: "Meteora'da kaya üstü manastırlar", en: "The clifftop monasteries of Meteora" },
        desc: {
          tr: "Dik kaya sütunlarının tepesine kurulmuş yapılar. Aralarında yürüyüş patikaları var; araçla dolaşmak zorunlu değil.",
          en: "Buildings set on top of sheer rock pillars. Footpaths connect them, so you do not have to drive between them.",
        },
      },
      {
        name: { tr: "Selanik'te Ano Poli", en: "Ano Poli in Thessaloniki" },
        desc: {
          tr: "Yangından kurtulmuş yukarı mahalle: ahşap cumbalar, Bizans surları ve körfeze bakan bir sırt.",
          en: "The upper quarter that survived the fire: timber bay windows, Byzantine walls and a ridge looking over the gulf.",
        },
      },
      {
        name: { tr: "Samarya Boğazı yürüyüşü", en: "Walking the Samaria Gorge" },
        desc: {
          tr: "Girit'te bütün gün süren, denize inen boğaz yürüyüşü. Mayıs ile Ekim arasında açık oluyor.",
          en: "A full-day walk down a gorge to the sea in Crete. It is open roughly between May and October.",
        },
      },
      {
        name: { tr: "Feribotla ada atlamak", en: "Island hopping by ferry" },
        desc: {
          tr: "Adalar arası hatlar tek bir adada kalmak yerine birkaçını birleştirmeyi mümkün kılıyor. Rüzgârlı günlerde program esnek tutulmalı.",
          en: "Inter-island lines let you string several islands together instead of staying on one. On windy days keep the plan loose.",
        },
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
        name: { tr: "Masaya gelen tabaklar", en: "What arrives at the table" },
        desc: {
          tr: "Sipariş etmeden gelen ekmek, zeytin ve peynir ücretli; dokunmazsan hesaba yazılmıyor. İstemiyorsan geri göndermek normal.",
          en: "Bread, olives and cheese arrive unordered and are charged for; untouched, they come off the bill. Sending them back is perfectly normal.",
        },
      },
      {
        name: { tr: "İspanyolca", en: "Speaking Spanish" },
        desc: {
          tr: "Portekizce bilmiyorsan İngilizce denemek, İspanyolca konuşmaktan daha iyi karşılanıyor. İki dili karıştırmak hoş bir varsayım sayılmıyor.",
          en: "If you have no Portuguese, trying English lands better than speaking Spanish. Treating the two as interchangeable is not a welcome assumption.",
        },
      },
      {
        name: { tr: "Fado dinlerken", en: "While fado is played" },
        desc: {
          tr: "Şarkı başlayınca konuşma kesilir ve fotoğraf çekilmez. Alkış parça bitince gelir.",
          en: "When the singing starts, conversation stops and no photographs are taken. Applause comes at the end of the piece.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Yüzde beş ile on arası ya da yuvarlama yeterli. Kahve ve pasta için bozukluk bırakılıyor.",
          en: "Five to ten per cent, or simply rounding up, is enough. Small change is left for a coffee and a pastry.",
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
      },
      {
        name: { tr: "Pastel de nata", en: "Pastel de nata" },
        desc: {
          tr: "Çıtır yufka kabuk içinde yumurtalı krema, üstü ateşte kararmış. Üzerine tarçın ekmek isteğe bağlı.",
          en: "Egg custard in a crisp pastry shell, the top scorched in the oven. Cinnamon on top is optional.",
        },
      },
      {
        name: { tr: "Francesinha", en: "Francesinha" },
        desc: {
          tr: "Porto'nun katmanlı sıcak sandviçi: et, peynir, üstüne dökülen bira bazlı sos. Tek başına bir öğün.",
          en: "Porto's layered hot sandwich: meat, cheese and a beer-based sauce poured over it. A meal on its own.",
        },
      },
      {
        name: { tr: "Caldo verde", en: "Caldo verde" },
        desc: {
          tr: "İnce kıyılmış lahana ve patates çorbası, içinde bir dilim baharatlı sucuk. Kuzeyin kış yemeği.",
          en: "A soup of finely shredded cabbage and potato with a slice of spiced sausage. The north's winter dish.",
        },
      },
      {
        name: { tr: "Izgara sardalya", en: "Grilled sardines" },
        desc: {
          tr: "Kömürde pişirilip ekmek üstünde yenen sardalya. Haziran'da sokak kutlamalarının kokusu budur.",
          en: "Sardines cooked over charcoal and eaten on bread. In June this is what the street celebrations smell of.",
        },
      },
      {
        name: { tr: "Arroz de marisco", en: "Arroz de marisco" },
        desc: {
          tr: "Sulu bırakılan deniz mahsulü pilavı; tencereyle gelir, ortadan paylaşılır.",
          en: "Seafood rice kept deliberately soupy; it arrives in the pot and is shared from the middle.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Alfama'da tramvay hattını yürümek", en: "Walking the tram line through Alfama" },
        desc: {
          tr: "Lizbon'un en eski mahallesinde raylar dar sokaklardan geçiyor. Yol boyunca miradouro denen seyir terasları var.",
          en: "In Lisbon's oldest quarter the rails run through narrow lanes. Along the way are the viewing terraces called miradouros.",
        },
      },
      {
        name: { tr: "Sintra'da saraylar ve orman", en: "Palaces and forest at Sintra" },
        desc: {
          tr: "Lizbon'un hemen kuzeyinde, nemli bir mikro iklimde kurulmuş tepe yerleşimi. Yürüyerek dolaşmak araçla dolaşmaktan kolay.",
          en: "A hill settlement just north of Lisbon, set in a damp microclimate. Getting around on foot is easier than by car.",
        },
      },
      {
        name: { tr: "Porto'da Ribeira ve Douro", en: "Ribeira and the Douro in Porto" },
        desc: {
          tr: "Nehir kıyısındaki eski mahalle ve iki katlı demir köprü. Nehrin yukarısında bağların teraslandığı vadi başlıyor.",
          en: "The old riverside quarter and the two-level iron bridge. Upriver the valley of terraced vineyards begins.",
        },
      },
      {
        name: { tr: "Ulusal Çini Müzesi", en: "The National Tile Museum" },
        desc: {
          tr: "Lizbon'da azulejonun beş yüz yıllık seyrini gösteren koleksiyon. Bu uygulamadaki Portekiz imzasının karşılığı.",
          en: "A Lisbon collection tracing five centuries of azulejo. The counterpart to Portugal's signature in this app.",
        },
      },
      {
        name: { tr: "Óbidos'un surları", en: "The walls of Óbidos" },
        desc: {
          tr: "Tamamı surla çevrili küçük kasaba; duvarın üstünden tur atılabiliyor. Korkuluk yok, kenardan yürünmez.",
          en: "A small town entirely within its walls, which can be walked around on top. There is no railing, so keep off the edge.",
        },
      },
      {
        name: { tr: "Algarve'de kayalık koylar", en: "The cliff coves of the Algarve" },
        desc: {
          tr: "Güney kıyısında kumtaşı falezler ve denizden girilen mağaralar. Koylara çoğu zaman tekneyle ulaşılıyor.",
          en: "Sandstone cliffs and sea caves along the south coast. Most of the coves are reached by boat.",
        },
      },
      {
        name: { tr: "Nazaré'de dev dalga sezonu", en: "Big-wave season at Nazaré" },
        desc: {
          tr: "Deniz altındaki kanyon dalgaları olağanüstü yükseltiyor. Falezin üstündeki burçtan izlenir; Ekim-Mart arası.",
          en: "An undersea canyon drives the waves to extraordinary heights. They are watched from the headland fort, October to March.",
        },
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
        name: { tr: "Tapınak ve ev", en: "Temple and home" },
        desc: {
          tr: "Tapınağa ve eve girerken ayakkabı çıkarılıyor, tapınakta omuz ve diz kapalı oluyor. Sunağa sırtını dönerek oturmaktan kaçınılıyor.",
          en: "Shoes come off at a temple and at a home, and shoulders and knees stay covered inside a temple. You avoid sitting with your back to the altar.",
        },
      },
      {
        name: { tr: "Başa dokunmak", en: "Touching the head" },
        desc: {
          tr: "Yetişkinin ya da çocuğun başına dokunulmuyor; baş vücudun en saygıdeğer yeri sayılıyor. Ayakla bir şey göstermek de hoş karşılanmıyor.",
          en: "You do not touch anyone's head, child or adult; the head is held to be the most respected part of the body. Pointing at something with a foot is likewise not welcome.",
        },
      },
      {
        name: { tr: "İki elle", en: "With both hands" },
        desc: {
          tr: "Para, hediye ve kart iki elle veriliyor. Yaşça büyüğe bir şey uzatırken bu daha belirgin.",
          en: "Money, gifts and cards are passed with both hands. With an older person it matters more.",
        },
      },
      {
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
      },
      {
        name: { tr: "Bánh mì", en: "Banh mi" },
        desc: {
          tr: "Fransız bagetinin ince kabuklu yerel hâli; içine ciğer ezmesi, et, turşu sebze ve kişniş giriyor.",
          en: "The local, thin-crusted version of the French baguette, filled with pâté, meat, pickled vegetables and coriander.",
        },
      },
      {
        name: { tr: "Bún chả", en: "Bun cha" },
        desc: {
          tr: "Kömürde pişmiş domuz, soğuk erişte ve ayrı kâsede sulandırılmış sos. Hanoi'nin öğle yemeği.",
          en: "Charcoal-grilled pork, cold noodles and a thinned dipping sauce in a separate bowl. Hanoi's lunch.",
        },
      },
      {
        name: { tr: "Cao lầu", en: "Cao lau" },
        desc: {
          tr: "Yalnızca Hội An'da yapılan kalın erişte; suyunun belirli bir kuyudan geldiği söylenir.",
          en: "A thick noodle made only in Hoi An; its water is said to come from one particular well.",
        },
      },
      {
        name: { tr: "Gỏi cuốn", en: "Goi cuon" },
        desc: {
          tr: "Pirinç kâğıdına sarılmış, kızartılmamış taze rulo: erişte, ot, karides. Fıstık soslu yenir.",
          en: "Fresh, unfried rolls in rice paper: noodles, herbs, prawn. Eaten with a peanut sauce.",
        },
      },
      {
        name: { tr: "Cà phê trứng", en: "Ca phe trung" },
        desc: {
          tr: "Yumurta sarısı ve yoğunlaştırılmış sütün çırpılıp koyu kahvenin üstüne konduğu Hanoi içeceği. Kahveden çok tatlı.",
          en: "A Hanoi drink of egg yolk whipped with condensed milk and set over strong coffee. Closer to a dessert than to coffee.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Hanoi Eski Mahalle", en: "Hanoi's Old Quarter" },
        desc: {
          tr: "Her sokağın bir zanaata ayrıldığı eski ızgara. Göl çevresi sabah erken yürüyüş ve jimnastik saatidir.",
          en: "An old grid where each street was given over to one trade. The lakeside is for early-morning walking and exercise.",
        },
      },
      {
        name: { tr: "Lan Hạ koyunda tekne", en: "A boat in Lan Ha Bay" },
        desc: {
          tr: "Hạ Long'un hemen güneyindeki, aynı kireçtaşı adacıklarına sahip ama belirgin biçimde sakin koy.",
          en: "The bay just south of Ha Long, with the same limestone islets but noticeably quieter.",
        },
      },
      {
        name: { tr: "Hội An eski kenti", en: "The old town of Hoi An" },
        desc: {
          tr: "Araç girmeyen sokaklar, fenerler ve köprü. Ölçüye dikiş geleneği hâlâ sürüyor; birkaç gün kalmak gerekiyor.",
          en: "Car-free streets, lanterns and the bridge. The tradition of sewing to measure continues, and it takes a few days.",
        },
      },
      {
        name: { tr: "Huế'de sitadel", en: "The citadel at Hue" },
        desc: {
          tr: "Hendekle çevrili imparatorluk şehri ve içindeki yasak bölge. Nehir boyunca anıt mezarlar var.",
          en: "A moated imperial city with a forbidden enclosure inside it. Tombs line the river beyond.",
        },
      },
      {
        name: { tr: "Ninh Bình'de kürekli sandal", en: "A rowed boat at Ninh Binh" },
        desc: {
          tr: "Pirinç tarlalarının arasından yükselen kireçtaşı kayalıklar ve mağaralardan geçen sandal yolu. Kürek çoğu zaman ayakla çekiliyor.",
          en: "Limestone peaks rising out of rice fields and a boat route through caves. The rowing is often done with the feet.",
        },
      },
      {
        name: { tr: "Kuzeyde pirinç terasları", en: "Rice terraces in the north" },
        desc: {
          tr: "Sa Pa ve Hà Giang çevresinde dağ yamacına oyulmuş basamaklar. Eylül'de hasat öncesi sarıya dönüyor.",
          en: "Steps cut into mountain slopes around Sa Pa and Ha Giang. They turn gold before the September harvest.",
        },
      },
      {
        name: { tr: "Vạn Phúc ipek köyü", en: "The silk village of Van Phuc" },
        desc: {
          tr: "Hanoi'nin kenarında, tezgâhların hâlâ çalıştığı köy. Bu uygulamadaki Vietnam imzasının yerinde karşılığı.",
          en: "A village on the edge of Hanoi where the looms still run. The place behind Vietnam's signature in this app.",
        },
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
        name: { tr: "Mate kuralları", en: "The rules of mate" },
        desc: {
          tr: "Pipet karıştırılmaz, kabak sırayla aynı yönde dolaşır. Uzatılınca teşekkür etmek sıradan çıktığın anlamına geliyor.",
          en: "The straw is not stirred and the gourd goes round in order. Saying thank you when it reaches you means you are leaving the round.",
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
        name: { tr: "Akşam saati", en: "The hour of dinner" },
        desc: {
          tr: "Akşam yemeği dokuz buçuk ile on arasında başlıyor; sekizde lokanta çoğunlukla boş oluyor. Davete tam saatinde gitmek erken sayılıyor.",
          en: "Dinner starts between half past nine and ten, and at eight a dining room is usually empty. Arriving at an invitation on the hour counts as early.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Yüzde on nakit bırakılıyor; kartla eklenmesi çoğu yerde mümkün değil. Hesapta cubierto adında bir masa ücreti ayrıca çıkabiliyor.",
          en: "Ten per cent in cash, since adding it to the card is often not possible. The bill may also carry a cubierto, a separate cover charge.",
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
      },
      {
        name: { tr: "Empanada", en: "Empanada" },
        desc: {
          tr: "Bölgeye göre değişen küçük börek; kenarının nasıl kıvrıldığı içinde ne olduğunu söyler. Salta'nınki küçük ve baharatlı.",
          en: "A small pasty that changes by region; the way the edge is folded tells you what is inside. Salta's are small and spiced.",
        },
      },
      {
        name: { tr: "Milanesa", en: "Milanesa" },
        desc: {
          tr: "Galeta ununa bulanıp kızartılan ince et. Üstüne domates sosu ve peynir gelirse adı napolitana oluyor.",
          en: "Thin beef crumbed and fried. With tomato sauce and cheese on top it takes the name napolitana.",
        },
      },
      {
        name: { tr: "Choripán", en: "Choripan" },
        desc: {
          tr: "Kömürde pişmiş chorizo, ortadan yarılmış ekmek ve üstüne chimichurri. Sokağın ve stadın yemeği.",
          en: "Charcoal-grilled chorizo in a split roll with chimichurri over it. The food of the street and the stadium.",
        },
      },
      {
        name: { tr: "Provoleta", en: "Provoleta" },
        desc: {
          tr: "Kalın dilim provolone peynirinin ızgarada kabuk bağlayıncaya kadar eritilmesi. Asado'nun açılışı.",
          en: "A thick slice of provolone melted on the grill until it forms a crust. The opening of an asado.",
        },
      },
      {
        name: { tr: "Mate", en: "Mate" },
        desc: {
          tr: "İçecekten çok bir ritüel: aynı kabak ve aynı pipet sırayla dolaşır. Uzatıldığında teşekkür etmek sırayı bitirmek demektir.",
          en: "A ritual more than a drink: one gourd and one straw go round in turn. Saying thank you when it is handed to you means you are done.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Pazar günü San Telmo", en: "San Telmo on a Sunday" },
        desc: {
          tr: "Buenos Aires'te sokağa taşan antikacı ve zanaat pazarı; arnavut kaldırımı boyunca kilometrelerce sürüyor.",
          en: "An antique and craft market that spills into the street in Buenos Aires, running for blocks along the cobbles.",
        },
      },
      {
        name: { tr: "Bir milongaya gitmek", en: "Going to a milonga" },
        desc: {
          tr: "Tango gösterisi değil, halka açık dans gecesi. Bakışla davet edilir; izlemek de kabul gören bir katılım biçimi.",
          en: "Not a tango show but a public dance night. Invitations are made by eye, and watching counts as taking part.",
        },
      },
      {
        name: { tr: "Iguazú şelaleleri", en: "The Iguazu falls" },
        desc: {
          tr: "Orman içinde iki yüzü aşkın düşüşten oluşan sistem. Yürüyüş yolları hem üstten hem alttan geçiyor.",
          en: "A system of more than two hundred drops inside the forest. Walkways run both above and below them.",
        },
      },
      {
        name: { tr: "Perito Moreno buzulu", en: "The Perito Moreno glacier" },
        desc: {
          tr: "Göle inen ve önü düzenli olarak çöken buzul. Terasların üstünden saatlerce beklenip kopuş izleniyor.",
          en: "A glacier that runs into the lake and calves at its face. People wait on the walkways for hours to watch it break.",
        },
      },
      {
        name: { tr: "El Chaltén'den yürüyüş", en: "Walking from El Chalten" },
        desc: {
          tr: "Kasabadan doğrudan başlayan patikalar; araç gerekmiyor. Rüzgâr günü belirler, sabah erken çıkmak şart.",
          en: "Trails that start straight from the village, with no car needed. The wind decides the day, so leave early.",
        },
      },
      {
        name: { tr: "Mendoza'da bağ bölgesi", en: "The vineyard country at Mendoza" },
        desc: {
          tr: "And Dağları'nın eteğinde, kar suyuyla sulanan yüksek rakımlı bağlar. Arkada Aconcagua duruyor.",
          en: "High-altitude vineyards at the foot of the Andes, irrigated with snowmelt. Aconcagua stands behind them.",
        },
      },
      {
        name: { tr: "Quebrada de Humahuaca", en: "Quebrada de Humahuaca" },
        desc: {
          tr: "Kuzeyde, katmanları farklı renklerde görünen bir vadi ve boyunca dizilmiş yüksek köyler.",
          en: "A northern valley whose strata read in different colours, with high villages strung along it.",
        },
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
        name: { tr: "Kiliseye giriş", en: "Entering a church" },
        desc: {
          tr: "Omuz ve diz kapalı olmadan içeri alınmıyor; büyük kiliselerde kapıda uyarı levhası var. Atkı taşımak en pratik çözüm.",
          en: "You are not let in with shoulders or knees bare, and the larger churches post this at the door. Carrying a scarf is the practical answer.",
        },
      },
      {
        name: { tr: "Kahve saati", en: "When coffee is drunk" },
        desc: {
          tr: "Sütlü kahve sabah içeceği sayılır; öğleden sonra espresso içilir. Ayakta barda içmek oturmaktan ucuz.",
          en: "Milky coffee is a morning drink; after lunch it is espresso. Drinking standing at the bar costs less than sitting down.",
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
      },
      {
        name: { tr: "Taze makarna ve ragù", en: "Fresh pasta and ragù" },
        desc: {
          tr: "Yumurtalı hamurun elde açıldığı kuzey geleneği. Ragù saatlerce kısık ateşte durur ve geniş şeritli makarnaya tutunur.",
          en: "The northern tradition of egg dough rolled by hand. The ragù sits on a low flame for hours and clings to broad ribbons of pasta.",
        },
      },
      {
        name: { tr: "Risotto", en: "Risotto" },
        desc: {
          tr: "Nişastası yavaş yavaş çıkarılan kısa taneli pirinç. Akışkan kalması gerekir; tabakta durduğunda hafifçe yayılır.",
          en: "Short-grain rice whose starch is drawn out slowly. It should stay fluid and spread a little when it settles on the plate.",
        },
      },
      {
        name: { tr: "Cacio e pepe", en: "Cacio e pepe" },
        desc: {
          tr: "Üç malzeme: makarna, koyun peyniri, karabiber. Sos, haşlama suyunun nişastasıyla kuruluyor; zorluğu da burada.",
          en: "Three ingredients: pasta, sheep's cheese, black pepper. The sauce is built from the starch in the cooking water, which is where the difficulty lies.",
        },
      },
      {
        name: { tr: "Gelato", en: "Gelato" },
        desc: {
          tr: "Dondurmadan daha az hava, daha az yağ ve daha yüksek sıcaklıkta servis. Bu yüzden tadı daha yoğun gelir.",
          en: "Less air than ice cream, less fat, and served warmer. That is why the flavour reads stronger.",
        },
      },
      {
        name: { tr: "Aperitivo", en: "Aperitivo" },
        desc: {
          tr: "Akşamüstü içilen acımsı içecek ve yanında gelen küçük tabaklar. Yemek değil, yemeğe geçiş ritüeli.",
          en: "A bitter drink in the early evening and the small plates that come with it. Not a meal but the ritual of moving towards one.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Roma'da antik merkez", en: "The ancient centre of Rome" },
        desc: {
          tr: "Forum, Kolezyum ve Pantheon yürüme mesafesinde. Pantheon'un kubbesindeki açıklık hâlâ tek ışık kaynağı.",
          en: "The Forum, the Colosseum and the Pantheon are within walking distance. The opening in the Pantheon's dome is still its only light source.",
        },
      },
      {
        name: { tr: "Floransa'da Uffizi ve Duomo", en: "The Uffizi and the Duomo in Florence" },
        desc: {
          tr: "Rönesans resminin ana koleksiyonu ve kalıpsız dökülmüş kubbe. Kubbeye çıkış dar ve basamaklı.",
          en: "The core collection of Renaissance painting and a dome raised without formwork. The climb inside it is narrow and stepped.",
        },
      },
      {
        name: { tr: "Venedik'te erken sabah", en: "Early morning in Venice" },
        desc: {
          tr: "Günübirlikçiler gelmeden önceki iki saat şehri bambaşka gösteriyor. Vaporetto hattı sabah seyrek ve sessiz.",
          en: "The two hours before the day visitors arrive show a different city. The vaporetto runs sparse and quiet in the morning.",
        },
      },
      {
        name: { tr: "Pompeii", en: "Pompeii" },
        desc: {
          tr: "Külün altında kalmış sokaklar, dükkân tezgâhları ve duvar yazıları. Gölge az, erken saat ve su şart.",
          en: "Streets, shop counters and wall writing preserved under ash. There is little shade, so go early and carry water.",
        },
      },
      {
        name: { tr: "Amalfi kıyı yolu", en: "The Amalfi coast road" },
        desc: {
          tr: "Kayalığa oyulmuş virajlı yol ve basamaklarla inilen kasabalar. Otobüs sürmekten rahat; park yeri yok denecek kadar az.",
          en: "A winding road cut into the cliff and towns reached by steps. The bus is easier than driving; parking is all but nonexistent.",
        },
      },
      {
        name: { tr: "Toskana'da tepe kasabaları", en: "Hill towns in Tuscany" },
        desc: {
          tr: "Siena, San Gimignano ve çevresi; surlu meydanlar ve kule siluetleri. Aralarındaki yol manzaranın kendisi.",
          en: "Siena, San Gimignano and their surroundings: walled squares and skylines of towers. The road between them is the view itself.",
        },
      },
      {
        name: { tr: "Milano'da Brera", en: "Brera in Milan" },
        desc: {
          tr: "Tasarım ve yayıncılığın toplandığı mahalle; dar sokaklar, avlular ve resim galerisi. Nisan'da tasarım haftası şehri doldurur.",
          en: "The quarter where design and publishing gather: narrow streets, courtyards and the picture gallery. In April design week fills the city.",
        },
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
        name: { tr: "Dakiklik", en: "Punctuality" },
        desc: {
          tr: "Randevuya ve davete söylenen saatte gidilir; on dakika gecikme açıklama gerektiriyor. Tren ve otobüs de aynı mantıkla çalışıyor.",
          en: "You arrive at the hour given, for an appointment or an invitation; ten minutes late calls for an explanation. Trains and buses run on the same logic.",
        },
      },
      {
        name: { tr: "Pazar sessizliği", en: "Quiet on Sunday" },
        desc: {
          tr: "Pazar günü market ve çoğu dükkân kapalı; apartmanda matkap, çamaşır makinesi ve yüksek ses hoş karşılanmıyor. Alışverişi cumartesiden yapmak gerekiyor.",
          en: "On Sunday supermarkets and most shops are shut, and drilling, laundry or loud sound in a block of flats is not welcome. You shop on Saturday instead.",
        },
      },
      {
        name: { tr: "Kırmızı ışık", en: "The red light" },
        desc: {
          tr: "Yaya ışığı kırmızıyken, araç gelmiyor olsa bile karşıya geçilmiyor; özellikle çocuk varken uyarı alırsın. Bisiklet yoluna basmamak da aynı derecede önemli.",
          en: "You do not cross on a red pedestrian light even with no car in sight, and you will be told so if children are around. Keeping off the bike lane matters just as much.",
        },
      },
      {
        name: { tr: "Nakit", en: "Cash" },
        desc: {
          tr: "Küçük işletmelerin bir kısmı hâlâ yalnızca nakit alıyor. Yanında para bulundurmak, kartın çalışmadığı anı beklemekten kolay.",
          en: "A fair number of small places still take cash only. Carrying some is easier than discovering the card is not accepted.",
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
      },
      {
        name: { tr: "Bratwurst", en: "Bratwurst" },
        desc: {
          tr: "Bölgeye göre boyu ve baharatı değişen ızgara sosis. Nürnberg'inki parmak kadar, Türingiya'nınki uzun.",
          en: "A grilled sausage whose size and spicing change by region. Nuremberg's is finger-sized, Thuringia's long.",
        },
      },
      {
        name: { tr: "Schnitzel", en: "Schnitzel" },
        desc: {
          tr: "İnce dövülüp galeta ununa bulanmış et; kabuğun etten ayrı durması makbul sayılıyor.",
          en: "Meat beaten thin and crumbed; the crust standing slightly away from the meat is considered the mark of a good one.",
        },
      },
      {
        name: { tr: "Spätzle", en: "Spätzle" },
        desc: {
          tr: "Güneybatının yumurtalı hamur eriştesi; tahtadan kaynar suya kazınarak yapılıyor. Peynirlisi başlı başına bir yemek.",
          en: "The egg noodle of the south-west, scraped from a board into boiling water. The cheese version is a meal on its own.",
        },
      },
      {
        name: { tr: "Patates salatası", en: "Potato salad" },
        desc: {
          tr: "Kuzeyde mayonezli, güneyde et suyu ve sirkeyle. İki tarif arasındaki sınır ülkenin kendi şakası.",
          en: "Mayonnaise in the north, stock and vinegar in the south. The border between the two recipes is one of the country's own jokes.",
        },
      },
      {
        name: { tr: "Currywurst", en: "Currywurst" },
        desc: {
          tr: "Dilimlenmiş sosisin üstüne domates sosu ve köri tozu. Savaş sonrası Berlin'de doğmuş bir sokak yemeği.",
          en: "Sliced sausage under tomato sauce and curry powder. A street dish born in post-war Berlin.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Berlin'de Müze Adası", en: "Museum Island in Berlin" },
        desc: {
          tr: "Spree'nin ortasındaki adada beş müze yan yana. Çevresinde duvarın ayakta bırakılmış parçaları yürüyerek gezilebiliyor.",
          en: "Five museums side by side on an island in the Spree. The stretches of the Wall left standing nearby can be walked.",
        },
      },
      {
        name: { tr: "Dessau'da Bauhaus yapıları", en: "The Bauhaus buildings at Dessau" },
        desc: {
          tr: "Okulun kendi binası ve usta evleri; bu uygulamadaki Alman imzasının ortaya çıktığı yer. İçeri girilebiliyor.",
          en: "The school's own building and the masters' houses, where this app's German signature came from. You can go inside.",
        },
      },
      {
        name: { tr: "Ren vadisi", en: "The Rhine valley" },
        desc: {
          tr: "Nehre bakan bağ terasları ve sırtlardaki kaleler. Tekneyle ya da nehir boyu trenle geçilebiliyor.",
          en: "Terraced vineyards over the river and castles along the ridges. It can be done by boat or by the train that follows the bank.",
        },
      },
      {
        name: { tr: "Münih'te İngiliz Bahçesi", en: "The English Garden in Munich" },
        desc: {
          tr: "Şehir merkezindeki geniş park; içinden geçen yapay dalgada sörf yapılıyor. Yaz akşamları bahçe sofralarıyla doluyor.",
          en: "A large park in the city centre with a standing wave people surf. On summer evenings it fills with garden tables.",
        },
      },
      {
        name: { tr: "Kara Orman'da yürüyüş", en: "Walking in the Black Forest" },
        desc: {
          tr: "İşaretli patika ağı yüzlerce kilometre; köyden köye yürünebiliyor. Sis ve iğne yapraklı örtü adını açıklıyor.",
          en: "Hundreds of kilometres of waymarked path, village to village. The mist and the conifer cover explain the name.",
        },
      },
      {
        name: { tr: "Hamburg'da depo mahallesi", en: "The warehouse district in Hamburg" },
        desc: {
          tr: "Kanal üstüne kurulmuş tuğla depolar ve köprüler. Liman hâlâ çalışıyor; sabah feribotuyla içinden geçilebiliyor.",
          en: "Brick warehouses and bridges built over canals. The port still works, and the morning ferry runs right through it.",
        },
      },
      {
        name: { tr: "Saksonya İsviçresi", en: "Saxon Switzerland" },
        desc: {
          tr: "Dresden'in yakınında kumtaşı kuleleri ve aralarına asılmış köprü. Tırmanış ve yürüyüş rotaları iç içe.",
          en: "Sandstone towers near Dresden with a bridge slung between them. Climbing and walking routes run into each other.",
        },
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
        name: { tr: "Yemek saatleri", en: "Meal times" },
        desc: {
          tr: "Öğle yemeği ikide, akşam yemeği dokuz buçukta başlıyor. Sekizde açık lokanta aramak çoğu yerde sonuç vermiyor.",
          en: "Lunch starts at two and dinner at half past nine. Looking for a kitchen open at eight rarely works outside the tourist streets.",
        },
      },
      {
        name: { tr: "Katedral kıyafeti", en: "Dress in a cathedral" },
        desc: {
          tr: "Omuz ve diz kapalı olmadan girilmiyor; güneyde sıcakta bile bu kural uygulanıyor. İnce bir atkı yeterli.",
          en: "You are not admitted with shoulders or knees bare, and the rule holds in the southern heat too. A thin scarf covers it.",
        },
      },
      {
        name: { tr: "Gürültü", en: "Volume" },
        desc: {
          tr: "Barda ve sokakta konuşma sesi yüksektir, bu kabalık sayılmıyor. Buna karşılık gece geç saatte binaların avlusunda sessizlik bekleniyor.",
          en: "Voices are loud in a bar and on the street, and that is not rudeness. In the courtyard of a building late at night, though, quiet is expected.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Zorunlu değil; hesabı yuvarlamak ya da birkaç euro bırakmak yeterli. Kahve ve tapas için bozukluk âdet.",
          en: "Not obligatory: rounding the bill or leaving a couple of euros covers it. Small change is the habit for a coffee or tapas.",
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
      },
      {
        name: { tr: "Tortilla española", en: "Tortilla española" },
        desc: {
          tr: "Patates ve yumurtadan yapılan kalın omlet. Ortasının akışkan mı pişmiş mi olacağı ülkeyi ikiye bölen bir tartışma.",
          en: "A thick omelette of potato and egg. Whether the middle should run or be set is an argument that divides the country.",
        },
      },
      {
        name: { tr: "Paella", en: "Paella" },
        desc: {
          tr: "Valensiya kökenli, geniş ve sığ tavada pişen pirinç. Dibinde tutan kıtır tabaka aranan kısmı; öğlen yenir, akşam değil.",
          en: "Rice from Valencia cooked in a wide, shallow pan. The crust that catches at the bottom is the part people want, and it is eaten at lunch, not dinner.",
        },
      },
      {
        name: { tr: "Gazpacho", en: "Gazpacho" },
        desc: {
          tr: "Çiğ domates, salatalık, biber ve ekmekten yapılan soğuk çorba. Endülüs'ün sıcağına verilmiş pratik bir cevap.",
          en: "A cold soup of raw tomato, cucumber, pepper and bread. A practical answer to the heat of Andalusia.",
        },
      },
      {
        name: { tr: "Pulpo a la gallega", en: "Pulpo a la gallega" },
        desc: {
          tr: "Haşlanıp dilimlenen ahtapot, tahta tabakta kaya tuzu ve kırmızı biberle. Galiçya'nın pazar yemeği.",
          en: "Octopus boiled and sliced, served on a wooden plate with coarse salt and paprika. Galicia's market dish.",
        },
      },
      {
        name: { tr: "Churros ve sıcak çikolata", en: "Churros with hot chocolate" },
        desc: {
          tr: "Kızarmış hamur çubukları ve bardakta koyu çikolata. Kahvaltıda da yenir, gece yarısından sonra da.",
          en: "Fried dough sticks and thick chocolate in a cup. Eaten at breakfast and also well after midnight.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Granada'da Elhamra", en: "The Alhambra in Granada" },
        desc: {
          tr: "Avlular, su kanalları ve oyma alçı. Bu uygulamadaki geometri imzalarının aynı ailesi; bilet önceden gerekiyor.",
          en: "Courtyards, water channels and carved plaster. The same family as the geometry signatures in this app; the ticket must be bought ahead.",
        },
      },
      {
        name: { tr: "Córdoba'da Mezquita", en: "The Mezquita in Córdoba" },
        desc: {
          tr: "Çift katlı kemerlerin orman gibi sıralandığı yapı. Yanındaki avluda portakal ağaçları sıra sıra duruyor.",
          en: "A building where double-tier arches stand like a forest. The courtyard beside it is planted in rows of orange trees.",
        },
      },
      {
        name: { tr: "Barselona'da Gotik Mahalle", en: "The Gothic Quarter in Barcelona" },
        desc: {
          tr: "Dar sokaklar, küçük meydanlar ve Roma surunun kalıntıları. Yukarıda Park Güell'den şehir ve deniz birlikte görünüyor.",
          en: "Narrow lanes, small squares and the remains of the Roman wall. Higher up, Park Güell shows the city and the sea together.",
        },
      },
      {
        name: { tr: "Madrid'de Prado ve Retiro", en: "The Prado and the Retiro in Madrid" },
        desc: {
          tr: "Koleksiyondan çıkıp parka geçmek on dakika. Retiro'da kayık gölü ve cam köşk var.",
          en: "Ten minutes from the collection into the park. The Retiro has a boating lake and a glass pavilion.",
        },
      },
      {
        name: { tr: "Camino'nun bir etabı", en: "One stage of the Camino" },
        desc: {
          tr: "Bütün yolu yürümek gerekmiyor; işaretli etaplardan biri bir günde tamamlanabiliyor. Sarı oklar rotayı gösteriyor.",
          en: "You do not have to walk the whole way; one waymarked stage fits into a day. Yellow arrows mark the route.",
        },
      },
      {
        name: { tr: "Sevilla'da Alcázar", en: "The Alcázar in Seville" },
        desc: {
          tr: "Hâlâ kullanılan saray ve arkasındaki bahçeler. Çini yüzeyler Fas'takilerle aynı geometrik dili konuşuyor.",
          en: "A palace still in use and the gardens behind it. Its tiled surfaces speak the same geometric language as Morocco's.",
        },
      },
      {
        name: { tr: "San Sebastián'da pintxo gezisi", en: "A pintxo walk in San Sebastián" },
        desc: {
          tr: "Eski şehirde tezgâh tezgâh dolaşıp ayakta tek lokma yemek. Bir yerde oturulmuyor, sırada bekleniyor.",
          en: "Working counter to counter in the old town, eating one bite standing. You do not settle anywhere; you move along.",
        },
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
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Oturarak yenen restoranda yüzde on iki buçuk; pub'da içki için bahşiş verilmez. Hesapta service charge varsa üstüne eklenmiyor.",
          en: "Around twelve and a half per cent where you sit down to eat; no tip for a drink at the bar. If a service charge is on the bill, nothing is added.",
        },
      },
      {
        name: { tr: "Kıyafet kodu", en: "Dress codes" },
        desc: {
          tr: "Bazı kulüp, tiyatro ve lokantalarda yazılı kıyafet kuralı var; spor ayakkabı ve şort kapıda geri çevrilebiliyor. Gideceğin yere önceden bakmak gerekiyor.",
          en: "Some clubs, theatres and dining rooms keep a written dress code, and trainers or shorts can be turned away at the door. It is worth checking before you go.",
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
      },
      {
        name: { tr: "Fish and chips", en: "Fish and chips" },
        desc: {
          tr: "Hamura batırılıp kızartılan beyaz balık ve kalın patates. Kâğıttan, sirke dökerek yemek âdet.",
          en: "White fish in batter with thick-cut chips. The custom is to eat it from the paper with vinegar poured over.",
        },
      },
      {
        name: { tr: "Full breakfast", en: "The full breakfast" },
        desc: {
          tr: "Yumurta, sosis, domuz pastırması, fasulye, domates ve mantar aynı tabakta. Günün tek öğünü olarak tasarlanmış.",
          en: "Egg, sausage, bacon, beans, tomato and mushroom on one plate. Designed as the only meal of the day.",
        },
      },
      {
        name: { tr: "Afternoon tea", en: "Afternoon tea" },
        desc: {
          tr: "Çayın yanında scone, kaymak ve reçel. Kaymağın mı reçelin mi önce süreceği bölgesel bir anlaşmazlık.",
          en: "Tea with scones, clotted cream and jam. Whether the cream or the jam goes on first is a regional disagreement.",
        },
      },
      {
        name: { tr: "Etli turta", en: "Savoury pie" },
        desc: {
          tr: "Hamur içinde uzun pişmiş et ve sos; genelde bira ile yoğrulmuş dolgu. Kışın pub yemeği.",
          en: "Slow-cooked meat and gravy in pastry, the filling often built with ale. The winter pub dish.",
        },
      },
      {
        name: { tr: "Köri", en: "Curry" },
        desc: {
          tr: "Güney Asya mutfağının yerelleşmiş hâli; bazı tarifler doğrudan bu adalarda ortaya çıkmış. Cuma akşamının alışkanlığı.",
          en: "South Asian cooking localised, with some recipes invented on these islands outright. A Friday-night habit.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Londra'da ücretsiz müzeler", en: "The free museums of London" },
        desc: {
          tr: "Büyük koleksiyonların çoğunda giriş ücretsiz. Bir günde bitirmeye çalışmak yerine iki salon seçmek daha iyi sonuç veriyor.",
          en: "Most of the big collections are free to enter. Choosing two rooms works better than trying to finish one in a day.",
        },
      },
      {
        name: { tr: "Göller Bölgesi'nde yürüyüş", en: "Walking in the Lake District" },
        desc: {
          tr: "Göl kıyısı ve sırt rotaları iç içe; patikalar taş duvarlarla ayrılmış. Hava saat başı değişiyor.",
          en: "Lakeside and ridge routes run into each other, the paths divided by stone walls. The weather changes by the hour.",
        },
      },
      {
        name: { tr: "Cotswolds köyleri", en: "The Cotswolds villages" },
        desc: {
          tr: "Sarı kireçtaşından evler ve kırlardan geçen işaretli patikalar. Köyler arası yürüyerek gidilebilecek mesafede.",
          en: "Houses of yellow limestone and waymarked paths across the fields. The villages are close enough to walk between.",
        },
      },
      {
        name: { tr: "Snowdonia", en: "Snowdonia" },
        desc: {
          tr: "Galler'in kuzeyinde buzul vadileri ve taş ocağı kasabaları. Zirveye dişli trenle de çıkılabiliyor.",
          en: "Glacial valleys and quarry towns in north Wales. A rack railway also runs to the summit.",
        },
      },
      {
        name: { tr: "Bath'ta Roma hamamları", en: "The Roman baths at Bath" },
        desc: {
          tr: "Hâlâ sıcak su veren doğal kaynağın üstüne kurulmuş yapı. Çevresindeki şehir baştan sona aynı taştan.",
          en: "A complex built over a spring that still runs hot. The city around it is made of one stone throughout.",
        },
      },
      {
        name: { tr: "Cornwall kıyı patikası", en: "The Cornwall coast path" },
        desc: {
          tr: "Falez boyunca kesintisiz yürüyüş hattı; koylara inip çıkıyor. Rüzgâr yönü günün zorluğunu belirliyor.",
          en: "An unbroken walking line along the cliffs, dropping into coves and climbing out. The wind direction decides how hard the day is.",
        },
      },
      {
        name: { tr: "York surları", en: "The walls of York" },
        desc: {
          tr: "Şehri çevreleyen duvarın üstünde yürünebiliyor; iki saatte tur tamamlanıyor. İçeride ortaçağdan kalma dar sokaklar var.",
          en: "The wall around the city can be walked on top, a circuit of about two hours. Inside are narrow medieval lanes.",
        },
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
        name: { tr: "Hangi isim", en: "Which name" },
        desc: {
          tr: "İskoçya için İngiltere denmez; Britanya ya da İskoçya doğru olanı. Bu bir incelik değil, temel bir ayrım.",
          en: "Scotland is not England; Britain or Scotland is the right word. This is not a nicety but a basic distinction.",
        },
      },
      {
        name: { tr: "Sırayla ısmarlama", en: "Buying rounds" },
        desc: {
          tr: "Pub'da grupta herkes sırayla bütün masaya ısmarlıyor. Sıranı atlamak fark ediliyor.",
          en: "In a pub, each person in the group buys for the whole table in turn. Skipping your round is noticed.",
        },
      },
      {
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
      },
      {
        name: { tr: "Cullen skink", en: "Cullen skink" },
        desc: {
          tr: "Tütsülenmiş mezgit, patates ve sütle yapılan koyu çorba. Kuzeydoğu kıyısının balıkçı yemeği.",
          en: "A thick soup of smoked haddock, potato and milk. The fishing dish of the north-east coast.",
        },
      },
      {
        name: { tr: "Tütsülenmiş somon", en: "Smoked salmon" },
        desc: {
          tr: "Soğuk tütsüleme geleneği yüzyıllar öncesine dayanıyor. İnce dilimlenip ekşi mayalı ekmekle yeniyor.",
          en: "A cold-smoking tradition that goes back centuries. Sliced thin and eaten with sourdough.",
        },
      },
      {
        name: { tr: "Scotch broth", en: "Scotch broth" },
        desc: {
          tr: "Arpa, kök sebze ve kuzu etiyle uzun kaynatılan çorba. Kış boyunca ocakta duran türden.",
          en: "Barley, root vegetables and lamb simmered long. The kind of pot that stays on the stove through winter.",
        },
      },
      {
        name: { tr: "Shortbread", en: "Shortbread" },
        desc: {
          tr: "Un, tereyağı ve şekerden ibaret kalın kurabiye. Oranı üçe ikiye bir; başka malzeme girmiyor.",
          en: "A thick biscuit of nothing but flour, butter and sugar, in a ratio of three to two to one.",
        },
      },
      {
        name: { tr: "Yulaf lapası", en: "Porridge" },
        desc: {
          tr: "Tuzla pişirilen yulaf; şekerle yenmesi görece yeni bir alışkanlık. Soğuk sabahın yakıtı.",
          en: "Oats cooked with salt; eating it sweet is a relatively recent habit. Fuel for a cold morning.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Edinburgh'da Eski Şehir ve Arthur's Seat", en: "Edinburgh's Old Town and Arthur's Seat" },
        desc: {
          tr: "Kaleden aşağı inen sırt ve iki yanına açılan dar geçitler. Şehrin içindeki sönmüş yanardağa bir saatte çıkılıyor.",
          en: "A ridge running down from the castle with narrow closes opening off it. The extinct volcano inside the city takes about an hour to climb.",
        },
      },
      {
        name: { tr: "Skye Adası", en: "The Isle of Skye" },
        desc: {
          tr: "Dişli kaya sırtları, deniz kayalıkları ve ani sis. Yollar tek şeritli; geçiş ceplerinde sıra beklemek gerekiyor.",
          en: "Serrated ridges, sea cliffs and sudden mist. The roads are single-track, so you wait your turn in the passing places.",
        },
      },
      {
        name: { tr: "Glencoe", en: "Glencoe" },
        desc: {
          tr: "Buzulun oyduğu geniş vadi; yol boyunca dağlar iki yandan kapanıyor. Yürüyüş rotaları yolun kenarından başlıyor.",
          en: "A broad glacial valley where the mountains close in on both sides. The walking routes start at the roadside.",
        },
      },
      {
        name: { tr: "West Highland Way", en: "The West Highland Way" },
        desc: {
          tr: "Bir haftalık işaretli yürüyüş hattı. Tamamı yapılmadan bir ya da iki günlük etapları da yürünebiliyor.",
          en: "A waymarked route of about a week. Single days or two-day stages can be walked without doing the whole thing.",
        },
      },
      {
        name: { tr: "Orkney'de neolitik alanlar", en: "The neolithic sites on Orkney" },
        desc: {
          tr: "Piramitlerden eski taş yerleşimler ve çemberler. Ada rüzgârlı ve ağaçsız; mesafeler kısa.",
          en: "Stone settlements and circles older than the pyramids. The islands are windy and treeless, and the distances short.",
        },
      },
      {
        name: { tr: "Loch Lomond", en: "Loch Lomond" },
        desc: {
          tr: "Glasgow'a en yakın büyük göl; kıyı yolu ve adalar. Tren bırakıp yürümek için elverişli.",
          en: "The large loch nearest Glasgow, with a shore road and islands. Easy to reach by train and continue on foot.",
        },
      },
      {
        name: { tr: "Harris ve Lewis", en: "Harris and Lewis" },
        desc: {
          tr: "Dokumacıların evlerinde tezgâh başında çalıştığı adalar; bu uygulamadaki tweed imzasının geldiği yer. Plajları beklenmedik biçimde açık renk.",
          en: "Islands where weavers still work at looms in their own homes, the source of this app's tweed signature. The beaches are unexpectedly pale.",
        },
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
        name: { tr: "Sırayla ısmarlama", en: "Buying rounds" },
        desc: {
          tr: "Grupta sırayla bütün masaya içki ısmarlanıyor; kendine almak ve oturmak tuhaf karşılanıyor. İçmesen de sıranı almak kabul görür.",
          en: "In a group, drinks are bought for the whole table in turn; getting your own and sitting down looks odd. Taking your round counts even if you are not drinking.",
        },
      },
      {
        name: { tr: "Hangi ülke", en: "Which country" },
        desc: {
          tr: "Cumhuriyet ile Kuzey İrlanda ayrı; ikisini birbirinin yerine kullanmak dikkatli yaklaşılan bir konu. Emin değilsen ada demek güvenli.",
          en: "The Republic and Northern Ireland are separate, and using one for the other touches a careful subject. Saying the island is the safe option.",
        },
      },
      {
        name: { tr: "Sohbet", en: "Conversation" },
        desc: {
          tr: "Yabancıyla sohbet açmak olağan; kuyrukta ya da otobüste konuşulması rahatsızlık sayılmıyor. Kısa ve şakalı olması bekleniyor.",
          en: "Striking up a conversation with a stranger is ordinary; being spoken to in a queue or on a bus is not an intrusion. It is expected to be brief and light.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Restoranda yüzde on; barda içki için verilmiyor. Hesapta servis yazıyorsa üstüne eklenmiyor.",
          en: "Ten per cent in a restaurant; nothing for a drink at the bar. If service is on the bill, nothing is added.",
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
      },
      {
        name: { tr: "Soda bread", en: "Soda bread" },
        desc: {
          tr: "Mayasız, karbonat ve ekşi sütle kabaran ekmek. Yoğurma istemiyor; aynı gün yenmek üzere yapılıyor.",
          en: "Bread raised with bicarbonate and sour milk rather than yeast. It needs no kneading and is made to be eaten the same day.",
        },
      },
      {
        name: { tr: "Deniz mahsulü çorbası", en: "Seafood chowder" },
        desc: {
          tr: "Sütle yapılan koyu çorba; içinde midye, balık ve patates. Batı kıyısında her limanın kendi oranı var.",
          en: "A thick milk-based soup with mussels, fish and potato. Every harbour on the west coast has its own proportions.",
        },
      },
      {
        name: { tr: "Boxty", en: "Boxty" },
        desc: {
          tr: "Hem rendelenmiş hem haşlanmış patatesten yapılan tavada pişen ekmek. Kuzeyin kahvaltı parçası.",
          en: "A pan bread made from both grated and boiled potato. A breakfast item in the north.",
        },
      },
      {
        name: { tr: "İstiridye", en: "Oysters" },
        desc: {
          tr: "Batı kıyısının soğuk sularından; Eylül'de hasat mevsimi açılıyor. Siyah ekmek ve limonla yeniyor.",
          en: "From the cold water of the west coast, with the season opening in September. Eaten with brown bread and lemon.",
        },
      },
      {
        name: { tr: "Full Irish", en: "The full Irish" },
        desc: {
          tr: "Yumurta, sosis, pastırma ve iki tür kanlı sucuğun aynı tabakta buluştuğu kahvaltı. Öğlene kadar yetiyor.",
          en: "Egg, sausage, bacon and two kinds of pudding on one plate. It lasts until the afternoon.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Dublin'de kütüphane ve kanal yolu", en: "The library and the canal in Dublin" },
        desc: {
          tr: "Üniversitenin uzun salonu ve el yazması koleksiyonu; sonrasında kanal boyunca yürüyüş. Şehir yürüyerek geçilecek büyüklükte.",
          en: "The university's long room and its manuscript collection, then a walk along the canal. The city is small enough to cross on foot.",
        },
      },
      {
        name: { tr: "Wild Atlantic Way", en: "The Wild Atlantic Way" },
        desc: {
          tr: "Batı kıyısı boyunca uzanan işaretli rota; tamamı iki bin beş yüz kilometre. Bir bölümünü seçmek daha anlamlı.",
          en: "A waymarked route along the entire west coast, some two and a half thousand kilometres. Choosing one section makes more sense.",
        },
      },
      {
        name: { tr: "Moher Falezleri", en: "The Cliffs of Moher" },
        desc: {
          tr: "Okyanusa iki yüz metre dik inen kıyı. Rüzgâr kuvvetli; işaretli hattın dışına çıkılmıyor.",
          en: "A coast that drops two hundred metres straight to the ocean. The wind is strong and you stay inside the marked line.",
        },
      },
      {
        name: { tr: "Connemara", en: "Connemara" },
        desc: {
          tr: "Turbalık, göl ve taş duvarla bölünmüş arazi. Burada hâlâ günlük hayatta İrlandaca konuşuluyor.",
          en: "Bog, lake and land divided by stone wall. Irish is still spoken here in daily life.",
        },
      },
      {
        name: { tr: "Aran Adaları", en: "The Aran Islands" },
        desc: {
          tr: "Feribotla ulaşılan üç ada; bisikletle dolaşılıyor. Bu uygulamadaki Aran kazağı imzasının geldiği yer.",
          en: "Three islands reached by ferry and covered by bicycle. The source of this app's Aran sweater signature.",
        },
      },
      {
        name: { tr: "Ring of Kerry", en: "The Ring of Kerry" },
        desc: {
          tr: "Yarımadayı dolaşan halka yol; dağ geçidi ve kıyı art arda geliyor. Otobüsler saat yönünde gidiyor, tersine sürmek rahat.",
          en: "A loop road around the peninsula, mountain pass and coast in turn. The coaches go clockwise, so driving the other way is easier.",
        },
      },
      {
        name: { tr: "Donegal", en: "Donegal" },
        desc: {
          tr: "Kuzeybatıda falezler, kumullar ve dokuma atölyeleri. Bu uygulamadaki Donegal tweed imzasının yeri.",
          en: "Cliffs, dunes and weaving workshops in the north-west. The place behind this app's Donegal tweed signature.",
        },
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
        name: { tr: "Mesafe", en: "Distance" },
        desc: {
          tr: "Toplu taşımada boş koltuk varken yanına oturulmaz ve göz teması kısa tutulur. Bu soğukluk değil, alan tanıma biçimi.",
          en: "On public transport nobody sits beside you while a seat is free, and eye contact stays brief. This is not coldness but a way of giving space.",
        },
      },
      {
        name: { tr: "Doğada yürüme hakkı", en: "The right to roam" },
        desc: {
          tr: "Yasa açık araziye girmeye ve kamp kurmaya izin veriyor; karşılığında eve ne götürdüysen geri taşıyorsun. Çöp bırakmak en ağır ihlal.",
          en: "The law allows walking and camping on open land; in return you carry out whatever you carried in. Leaving rubbish is the worst breach of it.",
        },
      },
      {
        name: { tr: "Evde ayakkabı", en: "Shoes indoors" },
        desc: {
          tr: "Eve ayakkabıyla girilmiyor, kışın kapıda çıkarılıyor. Bu kural resmî davetlerde de geçerli.",
          en: "Shoes come off at the door, in winter without exception. The rule holds at formal invitations too.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Beklenmiyor, çünkü ücretler buna göre ayarlanmış. Memnunsan hesabı yuvarlamak yeterli.",
          en: "Not expected, because wages are set accordingly. Rounding the bill is enough if you were pleased.",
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
      },
      {
        name: { tr: "Brunost", en: "Brunost" },
        desc: {
          tr: "Peynir altı suyunun karamelize olana kadar kaynatılmasıyla yapılan kahverengi peynir. Tuzlu ve tatlı aynı anda; rendeyle ince kesiliyor.",
          en: "A brown cheese made by boiling whey until it caramelises. Salty and sweet at once, shaved thin with a slicer.",
        },
      },
      {
        name: { tr: "Fårikål", en: "Fårikål" },
        desc: {
          tr: "Koyun eti ve lahananın bütün karabiberle üst üste dizilip uzun pişirilmesi. Sonbaharın resmî yemeği sayılıyor.",
          en: "Mutton and cabbage layered with whole peppercorns and cooked long. Treated as the official dish of autumn.",
        },
      },
      {
        name: { tr: "Kjøttkaker", en: "Kjøttkaker" },
        desc: {
          tr: "Kalın köfteler, kahverengi sos ve bezelye. Ev yemeğinin karşılığı; kantinlerde de aynı.",
          en: "Thick meat patties with brown gravy and peas. The byword for home cooking, and the same in canteens.",
        },
      },
      {
        name: { tr: "Kalp şeklinde waffle", en: "Heart-shaped waffle" },
        desc: {
          tr: "İnce, yumuşak ve kalp dilimli; kaymak ve reçelle. Kahve molasının ayrılmaz parçası.",
          en: "Thin, soft and in joined hearts, served with sour cream and jam. Inseparable from the coffee break.",
        },
      },
      {
        name: { tr: "Karides", en: "Prawns" },
        desc: {
          tr: "Teknede haşlanıp rıhtımda kovayla satılan küçük karides. Ekmek, mayonez ve limonla açık havada soyularak yeniyor.",
          en: "Small prawns boiled on the boat and sold by the bucket on the quay. Peeled outdoors and eaten with bread, mayonnaise and lemon.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Geiranger ve Nærøy fiyortları", en: "The Geiranger and Nærøy fjords" },
        desc: {
          tr: "Dar, dik ve derin iki fiyort; duvarlarından şelaleler iniyor. Araba yerine feribottan bakmak daha iyi.",
          en: "Two narrow, sheer, deep fjords with waterfalls coming down the walls. Better seen from the ferry than from a car.",
        },
      },
      {
        name: { tr: "Bergen'de Bryggen", en: "Bryggen in Bergen" },
        desc: {
          tr: "Rıhtımdaki ahşap ticaret evleri sırası ve arkalarındaki dar geçitler. Şehir yılın üçte ikisinde yağmurlu.",
          en: "A row of wooden trading houses on the wharf with narrow passages behind them. The city is wet two thirds of the year.",
        },
      },
      {
        name: { tr: "Lofoten Adaları", en: "The Lofoten Islands" },
        desc: {
          tr: "Denizden dik çıkan granit duvarlar, balıkçı kulübeleri ve kurutma sehpaları. Yazın gece olmuyor.",
          en: "Granite walls rising straight from the sea, fishing cabins and drying racks. In summer the night never comes.",
        },
      },
      {
        name: { tr: "Preikestolen yürüyüşü", en: "The walk to Preikestolen" },
        desc: {
          tr: "Fiyorda altı yüz metre yükseklikten bakan düz kaya platformu. Gidiş dönüş dört saat; korkuluk yok.",
          en: "A flat rock platform six hundred metres above the fjord. Four hours there and back, with no railing.",
        },
      },
      {
        name: { tr: "Tromsø'da kuzey ışığı", en: "Northern lights at Tromsø" },
        desc: {
          tr: "Kutup dairesinin üstünde, şehirden çıkıp karanlığa gitmek gerekiyor. Bulut ihtimali görüntüden daha belirleyici.",
          en: "Above the Arctic Circle, which means leaving the city for the dark. Cloud cover decides more than the aurora does.",
        },
      },
      {
        name: { tr: "Oslo'da heykel parkı ve adalar", en: "The sculpture park and islands in Oslo" },
        desc: {
          tr: "Ücretsiz açık hava parkı ve fiyorttaki adalara giden şehir feribotu. İkisi aynı güne sığıyor.",
          en: "A free open-air park and the city ferry out to the islands in the fjord. Both fit into one day.",
        },
      },
      {
        name: { tr: "Atlantik Yolu", en: "The Atlantic Road" },
        desc: {
          tr: "Adacıkları birbirine bağlayan köprülerden oluşan kıyı yolu. Fırtınalı günlerde dalga yolun üstünden aşıyor.",
          en: "A coastal road of bridges linking small islands. On stormy days the waves come over it.",
        },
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
        name: { tr: "Camiye giriş", en: "Entering a mosque" },
        desc: {
          tr: "Çalışan camilere gayrimüslimler genelde alınmıyor; Kazablanka'daki büyük cami belirgin bir istisna. Medresesi ve avlusu gezilebilen yapılar ayrı.",
          en: "Working mosques are generally not open to non-Muslims, with the great mosque in Casablanca a clear exception. Buildings whose courtyard or school can be visited are a separate matter.",
        },
      },
      {
        name: { tr: "Giyim", en: "What to wear" },
        desc: {
          tr: "Omuz ve diz kapalı giyinmek her yerde daha rahat ettiriyor, özellikle küçük şehirlerde. Kıyı tatil yerlerinde kural daha gevşek.",
          en: "Covered shoulders and knees make everywhere easier, small towns especially. On the coastal resorts the expectation is looser.",
        },
      },
      {
        name: { tr: "Sağ el", en: "The right hand" },
        desc: {
          tr: "Yemek, para verme ve selamlaşma sağ elle yapılıyor. Ortak tabaktan sol elle almak hoş karşılanmıyor.",
          en: "Eating, handing money and greeting are done with the right hand. Taking from a shared dish with the left is not welcome.",
        },
      },
      {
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
      },
      {
        name: { tr: "Kuskus", en: "Couscous" },
        desc: {
          tr: "Buharda üç kez pişirilen irmik; üstüne sebze ve et. Geleneksel olarak Cuma günü yeniyor.",
          en: "Semolina steamed three times with vegetables and meat on top. Traditionally eaten on a Friday.",
        },
      },
      {
        name: { tr: "Harira", en: "Harira" },
        desc: {
          tr: "Domates, mercimek ve nohutla yapılan koyu çorba. Oruç ayında iftarın ilk kaşığı.",
          en: "A thick soup of tomato, lentil and chickpea. In the fasting month it is the first spoonful of the evening.",
        },
      },
      {
        name: { tr: "Pastilla", en: "Pastilla" },
        desc: {
          tr: "İnce yufka içinde etli dolgu, üstünde pudra şekeri ve tarçın. Tatlı ile tuzlunun aynı tabakta durması şaşırtıyor.",
          en: "A meat filling in thin pastry, dusted with icing sugar and cinnamon. Sweet and savoury on one plate surprises people.",
        },
      },
      {
        name: { tr: "Nane çayı", en: "Mint tea" },
        desc: {
          tr: "Yeşil çay, taze nane ve bol şeker; yüksekten dökülerek köpürtülüyor. İkram reddedilmiyor.",
          en: "Green tea, fresh mint and plenty of sugar, poured from a height to foam. The offer is not refused.",
        },
      },
      {
        name: { tr: "Msemen ve baghrir", en: "Msemen and baghrir" },
        desc: {
          tr: "Katmerli tava ekmeği ve gözenekli krep. İkisi de tereyağı ve balla, kahvaltıda.",
          en: "A layered pan bread and a crêpe full of holes. Both with butter and honey, at breakfast.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Marakeş'te medina", en: "The medina of Marrakesh" },
        desc: {
          tr: "Surlarla çevrili eski şehir ve akşamüstü canlanan büyük meydan. Sokaklar haritaya uymuyor; kaybolmak rotanın parçası.",
          en: "A walled old city and the great square that comes alive in the late afternoon. The lanes do not match the map; getting lost is part of it.",
        },
      },
      {
        name: { tr: "Fes'te tabakhaneler", en: "The tanneries of Fez" },
        desc: {
          tr: "Taş havuzlarda yüzyıllardır aynı yöntemle deri işleniyor. Bu uygulamadaki babuş imzasının çıktığı yer; koku keskin.",
          en: "Leather worked in stone vats by the same method for centuries. The source of this app's babouche signature, and the smell is sharp.",
        },
      },
      {
        name: { tr: "Chefchaouen", en: "Chefchaouen" },
        desc: {
          tr: "Rif Dağları'nda, duvarları maviye boyanmış kasaba. Yokuş çok; sabah ışığı dar sokaklarda en iyisi.",
          en: "A town in the Rif mountains with its walls painted blue. It is steep, and the morning light in the lanes is the best of it.",
        },
      },
      {
        name: { tr: "Erg Chebbi kumulları", en: "The Erg Chebbi dunes" },
        desc: {
          tr: "Sahra'nın kenarında yüz elli metreye çıkan kum tepeleri. Gündüz sıcak, gece soğuk; katman şart.",
          en: "Sand hills reaching a hundred and fifty metres at the edge of the Sahara. Hot by day and cold at night, so layer up.",
        },
      },
      {
        name: { tr: "Ait Ben Haddou", en: "Ait Ben Haddou" },
        desc: {
          tr: "Kerpiçten yapılmış, tepeye doğru tırmanan surlu yerleşim. Her yağmurdan sonra elden geçiriliyor.",
          en: "A fortified settlement of rammed earth climbing a hillside. It is repaired after every rain.",
        },
      },
      {
        name: { tr: "Essaouira", en: "Essaouira" },
        desc: {
          tr: "Sürekli rüzgâr alan Atlantik limanı; surlar, balıkçı tekneleri ve sörf. Yazın iç kesimden kaçanların yeri.",
          en: "An Atlantic port in constant wind: ramparts, fishing boats and surf. Where people escape the interior in summer.",
        },
      },
      {
        name: { tr: "Todra Boğazı", en: "The Todra Gorge" },
        desc: {
          tr: "İki yüz metre yükselen kaya duvarlarının arasından geçen dar vadi. Dibinde su ve palmiye var.",
          en: "A narrow valley between rock walls two hundred metres high, with water and palms at the bottom.",
        },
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
        name: { tr: "Selamlaşmaya ayrılan zaman", en: "The time a greeting takes" },
        desc: {
          tr: "Konuya girmeden önce hâl hatır soruluyor; bunu atlayıp doğrudan isteğe geçmek kaba bulunuyor. Yaşça büyükle selamlaşma daha uzun sürüyor.",
          en: "You ask after someone before coming to the point, and going straight to the request reads as rude. With an older person the greeting takes longer still.",
        },
      },
      {
        name: { tr: "Yaşa saygı", en: "Deference to age" },
        desc: {
          tr: "Büyüklere adla değil, aunty ya da uncle gibi hitapla sesleniliyor. Yoruba geleneğinde selamlaşırken hafifçe eğilmek ya da diz kırmak yaygın.",
          en: "Older people are addressed as aunty or uncle rather than by name. In Yoruba custom a slight bow or bend of the knee goes with the greeting.",
        },
      },
      {
        name: { tr: "Tören kıyafeti", en: "Dressing for an occasion" },
        desc: {
          tr: "Düğün ve kutlamada gösterişli giyinmek bekleniyor; sade kalmak ev sahibine saygısızlık gibi okunabiliyor. Davet edilen aynı kumaştan dikilmiş kıyafet de isteyebiliyor.",
          en: "At a wedding or a celebration, dressing up is expected and dressing down can read as a slight to the host. Guests are sometimes asked to have an outfit made from the same cloth.",
        },
      },
      {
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
      },
      {
        name: { tr: "Egusi çorbası", en: "Egusi soup" },
        desc: {
          tr: "Öğütülmüş kabak çekirdeğiyle koyulaştırılan, yeşillikli güveç. Dövülmüş yam ile elle yeniyor.",
          en: "A stew thickened with ground melon seed and full of greens. Eaten by hand with pounded yam.",
        },
      },
      {
        name: { tr: "Suya", en: "Suya" },
        desc: {
          tr: "Yer fıstığı ve baharat karışımına bulanıp şişte kızartılan ince et. Akşam sokak tezgâhlarının yemeği.",
          en: "Thin meat rubbed in a peanut and spice mix and grilled on skewers. The food of the evening street stall.",
        },
      },
      {
        name: { tr: "Moin moin", en: "Moin moin" },
        desc: {
          tr: "Börülcenin ezilip yaprağa sarılarak buharda pişirilmesi. Kahvaltıda da yan yemek olarak da çıkıyor.",
          en: "Beans blended, wrapped in leaves and steamed. It appears at breakfast and as a side alike.",
        },
      },
      {
        name: { tr: "Puff-puff", en: "Puff-puff" },
        desc: {
          tr: "Mayalı hamurun kızartılmış yuvarlakları; dışı kıtır, içi hafif tatlı. Her kutlamada tepsiyle duruyor.",
          en: "Fried rounds of yeasted dough, crisp outside and lightly sweet within. A tray of them sits at every celebration.",
        },
      },
      {
        name: { tr: "Pepper soup", en: "Pepper soup" },
        desc: {
          tr: "Berrak ama çok acı et ya da balık çorbası. Hasta olana da verilir, geceye de eşlik eder.",
          en: "A clear but fiercely hot broth of meat or fish. Given to the unwell and drunk late at night alike.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Lagos'ta sanat ve müzik sahnesi", en: "The art and music scene in Lagos" },
        desc: {
          tr: "Galeriler, kayıt stüdyoları ve tasarım atölyeleri adanın iki yakasına yayılmış. Trafik mesafeden önemli; saat seçimi şart.",
          en: "Galleries, recording rooms and design studios spread across both sides of the lagoon. Traffic matters more than distance, so pick your hour.",
        },
      },
      {
        name: { tr: "Osun-Osogbo kutsal korusu", en: "The Osun-Osogbo sacred grove" },
        desc: {
          tr: "Nehir boyunca uzanan orman ve içindeki heykeller; dünya mirası listesinde. İbadet alanı olduğu için sessizlik ve izin esas.",
          en: "Forest along the river with sculptures inside it, on the world heritage list. It is a place of worship, so quiet and permission come first.",
        },
      },
      {
        name: { tr: "Yankari milli parkı", en: "Yankari national park" },
        desc: {
          tr: "Ülkenin en büyük yaban hayatı rezervi; fil sürüleri ve sıcak su kaynağı. Kuru sezonda hayvanlar su başına iniyor.",
          en: "The country's largest wildlife reserve, with elephant herds and a warm spring. In the dry season the animals come down to the water.",
        },
      },
      {
        name: { tr: "Zuma Kayası", en: "Zuma Rock" },
        desc: {
          tr: "Abuja yakınında ovadan tek parça yükselen üç yüz metrelik monolit. Yol kenarından bakılıyor; tırmanış serbest değil.",
          en: "A three-hundred-metre monolith rising alone from the plain near Abuja. Seen from the roadside; climbing is not open.",
        },
      },
      {
        name: { tr: "Abeokuta'da Olumo Kayası", en: "Olumo Rock in Abeokuta" },
        desc: {
          tr: "Savaş zamanı sığınak olarak kullanılmış kaya oluşumu. Basamaklarla tepesine çıkılıyor, şehir bütün olarak görünüyor.",
          en: "A rock formation once used as shelter in wartime. Steps lead to the top, where the whole town is visible.",
        },
      },
      {
        name: { tr: "Idanre tepeleri", en: "The Idanre hills" },
        desc: {
          tr: "Altı yüzü aşkın basamakla çıkılan tepelerde terk edilmiş eski yerleşim. Sabah serininde çıkmak gerekiyor.",
          en: "An abandoned old settlement on hills reached by more than six hundred steps. Climb it in the cool of the morning.",
        },
      },
      {
        name: { tr: "Aralık'ta Calabar karnavalı", en: "The Calabar carnival in December" },
        desc: {
          tr: "Bir ay süren sokak geçit töreni; kostüm atölyeleri yıl boyu çalışıyor. Bu uygulamadaki tekstil imzalarının sokaktaki hâli.",
          en: "A month-long street parade whose costume workshops run all year. The textile signatures of this app, out on the street.",
        },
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
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Bir şey sormadan önce günaydın ya da merhaba deniyor; doğrudan soruya geçmek sert karşılanıyor. On bir resmî dil var, İngilizce her yerde iş görüyor.",
          en: "You say good morning or hello before asking anything; going straight to the question lands badly. There are eleven official languages, and English works everywhere.",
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
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Restoranda yüzde on ile on beş arası; benzincide ve park yerinde yardım edene bozukluk veriliyor. Bu işler çoğu yerde bahşişle dönüyor.",
          en: "Ten to fifteen per cent in a restaurant, and small change for whoever helps at a petrol station or a car park. In many places that work runs on tips.",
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
      },
      {
        name: { tr: "Bobotie", en: "Bobotie" },
        desc: {
          tr: "Baharatlı kıymanın üstüne yumurtalı karışım dökülüp fırınlanması; içinde kuru meyve var. Tatlı ile baharatlı bir arada.",
          en: "Spiced mince under a baked egg topping, with dried fruit inside. Sweet and spiced together.",
        },
      },
      {
        name: { tr: "Boerewors", en: "Boerewors" },
        desc: {
          tr: "Kişniş ve baharatla yapılan, spiral sarılan uzun sosis. Braai ateşinin değişmez parçası.",
          en: "A long sausage spiced with coriander and coiled in a spiral. A fixture of the braai fire.",
        },
      },
      {
        name: { tr: "Bunny chow", en: "Bunny chow" },
        desc: {
          tr: "Ekmeğin içi oyulup köriyle doldurulması. Durban'da Hint işçi topluluğundan çıkmış bir sokak yemeği.",
          en: "A loaf hollowed out and filled with curry. A street dish that came out of the Indian community in Durban.",
        },
      },
      {
        name: { tr: "Biltong", en: "Biltong" },
        desc: {
          tr: "Sirke ve kişnişle kürlenip havada kurutulan et. Jerky değil: pişirilmiyor, tütsülenmiyor.",
          en: "Meat cured with vinegar and coriander then air-dried. Not jerky: it is neither cooked nor smoked.",
        },
      },
      {
        name: { tr: "Malva pudingi", en: "Malva pudding" },
        desc: {
          tr: "Kayısı reçelli sıcak kek, üstüne krema sosu dökülüyor. Braai sonrası tatlısı.",
          en: "A warm apricot-jam sponge with cream sauce poured over. The pudding after a braai.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Cape Town'da Masa Dağı", en: "Table Mountain in Cape Town" },
        desc: {
          tr: "Şehrin arkasında düz tepeli dağ; yürüyerek ya da teleferikle çıkılıyor. Rüzgâr teleferiği sık kapatıyor, planı esnek tut.",
          en: "A flat-topped mountain behind the city, reached on foot or by cable car. Wind closes the cable car often, so keep the plan loose.",
        },
      },
      {
        name: { tr: "Ümit Burnu ve kıyı yolu", en: "The Cape of Good Hope and the coast road" },
        desc: {
          tr: "Yarımada boyunca kayalığa oyulmuş yol, penguen kolonisi ve burnun ucu. Bir günde tamamlanıyor.",
          en: "A road cut into the cliff along the peninsula, a penguin colony and the point itself. It fits into one day.",
        },
      },
      {
        name: { tr: "Kruger milli parkı", en: "Kruger national park" },
        desc: {
          tr: "Kendi aracınla girilebilen büyük park; yollar işaretli ve kamp alanları kapalı. Sabah ve akşamüstü hayvan en hareketli.",
          en: "A large park you can drive yourself, with marked roads and fenced camps. Animals are most active early and late.",
        },
      },
      {
        name: { tr: "Garden Route", en: "The Garden Route" },
        desc: {
          tr: "Kıyı boyunca ormanlar, lagünler ve kumullar. Araba kiralamadan yapılması zor bir rota.",
          en: "Forest, lagoon and dune along the coast. A route that is hard to do without a car.",
        },
      },
      {
        name: { tr: "Drakensberg'de yürüyüş", en: "Walking in the Drakensberg" },
        desc: {
          tr: "Bazalt duvarlar, şelaleler ve kaya resimleri. Yaz öğleden sonraları ani fırtına geliyor; erken yürümek şart.",
          en: "Basalt walls, waterfalls and rock paintings. Summer afternoons bring sudden storms, so walk early.",
        },
      },
      {
        name: { tr: "Robben Adası", en: "Robben Island" },
        desc: {
          tr: "Cape Town açığında, hapishaneye dönüştürülmüş ada. Ulaşım feribotla ve hava şartına bağlı.",
          en: "An island off Cape Town turned into a prison. Reached by ferry and dependent on the weather.",
        },
      },
      {
        name: { tr: "Namaqualand'da kır çiçekleri", en: "The wildflowers of Namaqualand" },
        desc: {
          tr: "Ağustos-Eylül'de yarı çöl birkaç hafta boyunca baştan başa çiçek açıyor. Çiçekler güneş görünce açılıyor; öğleye doğru gitmeli.",
          en: "In August and September the semi-desert flowers end to end for a few weeks. The blooms open with the sun, so go towards midday.",
        },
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
        name: { tr: "Selamlaşma", en: "Greeting" },
        desc: {
          tr: "Tanışırken ve ayrılırken herkesle tek tek selamlaşılıyor; gruba toptan el sallamak eksik kalıyor. Kadınlarla ve tanıdıklar arasında yanaktan tek öpücük olağan.",
          en: "You greet and take leave of each person individually; one wave at the group falls short. A single kiss on the cheek is ordinary with women and between people who know each other.",
        },
      },
      {
        name: { tr: "Ölüler Günü", en: "Day of the Dead" },
        desc: {
          tr: "Bu bir yas değil anma günü, ama yine de özel bir gün. Mezarlıkta aileleri ve sunakları fotoğraflamadan önce izin isteniyor.",
          en: "It is a day of remembrance rather than mourning, but a private one all the same. In the cemetery you ask before photographing families or altars.",
        },
      },
      {
        name: { tr: "Esnek zaman", en: "Elastic time" },
        desc: {
          tr: "Sosyal davette söylenen saat yaklaşık; yarım saat sonra gelmek normal. İş randevusunda aynı esneklik geçerli değil.",
          en: "For a social invitation the hour given is approximate, and arriving half an hour later is normal. The same flexibility does not apply to a business appointment.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Restoranda yüzde on ile on beş arası; market poşetini taşıyana ve park görevlisine bozukluk veriliyor. Nakit bulundurmak gerekiyor.",
          en: "Ten to fifteen per cent in a restaurant, and small change for whoever bags your shopping or watches the car. You need to carry cash.",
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
      },
      {
        name: { tr: "Mole poblano", en: "Mole poblano" },
        desc: {
          tr: "Yirmiyi aşkın malzemeyle yapılan koyu sos; içinde biber, baharat ve çikolata var. Hazırlığı bir güne yayılıyor.",
          en: "A dark sauce of more than twenty ingredients, chilli and spice and chocolate among them. Making it takes the better part of a day.",
        },
      },
      {
        name: { tr: "Tamal", en: "Tamales" },
        desc: {
          tr: "Mısır hamurunun yaprağa sarılıp buharda pişirilmesi. Sabah erken tezgâhlarda; yaprak yenmiyor.",
          en: "Corn dough wrapped in a leaf and steamed. Sold from early morning stalls; the leaf is not eaten.",
        },
      },
      {
        name: { tr: "Pozole", en: "Pozole" },
        desc: {
          tr: "İri mısır taneleriyle yapılan çorba; masada turp, marul ve limonla kişiselleştiriliyor. Kutlama yemeği.",
          en: "A soup of large hominy kernels, finished at the table with radish, lettuce and lime. A celebration dish.",
        },
      },
      {
        name: { tr: "Chiles en nogada", en: "Chiles en nogada" },
        desc: {
          tr: "Doldurulmuş biberin üstüne ceviz sosu ve nar. Yalnızca Ağustos-Eylül'de, malzemesi aynı anda bulunduğunda yapılıyor.",
          en: "A stuffed chilli under walnut sauce and pomegranate. Made only in August and September, when the ingredients overlap.",
        },
      },
      {
        name: { tr: "Cochinita pibil", en: "Cochinita pibil" },
        desc: {
          tr: "Annatto ve acı portakalla marine edilip muz yaprağında toprak altında pişen domuz. Yucatán'ın yemeği.",
          en: "Pork marinated in annatto and sour orange, cooked underground in banana leaf. The dish of Yucatán.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Mexico City'de Antropoloji Müzesi", en: "The Anthropology Museum in Mexico City" },
        desc: {
          tr: "Kolomb öncesi kültürlerin ana koleksiyonu; Chapultepec parkının içinde. Yarım gün ayırmak gerekiyor.",
          en: "The main collection of pre-Columbian cultures, inside Chapultepec park. Allow half a day.",
        },
      },
      {
        name: { tr: "Teotihuacán", en: "Teotihuacan" },
        desc: {
          tr: "Şehrin kuzeyinde, iki büyük piramit ve aralarındaki geniş yol. Gölge yok; sabah erken ve şapkayla.",
          en: "Two great pyramids and the broad avenue between them, north of the city. There is no shade, so go early and wear a hat.",
        },
      },
      {
        name: { tr: "Oaxaca'da zanaat köyleri", en: "The craft villages around Oaxaca" },
        desc: {
          tr: "Dokuma, çömlek ve ahşap oyma köy köy ayrılmış; her biri tek işi yapıyor. Bu uygulamadaki rebozo ve huipil imzalarının yeri.",
          en: "Weaving, pottery and woodcarving divided village by village, each doing one thing. The home of this app's rebozo and huipil signatures.",
        },
      },
      {
        name: { tr: "Chichén Itzá ve cenoteler", en: "Chichen Itza and the cenotes" },
        desc: {
          tr: "Piramit ve çevresindeki doğal yer altı su kuyuları. Öğleden önce gidip sıcakta suya girmek mantıklı sıra.",
          en: "The pyramid and the natural sinkholes around it. Going before midday and swimming in the heat is the sensible order.",
        },
      },
      {
        name: { tr: "Guanajuato sokakları", en: "The streets of Guanajuato" },
        desc: {
          tr: "Vadiye kurulmuş, renkli ve dik bir şehir; trafiğin bir kısmı yeraltı tünellerinden geçiyor. Yürümek merdiven demek.",
          en: "A steep, coloured city in a ravine, with part of the traffic running through tunnels underneath. Walking means stairs.",
        },
      },
      {
        name: { tr: "Bakır Kanyon treni", en: "The Copper Canyon train" },
        desc: {
          tr: "Sierra Madre'yi aşan hat; köprüler ve tüneller boyunca bir gün sürüyor. Kanyon sistemi Büyük Kanyon'dan geniş.",
          en: "A line crossing the Sierra Madre, a full day of bridges and tunnels. The canyon system is wider than the Grand Canyon.",
        },
      },
      {
        name: { tr: "Kral kelebek ormanları", en: "The monarch butterfly forests" },
        desc: {
          tr: "Kasım-Mart arasında milyonlarca kelebek köknar ormanına yerleşiyor; dallar ağırlıktan eğiliyor. Sessiz durmak gerekiyor.",
          en: "From November to March millions of butterflies settle in the fir forest, bending the branches with their weight. You keep quiet there.",
        },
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
        name: { tr: "İki elle", en: "With both hands" },
        desc: {
          tr: "Para, kart, hediye ve içecek iki elle veriliyor ve alınıyor; tek elle uzatmak özensiz sayılıyor. Yaşça büyükle bu daha belirgin.",
          en: "Money, cards, gifts and drinks are given and received with both hands; one hand reads as careless. With an older person it matters more.",
        },
      },
      {
        name: { tr: "İçki âdeti", en: "Pouring and drinking" },
        desc: {
          tr: "Kendi bardağını kendin doldurmazsın, karşındakininkini doldurursun. Büyüğünün yanında içerken baş hafifçe yana çevriliyor.",
          en: "You do not fill your own glass but the other person's. Drinking beside someone older, you turn your head slightly away.",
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
        name: { tr: "Yaş ve hitap", en: "Age and address" },
        desc: {
          tr: "Yaş hitabı belirliyor; bu yüzden tanışmada yaş sorulması meraktan değil. İsimle değil unvanla seslenmek yaygın.",
          en: "Age sets the form of address, which is why it is asked on meeting and is not idle curiosity. People are called by title rather than by name.",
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
      },
      {
        name: { tr: "Bibimbap", en: "Bibimbap" },
        desc: {
          tr: "Pilavın üstüne ayrı ayrı dizilen sebzeler, et ve yumurta; acı biber ezmesiyle karıştırılıyor. Taş kapta dibi tutuyor.",
          en: "Vegetables, meat and egg arranged separately over rice and mixed in with chilli paste. In a stone bowl the base crisps.",
        },
      },
      {
        name: { tr: "Bulgogi ve galbi", en: "Bulgogi and galbi" },
        desc: {
          tr: "Masadaki ızgarada pişirilen marine et. Marul yaprağına sarıp sarımsak ve ezmeyle yemek âdet.",
          en: "Marinated meat cooked on a grill set into the table. The custom is to wrap it in lettuce with garlic and paste.",
        },
      },
      {
        name: { tr: "Tteokbokki", en: "Tteokbokki" },
        desc: {
          tr: "Silindir pirinç keklerinin acı-tatlı sosta pişmesi. Sokak tezgâhının en yaygın tabağı.",
          en: "Cylinders of rice cake simmered in a sweet-hot sauce. The commonest plate at a street stall.",
        },
      },
      {
        name: { tr: "Samgyetang", en: "Samgyetang" },
        desc: {
          tr: "Ginseng ve pirinçle doldurulmuş bütün piliç çorbası. Yazın en sıcak günlerinde içiliyor; mantık sıcağı sıcakla karşılamak.",
          en: "A whole young chicken stuffed with ginseng and rice in broth. Eaten on the hottest days of summer, on the logic of meeting heat with heat.",
        },
      },
      {
        name: { tr: "Banchan", en: "Banchan" },
        desc: {
          tr: "Ana yemekle birlikte gelen küçük yan tabaklar; ücretsiz ve çoğu zaman tazeleniyor. Sayısı sofranın ciddiyetini gösteriyor.",
          en: "The small side dishes that come with the main, free and often refilled. How many there are shows how serious the table is.",
        },
      },
    ],
    doThere: [
      {
        name: { tr: "Seul'de Bukchon ve saraylar", en: "Bukchon and the palaces in Seoul" },
        desc: {
          tr: "Geleneksel hanok evlerinin sıralandığı yokuş mahalle ve yanındaki saray alanı. Hanbok giyenler saraya ücretsiz giriyor.",
          en: "A sloping quarter of traditional hanok houses beside the palace grounds. Anyone in hanbok enters the palace free.",
        },
      },
      {
        name: { tr: "Gyeongju", en: "Gyeongju" },
        desc: {
          tr: "Eski başkent; höyük mezarlar, göl ve tapınaklar şehrin içine dağılmış. Duvarsız bir açık hava müzesi gibi.",
          en: "The old capital, with burial mounds, a lake and temples scattered through the town. Like an open-air museum without walls.",
        },
      },
      {
        name: { tr: "Jeju Adası ve Hallasan", en: "Jeju Island and Hallasan" },
        desc: {
          tr: "Volkanik ada; kıyı yürüyüş hatları ve ortadaki sönmüş krater. Deniz kadınlarının dalış geleneği hâlâ sürüyor.",
          en: "A volcanic island with coastal walking routes and an extinct crater at its centre. The tradition of the diving women continues.",
        },
      },
      {
        name: { tr: "Busan'da Gamcheon ve sahil", en: "Gamcheon and the shore in Busan" },
        desc: {
          tr: "Yamaca basamak basamak kurulmuş renkli mahalle ve aşağıda balık hali. Şehir dağla deniz arasına sıkışmış.",
          en: "A coloured quarter stepped up the hillside with the fish market below. The city is wedged between mountain and sea.",
        },
      },
      {
        name: { tr: "Seoraksan milli parkı", en: "Seoraksan national park" },
        desc: {
          tr: "Granit zirveler ve tapınaklar; Ekim'de yapraklar kuzeyden güneye renk değiştiriyor. Hafta sonu patikalar kalabalık.",
          en: "Granite peaks and temples, with the leaves turning from north to south in October. The paths are crowded at weekends.",
        },
      },
      {
        name: { tr: "Andong'da geleneksel köy", en: "The traditional village at Andong" },
        desc: {
          tr: "Hâlâ içinde yaşanan tarihî köy; ahşap evler ve nehir kıyısındaki yamaç. Maske dansı geleneği buradan.",
          en: "A historic village still lived in, of wooden houses on a bend of the river. The mask dance tradition comes from here.",
        },
      },
      {
        name: { tr: "Sınır bölgesi turu", en: "A tour of the border zone" },
        desc: {
          tr: "Seul'den yarım günde gidilen askersizleştirilmiş şerit. Kimlik zorunlu, rota ve fotoğraf kuralları katı.",
          en: "The demilitarised strip, half a day from Seoul. Identification is required and the rules on route and photography are strict.",
        },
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
      },
      {
        name: { tr: "Lahmacun", en: "Lahmacun" },
        desc: {
          tr: "Kâğıt inceliğinde hamura kıyma, biber ve maydanoz sürülüp taş fırında dakikalar içinde pişirilir. Limon sıkılıp roka konur ve dürülerek yenir.",
          en: "Minced meat, pepper and parsley spread over paper-thin dough and baked in a stone oven in minutes. Lemon is squeezed over it, rocket is laid on, and it is rolled up to eat.",
        },
      },
      {
        name: { tr: "Menemen", en: "Menemen" },
        desc: {
          tr: "Sivri biber ve domates yağda ezilene kadar pişirilir, üstüne yumurta kırılır. Katı mı akışkan mı olacağı sofranın en eski tartışmasıdır.",
          en: "Long green peppers and tomatoes cooked down in oil until they collapse, with eggs broken in on top. Whether it should be set or runny is the oldest argument at the table.",
        },
      },
      {
        name: { tr: "Zeytinyağlılar", en: "The olive-oil dishes" },
        desc: {
          tr: "Enginar, taze fasulye, yaprak sarma ve imam bayıldı gibi sebze yemekleri zeytinyağıyla pişirilip soğuk yenir. Ege mutfağının omurgası budur ve çoğu etsizdir.",
          en: "Artichoke, green beans, stuffed vine leaves and stuffed aubergine, cooked in olive oil and eaten cold. This is the backbone of Aegean cooking and most of it has no meat in it.",
        },
      },
      {
        name: { tr: "Pide", en: "Pide" },
        desc: {
          tr: "Kayık biçiminde açılan hamurun içine kıyma, kaşar ya da pastırma konup fırınlanır. Dilimlenip elle alınır, çatal beklenmez.",
          en: "Dough opened into a boat shape and baked with minced meat, cheese or cured beef inside. It is cut into strips and picked up by hand; no one waits for a fork.",
        },
      },
      {
        name: { tr: "Künefe", en: "Künefe" },
        desc: {
          tr: "Tel tel kadayıfın arasına tuzsuz peynir konup bakır tepside iki yüzü de kızartılır, sıcakken şerbetlenir. Peynirin uzaması tazeliğin işareti sayılır.",
          en: "Shredded pastry packed around unsalted cheese, fried on both sides in a copper tray and soaked in syrup while hot. Cheese that pulls into threads is read as the sign it was made fresh.",
        },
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
        name: { tr: "Çay ikramı", en: "The offer of tea" },
        desc: {
          tr: "Dükkânda ya da evde gelen çay satış değil ağırlamadır. Kabul etmek nazik sayılır; içmek istemiyorsan teşekkür edip bırakmak da sorun değil.",
          en: "Tea in a shop or a home is hospitality, not a sale. Accepting is the polite move, and leaving the glass untouched after thanking them is fine too.",
        },
      },
      {
        name: { tr: "Evde ayakkabı", en: "Shoes indoors" },
        desc: {
          tr: "Eve ayakkabıyla girilmez; kapıda terlik hazır bekler. Bu kural ev sahibinin söylemesini beklemeden uygulanır.",
          en: "Shoes are not worn inside a home; slippers wait at the door. You do this without being asked.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Lokantada hesabın yüzde onu nakit bırakılır, kartla eklenmez. Taksi ve kahvede yuvarlamak yeter.",
          en: "In a restaurant, ten per cent in cash, left on the table rather than added to the card. Rounding up is enough for a taxi or a coffee.",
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
      },
      {
        name: { tr: "Galette", en: "Galette" },
        desc: {
          tr: "Bretanya'nın karabuğday krebi: tuzlu, gri renkli ve ince. İçine yumurta, jambon ve peynir konup dört kenarı katlanır, tatlı krepin aksine öğün yerine geçer.",
          en: "Brittany's buckwheat crêpe: savoury, grey and thin. Egg, ham and cheese go in and the four edges are folded over; unlike the sweet crêpe it stands in for a meal.",
        },
      },
      {
        name: { tr: "Bœuf bourguignon", en: "Bœuf bourguignon" },
        desc: {
          tr: "Sığır eti kırmızı şarapta, soğan ve mantarla saatlerce ağır ateşte pişirilir. Burgonya'nın köy yemeğiyken restoran menülerine taşındı.",
          en: "Beef braised for hours in red wine with onions and mushrooms over a low flame. It began as Burgundy village cooking and moved onto restaurant menus.",
        },
      },
      {
        name: { tr: "Bouillabaisse", en: "Bouillabaisse" },
        desc: {
          tr: "Marsilya'nın balıkçı çorbası: satılmayan kaya balıkları, safran ve rezeneyle kaynatılır. Suyu önce ekmekle, balığı sonra ayrı tabakta gelir.",
          en: "Marseille's fishermen's soup: the rock fish that did not sell, simmered with saffron and fennel. The broth comes first with bread, the fish after it on its own plate.",
        },
      },
      {
        name: { tr: "Eritilmiş peynir sofraları", en: "The melted-cheese table" },
        desc: {
          tr: "Alplerde kış yemeği: tekerlek peynir ateşte eritilip patates ve turşunun üstüne kazınır ya da tencerede eritilip ekmek batırılır. Masada birlikte pişirilir, servis beklenmez.",
          en: "Winter food in the Alps: a wheel of cheese melted at the fire and scraped over potatoes and pickles, or melted in a pot for bread to be dipped in. It is cooked at the table together; nobody waits to be served.",
        },
      },
      {
        name: { tr: "Tarte Tatin", en: "Tarte Tatin" },
        desc: {
          tr: "Elmalar tereyağı ve şekerde karamelize edilip üstüne hamur örtülür, fırından çıkınca tepsi ters çevrilir. Adı, kazayla ters pişirdiği söylenen iki kız kardeşten gelir.",
          en: "Apples caramelised in butter and sugar, covered with pastry and turned out upside down after baking. It is named after two sisters said to have baked it the wrong way round by accident.",
        },
      },
    ],
    etiquette: [
      {
        name: { tr: "Önce selam", en: "Greet before you speak" },
        desc: {
          tr: "Dükkâna, fırına ya da asansöre girince önce bonjour denir, sonra konuşulur. Bunu atlamak sorunun kendisinden daha kaba bulunuyor.",
          en: "In a shop, a bakery or a lift you say bonjour first and ask afterwards. Skipping it reads as ruder than whatever you were going to ask.",
        },
      },
      {
        name: { tr: "Kilisede kıyafet", en: "Dress in a church" },
        desc: {
          tr: "İbadete açık kiliselerde omuz ve diz kapalı olur, şapka çıkarılır. Turistik olanlarda da ayin saatinde sessizlik bekleniyor.",
          en: "In churches still used for worship, shoulders and knees stay covered and hats come off. Even in the touristed ones, silence is expected during a service.",
        },
      },
      {
        name: { tr: "Sofra düzeni", en: "At the table" },
        desc: {
          tr: "Eller masanın üstünde durur, kucakta değil. Ekmek tabağa değil masaya konur ve yemekle birlikte yenir.",
          en: "Hands stay on the table rather than in your lap. Bread goes on the table rather than on a plate, and is eaten with the meal.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Servis yasa gereği hesaba dahil; ayrıca bırakmak zorunlu değil. Memnun kaldıysan birkaç euro yuvarlanıyor.",
          en: "Service is included by law, so nothing extra is required. If you were pleased, a couple of euros is the usual gesture.",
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
      },
      {
        name: { tr: "Ramen", en: "Ramen" },
        desc: {
          tr: "Saatlerce kaynatılan et ya da balık suyunda erişte; her bölgenin kendi suyu ve tuzu var. Hızlı yenir, sesli içilmesi kusur sayılmaz.",
          en: "Noodles in a broth simmered for hours from meat or fish; every region has its own stock and its own salt. It is eaten fast, and slurping is not a fault.",
        },
      },
      {
        name: { tr: "Okonomiyaki", en: "Okonomiyaki" },
        desc: {
          tr: "Lahana ve hamur karışımı sacda pişirilen kalın gözleme. Adı \"ne istersen\" demek; içine konacak malzemeyi yiyen seçer, çoğu yerde masadaki sacda kendi pişirir.",
          en: "A thick savoury pancake of cabbage and batter cooked on a hot plate. The name means \"what you like\": the eater picks what goes in, and in many places cooks it on the plate set into the table.",
        },
      },
      {
        name: { tr: "Tempura", en: "Tempura" },
        desc: {
          tr: "Karides ve sebze buz gibi sulu hamura batırılıp kısa sürede kızartılır; hamur ince ve neredeyse renksiz kalmalı. Tuz ya da hafif sosla yenir.",
          en: "Prawns and vegetables dipped in an ice-cold thin batter and fried briefly; the coating should stay light and almost colourless. It is eaten with salt or a light dipping sauce.",
        },
      },
      {
        name: { tr: "Soba", en: "Soba" },
        desc: {
          tr: "Karabuğday eriştesi; kışın sıcak suda, yazın soğuk ve tahta tepside, yanında batırılacak sosla gelir. Erişteyi kaynatan su sonunda içecek olarak sunulur.",
          en: "Buckwheat noodles; hot in broth in winter, cold on a wooden tray in summer with a sauce to dip them in. The water the noodles were boiled in is served at the end as a drink.",
        },
      },
      {
        name: { tr: "Wagashi ve matça", en: "Wagashi and matcha" },
        desc: {
          tr: "Fasulye ezmesi ve pirinç unundan yapılan küçük tatlılar mevsime göre biçim ve renk değiştirir. Çayın acısını dengelemek için önce tatlı yenir.",
          en: "Small sweets of bean paste and rice flour that change shape and colour with the season. The sweet is eaten first, to balance the bitterness of the tea.",
        },
      },
    ],
    etiquette: [
      {
        name: { tr: "Ayakkabı", en: "Shoes" },
        desc: {
          tr: "Eve, geleneksel konağa, tapınağın tahta zeminine ve bazı lokantalara ayakkabıyla girilmiyor. Delik olmayan çorapla gezmek işi kolaylaştırıyor.",
          en: "Shoes come off at a home, a traditional inn, a temple's wooden floor and some restaurants. Socks without holes make the day easier.",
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
        name: { tr: "Çubuklar", en: "Chopsticks" },
        desc: {
          tr: "Çubuklar pirince dik saplanmaz ve çubuktan çubuğa yemek geçirilmez; ikisi de cenaze töreniyle ilişkili. Kullanılmadığında tabağın kenarına yatırılıyor.",
          en: "Chopsticks are not stood upright in rice and food is not passed chopstick to chopstick; both belong to funeral rites. At rest they lie across the edge of the dish.",
        },
      },
      {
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
      },
      {
        name: { tr: "Dim sum", en: "Dim sum" },
        desc: {
          tr: "Bambu sepetlerde buharda pişen küçük tabaklar sabah ve öğlen çayla gelir. Kantonca \"yam cha\" yani çay içmek denir; asıl olan sofrada geçirilen süredir.",
          en: "Small plates steamed in bamboo baskets, brought with tea through the morning and midday. In Cantonese it is called yam cha, drinking tea: the point is the time spent at the table.",
        },
      },
      {
        name: { tr: "Mapo tofu", en: "Mapo tofu" },
        desc: {
          tr: "Siçuan'ın imzası: tofu, fermente bakla ezmesi ve Siçuan biberiyle pişer. Biber acıyı, Siçuan tanesi dilde uyuşmayı verir; ikisi birlikte \"málà\" diye anılır.",
          en: "Sichuan's signature: tofu cooked with fermented broad bean paste and Sichuan pepper. The chilli gives heat, the peppercorn gives a numbing tingle; together they are called málà.",
        },
      },
      {
        name: { tr: "Xiaolongbao", en: "Xiaolongbao" },
        desc: {
          tr: "Buharda pişen küçük börekler içinde et suyu taşır: jöleleşmiş suyu hamura koyup pişirince sıvıya döner. Kaşıkta açıp suyunu içmeden ısırmamak gerekir.",
          en: "Small steamed parcels that carry broth inside: the stock is set to jelly, folded into the dough and turns liquid as it cooks. Open it on a spoon and drink the broth before biting.",
        },
      },
      {
        name: { tr: "Hot pot", en: "Hot pot" },
        desc: {
          tr: "Masanın ortasındaki kaynar tencereye herkes kendi etini ve sebzesini daldırır. Tencere çoğu yerde ikiye bölünür: bir yanı acı, bir yanı sade.",
          en: "Everyone dips their own meat and vegetables into a pot boiling in the middle of the table. In most places the pot is split in two: one side fiery, one side plain.",
        },
      },
      {
        name: { tr: "El çekme erişte", en: "Hand-pulled noodles" },
        desc: {
          tr: "Tek parça hamur defalarca ikiye katlanıp çekilerek yüzlerce tele ayrılır. Kuzeybatıda sığır suyu, kişniş ve acı yağla gelir; sipariş verirken erişte kalınlığı seçilir.",
          en: "One piece of dough folded and pulled again and again until it becomes hundreds of strands. In the north-west it comes in beef broth with coriander and chilli oil, and you choose the thickness when you order.",
        },
      },
    ],
    etiquette: [
      {
        name: { tr: "Ödeme", en: "Paying" },
        desc: {
          tr: "Günlük ödemelerin neredeyse tamamı telefon uygulamasıyla; nakit kabul ediliyor ama para üstü sorun olabiliyor. Gitmeden ödeme yöntemini çözmek gerekiyor.",
          en: "Almost all daily payment goes through a phone app; cash is accepted but change can be a problem. Sort out how you will pay before you go.",
        },
      },
      {
        name: { tr: "Çubuklar", en: "Chopsticks" },
        desc: {
          tr: "Çubuklar pirince dik saplanmıyor; bu sunuyu hatırlattığı için hoş karşılanmıyor. Ortak tabaktan alırken servis çubuğu varsa o kullanılıyor.",
          en: "Chopsticks are not stood upright in rice, as it recalls an offering to the dead. Where serving chopsticks are provided, those are used for the shared dishes.",
        },
      },
      {
        name: { tr: "İki elle kart", en: "Cards with both hands" },
        desc: {
          tr: "Kartvizit ve belge iki elle veriliyor, alınınca hemen cebe konmayıp okunuyor. Bu iş hayatında belirgin bir incelik.",
          en: "A business card or document is handed over with both hands, and is read rather than pocketed at once. In working life this is a noticed courtesy.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Genel olarak beklenmiyor ve bazı yerlerde geri veriliyor. Turist otelleri ve rehberler bunun dışında kalıyor.",
          en: "Generally not expected, and in some places handed back. Tourist hotels and guides are the exception.",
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
      },
      {
        name: { tr: "Masala dosa", en: "Masala dosa" },
        desc: {
          tr: "Pirinç ve mercimek hamuru bir gece mayalanıp sacda kâğıt inceliğinde pişirilir, içine baharatlı patates konur. Güneyin kahvaltısıdır, yanında hindistancevizi ezmesi gelir.",
          en: "Rice and lentil batter left overnight to ferment, then spread paper-thin on a griddle and folded over spiced potato. It is the breakfast of the south, served with coconut chutney.",
        },
      },
      {
        name: { tr: "Biryani", en: "Biryani" },
        desc: {
          tr: "Baharatlı et ya da sebze basmati pirinciyle kat kat dizilip ağzı hamurla kapatılan tencerede buharında pişirilir. Her şehrin kendi tarifi ve o tarifi savunan bir tarafı var.",
          en: "Spiced meat or vegetables layered with basmati rice and steamed in a pot sealed shut with dough. Every city has its own version, and a side that will defend it.",
        },
      },
      {
        name: { tr: "Chaat", en: "Chaat" },
        desc: {
          tr: "Sokak atıştırmalığı ailesi: çıtır hamur, patates, nohut, yoğurt, demirhindi ve nane sosu bir arada. Ekşi, tatlı, acı ve tuzlu aynı lokmada bulunur.",
          en: "A family of street snacks: crisp pastry, potato, chickpea, yoghurt, tamarind and mint sauce together. Sour, sweet, hot and salty all land in the same mouthful.",
        },
      },
      {
        name: { tr: "Tandır ekmekleri", en: "The tandoor breads" },
        desc: {
          tr: "Naan, roti, paratha ve kulça: kimi kil fırının duvarına yapıştırılır, kimi sacda katlanarak pişer. Yemek çatalla değil, ekmeğin parçasıyla alınır.",
          en: "Naan, roti, paratha and kulcha: some slapped onto the wall of a clay oven, some folded and cooked on a griddle. Food is lifted with a piece of bread, not a fork.",
        },
      },
      {
        name: { tr: "Masala chai", en: "Masala chai" },
        desc: {
          tr: "Çay, süt, şeker, zencefil ve kakule birlikte kaynatılır, yükseklerden bardağa aktarılarak köpürtülür. Günün her saatinde ve küçük bardaklarda içilir.",
          en: "Tea, milk, sugar, ginger and cardamom boiled together, then poured from a height to froth it. It is drunk at any hour of the day and in small glasses.",
        },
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
        name: { tr: "Sağ el", en: "The right hand" },
        desc: {
          tr: "Yemek yemek, para vermek ve bir şey uzatmak sağ elle yapılıyor. Sol el temizlik için ayrılmış sayılıyor.",
          en: "Eating, handing over money and passing anything are done with the right hand. The left is considered reserved for washing.",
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
      },
      {
        name: { tr: "Pão de queijo", en: "Pão de queijo" },
        desc: {
          tr: "Manyok nişastası ve peynirle yapılan küçük yuvarlak ekmekler; içi lastik gibi esner, dışı ince kabuk tutar. Un içermez, kahvaltıda sıcak yenir.",
          en: "Small round breads of cassava starch and cheese; the inside is springy and chewy, the outside takes a thin crust. There is no wheat in them, and they are eaten warm at breakfast.",
        },
      },
      {
        name: { tr: "Moqueca", en: "Moqueca" },
        desc: {
          tr: "Balık ya da karides hindistancevizi sütü, dendê yağı, domates ve kişnişle kil güveçte pişirilir. Bahia ile Espírito Santo bu yemeğin asıl hâli üzerine hâlâ tartışır.",
          en: "Fish or prawns cooked in a clay pot with coconut milk, dendê palm oil, tomato and coriander. Bahia and Espírito Santo still argue over which version is the real one.",
        },
      },
      {
        name: { tr: "Churrasco", en: "Churrasco" },
        desc: {
          tr: "Güneyin çoban geleneği: kalın et parçaları kaba tuzla şişe geçirilip köz üstünde yavaş çevrilir. Masaya şişle gelir, istediğin kadar kesilir.",
          en: "The south's herding tradition: thick cuts salted coarsely, run onto a skewer and turned slowly over embers. It comes to the table on the skewer and is carved as much as you want.",
        },
      },
      {
        name: { tr: "Açaí kâsesi", en: "Açaí bowl" },
        desc: {
          tr: "Amazon palmiyesinin donmuş meyvesi ezilip kâsede yenir. Kuzeyde tuzlu, balık ve manyokla; güney sahilinde tatlı, muz ve granolayla gelir.",
          en: "The frozen fruit of an Amazon palm, pulped and eaten from a bowl. In the north it is savoury, with fish and cassava; on the southern coast it is sweet, with banana and granola.",
        },
      },
      {
        name: { tr: "Brigadeiro", en: "Brigadeiro" },
        desc: {
          tr: "Yoğunlaştırılmış süt, kakao ve tereyağı koyulaşana kadar pişirilip yuvarlanır, çikolata tanesine bulanır. Doğum günü sofrasının değişmez parçasıdır.",
          en: "Condensed milk, cocoa and butter cooked down until thick, rolled into balls and coated in chocolate sprinkles. No birthday table is laid without it.",
        },
      },
    ],
    etiquette: [
      {
        name: { tr: "Yakınlık", en: "Closeness" },
        desc: {
          tr: "Konuşurken mesafe kısa, dokunmak ve kucaklamak olağan. Geri çekilmek mesafe koymak gibi okunabiliyor.",
          en: "People stand close, and touching and hugging are ordinary. Stepping back can read as putting up distance.",
        },
      },
      {
        name: { tr: "El işareti", en: "A hand sign" },
        desc: {
          tr: "Başparmak ve işaret parmağıyla yapılan halka işareti kaba sayılıyor; tamam demek için başparmak kullanılıyor.",
          en: "The ring made with thumb and forefinger is an obscenity here; the thumbs-up is what means yes.",
        },
      },
      {
        name: { tr: "Plaj kıyafeti", en: "Beachwear" },
        desc: {
          tr: "Mayo ve şort plajda ve sahil yolunda kalıyor; market ve lokantaya girerken üstüne bir şey giyiliyor. Bu Rio'da bile geçerli.",
          en: "Swimwear stays on the beach and the seafront; you put something on to enter a shop or a restaurant. That holds even in Rio.",
        },
      },
      {
        name: { tr: "Hesap", en: "The bill" },
        desc: {
          tr: "Hesaba genellikle yüzde on servis ekleniyor ve ödenmesi bekleniyor. Üstüne ayrıca bırakmak gerekmiyor.",
          en: "A ten per cent service charge is usually added and is expected to be paid. Nothing further is needed on top.",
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
      },
      {
        name: { tr: "Clam chowder", en: "Clam chowder" },
        desc: {
          tr: "New England'ın deniz tarağı çorbası: süt, patates ve tuzlu domuzla koyulaştırılır, kraker ufalanıp üstüne dökülür. Manhattan usulü domatesli olanı kuzeyde hakaret sayılır.",
          en: "New England's clam soup, thickened with milk, potato and salt pork, with crackers crumbled over it. The Manhattan version, made with tomato, is taken as an insult further north.",
        },
      },
      {
        name: { tr: "Gumbo", en: "Gumbo" },
        desc: {
          tr: "Louisiana'nın güveci: un ve yağ koyu kahve rengi olana kadar kavrulur, üstüne bamya, biber ve deniz ürünü ya da sucuk eklenir. Batı Afrika, Fransız ve yerli mutfağın kesiştiği yer.",
          en: "Louisiana's stew: flour and fat stirred until the roux goes dark brown, then okra, peppers and either seafood or sausage. It is where West African, French and Indigenous cooking meet.",
        },
      },
      {
        name: { tr: "Burger ve lokanta tabağı", en: "The burger and the diner plate" },
        desc: {
          tr: "Yol kenarı lokantası bir mutfak türü: ızgarada ezilen köfte, çırpılmış yumurta, krep ve dipsiz kahve. Sabah menüsü çoğu yerde gün boyu açıktır.",
          en: "The roadside diner is a cuisine of its own: a patty pressed onto the griddle, scrambled eggs, pancakes and bottomless coffee. In most of them the breakfast menu runs all day.",
        },
      },
      {
        name: { tr: "Mısır ekmeği ve güney sofrası", en: "Cornbread and the Southern table" },
        desc: {
          tr: "Dökme demir tavada pişen mısır ekmeğinin yanında uzun pişmiş yeşil yapraklar, kırmızı bezelye ve kızarmış tavuk gelir. Kökeni köleleştirilmiş Afrikalıların mutfağına dayanır.",
          en: "Cornbread baked in a cast-iron pan, beside long-cooked greens, field peas and fried chicken. Its roots are in the cooking of enslaved Africans.",
        },
      },
      {
        name: { tr: "Turtalar", en: "The pies" },
        desc: {
          tr: "Elmalı, balkabaklı, vişneli ya da pekanlı; her bölgenin ve her ailenin kendi hamur tarifi var. Şükran Günü sofrasında tatlı yerine tartışma konusu olur.",
          en: "Apple, pumpkin, cherry or pecan; every region and every family has its own crust. At the Thanksgiving table it functions less as dessert than as a subject of argument.",
        },
      },
    ],
    etiquette: [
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
        name: { tr: "Küçük konuşma", en: "Small talk" },
        desc: {
          tr: "Kasiyerin ya da yanındaki yolcunun sohbet açması olağan ve samimiyet talebi değil. Kısa bir karşılık yeterli.",
          en: "A cashier or the person beside you starting a conversation is ordinary and is not a bid for closeness. A short answer is enough.",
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
      },
      {
        name: { tr: "Tourtière", en: "Tourtière" },
        desc: {
          tr: "Québec'in baharatlı kıymalı turtası: domuz ya da karışık et, tarçın ve karanfille hamur içinde fırınlanır. Noel gecesi sofrasının değişmez yemeğidir.",
          en: "Québec's spiced meat pie: pork or mixed meat baked in pastry with cinnamon and clove. It is the fixed dish of the Christmas Eve table.",
        },
      },
      {
        name: { tr: "Akçaağaç şurubu", en: "Maple syrup" },
        desc: {
          tr: "İlkbaharda ağaçtan akan öz kaynatılarak koyulaştırılır; kırk litre öz bir litre şurup eder. Mart ve Nisan'da kaynatma kulübeleri halka açılır, kar üstünde dondurularak yenir.",
          en: "Sap that runs from the tree in spring is boiled down; forty litres of sap make one of syrup. In March and April the sugar shacks open to visitors, and it is poured on snow to set and eaten.",
        },
      },
      {
        name: { tr: "Butter tart", en: "Butter tart" },
        desc: {
          tr: "Küçük hamur kabuğun içinde tereyağı, şeker ve yumurta karışımı pişirilir. İçinin akışkan mı sıkı mı olacağı, kuru üzüm konup konmayacağı ülke çapında bir tartışmadır.",
          en: "Butter, sugar and egg baked inside a small pastry shell. Whether the filling should be runny or firm, and whether raisins belong in it, is a country-wide argument.",
        },
      },
      {
        name: { tr: "Montréal usulü simit", en: "The Montréal-style bagel" },
        desc: {
          tr: "New York'takinden küçük, daha tatlı ve ortası geniş: ballı suda haşlanıp odun fırınında pişirilir. Susam ya da haşhaşla kaplanır ve sıcak alınır.",
          en: "Smaller and sweeter than the New York kind, with a wide hole: boiled in honeyed water and baked in a wood-fired oven. It is coated in sesame or poppy seed and taken warm.",
        },
      },
      {
        name: { tr: "Nanaimo bar", en: "Nanaimo bar" },
        desc: {
          tr: "Üç katlı, fırınsız tatlı: altta kakaolu bisküvi tabanı, ortada vanilyalı krema, üstte çikolata. Adını British Columbia'daki bir kıyı kasabasından alır.",
          en: "A three-layer no-bake square: a cocoa biscuit base, a vanilla custard middle and chocolate on top. It takes its name from a coastal town in British Columbia.",
        },
      },
    ],
    etiquette: [
      {
        name: { tr: "Quebec'te dil", en: "Language in Quebec" },
        desc: {
          tr: "Montreal ve çevresinde konuşmaya bonjour ile başlamak fark yaratıyor; karşı taraf çoğu zaman İngilizceye geçiyor. Varsayarak İngilizce başlamak soğuk karşılanabiliyor.",
          en: "In and around Montreal, opening with bonjour changes the exchange, and the other person usually switches to English. Starting in English by default can land coldly.",
        },
      },
      {
        name: { tr: "Yerli halklar", en: "Indigenous peoples" },
        desc: {
          tr: "First Nations, Inuit ve Métis denir; eski terimler kullanılmıyor. Pek çok etkinlik toprağın kime ait olduğunun anılmasıyla başlıyor.",
          en: "First Nations, Inuit and Métis are the terms used; older words are not. Many events open by naming whose land it is.",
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
        name: { tr: "Kışa hazırlık", en: "Dressing for the cold" },
        desc: {
          tr: "Eksi yirmide kıyafet tercih değil güvenlik; katman, rüzgâr kesen dış kat ve kapalı ayakkabı gerekiyor. Yerliler bunu ciddiye almayanı uyarıyor.",
          en: "At minus twenty, clothing is safety rather than preference: layers, a windproof shell and closed boots. People will tell you if you are not taking it seriously.",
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
      },
      {
        name: { tr: "Barramundi", en: "Barramundi" },
        desc: {
          tr: "Kuzeyin nehir ve haliçlerinde yaşayan beyaz etli balık; derisi çıtır olacak şekilde ızgarada pişirilir. Adı yerli bir dilde \"büyük pullu balık\" anlamına gelir.",
          en: "A white-fleshed fish from the rivers and estuaries of the north, grilled so the skin goes crisp. Its name comes from an Aboriginal language and means large-scaled fish.",
        },
      },
      {
        name: { tr: "Lamington", en: "Lamington" },
        desc: {
          tr: "Kare kesilmiş sünger kek çikolataya batırılıp hindistancevizine bulanır, bazen ortasına reçel konur. Okul ve dernek pazarlarının para toplama tatlısıdır.",
          en: "Squares of sponge cake dipped in chocolate and rolled in desiccated coconut, sometimes with jam through the middle. It is the fundraising cake of school and community stalls.",
        },
      },
      {
        name: { tr: "Pavlova", en: "Pavlova" },
        desc: {
          tr: "Dışı gevrek, içi lokum gibi yumuşak beze; üstüne krema ve meyve konur. Yeni Zelanda ile kimin icadı olduğu üzerine yüz yıllık bir anlaşmazlık var.",
          en: "A meringue crisp outside and marshmallow-soft within, topped with cream and fruit. Who invented it is a hundred-year disagreement with New Zealand.",
        },
      },
      {
        name: { tr: "Flat white", en: "Flat white" },
        desc: {
          tr: "Espressonun üstüne ince köpüklü buharlanmış süt: cappuccinodan az köpüklü, latteden küçük. Melbourne ve Sydney kahve kültürünün ihraç ettiği içecek budur.",
          en: "Espresso under steamed milk with a thin layer of microfoam: less foam than a cappuccino, smaller than a latte. This is the drink the coffee culture of Melbourne and Sydney sent out into the world.",
        },
      },
      {
        name: { tr: "Yerli malzemeler", en: "Native ingredients" },
        desc: {
          tr: "Macadamia, parmak limon, akasya tohumu, kakadu eriği ve limon mersin kırk bin yıllık bir mutfaktan geliyor ve son yıllarda tabaklara geri döndü. Birçoğu yerli topluluklarca yetiştirilip toplanıyor.",
          en: "Macadamia, finger lime, wattleseed, kakadu plum and lemon myrtle come from a forty-thousand-year-old cuisine and have returned to restaurant plates in recent years. Much of it is grown and harvested by Aboriginal communities.",
        },
      },
    ],
    etiquette: [
      {
        name: { tr: "Güneş", en: "The sun" },
        desc: {
          tr: "Ultraviyole seviyesi yazın tehlikeli boyutta; güneş kremi, şapka ve gölge ciddiye alınıyor. Bulutlu günde de yanma oluyor.",
          en: "The ultraviolet level is dangerous in summer, so sunscreen, a hat and shade are taken seriously. You burn on an overcast day too.",
        },
      },
      {
        name: { tr: "Eşitlik tonu", en: "A level tone" },
        desc: {
          tr: "Taksiye binince öne oturmak, unvan yerine isimle hitap etmek olağan. Üstten konuşmak hızla mesafe yaratıyor.",
          en: "Sitting in the front of a taxi and using first names rather than titles is ordinary. Talking down creates distance fast.",
        },
      },
      {
        name: { tr: "Aborjin alanları", en: "Aboriginal sites" },
        desc: {
          tr: "Bazı kaya oluşumları ve bölgeler kutsal sayılıyor; tırmanma ve fotoğraf yasağı olabiliyor. Levhalara uymak kuralın kendisi.",
          en: "Some rock formations and areas are sacred, and climbing or photography can be prohibited. The signs are the rule itself.",
        },
      },
      {
        name: { tr: "Bahşiş", en: "Tipping" },
        desc: {
          tr: "Beklenmiyor; ücretler buna göre belirlenmiş. Memnunsan yuvarlamak ya da yüzde on yeterli.",
          en: "Not expected, as wages are set accordingly. Rounding up or ten per cent is enough if you were pleased.",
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
