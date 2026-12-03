type T4 = Record<"zh" | "hi" | "es" | "ar", string>;

export interface TravelEntryExtra {
  name: T4;
  desc: T4;
}

export interface CountryTravelExtra {
  whenNote: T4;
  food: TravelEntryExtra[];
  doThere: TravelEntryExtra[];
}

/**
 * Gezi rehberinin zh/hi/es/ar çevirileri. Modül yüklenirken `countryTravel`
 * üzerine birleştirilir; eşleşme sıraya göre yapıldığı için girdi sırası
 * `country-travel.ts` ile birebir aynı olmalı.
 */
export const travelExtras: Record<string, CountryTravelExtra> = {
  greece: {
    whenNote: {
      zh: "五月中到六月中，以及九月到十月初，是最稳妥的窗口。九月海水仍暖，人群散去，光线也柔和下来。七八月在暑热之外还要加上季风，风大时渡轮会停航。十一月到三月，岛上多半歇业。",
      hi: "मई के मध्य से जून के मध्य तक, और सितंबर से अक्टूबर की शुरुआत तक सबसे संतुलित समय है। सितंबर में समुद्र अब भी गर्म रहता है, भीड़ छँट जाती है और रोशनी नरम पड़ जाती है। जुलाई-अगस्त में गर्मी के साथ मेल्तेमी हवा भी जुड़ती है; तेज़ चलने पर फ़ेरी रद्द हो सकती हैं। नवंबर से मार्च तक द्वीपों पर अधिकतर चीज़ें बंद रहती हैं।",
      es: "De mediados de mayo a mediados de junio, y de septiembre a principios de octubre, son las ventanas más estables. En septiembre el mar sigue templado, la multitud se ha disuelto y la luz se ha suavizado. Julio y agosto suman al calor el viento meltemi; cuando sopla fuerte, los ferris se cancelan. De noviembre a marzo buena parte de las islas está cerrada.",
      ar: "من منتصف مايو إلى منتصف يونيو، ومن سبتمبر إلى أوائل أكتوبر، أكثر الفترات اتزانًا. في سبتمبر يبقى البحر دافئًا، وتتفرّق الحشود، ويلين الضوء. ويضيف يوليو وأغسطس رياح الميلتيمي إلى الحر؛ وحين تشتدّ تُلغى العبّارات. ومن نوفمبر إلى مارس تُغلق معظم مرافق الجزر.",
    },
    food: [
      {
        name: { zh: "乡村沙拉", hi: "होरियातिकी", es: "Horiatiki", ar: "الحورياتيكي" },
        desc: {
          zh: "番茄、黄瓜、洋葱、刺山柑、橄榄，上面压一整块不切开的羊奶酪。里面没有生菜。",
          hi: "टमाटर, खीरा, प्याज़, कैपर, ज़ैतून और ऊपर बिना कटा फ़ेटा का पूरा टुकड़ा। इसमें सलाद-पत्ता नहीं होता।",
          es: "Tomate, pepino, cebolla, alcaparras, aceitunas y encima un bloque entero de feta sin cortar. No lleva lechuga.",
          ar: "طماطم وخيار وبصل وكبّار وزيتون، وفوقها قطعة فيتا كاملة غير مقطّعة. ولا خسّ فيها.",
        },
      },
      {
        name: { zh: "穆萨卡", hi: "मूसाका", es: "Musaca", ar: "الموساكا" },
        desc: {
          zh: "茄子、肉馅与白酱层层铺在烤盘里烘烤。放凉一些、温着吃。",
          hi: "बैंगन, क़ीमा और बेशामेल को परतों में रखकर ट्रे में पकाया जाता है। थोड़ा ठंडा करके गुनगुना खाया जाता है।",
          es: "Berenjena, carne picada y bechamel en capas, horneadas en una bandeja. Se deja reposar y se come templada.",
          ar: "باذنجان ولحم مفروم وبشاميل بطبقات تُخبز في صينية. تُترك لترتاح وتُؤكل دافئة.",
        },
      },
      {
        name: { zh: "烤肉串与旋转烤肉", hi: "सुवलाकी और गायरो", es: "Souvlaki y gyros", ar: "السوفلاكي والجيروس" },
        desc: {
          zh: "串上或立式烤架上的肉，卷进薄饼，加番茄、洋葱、酸奶酱，再塞一把炸薯条。",
          hi: "सीख या खड़े भुन्ने से उतरा मांस, चपटी रोटी में लपेटा जाता है: टमाटर, प्याज़, दही की चटनी और अंदर रखे फ़्रेंच फ़्राइज़।",
          es: "Carne del pincho o del asador vertical, envuelta en pan plano con tomate, cebolla, salsa de yogur y patatas fritas dentro.",
          ar: "لحم من السيخ أو المشواة الدوّارة، يُلفّ في خبز مسطّح مع طماطم وبصل وصلصة لبن وبطاطس مقلية بالداخل.",
        },
      },
      {
        name: { zh: "菠菜派", hi: "स्पानाकोपिता", es: "Spanakopita", ar: "السبانخ بالعجين" },
        desc: {
          zh: "菠菜与白奶酪夹在薄酥皮之间。既是早餐，也是路上的吃食。",
          hi: "पतली परतों के बीच पालक और सफ़ेद पनीर। नाश्ते में भी खाया जाता है और रास्ते में भी।",
          es: "Espinacas y queso blanco entre hojas finas de masa. Se come en el desayuno y también de camino.",
          ar: "سبانخ وجبن أبيض بين رقائق عجين رفيعة. تُؤكل في الفطور وفي الطريق على السواء.",
        },
      },
      {
        name: { zh: "炭烤章鱼", hi: "भुना ऑक्टोपस", es: "Pulpo a la brasa", ar: "الأخطبوط المشوي" },
        desc: {
          zh: "先在阳光下晾干，再上炭火，淋橄榄油、撒牛至。港口小镇的常备前菜。",
          hi: "धूप में सुखाकर फिर कोयले पर पकाया गया ऑक्टोपस, ऊपर ज़ैतून का तेल और ऑरेगैनो। बंदरगाह क़स्बों का नियमित मेज़े।",
          es: "Pulpo secado al sol y luego hecho al carbón, con aceite de oliva y orégano. Un entrante fijo en los pueblos con puerto.",
          ar: "أخطبوط يُجفَّف في الشمس ثم يُشوى على الفحم، ويُضاف إليه زيت الزيتون والزعتر. مقبّلات ثابتة في بلدات الموانئ.",
        },
      },
      {
        name: { zh: "蜜糖炸面球", hi: "लुकुमादेस", es: "Loukoumades", ar: "اللقمات" },
        desc: {
          zh: "小面团炸过后浇蜂蜜、撒肉桂。出锅就热着吃。",
          hi: "तले हुए छोटे आटे के गोले, ऊपर शहद और दालचीनी। गरम निकलते हैं और तुरंत खाए जाते हैं।",
          es: "Bolitas de masa fritas y servidas con miel y canela. Salen calientes y se comen al momento.",
          ar: "كرات عجين صغيرة تُقلى وتُقدَّم بالعسل والقرفة. تخرج ساخنة وتُؤكل فورًا.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "清晨登卫城，再走进普拉卡",
          hi: "सुबह एक्रोपोलिस और प्लाका की सैर",
          es: "Subida matinal a la Acrópolis y bajada a Plaka",
          ar: "صعود صباحي إلى الأكروبوليس ونزول إلى بلاكا",
        },
        desc: {
          zh: "一开门就上去，既避开暑热也避开人群。下山的路穿过普拉卡与阿纳菲奥蒂卡的窄巷。",
          hi: "गेट खुलते ही चढ़ना गर्मी और भीड़ दोनों से बचाता है। उतरते समय रास्ता प्लाका और अनाफ़ियोतिका की तंग गलियों से गुज़रता है।",
          es: "Subir en cuanto abre la puerta te libra del calor y de la multitud. La bajada pasa por las callejuelas de Plaka y Anafiotika.",
          ar: "الصعود فور فتح البوابة يجنّبك الحر والزحام معًا. وطريق النزول يمرّ بأزقة بلاكا وأنافيوتيكا الضيّقة.",
        },
      },
      {
        name: {
          zh: "瓦尔瓦基奥斯市场",
          hi: "वार्वाकियोस बाज़ार",
          es: "El mercado de Varvakios",
          ar: "سوق فارفاكيوس",
        },
        desc: {
          zh: "雅典的中央市场：鱼、肉、香料与坚果。这座城市的厨房从哪里取材，在这里一目了然。",
          hi: "एथेंस का केंद्रीय बाज़ार: मछली, मांस, मसाले और सूखे मेवे। शहर का खाना कहाँ से आता है, यह यहीं दिखता है।",
          es: "El mercado central de Atenas: pescado, carne, especias y frutos secos. Aquí se ve de dónde sale la cocina de la ciudad.",
          ar: "السوق المركزي في أثينا: سمك ولحم وتوابل ومكسّرات. هنا يتّضح من أين يأتي مطبخ المدينة.",
        },
      },
      {
        name: {
          zh: "德尔斐圣域",
          hi: "डेल्फ़ी का पुरातन स्थल",
          es: "El santuario de Delfos",
          ar: "حرم دلفي",
        },
        desc: {
          zh: "建在帕纳索斯山坡、俯瞰山谷的层层台地上。可以从雅典当天往返。",
          hi: "पारनासोस की ढलान पर, घाटी की ओर देखती सीढ़ीदार छतों पर बना स्थल। एथेंस से एक दिन में जाया जा सकता है।",
          es: "Un recinto construido en terrazas sobre el valle, en la ladera del Parnaso. Se puede hacer en el día desde Atenas.",
          ar: "موقع مبنيّ على مصاطب تطلّ على الوادي في سفح بارناسوس. يمكن زيارته في يوم واحد من أثينا.",
        },
      },
      {
        name: {
          zh: "迈泰奥拉的崖顶修道院",
          hi: "मेतेओरा के चट्टानी मठ",
          es: "Los monasterios sobre las rocas de Meteora",
          ar: "أديرة ميتيورا فوق الصخور",
        },
        desc: {
          zh: "建在陡直岩柱顶端的建筑。它们之间有步道相连，不必开车往返。",
          hi: "सीधी खड़ी चट्टानी मीनारों के ऊपर बनी इमारतें। इनके बीच पगडंडियाँ हैं, इसलिए गाड़ी ज़रूरी नहीं।",
          es: "Edificios levantados sobre pilares de roca verticales. Hay senderos que los unen, así que no hace falta coche.",
          ar: "مبانٍ أُقيمت فوق أعمدة صخرية شاهقة. تربط بينها دروب للمشي، فلا حاجة إلى سيارة.",
        },
      },
      {
        name: {
          zh: "塞萨洛尼基的上城",
          hi: "थेसालोनिकी का आनो पोली",
          es: "Ano Poli en Tesalónica",
          ar: "آنو بولي في تسالونيكي",
        },
        desc: {
          zh: "逃过大火的上城区：木制凸窗、拜占庭城墙，以及俯瞰海湾的山脊。",
          hi: "आग से बचा हुआ ऊपरी मोहल्ला: लकड़ी की झरोखेदार खिड़कियाँ, बीज़ान्टिन दीवारें और खाड़ी की ओर देखती एक पहाड़ी।",
          es: "El barrio alto que sobrevivió al incendio: miradores de madera, murallas bizantinas y una loma sobre el golfo.",
          ar: "الحيّ الأعلى الذي نجا من الحريق: شرفات خشبية وأسوار بيزنطية وتلّة تطلّ على الخليج.",
        },
      },
      {
        name: {
          zh: "徒步萨马利亚峡谷",
          hi: "समारिया घाटी की पैदल यात्रा",
          es: "Recorrer la garganta de Samariá",
          ar: "اجتياز وادي ساماريا",
        },
        desc: {
          zh: "克里特岛上一整天的峡谷下行，终点是海。大致在五月到十月之间开放。",
          hi: "क्रीट में पूरे दिन चलने वाली, समुद्र तक उतरती घाटी की यात्रा। यह लगभग मई से अक्टूबर तक खुली रहती है।",
          es: "Una caminata de día entero por una garganta hasta el mar, en Creta. Abre aproximadamente de mayo a octubre.",
          ar: "مسير يستغرق يومًا كاملًا في وادٍ ينحدر إلى البحر في كريت. يفتح تقريبًا من مايو إلى أكتوبر.",
        },
      },
      {
        name: {
          zh: "搭渡轮跳岛",
          hi: "फ़ेरी से द्वीप-दर-द्वीप",
          es: "Saltar de isla en isla en ferri",
          ar: "التنقّل بين الجزر بالعبّارة",
        },
        desc: {
          zh: "岛际航线让你把几座岛串起来，而不是守着一座。风大的日子要把行程留出余地。",
          hi: "अंतर-द्वीप मार्ग एक ही द्वीप पर रुकने के बजाय कई द्वीपों को जोड़ने देते हैं। हवा वाले दिनों में कार्यक्रम ढीला रखें।",
          es: "Las líneas entre islas permiten encadenar varias en vez de quedarse en una. En días de viento, deja el plan holgado.",
          ar: "تتيح الخطوط بين الجزر وصل عدّة جزر بدل البقاء في واحدة. وفي الأيام العاصفة اترك البرنامج مرنًا.",
        },
      },
    ],
  },
  portugal: {
    whenNote: {
      zh: "四月到六月与九月到十月最舒服；五月绿意仍新，人潮未起，气温二十到二十五度。六月中旬里斯本有街头庆典，也正是炭烤沙丁鱼的季节。纳扎雷的巨浪则相反，从十月延续到三月。",
      hi: "अप्रैल-जून और सितंबर-अक्टूबर सबसे आरामदेह समय है; मई में हरियाली ताज़ा रहती है, भीड़ नहीं बनी होती और तापमान 20-25 डिग्री रहता है। जून के मध्य में लिस्बन में सड़क उत्सव होते हैं, और वही भुनी सार्डिन का मौसम भी है। नज़ारे की विशाल लहरें इसके उलट चलती हैं: अक्टूबर से मार्च तक।",
      es: "De abril a junio y de septiembre a octubre son los tramos más cómodos; en mayo el verde sigue fresco, aún no hay multitudes y se está a 20-25°C. A mediados de junio hay fiestas de calle en Lisboa, y es también la temporada de la sardina asada. Las olas grandes de Nazaré van al revés: de octubre a marzo.",
      ar: "أبريل إلى يونيو وسبتمبر إلى أكتوبر أكثر الفترات راحة؛ في مايو يبقى الأخضر طريًا، ولم تتكوّن الحشود بعد، والحرارة بين 20 و25 درجة. وفي منتصف يونيو تقام احتفالات الشوارع في لشبونة، وهو أيضًا موسم السردين المشوي. أما أمواج نازاريه الضخمة فتسير عكس ذلك: من أكتوبر إلى مارس.",
    },
    food: [
      {
        name: { zh: "腌鳕鱼", hi: "बकाल्याउ", es: "Bacalhau", ar: "باكالياو" },
        desc: {
          zh: "盐渍鳕鱼。据说一年每天都有一种做法；最常见的是与土豆、鸡蛋拌炒的 à brás。",
          hi: "नमक में सहेजी कॉड मछली। कहते हैं साल के हर दिन के लिए इसकी एक अलग विधि है; सबसे आम है आलू और अंडे के साथ मिलाया à brás।",
          es: "Bacalao en salazón. Se dice que tiene una receta para cada día del año; la más común es à brás, desmigado con patata y huevo.",
          ar: "سمك القدّ المملّح. يُقال إن له وصفة لكل يوم من السنة؛ وأشهرها à brás، مفتّتًا مع البطاطس والبيض.",
        },
      },
      {
        name: { zh: "蛋挞", hi: "पाश्तेल दे नाता", es: "Pastel de nata", ar: "باستيل دي ناتا" },
        desc: {
          zh: "酥脆挞皮里的蛋奶馅，表面在炉火中烤出焦斑。要不要撒肉桂随你。",
          hi: "कुरकुरी परत के भीतर अंडे की क्रीम, ऊपर से भट्ठी में झुलसी सतह। ऊपर दालचीनी डालना आपकी मर्ज़ी है।",
          es: "Crema de huevo en una masa crujiente, con la superficie tostada en el horno. La canela por encima es opcional.",
          ar: "كريمة بيض في قشرة عجين مقرمشة، وسطحها محروق قليلًا في الفرن. والقرفة فوقها اختيارية.",
        },
      },
      {
        name: { zh: "弗朗塞西尼亚", hi: "फ़्रांसेज़िन्या", es: "Francesinha", ar: "الفرانسيزينيا" },
        desc: {
          zh: "波尔图的多层热三明治：肉、奶酪，再浇上以啤酒为底的酱汁。一份就是一餐。",
          hi: "पोर्तो का परतदार गरम सैंडविच: मांस, पनीर और ऊपर डाली गई बीयर-आधारित चटनी। अकेले में ही पूरा भोजन।",
          es: "El sándwich caliente de capas de Oporto: carne, queso y una salsa a base de cerveza por encima. Una comida en sí mismo.",
          ar: "ساندويتش بورتو الساخن متعدّد الطبقات: لحم وجبن وصلصة أساسها الجعة تُسكب فوقه. وجبة كاملة بذاته.",
        },
      },
      {
        name: { zh: "青菜汤", hi: "काल्दो वेर्दे", es: "Caldo verde", ar: "كالدو فيردي" },
        desc: {
          zh: "切得极细的羽衣甘蓝与土豆做的汤，配一片带香料的香肠。北部的冬日菜。",
          hi: "बारीक कटी गोभी और आलू का सूप, साथ में मसालेदार सॉसेज का एक टुकड़ा। उत्तर का सर्दियों का खाना।",
          es: "Sopa de berza cortada muy fina y patata, con una rodaja de chorizo especiado. El plato de invierno del norte.",
          ar: "شوربة من الملفوف المقطّع رفيعًا والبطاطس، مع شريحة سجق متبّل. طبق الشمال في الشتاء.",
        },
      },
      {
        name: { zh: "炭烤沙丁鱼", hi: "भुनी सार्डिन", es: "Sardinas asadas", ar: "السردين المشوي" },
        desc: {
          zh: "在炭上烤熟、搁在面包上吃的沙丁鱼。六月的街头庆典，就是这个味道。",
          hi: "कोयले पर पकी और रोटी पर रखकर खाई जाने वाली सार्डिन। जून में सड़क उत्सवों की गंध यही है।",
          es: "Sardinas hechas al carbón y comidas sobre pan. En junio, las fiestas de calle huelen a esto.",
          ar: "سردين يُشوى على الفحم ويُؤكل فوق الخبز. وفي يونيو تفوح احتفالات الشوارع بهذه الرائحة.",
        },
      },
      {
        name: { zh: "海鲜汤饭", hi: "अरोज़ दे मारिस्को", es: "Arroz de marisco", ar: "أرز بالمأكولات البحرية" },
        desc: {
          zh: "刻意留得汤汁充足的海鲜饭；连锅端上来，从中间分着吃。",
          hi: "जान-बूझकर रसेदार रखा गया समुद्री भोजन वाला चावल; बर्तन समेत आता है और बीच से बाँटा जाता है।",
          es: "Arroz de marisco que se deja a propósito caldoso; llega en la cazuela y se comparte desde el centro.",
          ar: "أرز بالمأكولات البحرية يُترك مرقيًا عمدًا؛ يصل في القِدر ويُقتسم من الوسط.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "沿阿尔法玛的电车线散步",
          hi: "अल्फ़ामा में ट्राम लाइन के साथ चलना",
          es: "Caminar la línea del tranvía por Alfama",
          ar: "المشي على خط الترام في ألفاما",
        },
        desc: {
          zh: "在里斯本最古老的街区，铁轨穿行于窄巷之间。沿途有一处处叫 miradouro 的观景台。",
          hi: "लिस्बन के सबसे पुराने मोहल्ले में पटरियाँ तंग गलियों से गुज़रती हैं। रास्ते में मिरादोरो कहलाने वाली दृश्य-छतें हैं।",
          es: "En el barrio más antiguo de Lisboa los raíles pasan por callejones. Por el camino están los miradouros.",
          ar: "في أقدم أحياء لشبونة تمرّ القضبان في أزقّة ضيّقة. وعلى الطريق شرفات إطلالة تُسمّى ميرادورو.",
        },
      },
      {
        name: {
          zh: "辛特拉的宫殿与森林",
          hi: "सिंत्रा के महल और जंगल",
          es: "Palacios y bosque en Sintra",
          ar: "قصور وغابة في سينترا",
        },
        desc: {
          zh: "里斯本以北不远，坐落在潮湿小气候里的山间聚落。步行比开车好走。",
          hi: "लिस्बन के ठीक उत्तर में, एक नम सूक्ष्म-जलवायु में बसी पहाड़ी बस्ती। पैदल घूमना गाड़ी से आसान है।",
          es: "Un asentamiento de montaña justo al norte de Lisboa, en un microclima húmedo. Moverse a pie es más fácil que en coche.",
          ar: "مستوطنة جبلية شمال لشبونة مباشرة، في مناخ محلي رطب. التجوّل سيرًا أسهل من السيارة.",
        },
      },
      {
        name: {
          zh: "波尔图的里贝拉与杜罗河",
          hi: "पोर्तो में रिबेइरा और दोउरो",
          es: "Ribeira y el Duero en Oporto",
          ar: "ريبيرا ونهر الدورو في بورتو",
        },
        desc: {
          zh: "河畔老城区与双层铁桥。溯流而上，便是葡萄梯田的河谷。",
          hi: "नदी किनारे का पुराना मोहल्ला और दो-मंज़िला लोहे का पुल। नदी के ऊपर की ओर सीढ़ीदार अंगूर-बाग़ों की घाटी शुरू होती है।",
          es: "El barrio viejo junto al río y el puente de hierro de dos niveles. Río arriba empieza el valle de viñedos en terrazas.",
          ar: "الحيّ القديم على ضفة النهر والجسر الحديدي ذو المستويين. وأعلى النهر يبدأ وادي الكروم المدرّجة.",
        },
      },
      {
        name: {
          zh: "国家瓷砖博物馆",
          hi: "राष्ट्रीय टाइल संग्रहालय",
          es: "El Museo Nacional del Azulejo",
          ar: "المتحف الوطني للقيشاني",
        },
        desc: {
          zh: "里斯本的收藏，梳理 azulejo 五百年的演变。正对应本应用里葡萄牙的那条风格标志。",
          hi: "लिस्बन का संग्रह, जो अज़ुलेजो की पाँच सदियों की यात्रा दिखाता है। इस ऐप में पुर्तगाल की पहचान का ठीक जोड़ा।",
          es: "Una colección lisboeta que recorre cinco siglos de azulejo. El contrapunto a la seña portuguesa de esta app.",
          ar: "مجموعة في لشبونة تتتبّع خمسة قرون من القيشاني. النظير لبصمة البرتغال في هذا التطبيق.",
        },
      },
      {
        name: {
          zh: "奥比多斯的城墙",
          hi: "ओबिदोस की दीवारें",
          es: "Las murallas de Óbidos",
          ar: "أسوار أوبيدوش",
        },
        desc: {
          zh: "整座小镇都在城墙之内，可以沿墙顶绕一圈。墙上没有护栏，别贴着边走。",
          hi: "पूरा छोटा क़स्बा अपनी दीवारों के भीतर है, और दीवार के ऊपर से चक्कर लगाया जा सकता है। रेलिंग नहीं है, किनारे से दूर रहें।",
          es: "Un pueblo pequeño enteramente dentro de sus murallas, que se pueden recorrer por arriba. No hay barandilla: aléjate del borde.",
          ar: "بلدة صغيرة داخل أسوارها بالكامل، ويمكن الدوران فوقها. لا يوجد درابزين، فابتعد عن الحافة.",
        },
      },
      {
        name: {
          zh: "阿尔加维的崖间小湾",
          hi: "आल्गार्वे की चट्टानी खाड़ियाँ",
          es: "Las calas entre acantilados del Algarve",
          ar: "خلجان الجرف في الغارف",
        },
        desc: {
          zh: "南岸的砂岩崖壁与由海上进入的洞窟。多数小湾要靠船抵达。",
          hi: "दक्षिणी तट पर बलुआ पत्थर की चट्टानें और समुद्र से घुसने वाली गुफाएँ। अधिकतर खाड़ियों तक नाव से पहुँचा जाता है।",
          es: "Acantilados de arenisca y cuevas marinas en la costa sur. A la mayoría de las calas se llega en barco.",
          ar: "جروف حجر رملي وكهوف بحرية على الساحل الجنوبي. ويُوصل إلى معظم الخلجان بالقارب.",
        },
      },
      {
        name: {
          zh: "纳扎雷的巨浪季",
          hi: "नज़ारे में विशाल लहरों का मौसम",
          es: "La temporada de olas grandes en Nazaré",
          ar: "موسم الأمواج العملاقة في نازاريه",
        },
        desc: {
          zh: "海底峡谷把浪推到惊人的高度。人们从岬角的堡垒上观看，时间是十月到三月。",
          hi: "समुद्र के नीचे की घाटी लहरों को असाधारण ऊँचाई तक धकेलती है। इन्हें टीले के क़िले से देखा जाता है, अक्टूबर से मार्च तक।",
          es: "Un cañón submarino empuja las olas a alturas extraordinarias. Se ven desde el fuerte del cabo, de octubre a marzo.",
          ar: "يدفع أخدود تحت البحر الأمواج إلى ارتفاعات استثنائية. تُشاهَد من حصن الرأس، من أكتوبر إلى مارس.",
        },
      },
    ],
  },
  vietnam: {
    whenNote: {
      zh: "国土长一千六百五十公里，没有统一答案：北部十月到四月，中部二月到五月，南部十二月到四月为旱季。若想一趟走完三个区域，三月几乎是唯一的月份。九月到十一月是中部的洪水期；六月到八月全国湿热。",
      hi: "देश 1,650 किलोमीटर लंबा है, इसलिए कोई एक उत्तर नहीं: उत्तर अक्टूबर से अप्रैल, मध्य भाग फ़रवरी से मई, और दक्षिण दिसंबर से अप्रैल तक सूखा रहता है। अगर एक ही यात्रा में तीनों क्षेत्र चाहिए तो मार्च लगभग इकलौता महीना है। सितंबर से नवंबर मध्य भाग में बाढ़ का मौसम है; जून से अगस्त पूरे देश में गर्म और बरसाती।",
      es: "El país mide 1.650 km, así que no hay una sola respuesta: el norte de octubre a abril, el centro de febrero a mayo, el sur seco de diciembre a abril. Si quieres las tres regiones en un viaje, marzo es prácticamente el único mes. De septiembre a noviembre es temporada de inundaciones en el centro; de junio a agosto hace calor y llueve en todo el país.",
      ar: "يمتدّ البلد 1650 كيلومترًا، فلا جواب واحد: الشمال من أكتوبر إلى أبريل، والوسط من فبراير إلى مايو، والجنوب جافّ من ديسمبر إلى أبريل. وإن أردت المناطق الثلاث في رحلة واحدة فمارس هو الشهر الوحيد تقريبًا. ومن سبتمبر إلى نوفمبر موسم الفيضان في الوسط؛ ومن يونيو إلى أغسطس حارّ وممطر في عموم البلاد.",
    },
    food: [
      {
        name: { zh: "河粉", hi: "फ़ो", es: "Pho", ar: "الفو" },
        desc: {
          zh: "熬了数小时的骨汤配米粉。北方清淡澄澈，南方偏甜，旁边配一盘鲜香草。",
          hi: "घंटों उबला हड्डी का शोरबा और चावल की सेवइयाँ। उत्तर में सादा और साफ़, दक्षिण में अधिक मीठा, साथ में ताज़ी जड़ी-बूटियों की एक प्लेट।",
          es: "Caldo de huesos cocido durante horas sobre fideos de arroz. Claro y sobrio en el norte, más dulce en el sur, con un plato de hierbas frescas al lado.",
          ar: "مرق عظام يُطهى ساعات فوق شعيرية الأرز. صافٍ بسيط في الشمال، أحلى في الجنوب، وإلى جانبه طبق أعشاب طازجة.",
        },
      },
      {
        name: { zh: "越式法包", hi: "बान मी", es: "Banh mi", ar: "بان مي" },
        desc: {
          zh: "法棍的本地薄皮版本，夹肝酱、肉、腌菜与香菜。",
          hi: "फ़्रेंच बाग्येत का पतली परत वाला स्थानीय रूप, जिसमें लिवर पेट, मांस, अचारी सब्ज़ियाँ और धनिया भरा जाता है।",
          es: "La versión local, de corteza fina, de la baguette francesa, rellena de paté, carne, verduras encurtidas y cilantro.",
          ar: "النسخة المحلية رقيقة القشرة من الباغيت الفرنسي، تُحشى بالكبد المعجون واللحم والخضار المخلّل والكزبرة.",
        },
      },
      {
        name: { zh: "烤肉米线", hi: "बुन चा", es: "Bun cha", ar: "بون تشا" },
        desc: {
          zh: "炭火烤猪肉、凉米线，以及另装一碗的稀释蘸汁。河内的午饭。",
          hi: "कोयले पर भुना सूअर का मांस, ठंडी सेवइयाँ और अलग कटोरी में पतली चटनी। हनोई का दोपहर का भोजन।",
          es: "Cerdo a la brasa, fideos fríos y una salsa aguada en un cuenco aparte. El almuerzo de Hanói.",
          ar: "لحم خنزير مشوي على الفحم، وشعيرية باردة، وصلصة مخفّفة في وعاء منفصل. غداء هانوي.",
        },
      },
      {
        name: { zh: "高楼面", hi: "काओ लाउ", es: "Cao lau", ar: "كاو لاو" },
        desc: {
          zh: "只在会安做的粗面；据说和面的水出自某一口特定的井。",
          hi: "सिर्फ़ होई आन में बनने वाली मोटी सेवई; कहते हैं इसका पानी एक ख़ास कुएँ से आता है।",
          es: "Un fideo grueso que solo se hace en Hoi An; se dice que su agua viene de un pozo concreto.",
          ar: "شعيرية سميكة لا تُصنع إلا في هوي آن؛ ويُقال إن ماءها يأتي من بئر بعينها.",
        },
      },
      {
        name: { zh: "鲜春卷", hi: "गोइ कुओन", es: "Goi cuon", ar: "غوي كوون" },
        desc: {
          zh: "米纸裹的生春卷，不油炸：米粉、香草、虾。蘸花生酱吃。",
          hi: "चावल के काग़ज़ में लिपटे बिना तले ताज़ा रोल: सेवई, जड़ी-बूटियाँ, झींगा। मूँगफली की चटनी के साथ।",
          es: "Rollitos frescos, sin freír, en papel de arroz: fideos, hierbas, gamba. Se comen con salsa de cacahuete.",
          ar: "لفائف طازجة غير مقلية في ورق الأرز: شعيرية وأعشاب وروبيان. تُؤكل مع صلصة الفول السوداني.",
        },
      },
      {
        name: { zh: "鸡蛋咖啡", hi: "का फ़े त्रुंग", es: "Ca phe trung", ar: "قهوة البيض" },
        desc: {
          zh: "河内的饮品：蛋黄与炼乳打发后盖在浓咖啡上。与其说是咖啡，不如说是甜点。",
          hi: "हनोई का पेय: अंडे की ज़र्दी और गाढ़े दूध को फेंटकर कड़क कॉफ़ी के ऊपर रखा जाता है। कॉफ़ी से ज़्यादा यह मिठाई है।",
          es: "Una bebida de Hanói: yema batida con leche condensada sobre café fuerte. Más cerca de un postre que de un café.",
          ar: "مشروب من هانوي: صفار بيض يُخفق مع الحليب المكثّف ويوضع فوق قهوة قوية. أقرب إلى الحلوى منه إلى القهوة.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "河内老城区",
          hi: "हनोई का पुराना मोहल्ला",
          es: "El Barrio Antiguo de Hanói",
          ar: "الحيّ القديم في هانوي",
        },
        desc: {
          zh: "每条街各归一门手艺的老街网。湖畔是清晨散步与做操的时间。",
          hi: "पुरानी बसावट जहाँ हर गली एक शिल्प को दी गई थी। झील का किनारा सुबह-सुबह टहलने और व्यायाम का समय है।",
          es: "Una trama antigua donde cada calle se dedicaba a un oficio. La orilla del lago es para caminar y hacer ejercicio al amanecer.",
          ar: "شبكة قديمة خُصّصت كل شارع فيها لحرفة. وضفّة البحيرة لوقت المشي والرياضة في الصباح الباكر.",
        },
      },
      {
        name: {
          zh: "兰下湾乘船",
          hi: "लान हा खाड़ी में नाव",
          es: "Un barco en la bahía de Lan Ha",
          ar: "قارب في خليج لان ها",
        },
        desc: {
          zh: "下龙湾正南侧的海湾，同样的石灰岩岛屿，但明显安静得多。",
          hi: "हा लॉन्ग के ठीक दक्षिण की खाड़ी, वही चूना-पत्थर के टापू पर काफ़ी शांत।",
          es: "La bahía justo al sur de Ha Long, con los mismos islotes calcáreos pero bastante más tranquila.",
          ar: "الخليج الواقع جنوب ها لونغ مباشرة، بالجزر الكلسية نفسها لكن أهدأ بوضوح.",
        },
      },
      {
        name: {
          zh: "会安古城",
          hi: "होई आन का पुराना शहर",
          es: "El casco antiguo de Hoi An",
          ar: "البلدة القديمة في هوي آن",
        },
        desc: {
          zh: "无车的街道、灯笼与廊桥。量体裁衣的传统仍在，得留出几天。",
          hi: "गाड़ी-मुक्त गलियाँ, लालटेनें और पुल। नाप से सिलाई की परंपरा आज भी चलती है, और उसमें कुछ दिन लगते हैं।",
          es: "Calles sin coches, farolillos y el puente. La tradición de coser a medida continúa, y lleva unos días.",
          ar: "شوارع بلا سيارات وفوانيس وجسر. ما زال تقليد الخياطة على المقاس قائمًا، ويحتاج بضعة أيام.",
        },
      },
      {
        name: {
          zh: "顺化的皇城",
          hi: "ह्वे का क़िला",
          es: "La ciudadela de Hue",
          ar: "قلعة هوي",
        },
        desc: {
          zh: "有护城河的皇城，内里还有一处禁地。再往外，陵墓沿江分布。",
          hi: "खाई से घिरा शाही नगर और उसके भीतर एक निषिद्ध परिसर। आगे नदी के किनारे मक़बरे फैले हैं।",
          es: "Una ciudad imperial con foso y, dentro, un recinto prohibido. Más allá, las tumbas se alinean junto al río.",
          ar: "مدينة إمبراطورية محاطة بخندق، وداخلها حرم محرَّم. وخلفها تصطفّ الأضرحة على النهر.",
        },
      },
      {
        name: {
          zh: "宁平的划艇",
          hi: "निन्ह बिन्ह में चप्पू वाली नाव",
          es: "Una barca de remos en Ninh Binh",
          ar: "قارب تجديف في نينه بينه",
        },
        desc: {
          zh: "稻田间拔起的石灰岩峰，以及穿洞而过的水路。船娘常用脚划桨。",
          hi: "धान के खेतों से उठती चूना-पत्थर की चोटियाँ और गुफाओं से गुज़रता नाव का रास्ता। चप्पू अक्सर पैरों से चलाया जाता है।",
          es: "Picos calcáreos que brotan de los arrozales y un recorrido en barca por cuevas. A menudo se rema con los pies.",
          ar: "قمم كلسية تنهض من حقول الأرز، ومسار قوارب يمرّ عبر كهوف. وغالبًا يُجدَّف بالقدمين.",
        },
      },
      {
        name: {
          zh: "北部的梯田",
          hi: "उत्तर की धान की सीढ़ियाँ",
          es: "Las terrazas de arroz del norte",
          ar: "مدرّجات الأرز في الشمال",
        },
        desc: {
          zh: "沙坝与河江一带凿在山坡上的层层台阶。九月收割前转为金黄。",
          hi: "सा पा और हा ज्यांग के आसपास पहाड़ी ढलानों में काटी गई सीढ़ियाँ। सितंबर की कटाई से पहले ये सुनहरी हो जाती हैं।",
          es: "Escalones tallados en las laderas alrededor de Sa Pa y Ha Giang. Se vuelven doradas antes de la siega de septiembre.",
          ar: "درجات محفورة في سفوح الجبال حول سا با وها جيانغ. تتحوّل ذهبية قبل حصاد سبتمبر.",
        },
      },
      {
        name: {
          zh: "万福丝绸村",
          hi: "वान फुक रेशम गाँव",
          es: "La aldea de seda de Van Phuc",
          ar: "قرية الحرير فان فوك",
        },
        desc: {
          zh: "河内边上，织机仍在运转的村子。本应用里越南风格标志的实地对应。",
          hi: "हनोई के किनारे का गाँव जहाँ करघे आज भी चलते हैं। इस ऐप में वियतनाम की पहचान के पीछे की जगह।",
          es: "Una aldea al borde de Hanói donde los telares siguen funcionando. El lugar detrás de la seña vietnamita de esta app.",
          ar: "قرية على أطراف هانوي ما زالت أنوالها تعمل. المكان الذي تقف خلفه بصمة فيتنام في هذا التطبيق.",
        },
      },
    ],
  },
  argentina: {
    whenNote: {
      zh: "南半球，季节相反。最稳的窗口是十月到十一月、三月到四月。十一月布宜诺斯艾利斯被蓝花楹染成紫色，巴塔哥尼亚已开季，暑热尚未到来。巴塔哥尼亚真正开放的时间只有十一月到三月；鲸鱼季是六月到十二月。一月二月的布宜诺斯艾利斯又热又空，因为本地人都出城了。",
      hi: "दक्षिणी गोलार्ध, इसलिए मौसम उलटे चलते हैं। सबसे संतुलित समय अक्टूबर-नवंबर और मार्च-अप्रैल है। नवंबर में ब्यूनस आयर्स जकरंदा से बैंगनी हो जाता है, पैटागोनिया का मौसम खुल चुका होता है और गर्मी अभी आई नहीं होती। पैटागोनिया असल में नवंबर से मार्च तक ही खुला रहता है; व्हेल जून से दिसंबर तक। जनवरी-फ़रवरी में ब्यूनस आयर्स बहुत गर्म और ख़ाली रहता है, क्योंकि शहरवासी छुट्टी पर होते हैं।",
      es: "Hemisferio sur, así que las estaciones se invierten. Las ventanas más estables son octubre-noviembre y marzo-abril. En noviembre Buenos Aires se pone violeta de jacarandás, la temporada patagónica ya abrió y el calor no ha llegado. La Patagonia solo está realmente abierta de noviembre a marzo; las ballenas, de junio a diciembre. En enero y febrero Buenos Aires está muy caliente y vacía, porque la ciudad se va de vacaciones.",
      ar: "نصف الكرة الجنوبي، لذا تنقلب الفصول. أكثر الفترات اتزانًا أكتوبر-نوفمبر ومارس-أبريل. في نوفمبر تتحوّل بوينس آيرس إلى البنفسجي بأشجار الجاكاراندا، ويكون موسم باتاغونيا قد فُتح ولم يصل الحرّ بعد. وباتاغونيا مفتوحة فعليًا من نوفمبر إلى مارس فقط؛ والحيتان من يونيو إلى ديسمبر. وفي يناير وفبراير تكون بوينس آيرس حارّة جدًا وفارغة، لأن أهلها في إجازة.",
    },
    food: [
      {
        name: { zh: "阿萨多烤肉", hi: "असादो", es: "Asado", ar: "الأسادو" },
        desc: {
          zh: "与其说是一道菜，不如说是一天：火慢慢生起，各部位依次上架，桌边一坐就是几个小时。",
          hi: "यह एक व्यंजन से ज़्यादा एक दिन है: आग धीरे-धीरे जमाई जाती है, मांस बारी-बारी चढ़ता है, और मेज़ घंटों नहीं उठती।",
          es: "Más que un plato, un día: el fuego se arma despacio, los cortes entran por orden y la mesa no se levanta en horas.",
          ar: "يوم أكثر منه طبقًا: تُبنى النار على مهل، وتدخل القطع بالترتيب، ولا تنفضّ المائدة لساعات.",
        },
      },
      {
        name: { zh: "肉馅卷饼", hi: "एम्पानादा", es: "Empanada", ar: "الإمبانادا" },
        desc: {
          zh: "按地区变化的小馅饼；边缘怎么捏，就说明里面包了什么。萨尔塔的个头小、味道辣。",
          hi: "क्षेत्र के अनुसार बदलने वाली छोटी पेस्ट्री; किनारा कैसे मोड़ा गया है, वही बताता है भीतर क्या है। साल्ता की छोटी और मसालेदार होती है।",
          es: "Una empanada que cambia según la región; cómo se repulga el borde dice lo que lleva dentro. Las de Salta son chicas y picantes.",
          ar: "فطيرة صغيرة تختلف بحسب المنطقة؛ وطريقة ثني حافتها تقول ما بداخلها. وإمبانادا سالتا صغيرة ومتبّلة.",
        },
      },
      {
        name: { zh: "炸肉排", hi: "मिलानेसा", es: "Milanesa", ar: "الميلانيسا" },
        desc: {
          zh: "裹面包糠炸的薄牛肉。加上番茄酱与奶酪，就叫 napolitana。",
          hi: "ब्रेडक्रम्ब में लपेटकर तला गया पतला गोमांस। ऊपर टमाटर की चटनी और पनीर आ जाए तो नाम नापोलितана हो जाता है।",
          es: "Carne fina empanada y frita. Con salsa de tomate y queso encima pasa a llamarse napolitana.",
          ar: "لحم بقري رفيع مغطّى بالبقسماط ومقليّ. وبإضافة صلصة الطماطم والجبن فوقه يصير اسمه نابوليتانا.",
        },
      },
      {
        name: { zh: "香肠面包", hi: "चोरिपान", es: "Choripán", ar: "التشوريبان" },
        desc: {
          zh: "炭烤香肠夹在剖开的面包里，淋上 chimichurri。街头与球场的食物。",
          hi: "कोयले पर भुना चोरिज़ो, बीच से चिरी रोटी में, ऊपर चिमिचुरी। सड़क और स्टेडियम का खाना।",
          es: "Chorizo a la brasa en un pan abierto, con chimichurri encima. La comida de la calle y de la cancha.",
          ar: "سجق مشوي على الفحم في خبز مشقوق، وفوقه تشيميتشوري. طعام الشارع والملعب.",
        },
      },
      {
        name: { zh: "烤普罗沃洛内", hi: "प्रोवोलेता", es: "Provoleta", ar: "البروفوليتا" },
        desc: {
          zh: "厚切普罗沃洛内奶酪在炉架上烤到结壳。阿萨多的开场。",
          hi: "प्रोवोलोने पनीर का मोटा टुकड़ा ग्रिल पर तब तक पिघलाया जाता है जब तक परत न बन जाए। असादो की शुरुआत।",
          es: "Una rodaja gruesa de provolone fundida en la parrilla hasta formar costra. La apertura de un asado.",
          ar: "شريحة سميكة من جبن البروفولوني تُذاب على الشواية حتى تتكوّن لها قشرة. افتتاح الأسادو.",
        },
      },
      {
        name: { zh: "马黛茶", hi: "माते", es: "Mate", ar: "المتة" },
        desc: {
          zh: "与其说是饮料，不如说是仪式：同一个葫芦、同一根吸管依次传递。递给你时说谢谢，就表示你喝完了。",
          hi: "पेय से ज़्यादा एक रस्म: एक ही लौकी और एक ही नली बारी-बारी घूमती है। जब आपको थमाया जाए और आप धन्यवाद कह दें, तो इसका अर्थ है कि आपकी बारी ख़त्म।",
          es: "Más un ritual que una bebida: un mismo mate y una misma bombilla giran por turno. Decir gracias cuando te lo pasan significa que ya no tomás más.",
          ar: "طقس أكثر منه مشروبًا: قرعة واحدة وماصّة واحدة تدوران بالتناوب. وقول شكرًا حين تُناوَلها يعني أنك اكتفيت.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "周日的圣特尔莫",
          hi: "रविवार को सान तेल्मो",
          es: "San Telmo un domingo",
          ar: "سان تيلمو يوم الأحد",
        },
        desc: {
          zh: "布宜诺斯艾利斯一个溢到街上的古董与手工市集，沿着石板路绵延数个街区。",
          hi: "ब्यूनस आयर्स में सड़क तक फैला पुरानी चीज़ों और दस्तकारी का बाज़ार; पत्थर की सड़क पर कई ब्लॉक तक चलता है।",
          es: "Una feria de antigüedades y artesanía que se derrama a la calle en Buenos Aires, a lo largo de varias cuadras de adoquín.",
          ar: "سوق للتحف والحرف يفيض إلى الشارع في بوينس آيرس، ويمتدّ مبانيَ عدّة على الحصى.",
        },
      },
      {
        name: {
          zh: "去一场米隆加",
          hi: "एक मिलोंगा में जाना",
          es: "Ir a una milonga",
          ar: "الذهاب إلى ميلونغا",
        },
        desc: {
          zh: "不是探戈表演，而是公开的舞会之夜。邀请以眼神发出，旁观同样算参与。",
          hi: "यह टैंगो का शो नहीं, जनता के लिए खुली नृत्य-संध्या है। न्योता आँखों से दिया जाता है, और देखना भी भागीदारी गिना जाता है।",
          es: "No es un show de tango sino una noche de baile abierta. La invitación se hace con la mirada, y mirar también cuenta como participar.",
          ar: "ليست عرض تانغو بل ليلة رقص مفتوحة للجميع. تُوجَّه الدعوة بالنظر، والمشاهدة نفسها تُعدّ مشاركة.",
        },
      },
      {
        name: {
          zh: "伊瓜苏瀑布",
          hi: "इग्वासू जलप्रपात",
          es: "Las cataratas del Iguazú",
          ar: "شلالات إيغواسو",
        },
        desc: {
          zh: "森林里由两百多道落水组成的系统。步道既从上方经过，也从下方穿行。",
          hi: "जंगल के भीतर दो सौ से अधिक गिरावों की एक प्रणाली। पैदल रास्ते इनके ऊपर से भी गुज़रते हैं और नीचे से भी।",
          es: "Un sistema de más de doscientos saltos dentro de la selva. Las pasarelas pasan tanto por arriba como por abajo.",
          ar: "منظومة من أكثر من مئتي مسقط داخل الغابة. وتمرّ الممرّات فوقها وتحتها معًا.",
        },
      },
      {
        name: {
          zh: "佩里托莫雷诺冰川",
          hi: "पेरितो मोरेनो हिमनद",
          es: "El glaciar Perito Moreno",
          ar: "نهر بيريتو مورينو الجليدي",
        },
        desc: {
          zh: "一条伸入湖中、不断在前缘崩落的冰川。人们在步道上一等就是几小时，为看它断裂。",
          hi: "झील में उतरता हिमनद, जिसका अग्रभाग नियमित रूप से टूटकर गिरता है। लोग छतों पर घंटों रुककर यह टूटना देखते हैं।",
          es: "Un glaciar que baja al lago y se desprende en su frente. La gente espera horas en las pasarelas para verlo romper.",
          ar: "نهر جليدي ينحدر إلى البحيرة وتتساقط واجهته بانتظام. وينتظر الناس ساعات على الممرّات ليروه ينكسر.",
        },
      },
      {
        name: {
          zh: "从埃尔查尔滕出发徒步",
          hi: "एल चाल्तेन से पैदल यात्रा",
          es: "Caminar desde El Chaltén",
          ar: "المشي انطلاقًا من إل تشالتين",
        },
        desc: {
          zh: "步道直接从镇子起步，不需要车。风决定这一天能不能走，所以要早出发。",
          hi: "पगडंडियाँ सीधे क़स्बे से शुरू होती हैं, गाड़ी की ज़रूरत नहीं। दिन हवा तय करती है, इसलिए जल्दी निकलें।",
          es: "Los senderos arrancan directamente del pueblo, sin necesidad de coche. El viento decide el día, así que hay que salir temprano.",
          ar: "تبدأ الدروب من البلدة مباشرة، دون حاجة إلى سيارة. والريح هي التي تقرّر اليوم، لذا اخرج مبكرًا.",
        },
      },
      {
        name: {
          zh: "门多萨的葡萄园地带",
          hi: "मेंदोसा का अंगूर-बाग़ क्षेत्र",
          es: "La zona de viñedos de Mendoza",
          ar: "منطقة الكروم في مندوزا",
        },
        desc: {
          zh: "安第斯山麓的高海拔葡萄园，用融雪灌溉。阿空加瓜就立在身后。",
          hi: "आंदीज़ की तलहटी में ऊँचाई पर बसे अंगूर-बाग़, जिन्हें बर्फ़ के पिघले पानी से सींचा जाता है। पीछे आकोंकागुआ खड़ा है।",
          es: "Viñedos de altura al pie de los Andes, regados con deshielo. Detrás se levanta el Aconcagua.",
          ar: "كروم على ارتفاعات عالية عند سفح الأنديز، تُروى من ذوبان الثلج. ويقف الأكونكاغوا خلفها.",
        },
      },
      {
        name: {
          zh: "乌玛瓦卡峡谷",
          hi: "क्वेब्रादा दे उमाउआका",
          es: "La Quebrada de Humahuaca",
          ar: "وادي هوماهواكا",
        },
        desc: {
          zh: "北部的一条河谷，岩层呈现不同颜色，沿途串着一座座高地村落。",
          hi: "उत्तर की एक घाटी जिसकी चट्टानी परतें अलग-अलग रंगों में पढ़ी जाती हैं, और जिसके साथ ऊँचे गाँव बिखरे हैं।",
          es: "Un valle del norte cuyos estratos se leen en distintos colores, con pueblos de altura repartidos a lo largo.",
          ar: "وادٍ في الشمال تُقرأ طبقاته بألوان مختلفة، وتتناثر على امتداده قرى مرتفعة.",
        },
      },
    ],
  },
};
