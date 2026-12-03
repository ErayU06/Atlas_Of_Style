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
  food: TravelEntry[];
  doThere: TravelEntry[];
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
  for (const section of ["food", "doThere"] as const) {
    travel[section].forEach((entry, i) => {
      const ex = extra[section][i];
      if (!ex) return;
      Object.assign(entry.name, ex.name);
      Object.assign(entry.desc, ex.desc);
    });
  }
}
