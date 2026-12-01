type T4 = Record<"zh" | "hi" | "es" | "ar", string>;

export interface ProgrammeEntryExtra {
  name: T4;
  desc: T4;
}

export interface ProgrammeExtra {
  doThere: ProgrammeEntryExtra[];
  food: ProgrammeEntryExtra[];
  places: ProgrammeEntryExtra[];
}

/**
 * Şehir programının zh/hi/es/ar çevirileri — 1. bölüm. Modül yüklenirken
 * `cityProgrammes` üzerine birleştirilir. Eşleşme sıraya göre yapıldığı
 * için buradaki girdi sırası `city-programme.ts` ile birebir aynı olmalı.
 */
export const programmeExtras1: Record<string, ProgrammeExtra> = {
  istanbul: {
    doThere: [
      {
        name: {
          zh: "乘渡轮横渡博斯普鲁斯",
          hi: "बॉस्फोरस फ़ेरी लें",
          es: "Cruza el Bósforo en ferri",
          ar: "اركب العبّارة عبر البوسفور",
        },
        desc: {
          zh: "读懂这座城市最便宜的方式。在上层甲板喝杯茶，二十分钟跨越两大洲，顺手喂喂海鸥。",
          hi: "शहर को समझने का सबसे सस्ता तरीका। ऊपरी डेक पर चाय पिएँ, बीस मिनट में दो महाद्वीप पार करें, सीगल को दाना डालें।",
          es: "La forma más barata de entender la ciudad. Toma té en la cubierta superior, cruza dos continentes en veinte minutos y da de comer a las gaviotas.",
          ar: "أرخص طريقة لفهم المدينة. اشرب الشاي على سطح العبّارة، واعبر قارتين في عشرين دقيقة، وأطعم النوارس.",
        },
      },
      {
        name: {
          zh: "清晨逛有顶集市",
          hi: "सुबह-सुबह ढके बाज़ार घूमें",
          es: "Recorre los bazares cubiertos temprano",
          ar: "تجوّل في البازارات المسقوفة باكراً",
        },
        desc: {
          zh: "大巴扎和香料市场一开门就去；人潮涌来之前，你可以和商贩聊天，近看织物与铜器手艺。",
          hi: "ग्रैंड बाज़ार और स्पाइस बाज़ार खुलते ही पहुँचें; भीड़ आने से पहले दुकानदारों से बात कर सकते हैं और बुनाई व ताँबे के काम को पास से देख सकते हैं।",
          es: "Ve al Gran Bazar y al Bazar de las Especias en cuanto abran; antes de las multitudes puedes hablar con los comerciantes y ver de cerca el tejido y la orfebrería en cobre.",
          ar: "اذهب إلى البازار الكبير وبازار التوابل فور فتحهما؛ قبل الزحام يمكنك محادثة التجار والنظر عن قرب إلى النسيج وأشغال النحاس.",
        },
      },
      {
        name: {
          zh: "爬坡，别走大路",
          hi: "पहाड़ियाँ चढ़ें, मुख्य सड़कें नहीं",
          es: "Camina por las colinas, no por las avenidas",
          ar: "امشِ في التلال لا في الشوارع الرئيسية",
        },
        desc: {
          zh: "巴拉特和费内尔的彩色立面、库兹贡楚克的木屋、加拉塔的陡巷：这座城市的肌理在坡道上，不在大街上。",
          hi: "बालात और फेनर के रंगीन मुखौटे, कुज़गुनजुक के लकड़ी के घर, गलाटा की खड़ी गलियाँ: शहर की बनावट मुख्य सड़कों पर नहीं, ढलानों पर है।",
          es: "Las fachadas pintadas de Balat y Fener, las casas de madera de Kuzguncuk, las callejuelas empinadas de Gálata: la textura de la ciudad está en las cuestas, no en las avenidas.",
          ar: "واجهات بالات وفنر الملوّنة، وبيوت كوزغونجوك الخشبية، وأزقّة غلطة المنحدرة: نسيج المدينة في المنحدرات لا في الشوارع الكبرى.",
        },
      },
      {
        name: {
          zh: "黄昏沿海岸散步",
          hi: "शाम को तट पर टहलें",
          es: "Pasea por la orilla al atardecer",
          ar: "تمشَّ على الشاطئ عند الغروب",
        },
        desc: {
          zh: "从贾德代博斯坦走到莫达，或从奥尔塔科伊走到贝贝克；钓鱼的人、茶园，还有对岸的灯火。",
          hi: "काददेबोस्तान से मोदा तक या ओर्ताकोय से बेबेक तक तटीय रास्ता; मछुआरे, चाय बगीचे और सामने वाले किनारे की रोशनियाँ।",
          es: "El paseo marítimo de Caddebostan a Moda, o de Ortaköy a Bebek: pescadores, jardines de té y las luces de la otra orilla.",
          ar: "طريق الساحل من جاددهبوستان إلى مودا، أو من أورتاكوي إلى بَبَك: صيّادون، وحدائق شاي، وأضواء الضفة المقابلة.",
        },
      },
    ],
    food: [
      {
        name: { zh: "曼特", hi: "मंती", es: "Mantı", ar: "المانتي" },
        desc: {
          zh: "包着调味肉馅的小面饺，浇上蒜味酸奶和化开的黄油辣椒油。",
          hi: "मसालेदार कीमे से भरी छोटी-छोटी पोटलियाँ, ऊपर लहसुनी दही और लाल मिर्च वाला पिघला मक्खन।",
          es: "Diminutos paquetitos de masa rellenos de carne especiada, bajo yogur con ajo y mantequilla dorada con pimentón.",
          ar: "عجين صغير محشو بلحم متبّل، يُقدَّم تحت لبن بالثوم وزبدة محمّرة بالفلفل الأحمر.",
        },
      },
      {
        name: {
          zh: "鱼肉三明治",
          hi: "फ़िश सैंडविच",
          es: "Bocadillo de pescado",
          ar: "ساندويتش السمك",
        },
        desc: {
          zh: "烤鲭鱼夹在半条面包里，加洋葱、欧芹和大量柠檬。站在水边吃。",
          hi: "ग्रिल की हुई मैकेरल आधी रोटी में, प्याज़, धनिया और ढेर सारा नींबू। पानी के किनारे खड़े-खड़े खाया जाता है।",
          es: "Caballa a la parrilla en medio pan con cebolla, perejil y mucho limón. Se come de pie, junto al agua.",
          ar: "سمك الماكريل المشوي في نصف رغيف مع البصل والبقدونس والكثير من الليمون. يُؤكل وقوفاً عند الماء.",
        },
      },
      {
        name: { zh: "梅内门", hi: "मेनेमेन", es: "Menemen", ar: "المنمن" },
        desc: {
          zh: "番茄、青椒和鸡蛋在平底锅里慢慢煨成。早餐的固定项目，用面包蘸着吃。",
          hi: "टमाटर, हरी मिर्च और अंडा कड़ाही में धीमी आँच पर पकाया हुआ। नाश्ते की स्थायी चीज़, रोटी से पोंछकर खाई जाती है।",
          es: "Tomate, pimiento verde y huevo cocinados lentamente en una sartén. Un fijo del desayuno, se rebaña con pan.",
          ar: "طماطم وفلفل أخضر وبيض تُطهى ببطء في مقلاة. ثابت على مائدة الفطور، تُلتقط بالخبز.",
        },
      },
      {
        name: { zh: "库纳法", hi: "कुनेफ़े", es: "Künefe", ar: "الكنافة" },
        desc: {
          zh: "两层细面丝之间夹着融化的淡味奶酪，浇糖浆，撒开心果。趁热上桌。",
          hi: "दो परतों के बीच पिघला हुआ बिना नमक का पनीर, ऊपर शीरा और पिस्ता। गरम परोसा जाता है।",
          es: "Queso fresco sin sal fundido entre dos capas de pasta en hebras, bañado en almíbar y con pistacho. Se sirve caliente.",
          ar: "جبن غير مملّح ذائب بين طبقتين من الشعيرية، مغموس بالقطر ومزيّن بالفستق. يُقدَّم ساخناً.",
        },
      },
    ],
    places: [
      {
        name: {
          zh: "历史半岛",
          hi: "ऐतिहासिक प्रायद्वीप",
          es: "La Península Histórica",
          ar: "شبه الجزيرة التاريخية",
        },
        desc: {
          zh: "圣索菲亚、蓝色清真寺、托普卡帕宫和地下水宫都在步行范围内。留出一整天，不是半天。",
          hi: "हागिया सोफिया, नीली मस्जिद, तोपकापी महल और बेसिलिका सिस्टर्न सब पैदल दूरी पर। आधा नहीं, पूरा दिन रखें।",
          es: "Santa Sofía, la Mezquita Azul, el Palacio de Topkapi y la Cisterna Basílica están a poca distancia a pie. Reserva un día entero, no medio.",
          ar: "آيا صوفيا والمسجد الأزرق وقصر طوب قابي وصهريج البازيليك كلها على مسافة مشي. خصّص يوماً كاملاً لا نصفه.",
        },
      },
      {
        name: {
          zh: "苏莱曼尼耶及周边",
          hi: "सुलेमानिये और आसपास",
          es: "Süleymaniye y alrededores",
          ar: "السليمانية وما حولها",
        },
        desc: {
          zh: "锡南最均衡的作品，从庭院可以俯瞰金角湾。周围的旧学院街巷始终安静。",
          hi: "सिनान की सबसे संतुलित इमारत, जिसके आँगन से गोल्डन हॉर्न दिखता है। आसपास की पुरानी मदरसा गलियाँ शांत रहती हैं।",
          es: "El edificio más equilibrado de Sinan, con vistas al Cuerno de Oro desde su patio. Las viejas calles de madrazas alrededor siguen tranquilas.",
          ar: "أكثر مباني سنان توازناً، ومن فنائه يُطلّ القرن الذهبي. وتبقى أزقّة المدارس القديمة حوله هادئة.",
        },
      },
      {
        name: {
          zh: "卡德柯伊与莫达",
          hi: "कादिकोय और मोदा",
          es: "Kadıköy y Moda",
          ar: "قاضي كوي ومودا",
        },
        desc: {
          zh: "亚洲岸适合步行的一面：鱼市、书店街、海滨公园和老电车线。",
          hi: "एशियाई किनारे का पैदल चलने लायक चेहरा: मछली बाज़ार, किताब की दुकानों की गलियाँ, समुद्र किनारे पार्क और पुरानी ट्राम लाइन।",
          es: "La cara caminable del lado asiático: el mercado de pescado, las calles de librerías, el parque marítimo y la línea de tranvía histórica.",
          ar: "الوجه الصالح للمشي من الضفة الآسيوية: سوق السمك، وأزقّة المكتبات، وحديقة الواجهة البحرية، وخط الترام التاريخي.",
        },
      },
      {
        name: {
          zh: "王子群岛",
          hi: "प्रिंसेस आइलैंड्स",
          es: "Las Islas Príncipe",
          ar: "جزر الأمراء",
        },
        desc: {
          zh: "坐渡轮一小时。没有私家车；只有木造宅邸、松林和安静。",
          hi: "फ़ेरी से एक घंटा। निजी कारें नहीं; बदले में लकड़ी की हवेलियाँ, चीड़ के जंगल और शांति।",
          es: "Una hora en ferri. Sin coches particulares; en su lugar, mansiones de madera, pinares y silencio.",
          ar: "ساعة بالعبّارة. لا سيارات خاصة؛ بل قصور خشبية وغابات صنوبر وهدوء.",
        },
      },
    ],
  },
  cappadocia: {
    doThere: [
      {
        name: {
          zh: "天亮时走进峡谷",
          hi: "भोर में घाटी में उतरें",
          es: "Baja a un valle al amanecer",
          ar: "انزل إلى الوادي عند الفجر",
        },
        desc: {
          zh: "红谷和鸽子谷的步道最适合清晨凉爽时走；热气球在头顶升起，谷底只有你一个人。",
          hi: "रेड वैली और पिजन वैली के रास्ते सुबह की ठंडक में सबसे अच्छे लगते हैं; ऊपर गुब्बारे उठते हैं और घाटी का तल आपका अकेला होता है।",
          es: "Los senderos del Valle Rojo y el Valle de las Palomas se caminan mejor con el fresco de la mañana; los globos suben sobre tu cabeza y el fondo del valle es solo tuyo.",
          ar: "تُمشى دروب الوادي الأحمر ووادي الحمام في برودة الصباح؛ ترتفع المناطيد فوقك ويبقى قاع الوادي لك وحدك.",
        },
      },
      {
        name: {
          zh: "看凿岩教堂",
          hi: "चट्टान में कटे गिरजाघर देखें",
          es: "Ve las iglesias excavadas en la roca",
          ar: "شاهد الكنائس المنحوتة في الصخر",
        },
        desc: {
          zh: "看看凿进凝灰岩的小教堂内部的壁画；许多已有千年，颜色仍在。",
          hi: "नरम टफ़ चट्टान में कटे चैपलों के भीतर भित्तिचित्र देखें; कई हज़ार साल पुराने हैं और रंग अब भी बाकी है।",
          es: "Mira los frescos dentro de capillas talladas en toba blanda; muchos tienen mil años y conservan el color.",
          ar: "انظر إلى الجداريات داخل كنائس صغيرة منحوتة في الحجر الطري؛ كثير منها عمره ألف عام وما زال محتفظاً بلونه.",
        },
      },
      {
        name: {
          zh: "下到地下城",
          hi: "भूमिगत शहर में उतरें",
          es: "Baja a una ciudad subterránea",
          ar: "انزل إلى مدينة تحت الأرض",
        },
        desc: {
          zh: "代林库尤和卡伊马克利一层层往下：马厩、厨房、通风井。怕窄的话要三思。",
          hi: "देरिनकुयू और कायमाकली परत-दर-परत नीचे जाते हैं: अस्तबल, रसोई, हवा की नालियाँ। तंग जगह पसंद न हो तो सोच लें।",
          es: "Derinkuyu y Kaymaklı descienden nivel tras nivel: establos, cocinas, pozos de ventilación. Piénsalo dos veces si no te gustan los espacios estrechos.",
          ar: "ينزل درينكويو وكايماكلي طبقة بعد طبقة: إسطبلات ومطابخ وفتحات تهوية. فكّر مرتين إن كنت تكره الأماكن الضيّقة.",
        },
      },
      {
        name: {
          zh: "看陶工干活",
          hi: "कुम्हार को काम करते देखें",
          es: "Observa a un alfarero",
          ar: "راقب الخزّاف وهو يعمل",
        },
        desc: {
          zh: "在阿瓦诺斯，人们用红河的红黏土在脚踏轮上拉坯；作坊对外开放。",
          hi: "अवानोस में कज़िलिरमाक नदी की लाल मिट्टी से पैर-चाक पर बर्तन बनाए जाते हैं; कार्यशालाएँ देखने के लिए खुली हैं।",
          es: "En Avanos se tornean vasijas con la arcilla roja del río Kızılırmak en un torno de pie; los talleres están abiertos a quien quiera mirar.",
          ar: "في أفانوس تُشكَّل الأواني على دولاب يُدار بالقدم من طين نهر قيزيل إرماق الأحمر؛ والورش مفتوحة للمشاهدة.",
        },
      },
    ],
    food: [
      {
        name: {
          zh: "瓦罐烤肉",
          hi: "मिट्टी के बर्तन का कबाब",
          es: "Kebab en cazuela de barro",
          ar: "كباب الجرّة",
        },
        desc: {
          zh: "肉和蔬菜封在陶罐里烤熟，上桌时把罐子敲开。",
          hi: "मांस और सब्ज़ियाँ बंद मिट्टी के बर्तन में पकाई जाती हैं, जिसे मेज़ पर तोड़कर खोला जाता है।",
          es: "Carne y verduras horneadas en una olla de barro sellada, que se rompe en la mesa.",
          ar: "لحم وخضار يُطهيان في جرّة فخّارية مغلقة تُكسر على المائدة.",
        },
      },
      {
        name: {
          zh: "戈兹莱梅薄饼",
          hi: "गोज़लेमे",
          es: "Gözleme",
          ar: "الغوزلمة",
        },
        desc: {
          zh: "手擀的极薄面皮包上奶酪、菠菜或土豆，在铁鏊上烙熟。",
          hi: "हाथ से बेली गई पतली रोटी में पनीर, पालक या आलू भरकर तवे पर सेंकी जाती है।",
          es: "Masa muy fina estirada a mano, rellena de queso, espinaca o patata y hecha en plancha.",
          ar: "عجين رقيق يُفرد باليد ويُحشى بالجبن أو السبانخ أو البطاطا ويُخبز على صاج.",
        },
      },
      {
        name: {
          zh: "白豆炖菜",
          hi: "सूखी फलियाँ",
          es: "Alubias guisadas",
          ar: "الفاصولياء البيضاء",
        },
        desc: {
          zh: "白豆与番茄、辣椒一起慢炖，配米饭和腌菜。",
          hi: "सफ़ेद फलियाँ टमाटर और मिर्च के साथ धीमे पकाई जाती हैं, चावल और अचार के साथ।",
          es: "Alubias blancas guisadas despacio con tomate y pimiento, servidas con arroz y encurtidos.",
          ar: "فاصولياء بيضاء تُطهى ببطء مع الطماطم والفلفل، وتُقدَّم مع الأرز والمخلّل.",
        },
      },
      {
        name: {
          zh: "葡萄糖浆",
          hi: "अंगूर का गुड़",
          es: "Melaza de uva",
          ar: "دبس العنب",
        },
        desc: {
          zh: "葡萄汁熬浓而成；拌上芝麻酱，早餐抹面包。",
          hi: "अंगूर के रस को उबालकर गाढ़ा किया जाता है; ताहिनी में मिलाकर नाश्ते में रोटी पर लगाया जाता है।",
          es: "Mosto de uva hervido hasta espesar; se mezcla con tahini y se unta en pan en el desayuno.",
          ar: "عصير العنب يُغلى حتى يثخن؛ يُخلط بالطحينة ويُدهن على الخبز في الفطور.",
        },
      },
    ],
    places: [
      {
        name: {
          zh: "格雷梅与露天博物馆",
          hi: "गोरेमे और ओपन-एयर म्यूज़ियम",
          es: "Göreme y su museo al aire libre",
          ar: "غوريمه ومتحفها المفتوح",
        },
        desc: {
          zh: "精灵烟囱最密集的地方，岩石教堂集中在一条峡谷里。",
          hi: "जहाँ परी चिमनियाँ सबसे घनी हैं, और चट्टानी गिरजाघर एक ही घाटी में इकट्ठे हैं।",
          es: "Donde las chimeneas de hadas son más densas, con las iglesias rupestres reunidas en un valle.",
          ar: "حيث تتكاثف مداخن الجنيات، وتتجمّع الكنائس الصخرية في وادٍ واحد.",
        },
      },
      {
        name: {
          zh: "乌奇希萨尔城堡",
          hi: "उचिसार किला",
          es: "El castillo de Uçhisar",
          ar: "قلعة أوتشيصار",
        },
        desc: {
          zh: "本地区最高的岩体；站在顶上，所有峡谷一览无余。",
          hi: "क्षेत्र का सबसे ऊँचा चट्टानी पिंड; ऊपर से हर घाटी एक साथ दिखती है।",
          es: "La mayor masa rocosa de la región; desde arriba se ven todos los valles a la vez.",
          ar: "أعلى كتلة صخرية في المنطقة؛ ومن قمّتها ترى كل الوديان معاً.",
        },
      },
      {
        name: {
          zh: "伊赫拉拉峡谷",
          hi: "इहलारा घाटी",
          es: "El valle de Ihlara",
          ar: "وادي إهلارا",
        },
        desc: {
          zh: "沿着陡峭峡谷底部的溪流行走，岩壁上凿着一座座教堂。",
          hi: "खड़ी घाटी के तल में धारा के साथ चलना, जिसकी दीवारों में गिरजाघर कटे हैं।",
          es: "Un paseo junto al arroyo en el fondo de un cañón escarpado, con iglesias talladas en las paredes.",
          ar: "مسير بمحاذاة الجدول في قاع وادٍ سحيق، وفي جدرانه كنائس منحوتة.",
        },
      },
      {
        name: { zh: "帕夏贝", hi: "पाशाबाग", es: "Paşabağ", ar: "باشاباغ" },
        desc: {
          zh: "多头精灵烟囱之谷，隐士的居室就凿在锥体里面。",
          hi: "कई सिरों वाली परी चिमनियों की घाटी, जिनके भीतर साधुओं की कोठरियाँ कटी हैं।",
          es: "El valle de las chimeneas de hadas de varias cabezas, con celdas de ermitaños talladas dentro de los conos.",
          ar: "وادي مداخن الجنيات متعدّدة الرؤوس، وفي داخل أقماعها صوامع نُسّاك.",
        },
      },
    ],
  },
  mugla: {
    doThere: [
      {
        name: {
          zh: "乘船穿梭海湾",
          hi: "नाव से खाड़ियों में घूमें",
          es: "Salta entre calas en barco",
          ar: "تنقّل بين الخلجان بالقارب",
        },
        desc: {
          zh: "一日游船能到达开车去不了的海湾；许多既没有路，也没有房子。",
          hi: "दिन भर की नावें उन खाड़ियों तक पहुँचती हैं जहाँ गाड़ी नहीं जाती; कई में न सड़क है न कोई इमारत।",
          es: "Los barcos de día llegan a calas a las que no se puede conducir; muchas no tienen ni carretera ni edificios.",
          ar: "تصل قوارب النهار إلى خلجان لا تبلغها السيارات؛ وكثير منها بلا طريق ولا بناء.",
        },
      },
      {
        name: {
          zh: "走一段吕基亚之路",
          hi: "लाइसियन वे का एक हिस्सा चलें",
          es: "Camina un tramo de la Vía Licia",
          ar: "امشِ جزءاً من درب ليكيا",
        },
        desc: {
          zh: "一条在山与海之间延伸的标记步道；走一天的路段就够体会。",
          hi: "पहाड़ और समुद्र के बीच चिह्नित रास्ता; एक दिन का हिस्सा भी इसका अहसास देने को काफ़ी है।",
          es: "Un sendero señalizado entre la montaña y el mar; una sola jornada basta para sentirlo.",
          ar: "درب معلَّم يمتدّ بين الجبل والبحر؛ يكفي قطع مرحلة يوم واحد لتشعر به.",
        },
      },
      {
        name: {
          zh: "坐进古剧场",
          hi: "प्राचीन रंगशाला में बैठें",
          es: "Siéntate en un teatro antiguo",
          ar: "اجلس في مسرح قديم",
        },
        desc: {
          zh: "坐在考诺斯或克尼多斯面海的石阶上，比走完整个遗址更能说明问题。",
          hi: "काउनोस या कनिडोस की समुद्र-मुखी पत्थर की सीढ़ियों पर बैठना, खुदाई घूमने से ज़्यादा बताता है।",
          es: "Sentarse en las gradas de piedra frente al mar en Kaunos o Knidos dice más que recorrer la excavación.",
          ar: "الجلوس على مدرّجات كاونوس أو كنيدوس الحجرية المطلّة على البحر يقول أكثر من التجوال في الموقع.",
        },
      },
      {
        name: {
          zh: "赶上集日",
          hi: "बाज़ार के दिन पहुँचें",
          es: "Coincide con el día de mercado",
          ar: "وافق يوم السوق",
        },
        desc: {
          zh: "每个区都有每周一次的集市：橄榄油、杏仁糖、手织布和蔬菜。",
          hi: "हर ज़िले में साप्ताहिक बाज़ार लगता है: जैतून का तेल, बादाम की बर्फ़ी, हाथ से बुना कपड़ा और सब्ज़ियाँ।",
          es: "Cada distrito tiene su mercado semanal: aceite de oliva, pasta de almendra, tejidos a mano y verduras.",
          ar: "لكل بلدة سوق أسبوعي: زيت زيتون، وعجينة لوز، وأقمشة منسوجة يدوياً، وخضار.",
        },
      },
    ],
    food: [
      {
        name: {
          zh: "乔凯尔特梅烤肉",
          hi: "चोकर्तमे कबाब",
          es: "Kebab de Çökertme",
          ar: "كباب تشوكرتمه",
        },
        desc: {
          zh: "薄切肉片、炸土豆、蒜味酸奶和黄油番茄酱层层叠放。",
          hi: "पतले कटे मांस पर तली हुई आलू, लहसुनी दही और मक्खन वाली टमाटर की चटनी परतों में।",
          es: "Carne en lonchas finas sobre patata frita, con yogur de ajo y una salsa de tomate mantecosa.",
          ar: "لحم مقطّع رقيقاً فوق بطاطا مقليّة، مع لبن بالثوم وصلصة طماطم بالزبدة.",
        },
      },
      {
        name: {
          zh: "野菜早餐",
          hi: "जंगली साग का नाश्ता",
          es: "Desayuno de hierbas silvestres",
          ar: "فطور الأعشاب البرّية",
        },
        desc: {
          zh: "金蓟、萝卜叶、锦葵等野菜焯熟，淋橄榄油和柠檬。",
          hi: "सुनहरी थीसल, मूली के पत्ते और मालवा जैसे जंगली साग उबालकर जैतून तेल और नींबू के साथ।",
          es: "Hierbas silvestres como el cardo dorado, la hoja de rábano y la malva, hervidas y aliñadas con aceite y limón.",
          ar: "أعشاب برّية كالشوك الذهبي وورق الفجل والخبّيزة، تُسلق وتُتبّل بالزيت والليمون.",
        },
      },
      {
        name: {
          zh: "海蓬子",
          hi: "समुद्री फलियाँ",
          es: "Hinojo marino",
          ar: "الهليون البحري",
        },
        desc: {
          zh: "生长在岩岸的咸味植物，焯水后拌蒜和橄榄油当前菜。",
          hi: "चट्टानी तट पर उगने वाला नमकीन पौधा, उबालकर लहसुन और जैतून तेल के साथ मेज़े की तरह।",
          es: "Una planta costera salada, hervida y aliñada con ajo y aceite de oliva como entrante.",
          ar: "نبتة ساحلية مالحة تُسلق وتُتبّل بالثوم وزيت الزيتون كمقبّلات.",
        },
      },
      {
        name: {
          zh: "杏仁哈尔瓦",
          hi: "बादाम का हलवा",
          es: "Halva de almendra",
          ar: "حلوى اللوز",
        },
        desc: {
          zh: "用达特恰杏仁做的甜点，比粗粒小麦粉的更浓更腻。",
          hi: "दत्चा बादाम से बनी मिठाई, सूजी वाले हलवे से ज़्यादा गाढ़ी और भारी।",
          es: "Un dulce denso hecho con almendra de Datça, más pesado que el de sémola.",
          ar: "حلوى كثيفة من لوز داتشا، أثقل من حلوى السميد.",
        },
      },
    ],
    places: [
      {
        name: {
          zh: "博德鲁姆城堡",
          hi: "बोद्रुम किला",
          es: "El castillo de Bodrum",
          ar: "قلعة بودروم",
        },
        desc: {
          zh: "港口入口处的十五世纪十字军城堡，里面有一批水下考古藏品。",
          hi: "बंदरगाह के मुहाने पर पंद्रहवीं सदी का क्रूसेडर किला, जिसमें पानी के नीचे की पुरातत्व सामग्री रखी है।",
          es: "Un castillo cruzado del siglo XV en la bocana del puerto, con una colección de arqueología submarina.",
          ar: "قلعة صليبية من القرن الخامس عشر عند مدخل الميناء، تضمّ مجموعة من آثار ما تحت الماء.",
        },
      },
      {
        name: {
          zh: "达特恰半岛",
          hi: "दत्चा प्रायद्वीप",
          es: "La península de Datça",
          ar: "شبه جزيرة داتشا",
        },
        desc: {
          zh: "狭长陆地上的杏仁与橄榄园，两侧各有一片不同的海。",
          hi: "एक पतली ज़मीन पर बादाम और जैतून के बाग़, दोनों ओर अलग-अलग समुद्र।",
          es: "Almendros y olivares en una lengua de tierra estrecha, con un mar distinto a cada lado.",
          ar: "بساتين لوز وزيتون على شريط ضيّق من اليابسة، وعلى كل جانب بحر مختلف.",
        },
      },
      {
        name: {
          zh: "厄吕代尼兹与巴巴山",
          hi: "ओलुदेनिज़ और बाबादाग",
          es: "Ölüdeniz y Babadağ",
          ar: "أولودينيز وباباداغ",
        },
        desc: {
          zh: "封闭的潟湖，后面是陡峭的山，滑翔伞从那里起飞。",
          hi: "बंद लैगून और उसके पीछे खड़ा पहाड़, जहाँ से पैराग्लाइडर उड़ान भरते हैं।",
          es: "La laguna cerrada con una montaña escarpada detrás, desde la que despegan los parapentes.",
          ar: "بحيرة مغلقة وخلفها جبل شديد الانحدار تنطلق منه المظلّات المحلّقة.",
        },
      },
      {
        name: { zh: "卡亚柯伊", hi: "कायाकोय", es: "Kayaköy", ar: "كاياكوي" },
        desc: {
          zh: "二十世纪初被腾空的石头村落，无顶的房屋铺满山坡。",
          hi: "बीसवीं सदी के शुरू में खाली किया गया पत्थर का गाँव, जिसके बिना छत के घर ढलान पर फैले हैं।",
          es: "Un pueblo de piedra vaciado a principios del siglo XX, con sus casas sin techo extendidas por la ladera.",
          ar: "قرية حجرية أُخليت في مطلع القرن العشرين، وبيوتها بلا سقوف منتشرة على المنحدر.",
        },
      },
    ],
  },
  "new-york": {
    doThere: [
      {
        name: {
          zh: "步行过桥",
          hi: "पैदल पुल पार करें",
          es: "Cruza un puente a pie",
          ar: "اعبر جسراً سيراً",
        },
        desc: {
          zh: "布鲁克林大桥的木板步道，或威廉斯堡大桥：最能解释这座城市的一段路。",
          hi: "ब्रुकलिन ब्रिज का लकड़ी का रास्ता, या विलियम्सबर्ग ब्रिज: वह पैदल सफ़र जो शहर को सबसे अच्छा समझाता है।",
          es: "La pasarela de madera del puente de Brooklyn, o el de Williamsburg: el paseo que mejor explica la ciudad.",
          ar: "ممشى جسر بروكلين الخشبي، أو جسر وليامزبرغ: المسير الذي يشرح المدينة خير شرح.",
        },
      },
      {
        name: {
          zh: "走高架线公园",
          hi: "ऊँची रेल लाइन पर चलें",
          es: "Camina la línea elevada",
          ar: "امشِ على الخط المرتفع",
        },
        desc: {
          zh: "建在废弃货运铁路上的公园，在街区之间以二层的高度穿行。",
          hi: "बंद पड़ी मालगाड़ी लाइन पर बना पार्क, जो ब्लॉकों के बीच दूसरी मंज़िल की ऊँचाई पर चलता है।",
          es: "Un parque construido sobre una vía de carga en desuso, que corre entre las manzanas a la altura de un primer piso.",
          ar: "حديقة شُيّدت على خط شحن مهجور، تمرّ بين المباني على ارتفاع الطابق الأول.",
        },
      },
      {
        name: {
          zh: "坐地铁换个街区",
          hi: "मेट्रो से मोहल्ला बदलें",
          es: "Cambia de barrio en metro",
          ar: "غيّر الحيّ بالمترو",
        },
        desc: {
          zh: "同一条线上的三站可能是三座城市；在皇后区吃午饭、在哈莱姆吃晚饭像是两个国家。",
          hi: "एक ही लाइन के तीन स्टेशन तीन अलग शहर हो सकते हैं; क्वींस में दोपहर का खाना और हार्लेम में रात का खाना दो अलग देश हैं।",
          es: "Tres paradas de una misma línea pueden ser tres ciudades; comer en Queens y cenar en Harlem son países distintos.",
          ar: "ثلاث محطات على خط واحد قد تكون ثلاث مدن؛ الغداء في كوينز والعشاء في هارلم بلدان مختلفان.",
        },
      },
      {
        name: {
          zh: "在公园消磨一下午",
          hi: "पार्क में एक दोपहर बिताएँ",
          es: "Pasa una tarde en un parque",
          ar: "أمضِ بعد الظهر في حديقة",
        },
        desc: {
          zh: "中央公园北端，或布鲁克林的展望公园：没有人潮时的城市本来面貌。",
          hi: "सेंट्रल पार्क का उत्तरी सिरा, या ब्रुकलिन का प्रॉस्पेक्ट पार्क: भीड़ के बिना शहर जैसा है वैसा।",
          es: "El extremo norte de Central Park, o Prospect Park en Brooklyn: la ciudad tal cual, sin multitudes.",
          ar: "الطرف الشمالي من سنترال بارك، أو بروسبكت بارك في بروكلين: المدينة كما هي بلا زحام.",
        },
      },
    ],
    food: [
      {
        name: {
          zh: "纽约式披萨",
          hi: "न्यूयॉर्क स्लाइस",
          es: "Porción neoyorquina",
          ar: "شريحة بيتزا نيويورك",
        },
        desc: {
          zh: "宽、薄、能对折；站着从中间折起来吃。",
          hi: "चौड़ी, पतली और मोड़ने लायक; बीच से मोड़कर खड़े-खड़े खाई जाती है।",
          es: "Ancha, fina y plegable; se come de pie, doblada por la mitad.",
          ar: "عريضة ورقيقة وقابلة للطيّ؛ تُؤكل وقوفاً مطويّة من المنتصف.",
        },
      },
      {
        name: {
          zh: "贝果配奶油奶酪",
          hi: "बेगल और क्रीम चीज़",
          es: "Bagel con queso crema",
          ar: "بيغل بالجبن الكريمي",
        },
        desc: {
          zh: "面团先煮后烤，口感紧实；常配烟熏三文鱼和酸豆。",
          hi: "आटा पहले उबाला फिर बेक किया जाता है, जिससे कसाव आता है; अक्सर स्मोक्ड सैल्मन और केपर के साथ।",
          es: "La masa se hierve y luego se hornea, lo que le da su miga densa; a menudo con salmón ahumado y alcaparras.",
          ar: "العجين يُسلق ثم يُخبز فيصير متماسكاً؛ غالباً مع سلمون مدخّن وكبّار.",
        },
      },
      {
        name: {
          zh: "黑麦熏牛肉三明治",
          hi: "राई की रोटी में पास्ट्रामी",
          es: "Pastrami con pan de centeno",
          ar: "بسطرمة على خبز الجاودار",
        },
        desc: {
          zh: "腌制并熏制的牛肉，厚切夹在黑麦面包里，抹芥末。",
          hi: "नमक में रखा और धुएँ में पका गोमांस, मोटा काटकर राई की रोटी और सरसों के साथ।",
          es: "Ternera en salmuera y ahumada, cortada gruesa entre pan de centeno con mostaza.",
          ar: "لحم بقري مملّح ومدخّن، يُقطّع سميكاً بين شرائح خبز الجاودار مع الخردل.",
        },
      },
      {
        name: {
          zh: "纽约芝士蛋糕",
          hi: "न्यूयॉर्क चीज़केक",
          es: "Tarta de queso neoyorquina",
          ar: "تشيز كيك نيويورك",
        },
        desc: {
          zh: "厚重、扎实、本味；最好不加果酱。",
          hi: "घना, भारी और सादा; फल की चटनी के बिना सबसे अच्छा।",
          es: "Densa, pesada y sin adornos; mejor sin salsa de fruta.",
          ar: "كثيفة وثقيلة وبسيطة؛ أفضل ما تكون بلا صلصة فاكهة.",
        },
      },
    ],
    places: [
      {
        name: {
          zh: "大都会艺术博物馆",
          hi: "मेट्रोपॉलिटन म्यूज़ियम ऑफ़ आर्ट",
          es: "El Museo Metropolitano de Arte",
          ar: "متحف المتروبوليتان للفنون",
        },
        desc: {
          zh: "一次看不完。选一个展区，待在那里。",
          hi: "एक बार में पूरा नहीं होता। एक विंग चुनें और वहीं रहें।",
          es: "No se puede terminar en una visita. Elige un ala y quédate allí.",
          ar: "لا يمكن إنهاؤه في زيارة. اختر جناحاً واحداً وابقَ فيه.",
        },
      },
      {
        name: {
          zh: "中央车站",
          hi: "ग्रैंड सेंट्रल टर्मिनल",
          es: "Grand Central Terminal",
          ar: "محطة غراند سنترال",
        },
        desc: {
          zh: "主大厅天花板上的星图，以及下层的低语回廊。",
          hi: "मुख्य हॉल की छत पर तारों का नक्शा, और निचली मंज़िल की फुसफुसाहट गैलरी।",
          es: "El mapa estelar del techo del vestíbulo principal y la galería de los susurros en el nivel inferior.",
          ar: "خريطة النجوم على سقف البهو الرئيسي، ورواق الهمس في الطابق السفلي.",
        },
      },
      {
        name: {
          zh: "布鲁克林桥公园",
          hi: "ब्रुकलिन ब्रिज पार्क",
          es: "Brooklyn Bridge Park",
          ar: "حديقة جسر بروكلين",
        },
        desc: {
          zh: "从河对岸看到的整条曼哈顿天际线。",
          hi: "नदी के दूसरे किनारे से दिखता पूरा मैनहट्टन क्षितिज।",
          es: "Todo el perfil de Manhattan, visto desde la otra orilla del río.",
          ar: "أفق مانهاتن بكامله، كما يُرى من الضفة المقابلة للنهر.",
        },
      },
      {
        name: {
          zh: "史泰登岛渡轮",
          hi: "स्टेटन आइलैंड फ़ेरी",
          es: "El ferri de Staten Island",
          ar: "عبّارة ستاتن آيلاند",
        },
        desc: {
          zh: "免费乘坐，也是从水上看自由女神像最近的角度。",
          hi: "मुफ़्त, और पानी से स्टैचू ऑफ़ लिबर्टी का सबसे नज़दीकी नज़ारा।",
          es: "Gratuito, y la vista más cercana de la Estatua de la Libertad desde el agua.",
          ar: "مجانية، وأقرب إطلالة على تمثال الحرية من الماء.",
        },
      },
    ],
  },
  "los-angeles": {
    doThere: [
      {
        name: {
          zh: "早晨爬峡谷",
          hi: "सुबह घाटी में चढ़ें",
          es: "Sube un cañón por la mañana",
          ar: "اصعد وادياً في الصباح",
        },
        desc: {
          zh: "朗扬或格里菲斯公园的步道；爬到晨雾之上，城市会一下子出现。",
          hi: "रनयॉन या ग्रिफ़िथ पार्क के रास्ते; सुबह की धुंध के ऊपर चढ़ते ही शहर एकदम सामने आ जाता है।",
          es: "Los senderos de Runyon o de Griffith Park; sube por encima de la bruma matinal y la ciudad aparece de golpe.",
          ar: "دروب رانيون أو حديقة غريفيث؛ اصعد فوق ضباب الصباح فتظهر المدينة دفعة واحدة.",
        },
      },
      {
        name: {
          zh: "骑海滨自行车道",
          hi: "समुद्र किनारे साइकिल चलाएँ",
          es: "Recorre el carril de la playa",
          ar: "اركب الدراجة على مسار الشاطئ",
        },
        desc: {
          zh: "从圣莫尼卡往南的柏油带一路不断，绵延数英里。",
          hi: "सांता मोनिका से दक्षिण जाती पक्की पट्टी मीलों तक बिना टूटे चलती है।",
          es: "La franja asfaltada que baja desde Santa Mónica sigue kilómetros sin interrupción.",
          ar: "الشريط المعبّد الممتد جنوباً من سانتا مونيكا يستمرّ أميالاً بلا انقطاع.",
        },
      },
      {
        name: {
          zh: "看房子",
          hi: "घरों को देखें",
          es: "Mira las casas",
          ar: "انظر إلى البيوت",
        },
        desc: {
          zh: "散布在山丘上的二十世纪中叶住宅；多数只能从路边、从外面看。",
          hi: "पहाड़ियों पर बिखरे बीसवीं सदी के मध्य के घर; ज़्यादातर सड़क से, बाहर से ही देखे जाते हैं।",
          es: "Casas de mediados del siglo XX repartidas por las colinas; la mayoría se ven desde la calle, por fuera.",
          ar: "بيوت من منتصف القرن العشرين منتشرة على التلال؛ معظمها يُرى من الطريق، من الخارج.",
        },
      },
      {
        name: {
          zh: "逛农夫市集",
          hi: "किसान बाज़ार जाएँ",
          es: "Ve a un mercado de productores",
          ar: "اذهب إلى سوق المزارعين",
        },
        desc: {
          zh: "周末市集上有牛油果、柑橘和鲜花：这座城市真正的厨房。",
          hi: "सप्ताहांत के बाज़ारों में एवोकाडो, खट्टे फल और फूल: शहर की असली रसोई।",
          es: "Mercados de fin de semana con aguacate, cítricos y flores: la cocina real de la ciudad.",
          ar: "أسواق نهاية الأسبوع فيها أفوكادو وحمضيات وأزهار: مطبخ المدينة الحقيقي.",
        },
      },
    ],
    food: [
      {
        name: { zh: "塔可", hi: "टाको", es: "Taco", ar: "تاكو" },
        desc: {
          zh: "玉米薄饼上放烤肉、洋葱、香菜和青柠。这里街头食物的基础。",
          hi: "मकई की टॉर्टिया पर ग्रिल किया मांस, प्याज़, धनिया और नींबू। यहाँ के स्ट्रीट फ़ूड का आधार।",
          es: "Carne a la parrilla sobre tortilla de maíz con cebolla, cilantro y lima. La base de la comida callejera aquí.",
          ar: "لحم مشوي على خبز ذرة مع بصل وكزبرة وليمون. أساس طعام الشارع هنا.",
        },
      },
      {
        name: { zh: "墨西哥卷饼", hi: "बुरितो", es: "Burrito", ar: "بوريتو" },
        desc: {
          zh: "豆子、米饭、肉和酱料紧紧裹进面粉薄饼；本身就是一餐。",
          hi: "फलियाँ, चावल, मांस और सॉस आटे की टॉर्टिया में कसकर लपेटे हुए; अपने आप में पूरा भोजन।",
          es: "Alubias, arroz, carne y salsa envueltos bien apretados en tortilla de trigo; una comida entera.",
          ar: "فاصولياء وأرز ولحم وصلصة ملفوفة بإحكام في خبز قمح؛ وجبة كاملة بذاتها.",
        },
      },
      {
        name: {
          zh: "牛油果吐司",
          hi: "एवोकाडो टोस्ट",
          es: "Tostada de aguacate",
          ar: "توست الأفوكادو",
        },
        desc: {
          zh: "这里不是潮流而是习惯：酸面包、压碎的牛油果、柠檬和盐。",
          hi: "यहाँ यह फ़ैशन नहीं आदत है: खट्टी रोटी, मसला एवोकाडो, नींबू और नमक।",
          es: "Aquí no es moda sino costumbre: pan de masa madre, aguacate aplastado, limón y sal.",
          ar: "هنا ليست موضة بل عادة: خبز بالعجين المخمّر، أفوكادو مهروس، ليمون وملح.",
        },
      },
      {
        name: {
          zh: "韩式烤肉",
          hi: "कोरियाई बारबेक्यू",
          es: "Barbacoa coreana",
          ar: "الشواء الكوري",
        },
        desc: {
          zh: "在桌上自己烤肉的传统，旁边配一桌小碟腌菜。",
          hi: "मेज़ पर खुद मांस भूनने की परंपरा, साथ में छोटे-छोटे अचार के कटोरे।",
          es: "La tradición de asar tu propia carne en la mesa, con una colección de platillos encurtidos al lado.",
          ar: "تقليد شيّ لحمك بنفسك على المائدة، وإلى جانبه أطباق صغيرة من المخلّلات.",
        },
      },
    ],
    places: [
      {
        name: {
          zh: "格里菲斯天文台",
          hi: "ग्रिफ़िथ वेधशाला",
          es: "El Observatorio Griffith",
          ar: "مرصد غريفيث",
        },
        desc: {
          zh: "从山上俯瞰整个盆地；免费入场，傍晚去。",
          hi: "पहाड़ी से पूरे बेसिन का नज़ारा; प्रवेश मुफ़्त है, दिन ढलते वक़्त जाएँ।",
          es: "Una vista de toda la cuenca desde la colina; la entrada es gratuita, ve al final del día.",
          ar: "إطلالة على الحوض كلّه من التلّة؛ الدخول مجاني، واذهب في آخر النهار.",
        },
      },
      {
        name: {
          zh: "威尼斯与阿伯特金尼",
          hi: "वेनिस और एबट किनी",
          es: "Venice y Abbot Kinney",
          ar: "فينيس وآبوت كيني",
        },
        desc: {
          zh: "运河、木板路，以及后面低矮的街区。",
          hi: "नहरें, तख़्तों वाला रास्ता और उसके पीछे की नीची इमारतों वाली गलियाँ।",
          es: "Los canales, el paseo entarimado y las calles de poca altura detrás.",
          ar: "القنوات والممشى الخشبي والشوارع المنخفضة خلفه.",
        },
      },
      {
        name: {
          zh: "盖蒂中心",
          hi: "गेटी सेंटर",
          es: "El Getty Center",
          ar: "مركز غيتي",
        },
        desc: {
          zh: "建在山脊上的博物馆，花园和景观与藏品同样重要。",
          hi: "पहाड़ी कगार पर बना म्यूज़ियम, जहाँ बाग़ और नज़ारा संग्रह जितने ही अहम हैं।",
          es: "Un museo sobre una cresta, donde los jardines y las vistas importan tanto como la colección.",
          ar: "متحف على حافة تلّة، حدائقه وإطلالته لا تقلّ أهمية عن مقتنياته.",
        },
      },
      {
        name: {
          zh: "奥尔维拉街",
          hi: "ओल्वेरा स्ट्रीट",
          es: "Olvera Street",
          ar: "شارع أولفيرا",
        },
        desc: {
          zh: "城市发源地的历史广场，带一条有顶的集市巷。",
          hi: "वह ऐतिहासिक चौक जहाँ शहर शुरू हुआ, साथ में ढकी बाज़ार गली।",
          es: "La plaza histórica donde empezó la ciudad, con su callejón de mercado cubierto.",
          ar: "الساحة التاريخية حيث بدأت المدينة، ومعها زقاق سوقها المسقوف.",
        },
      },
    ],
  },
  miami: {
    doThere: [
      {
        name: {
          zh: "走装饰艺术立面",
          hi: "डेको मुखौटों के साथ चलें",
          es: "Camina las fachadas Deco",
          ar: "امشِ بين واجهات الآرت ديكو",
        },
        desc: {
          zh: "海洋大道和后街的1930年代建筑；晨光里粉彩最好看。",
          hi: "ओशन ड्राइव और पीछे की गलियों की 1930 के दशक की इमारतें; सुबह की रोशनी में पेस्टल रंग सबसे अच्छे लगते हैं।",
          es: "Los edificios de los años treinta en Ocean Drive y las calles de detrás; los pasteles se leen mejor con la luz de la mañana.",
          ar: "مباني ثلاثينيات القرن الماضي في أوشن درايف والشوارع خلفه؛ الألوان الباستيل تبدو أجمل في ضوء الصباح.",
        },
      },
      {
        name: {
          zh: "沿海岸骑车",
          hi: "तट के साथ साइकिल चलाएँ",
          es: "Pedalea junto a la costa",
          ar: "اركب الدراجة بمحاذاة الساحل",
        },
        desc: {
          zh: "沿着沙滩后面的路往南走；风通常从背后推着你。",
          hi: "रेत के पीछे वाली सड़क से दक्षिण की ओर जाएँ; हवा आमतौर पर पीछे से आती है।",
          es: "Sigue hacia el sur por la carretera que hay detrás de la arena; el viento suele venir de espaldas.",
          ar: "اتبع الطريق خلف الرمال جنوباً؛ الريح غالباً من خلفك.",
        },
      },
      {
        name: {
          zh: "在小哈瓦那看多米诺",
          hi: "लिटिल हवाना में डोमिनो देखें",
          es: "Mira dominó en la Pequeña Habana",
          ar: "شاهد لعب الدومينو في هافانا الصغيرة",
        },
        desc: {
          zh: "八街公园里的桌子总是满的；咖啡香和音乐溢到街上。",
          hi: "काये ओचो के पार्क की मेज़ें हमेशा भरी रहती हैं; कॉफ़ी की ख़ुशबू और संगीत सड़क तक आते हैं।",
          es: "Las mesas del parque de la Calle Ocho siempre están llenas; el café y la música salen a la calle.",
          ar: "طاولات الحديقة في كايي أوتشو ممتلئة دائماً؛ والقهوة والموسيقى تفيضان إلى الشارع.",
        },
      },
      {
        name: {
          zh: "在红树林划桨",
          hi: "मैंग्रोव में नाव चलाएँ",
          es: "Rema entre los manglares",
          ar: "جدّف بين أشجار المانغروف",
        },
        desc: {
          zh: "在海湾的浅汊里划独木舟或立式桨板；城市就在背后，却听不见。",
          hi: "खाड़ी की उथली शाखाओं में कैनो या पैडलबोर्ड; शहर ठीक पीछे है पर आवाज़ नहीं आती।",
          es: "Canoa o paddleboard en los brazos poco profundos de la bahía; la ciudad está justo detrás pero no se oye.",
          ar: "قارب أو لوح تجديف في أذرع الخليج الضحلة؛ المدينة خلفك مباشرة لكنها صامتة.",
        },
      },
    ],
    food: [
      {
        name: {
          zh: "古巴三明治",
          hi: "क्यूबन सैंडविच",
          es: "Sándwich cubano",
          ar: "الساندويتش الكوبي",
        },
        desc: {
          zh: "火腿、烤猪肉、奶酪、酸黄瓜和芥末，压扁加热。",
          hi: "हैम, भुना सूअर, पनीर, अचार और सरसों, चपटी रोटी में दबाकर गर्म किया हुआ।",
          es: "Jamón, cerdo asado, queso, pepinillo y mostaza prensados y calentados en un pan plano.",
          ar: "لحم خنزير مدخّن ومشوي وجبن ومخلّل وخردل، يُضغط ويُسخَّن في رغيف مسطّح.",
        },
      },
      {
        name: { zh: "可乐饼", hi: "क्रोकेता", es: "Croqueta", ar: "الكروكيت" },
        desc: {
          zh: "浓稠的火腿或鸡肉白酱裹粉炸制；两口一个。",
          hi: "गाढ़ा हैम या चिकन बेशमेल, ब्रेडक्रंब में लपेटकर तला हुआ; दो कौर में ख़त्म।",
          es: "Bechamel espesa de jamón o pollo, empanada y frita; dos bocados cada una.",
          ar: "بشاميل كثيف باللحم أو الدجاج، يُغلَّف بالبقسماط ويُقلى؛ لقمتان لكلّ قطعة.",
        },
      },
      {
        name: {
          zh: "古巴咖啡",
          hi: "कैफ़े कुबानो",
          es: "Café cubano",
          ar: "القهوة الكوبية",
        },
        desc: {
          zh: "萃取时就与糖一同打发的浓缩咖啡，用小杯分着喝。",
          hi: "बनाते समय ही चीनी के साथ फेंटी गई एस्प्रेसो, छोटे कपों में बाँटकर पी जाती है।",
          es: "Espresso batido con azúcar mientras se extrae, servido en tazas pequeñas y compartido.",
          ar: "إسبريسو يُخفق مع السكّر أثناء تحضيره، ويُقدَّم في أكواب صغيرة للمشاركة.",
        },
      },
      {
        name: {
          zh: "石蟹",
          hi: "स्टोन क्रैब",
          es: "Cangrejo de piedra",
          ar: "سرطان البحر الصخري",
        },
        desc: {
          zh: "应季食用的蟹钳，冷食，配芥末酱。",
          hi: "मौसम में खाए जाने वाले केकड़े के पंजे, ठंडे परोसे जाते हैं, सरसों की चटनी के साथ।",
          es: "Pinzas de cangrejo que se comen en temporada, servidas frías con salsa de mostaza.",
          ar: "كمّاشات سرطان البحر تُؤكل في موسمها، تُقدَّم باردة مع صلصة الخردل.",
        },
      },
    ],
    places: [
      {
        name: {
          zh: "海洋大道与装饰艺术区",
          hi: "ओशन ड्राइव और आर्ट डेको ज़िला",
          es: "Ocean Drive y el distrito Art Deco",
          ar: "أوشن درايف وحيّ الآرت ديكو",
        },
        desc: {
          zh: "世界上最密集的装饰艺术建筑群之一，全在几个街区内。",
          hi: "दुनिया के सबसे घने आर्ट डेको इमारत समूहों में से एक, सब कुछ कुछ ही ब्लॉकों में।",
          es: "Una de las concentraciones de arquitectura Art Deco más densas que existen, toda en unas pocas manzanas.",
          ar: "من أكثف تجمّعات عمارة الآرت ديكو في العالم، كلّها في بضعة مربّعات سكنية.",
        },
      },
      {
        name: {
          zh: "小哈瓦那",
          hi: "लिटिल हवाना",
          es: "La Pequeña Habana",
          ar: "هافانا الصغيرة",
        },
        desc: {
          zh: "八街沿线的雪茄作坊、果汁摊和街头音乐。",
          hi: "काये ओचो के साथ सिगार कार्यशालाएँ, जूस के ठेले और सड़क संगीत।",
          es: "Talleres de puros, puestos de zumo y música callejera a lo largo de la Calle Ocho.",
          ar: "ورش السيجار وأكشاك العصير وموسيقى الشارع على امتداد كايي أوتشو.",
        },
      },
      {
        name: { zh: "比斯卡亚", hi: "विज़काया", es: "Vizcaya", ar: "فيزكايا" },
        desc: {
          zh: "海湾边二十世纪初的庄园，带规整的花园。",
          hi: "खाड़ी किनारे बीसवीं सदी की शुरुआत की हवेली और उसके सुव्यवस्थित बाग़।",
          es: "Una finca de principios del siglo XX junto a la bahía, con jardines formales.",
          ar: "ضيعة من مطلع القرن العشرين على الخليج، مع حدائق منسّقة.",
        },
      },
      {
        name: {
          zh: "大沼泽地",
          hi: "एवरग्लेड्स",
          es: "Los Everglades",
          ar: "إيفرغليدز",
        },
        desc: {
          zh: "离城一小时：浅水、锯齿草和短吻鳄。半天的逃离。",
          hi: "शहर से एक घंटा: उथला पानी, सॉग्रास और मगरमच्छ। आधे दिन की छुट्टी।",
          es: "A una hora de la ciudad: agua poco profunda, juncos y caimanes. Una escapada de medio día.",
          ar: "على بعد ساعة من المدينة: مياه ضحلة وأعشاب منشارية وتماسيح. هروب نصف يوم.",
        },
      },
    ],
  },
  beijing: {
    doThere: [
      {
        name: {
          zh: "钻进胡同",
          hi: "हुतोंग में खो जाएँ",
          es: "Piérdete en los hutong",
          ar: "تُه في أزقّة الهوتونغ",
        },
        desc: {
          zh: "灰砖墙之间的窄巷；每座院门的门墩和门钉当年都在宣告这户人家的等级。",
          hi: "भूरी ईंटों की दीवारों के बीच संकरी गलियाँ; हर आँगन के दरवाज़े के पत्थर और कीलें कभी घर का रुतबा बताते थे।",
          es: "Callejones estrechos entre muros de ladrillo gris; los tambores y tachones de cada portón anunciaban en su día el rango de la casa.",
          ar: "أزقّة ضيّقة بين جدران من الآجرّ الرمادي؛ وطبول الأبواب ومساميرها كانت تُعلن يوماً مرتبة أهل الدار.",
        },
      },
      {
        name: {
          zh: "走一段长城",
          hi: "दीवार का एक हिस्सा चलें",
          es: "Camina un tramo de la muralla",
          ar: "امشِ جزءاً من السور",
        },
        desc: {
          zh: "离城更远、未修复的段落更陡，但空无一人；留出半天。",
          hi: "शहर से दूर के बिना मरम्मत वाले हिस्से ज़्यादा खड़े हैं पर ख़ाली; आधा दिन रखें।",
          es: "Los tramos sin restaurar, más lejos de la ciudad, son más empinados pero están vacíos; reserva medio día.",
          ar: "الأجزاء غير المرمّمة الأبعد عن المدينة أشدّ انحداراً لكنها خالية؛ خصّص نصف يوم.",
        },
      },
      {
        name: {
          zh: "清晨进公园",
          hi: "भोर में पार्क जाएँ",
          es: "Visita un parque al amanecer",
          ar: "زُر حديقة عند الفجر",
        },
        desc: {
          zh: "早上六点，寺庙公园里太极、民族舞、地书和合唱同时进行。",
          hi: "सुबह छह बजे मंदिर के पार्कों में ताई ची, लोकनृत्य, पानी से सुलेख और गायक मंडलियाँ एक साथ चलती हैं।",
          es: "A las seis de la mañana los parques de los templos reúnen tai chi, danza popular, caligrafía con agua y coros a la vez.",
          ar: "في السادسة صباحاً تجتمع في حدائق المعابد رياضة التاي تشي والرقص الشعبي والخطّ بالماء والجوقات معاً.",
        },
      },
      {
        name: {
          zh: "看一段京剧",
          hi: "पेकिंग ओपेरा का एक अंश देखें",
          es: "Ve un fragmento de ópera de Pekín",
          ar: "شاهد مقطعاً من أوبرا بكين",
        },
        desc: {
          zh: "服装、妆容和手势自成一套语言；哪怕一小段也能看出这套系统。",
          hi: "पोशाक, मेकअप और भाव-भंगिमा की अपनी भाषा है; एक छोटा दृश्य भी यह व्यवस्था दिखा देता है।",
          es: "El vestuario, el maquillaje y el gesto forman su propio idioma; incluso una escena corta muestra el sistema.",
          ar: "الأزياء والمكياج والإيماءة تشكّل لغة قائمة بذاتها؛ وحتى مشهد قصير يُظهر هذا النظام.",
        },
      },
    ],
    food: [
      {
        name: {
          zh: "北京烤鸭",
          hi: "पेकिंग डक",
          es: "Pato pekinés",
          ar: "بطّ بكين",
        },
        desc: {
          zh: "烤到皮脆的鸭子，卷进薄饼，配葱丝和甜面酱。",
          hi: "बत्तख़ को तब तक भूना जाता है जब तक खाल कुरकुरी न हो, पतली रोटी में हरी प्याज़ और मीठी सॉस के साथ लपेटकर।",
          es: "Pato asado hasta que la piel queda crujiente, enrollado en crepes finas con cebolleta y salsa dulce de soja.",
          ar: "بطّ يُشوى حتى يصبح جلده مقرمشاً، يُلفّ في رقائق رقيقة مع البصل الأخضر وصلصة الفول الحلوة.",
        },
      },
      {
        name: {
          zh: "炸酱面",
          hi: "जाजियांगमियान",
          es: "Zhajiangmian",
          ar: "الزاجيانغميان",
        },
        desc: {
          zh: "手拉面拌上发酵豆酱炒的肉末和生菜丝。",
          hi: "हाथ से खींची नूडल्स, किण्वित बीन सॉस में पका कीमा और कच्ची सब्ज़ी की कतरनें।",
          es: "Fideos estirados a mano salteados con carne picada en salsa de soja fermentada y tiras de verdura cruda.",
          ar: "معكرونة ممدودة باليد تُخلط بلحم مفروم في صلصة فول مخمّر وشرائح خضار نيّئة.",
        },
      },
      {
        name: { zh: "煎饼", hi: "जियानबिंग", es: "Jianbing", ar: "الجيانبينغ" },
        desc: {
          zh: "铁板上摊的薄饼：鸡蛋、香草、辣酱和折进去的一片脆皮。早餐。",
          hi: "तवे पर बना क्रेप: अंडा, जड़ी-बूटियाँ, तीखी चटनी और भीतर मुड़ी एक कुरकुरी परत। नाश्ता।",
          es: "Una crep de plancha con huevo, hierbas, salsa picante y una lámina crujiente doblada dentro. Es desayuno.",
          ar: "فطيرة على الصاج مع بيض وأعشاب وصلصة حارّة ورقاقة مقرمشة مطويّة بداخلها. طعام فطور.",
        },
      },
      {
        name: {
          zh: "糖葫芦",
          hi: "तांगहुलु",
          es: "Tanghulu",
          ar: "التانغهولو",
        },
        desc: {
          zh: "串在竹签上的山楂或水果，蘸上融化的糖凝固而成。",
          hi: "सींक पर लगे नागफनी या अन्य फल, पिघली चीनी में डुबोकर जमने दिए जाते हैं।",
          es: "Majuelas u otra fruta en brocheta, bañadas en azúcar fundido y dejadas cuajar.",
          ar: "زعرور أو فاكهة على سيخ، تُغمس في سكّر مذاب ويُترك ليتصلّب.",
        },
      },
    ],
    places: [
      {
        name: {
          zh: "紫禁城",
          hi: "फ़ॉरबिडन सिटी",
          es: "La Ciudad Prohibida",
          ar: "المدينة المحرّمة",
        },
        desc: {
          zh: "沿着一条中轴线一进一进展开的宫殿；从北门出去，再爬对面的山。",
          hi: "एक ही धुरी पर आँगन-दर-आँगन आगे बढ़ता महल; उत्तरी दरवाज़े से निकलकर सामने की पहाड़ी चढ़ें।",
          es: "Un palacio que avanza patio tras patio por un solo eje; sal por la puerta norte y sube la colina de enfrente.",
          ar: "قصر يتقدّم فناءً بعد فناء على محور واحد؛ اخرج من البوابة الشمالية واصعد التلّة المقابلة.",
        },
      },
      {
        name: {
          zh: "天坛",
          hi: "स्वर्ग का मंदिर",
          es: "El Templo del Cielo",
          ar: "معبد السماء",
        },
        desc: {
          zh: "圆形殿堂和周围开阔的公园；公园怎么被使用，和建筑本身一样重要。",
          hi: "गोल भवन और उसके चारों ओर फैला पार्क; पार्क कैसे इस्तेमाल होता है, यह इमारत जितना ही मायने रखता है।",
          es: "La sala redonda y el amplio parque que la rodea; cómo se usa el parque importa tanto como la arquitectura.",
          ar: "القاعة المستديرة والحديقة الواسعة حولها؛ وكيفية استخدام الحديقة لا تقلّ أهمية عن العمارة.",
        },
      },
      {
        name: {
          zh: "颐和园",
          hi: "समर पैलेस",
          es: "El Palacio de Verano",
          ar: "قصر الصيف",
        },
        desc: {
          zh: "一片湖、一条长长的彩绘长廊，山上还有建筑；最好步行游览。",
          hi: "एक झील, एक लंबी ढकी हुई गैलरी और पहाड़ी पर इमारतें; पैदल घूमना सबसे अच्छा।",
          es: "Un lago, un largo corredor cubierto y edificios en la colina; se recorre mejor a pie.",
          ar: "بحيرة ورواق مسقوف طويل ومبانٍ على التلّة؛ أفضل ما يُجاب سيراً.",
        },
      },
      {
        name: {
          zh: "798艺术区",
          hi: "798 कला ज़िला",
          es: "El distrito artístico 798",
          ar: "حيّ 798 الفني",
        },
        desc: {
          zh: "旧厂房改成的画廊，工业结构原样保留。",
          hi: "पुरानी फ़ैक्टरी इमारतें गैलरियों में बदली गईं, औद्योगिक ढाँचा जैसा था वैसा छोड़ा गया।",
          es: "Antiguas naves fabriles convertidas en galerías, con la estructura industrial tal como estaba.",
          ar: "صالات مصانع قديمة تحوّلت إلى معارض، مع إبقاء هيكلها الصناعي كما كان.",
        },
      },
    ],
  },
  shanghai: {
    doThere: [
      {
        name: {
          zh: "两岸都走一遍",
          hi: "दोनों किनारे चलें",
          es: "Camina las dos orillas",
          ar: "امشِ على الضفّتين",
        },
        desc: {
          zh: "西岸是二十世纪初的石砌立面，东岸是玻璃塔楼：同一条江，两个世纪。",
          hi: "पश्चिमी किनारे पर बीसवीं सदी के शुरू के पत्थर के मुखौटे, पूर्वी किनारे पर काँच की मीनारें: एक नदी, दो सदियाँ।",
          es: "Fachadas de piedra de principios del siglo XX en la orilla oeste, torres de cristal en la este: un río, dos siglos.",
          ar: "واجهات حجرية من مطلع القرن العشرين على الضفة الغربية، وأبراج زجاجية على الشرقية: نهر واحد وقرنان.",
        },
      },
      {
        name: {
          zh: "走进里弄",
          hi: "लिलोंग गली में जाएँ",
          es: "Entra en un callejón lilong",
          ar: "ادخل زقاق ليلونغ",
        },
        desc: {
          zh: "石库门排屋之间的窄通道；竹竿上晾着衣服，门口摆着椅子。",
          hi: "शिकुमेन मकानों के बीच संकरे रास्ते; बाँस के डंडों पर कपड़े और दरवाज़ों के बाहर कुर्सियाँ।",
          es: "Pasajes estrechos entre casas en hilera con portones de piedra; ropa tendida en cañas de bambú y sillas junto a las puertas.",
          ar: "ممرّات ضيّقة بين بيوت متلاصقة ذات بوّابات حجرية؛ غسيل على أعمدة خيزران وكراسٍ أمام الأبواب.",
        },
      },
      {
        name: {
          zh: "在梧桐树街骑车",
          hi: "चिनार वाली सड़कों पर साइकिल",
          es: "Pedalea por las calles de plátanos",
          ar: "اركب الدراجة في شوارع الدلب",
        },
        desc: {
          zh: "旧租界阴凉的方格街道：平坦、安静、好骑。",
          hi: "पुराने रियायत क्षेत्र की छायादार सीधी सड़कें: समतल, शांत और आसान।",
          es: "La retícula sombreada de la antigua concesión: llana, tranquila y fácil.",
          ar: "شبكة شوارع الامتياز القديم المظلّلة: مستوية وهادئة وسهلة.",
        },
      },
      {
        name: {
          zh: "去一趟水乡",
          hi: "जल-नगर में एक दिन",
          es: "Pasa un día en un pueblo de agua",
          ar: "أمضِ يوماً في بلدة مائية",
        },
        desc: {
          zh: "离城一小时：运河、石桥和小船。挑工作日去。",
          hi: "शहर से एक घंटा: नहरें, पत्थर के पुल और नावें। कार्यदिवस पर जाएँ।",
          es: "A una hora de la ciudad: canales, puentes de piedra y barcas. Ve entre semana.",
          ar: "على بعد ساعة من المدينة: قنوات وجسور حجرية وقوارب. اذهب في يوم عمل.",
        },
      },
    ],
    food: [
      {
        name: {
          zh: "小笼包",
          hi: "श्याओलोंगबाओ",
          es: "Xiaolongbao",
          ar: "الشياولونغباو",
        },
        desc: {
          zh: "薄皮蒸包里裹着肉和由肉冻化成的汤；要用勺子接着吃。",
          hi: "पतले आटे में मांस और जमे शोरबे से पिघलता सूप; चम्मच से खाएँ।",
          es: "Paquetitos de masa fina al vapor con carne y un caldo que se derrite de la gelatina; cómelos con cuchara.",
          ar: "لفائف عجين رقيق على البخار تحوي لحماً ومرقاً يذوب من الهلام؛ كُلها بالملعقة.",
        },
      },
      {
        name: {
          zh: "生煎包",
          hi: "शेंगजियानबाओ",
          es: "Shengjianbao",
          ar: "الشنغجيانباو",
        },
        desc: {
          zh: "底部煎脆、顶部蒸熟的发面包子，撒芝麻和葱花。",
          hi: "नीचे से तली और ऊपर से भाप में पकी ख़मीरी पोटली, तिल और हरी प्याज़ के साथ।",
          es: "Un bollo con levadura, frito y crujiente por la base y al vapor por arriba, con sésamo y cebolleta.",
          ar: "خبزة مختمرة مقليّة مقرمشة من الأسفل ومطهوّة بالبخار من الأعلى، مع سمسم وبصل أخضر.",
        },
      },
      {
        name: {
          zh: "炒面",
          hi: "तली हुई नूडल्स",
          es: "Fideos salteados",
          ar: "معكرونة مقليّة",
        },
        desc: {
          zh: "粗面、老抽和青菜：这座城市最常见的午餐。",
          hi: "मोटी नूडल्स, गाढ़ी सोया और हरी सब्ज़ी: शहर का सबसे आम दोपहर का खाना।",
          es: "Fideos gruesos con soja oscura y verduras: el almuerzo más común de la ciudad.",
          ar: "معكرونة سميكة مع صلصة صويا داكنة وخضار: غداء المدينة الأكثر شيوعاً.",
        },
      },
      {
        name: {
          zh: "红烧肉",
          hi: "लाल-भूना सूअर",
          es: "Cerdo estofado en rojo",
          ar: "لحم الخنزير المطهو بالصلصة الحمراء",
        },
        desc: {
          zh: "五花肉用酱油、糖和酒慢炖到酱汁深沉发亮。",
          hi: "सूअर का पेट सोया, चीनी और शराब के साथ धीमे पकाया जाता है जब तक सॉस गाढ़ी और चमकदार न हो।",
          es: "Panceta estofada despacio con soja, azúcar y vino hasta que la salsa se vuelve oscura y brillante.",
          ar: "بطن الخنزير يُطهى ببطء مع الصويا والسكّر والنبيذ حتى تصير الصلصة داكنة لامعة.",
        },
      },
    ],
    places: [
      {
        name: { zh: "外滩", hi: "द बंड", es: "El Bund", ar: "الباوند" },
        desc: {
          zh: "沿江排开的二十世纪初银行与洋行大楼。",
          hi: "नदी के किनारे कतार में बीसवीं सदी के शुरू के बैंक और व्यापारिक भवन।",
          es: "Una hilera de bancos y casas comerciales de principios del siglo XX junto al río.",
          ar: "صفّ من مباني المصارف والتجارة من مطلع القرن العشرين على ضفّة النهر.",
        },
      },
      {
        name: {
          zh: "豫园",
          hi: "यू गार्डन",
          es: "El jardín Yu",
          ar: "حديقة يو",
        },
        desc: {
          zh: "十六世纪的园林：假山、池塘和九曲桥。",
          hi: "सोलहवीं सदी का बाग़: चट्टानें, तालाब और ज़िगज़ैग पुल।",
          es: "Un jardín del siglo XVI de rocallas, estanques y puentes en zigzag.",
          ar: "حديقة من القرن السادس عشر فيها صخور وبِرَك وجسور متعرّجة.",
        },
      },
      {
        name: {
          zh: "旧法租界",
          hi: "पुराना फ़्रांसीसी रियायत क्षेत्र",
          es: "La antigua concesión francesa",
          ar: "الامتياز الفرنسي القديم",
        },
        desc: {
          zh: "梧桐成荫的街道、装饰艺术公寓，以及花园围墙后的别墅。",
          hi: "चिनार वाली सड़कें, आर्ट डेको अपार्टमेंट और बाग़ की दीवारों के पीछे विला।",
          es: "Calles de plátanos, bloques art déco y villas tras muros de jardín.",
          ar: "شوارع الدلب وعمارات الآرت ديكو وفيلات خلف أسوار الحدائق.",
        },
      },
      {
        name: {
          zh: "田子坊",
          hi: "तियानज़ीफ़ांग",
          es: "Tianzifang",
          ar: "تيانزيفانغ",
        },
        desc: {
          zh: "一片里弄窄巷变成了工作室和画廊。",
          hi: "एक ब्लॉक जहाँ संकरी लिलोंग गलियाँ कार्यशालाओं और गैलरियों में बदल गई हैं।",
          es: "Una manzana donde los callejones lilong se han convertido en talleres y galerías.",
          ar: "مربّع تحوّلت فيه أزقّة الليلونغ الضيّقة إلى ورش ومعارض.",
        },
      },
    ],
  },
  guangzhou: {
    doThere: [
      {
        name: {
          zh: "坐下来喝早茶",
          hi: "सुबह की चाय पर बैठें",
          es: "Siéntate al té de la mañana",
          ar: "اجلس لشاي الصباح",
        },
        desc: {
          zh: "饮茶的习惯：小碟子、茶和一个很长的早晨。急着赶路的人不适合。",
          hi: "यम चा की आदत: छोटी प्लेटें, चाय और एक लंबी सुबह। जल्दी में रहने वालों के लिए नहीं।",
          es: "La costumbre del yum cha: platillos pequeños, té y una mañana larga. No es para quien tiene prisa.",
          ar: "عادة اليَم تشا: أطباق صغيرة وشاي وصباح طويل. ليست لمن يستعجل.",
        },
      },
      {
        name: {
          zh: "走骑楼下的拱廊",
          hi: "क़िलोउ मेहराबों के नीचे चलें",
          es: "Camina bajo las arcadas qilou",
          ar: "امشِ تحت أروقة القيلو",
        },
        desc: {
          zh: "上层楼伸出人行道形成的连续遮棚；下雨天也能走。",
          hi: "ऊपरी मंज़िलें फुटपाथ के ऊपर निकलकर लगातार छाया बनाती हैं; बारिश में भी चला जा सकता है।",
          es: "Un soportal continuo formado por los pisos altos que vuelan sobre la acera; se puede caminar incluso con lluvia.",
          ar: "ممشى مظلَّل متّصل تكوّنه الطوابق العليا البارزة فوق الرصيف؛ يُمشى فيه حتى تحت المطر.",
        },
      },
      {
        name: {
          zh: "傍晚沿江散步",
          hi: "शाम को नदी किनारे टहलें",
          es: "Pasea junto al río al anochecer",
          ar: "تمشَّ بمحاذاة النهر مساءً",
        },
        desc: {
          zh: "珠江岸在傍晚的凉意里活过来，桥梁和对岸亮起灯。",
          hi: "पर्ल नदी का किनारा शाम की ठंडक में जाग उठता है, पुल और सामने का किनारा जगमगाते हैं।",
          es: "La orilla del río Perla despierta con el fresco de la tarde, con los puentes y la otra orilla iluminados.",
          ar: "تدبّ الحياة في ضفّة نهر اللؤلؤ مع برودة المساء، وتضاء الجسور والضفّة المقابلة.",
        },
      },
      {
        name: {
          zh: "在榕树下停一会儿",
          hi: "बरगद के नीचे रुकें",
          es: "Detente bajo un baniano",
          ar: "قف تحت شجرة تين بنغالي",
        },
        desc: {
          zh: "气根爬满人行道的巨树，是这座城市自己的遮阳系统。",
          hi: "विशाल पेड़ जिनकी हवाई जड़ें फुटपाथ पर छा जाती हैं: शहर की अपनी छाया व्यवस्था।",
          es: "Árboles enormes cuyas raíces aéreas invaden la acera: el sistema de sombra propio de la ciudad.",
          ar: "أشجار ضخمة تغزو جذورها الهوائية الرصيف: نظام الظلّ الخاص بالمدينة.",
        },
      },
    ],
    food: [
      {
        name: { zh: "点心", hi: "डिम सम", es: "Dim sum", ar: "الديم سم" },
        desc: {
          zh: "几十样蒸的和煎的小碟：虾、猪肉、荷叶饭。",
          hi: "दर्जनों छोटी भाप में पकी और तली प्लेटें: झींगा, सूअर, कमल के पत्ते में चावल।",
          es: "Decenas de platillos al vapor y fritos: gamba, cerdo, arroz en hoja de loto.",
          ar: "عشرات الأطباق الصغيرة المطهوّة بالبخار والمقليّة: روبيان ولحم خنزير وأرز في ورق اللوتس.",
        },
      },
      {
        name: {
          zh: "肠粉",
          hi: "चेउंग फ़न",
          es: "Cheung fun",
          ar: "التشيونغ فن",
        },
        desc: {
          zh: "薄米皮卷起来，淋上加糖的酱油。",
          hi: "पतली चावल की चादरें लपेटकर मीठी सोया सॉस के साथ परोसी जाती हैं।",
          es: "Láminas finas de arroz enrolladas y servidas con salsa de soja endulzada.",
          ar: "رقائق أرز رفيعة تُلفّ وتُقدَّم مع صلصة صويا محلّاة.",
        },
      },
      {
        name: {
          zh: "白切鸡",
          hi: "सफ़ेद कटा चिकन",
          es: "Pollo escalfado",
          ar: "الدجاج المسلوق",
        },
        desc: {
          zh: "整鸡轻轻汆熟后放凉，配姜葱蓉。",
          hi: "पूरा मुर्ग़ा धीरे से उबालकर ठंडा किया जाता है, अदरक और हरी प्याज़ की चटनी के साथ।",
          es: "Un pollo entero escalfado con suavidad y enfriado, con una pasta de jengibre y cebolleta.",
          ar: "دجاجة كاملة تُسلق برفق وتُبرَّد، وتُقدَّم مع معجون الزنجبيل والبصل الأخضر.",
        },
      },
      {
        name: {
          zh: "炖汤",
          hi: "डबल-बॉइल्ड सूप",
          es: "Sopa al doble hervor",
          ar: "الحساء المطهو على البخار",
        },
        desc: {
          zh: "隔水炖几个小时的清汤，饭前喝。",
          hi: "घंटों भाप पर पकाया साफ़ शोरबा, भोजन की शुरुआत में पिया जाता है।",
          es: "Un caldo claro cocido durante horas al vapor, que se toma al principio de la comida.",
          ar: "مرق صافٍ يُطهى ساعات على البخار، ويُشرب في بداية الوجبة.",
        },
      },
    ],
    places: [
      {
        name: {
          zh: "沙面岛",
          hi: "शामियान द्वीप",
          es: "La isla de Shamian",
          ar: "جزيرة شامين",
        },
        desc: {
          zh: "江上的小岛，林荫大道和十九世纪欧式建筑。",
          hi: "नदी में छोटा द्वीप, पेड़ों वाली सड़कें और उन्नीसवीं सदी की यूरोपीय इमारतें।",
          es: "Una pequeña isla en el río, con avenidas arboladas y arquitectura europea del siglo XIX.",
          ar: "جزيرة صغيرة في النهر، بشوارع مشجّرة وعمارة أوروبية من القرن التاسع عشر.",
        },
      },
      {
        name: {
          zh: "陈家祠",
          hi: "चेन कुल पूर्वज भवन",
          es: "El Templo Ancestral del Clan Chen",
          ar: "قاعة أسلاف عشيرة تشن",
        },
        desc: {
          zh: "木雕、陶塑屋脊和石刻在同一座建筑里相遇。",
          hi: "लकड़ी की नक्काशी, छत पर मिट्टी की मूर्तियाँ और पत्थर का काम एक ही इमारत में।",
          es: "Talla en madera, figuras cerámicas en el tejado y labra en piedra reunidas en un solo edificio.",
          ar: "نحت على الخشب وتماثيل خزفية على السطح وأشغال حجرية تجتمع في مبنى واحد.",
        },
      },
      {
        name: {
          zh: "越秀公园",
          hi: "युएशिउ पार्क",
          es: "El parque Yuexiu",
          ar: "حديقة يوشيو",
        },
        desc: {
          zh: "城里最大的公园，里面有旧城墙遗迹和五羊石雕。",
          hi: "शहर का सबसे बड़ा पार्क, जिसमें पुरानी दीवार के अवशेष और पाँच बकरियों की मूर्ति है।",
          es: "El parque más grande de la ciudad, con los restos de la vieja muralla y la escultura de las cinco cabras.",
          ar: "أكبر حدائق المدينة، وفيها بقايا السور القديم ونحت الماعز الخمسة.",
        },
      },
      {
        name: {
          zh: "荔湾老巷",
          hi: "लिवान की पुरानी गलियाँ",
          es: "Los viejos callejones de Liwan",
          ar: "أزقّة ليوان القديمة",
        },
        desc: {
          zh: "拱廊商业街、甜品巷和传统木构门面。",
          hi: "मेहराबदार बाज़ार सड़कें, मिठाई की गलियाँ और पारंपरिक लकड़ी के मुखौटे।",
          es: "Calles comerciales porticadas, callejones de postres y fachadas tradicionales de madera.",
          ar: "شوارع تجارية مقنطرة وأزقّة حلويات وواجهات خشبية تقليدية.",
        },
      },
    ],
  },
  delhi: {
    doThere: [
      {
        name: {
          zh: "走旧城",
          hi: "पुराने शहर में चलें",
          es: "Camina por la ciudad vieja",
          ar: "امشِ في المدينة القديمة",
        },
        desc: {
          zh: "窄巷、香料市场，还有层层电线下的密集人流；早点去。",
          hi: "संकरी गलियाँ, मसाला बाज़ार और तारों की परतों के नीचे घनी भीड़; सुबह जल्दी जाएँ।",
          es: "Callejones estrechos, el mercado de especias y una multitud densa bajo capas de cable; ve temprano.",
          ar: "أزقّة ضيّقة وسوق التوابل وزحام كثيف تحت طبقات من الأسلاك؛ اذهب باكراً.",
        },
      },
      {
        name: {
          zh: "逛花园陵墓",
          hi: "बाग़ वाले मक़बरे देखें",
          es: "Visita las tumbas-jardín",
          ar: "زُر أضرحة الحدائق",
        },
        desc: {
          zh: "莫卧儿陵墓立在规整花园的中心：城里最安静的地方。",
          hi: "मुग़ल मक़बरे सुव्यवस्थित बाग़ों के बीच खड़े हैं: शहर की सबसे शांत जगहें।",
          es: "Las tumbas mogolas se alzan en el centro de jardines formales: los lugares más tranquilos de la ciudad.",
          ar: "تقوم الأضرحة المغولية في وسط حدائق منسّقة: أهدأ أماكن المدينة.",
        },
      },
      {
        name: {
          zh: "坐地铁往南",
          hi: "मेट्रो से दक्षिण जाएँ",
          es: "Toma el metro hacia el sur",
          ar: "خذ المترو جنوباً",
        },
        desc: {
          zh: "新城的宽阔大道和旧城的密度之间只隔二十分钟。",
          hi: "नए शहर की चौड़ी सड़कों और पुराने शहर की भीड़ के बीच बीस मिनट का फ़र्क़ है।",
          es: "Veinte minutos separan las avenidas anchas de la ciudad nueva de la densidad de la vieja.",
          ar: "عشرون دقيقة تفصل جادات المدينة الجديدة الواسعة عن كثافة المدينة القديمة.",
        },
      },
      {
        name: {
          zh: "听晚上的音乐",
          hi: "शाम का संगीत सुनें",
          es: "Escucha música al atardecer",
          ar: "استمع إلى موسيقى المساء",
        },
        desc: {
          zh: "周四傍晚圣祠庭院里会唱卡瓦力；坐下来听就够了。",
          hi: "गुरुवार की शाम दरगाह के आँगनों में क़व्वाली गाई जाती है; बैठकर सुनना ही काफ़ी है।",
          es: "Los jueves por la tarde se canta qawwali en los patios de los santuarios; basta con sentarse a escuchar.",
          ar: "تُنشد القوّالي في أفنية الأضرحة مساء الخميس؛ ويكفي أن تجلس وتصغي.",
        },
      },
    ],
    food: [
      {
        name: { zh: "恰特", hi: "चाट", es: "Chaat", ar: "التشات" },
        desc: {
          zh: "由脆面团、土豆、鹰嘴豆、酸奶和甜酸酱搭起来的街头小吃。",
          hi: "कुरकुरे आटे, आलू, चने, दही और खट्टी-मीठी चटनियों से बना स्ट्रीट स्नैक।",
          es: "Un aperitivo callejero hecho de masa crujiente, patata, garbanzos, yogur y salsas agridulces.",
          ar: "وجبة شارع خفيفة من عجين مقرمش وبطاطا وحمّص ولبن وصلصات حلوة حامضة.",
        },
      },
      {
        name: {
          zh: "黄油鸡",
          hi: "बटर चिकन",
          es: "Pollo a la mantequilla",
          ar: "دجاج بالزبدة",
        },
        desc: {
          zh: "泥炉烤过的鸡，再放进番茄、黄油和奶油的酱汁里收尾。",
          hi: "तंदूर में पका चिकन, टमाटर, मक्खन और क्रीम की ग्रेवी में पूरा किया जाता है।",
          es: "Pollo hecho en tandoor y terminado en una salsa de tomate, mantequilla y nata.",
          ar: "دجاج مطهوّ في التنّور ثم يُكمَّل في صلصة من الطماطم والزبدة والقشدة.",
        },
      },
      {
        name: {
          zh: "鹰嘴豆配炸饼",
          hi: "छोले भटूरे",
          es: "Chole bhature",
          ar: "التشولي بهاتوري",
        },
        desc: {
          zh: "香料鹰嘴豆炖菜，配一张鼓起来的炸饼；是午餐。",
          hi: "मसालेदार छोले और साथ में फूली हुई तली रोटी; यह दोपहर का खाना है।",
          es: "Un guiso de garbanzos especiados con un gran pan frito e hinchado al lado; es plato de mediodía.",
          ar: "يخنة حمّص متبّلة مع خبز مقلي منتفخ كبير إلى جانبها؛ طبق غداء.",
        },
      },
      {
        name: { zh: "库尔菲", hi: "कुल्फ़ी", es: "Kulfi", ar: "الكلفي" },
        desc: {
          zh: "牛奶长时间熬稠后冷冻，比冰淇淋更密实。",
          hi: "दूध को देर तक उबालकर गाढ़ा किया और फिर जमाया जाता है; आइसक्रीम से ज़्यादा घना।",
          es: "Leche reducida por una cocción larga y luego congelada; más densa que el helado.",
          ar: "حليب يُركَّز بالغليان الطويل ثم يُجمَّد؛ أكثف من المثلّجات.",
        },
      },
    ],
    places: [
      {
        name: {
          zh: "红堡",
          hi: "लाल क़िला",
          es: "El Fuerte Rojo",
          ar: "القلعة الحمراء",
        },
        desc: {
          zh: "红砂岩城墙围起一组大理石殿堂；十七世纪。",
          hi: "लाल बलुआ पत्थर की दीवारें, भीतर संगमरमर के भवन; सत्रहवीं सदी।",
          es: "Murallas de arenisca roja que encierran salas de mármol; siglo XVII.",
          ar: "أسوار من الحجر الرملي الأحمر تضمّ قاعات رخامية؛ القرن السابع عشر.",
        },
      },
      {
        name: {
          zh: "胡马雍陵",
          hi: "हुमायूँ का मक़बरा",
          es: "La tumba de Humayun",
          ar: "ضريح همايون",
        },
        desc: {
          zh: "莫卧儿花园陵墓形制的第一个伟大范例。",
          hi: "मुग़ल बाग़-मक़बरा शैली का पहला बड़ा उदाहरण।",
          es: "El primer gran ejemplo de la tumba-jardín mogola.",
          ar: "أول مثال كبير على ضريح الحديقة المغولي.",
        },
      },
      {
        name: {
          zh: "顾特卜塔",
          hi: "क़ुतुब मीनार",
          es: "El Qutub Minar",
          ar: "قطب منار",
        },
        desc: {
          zh: "十二世纪的砖砌尖塔，满覆雕刻铭文，周围是遗址。",
          hi: "बारहवीं सदी की ईंट की मीनार, जिस पर उकेरे गए लेख हैं, चारों ओर खंडहर।",
          es: "Un alminar de ladrillo del siglo XII cubierto de inscripciones talladas, con ruinas alrededor.",
          ar: "مئذنة من الآجرّ من القرن الثاني عشر تغطّيها نقوش محفورة، وحولها أطلال.",
        },
      },
      {
        name: {
          zh: "洛迪花园",
          hi: "लोधी गार्डन",
          es: "Los jardines Lodi",
          ar: "حدائق لودي",
        },
        desc: {
          zh: "散布着五百年历史陵墓的大公园；适合晨间散步。",
          hi: "पाँच सौ साल पुराने मक़बरों से भरा बड़ा पार्क; सुबह की सैर के लिए अच्छा।",
          es: "Un parque amplio salpicado de tumbas de quinientos años; bueno para pasear por la mañana.",
          ar: "حديقة واسعة تتناثر فيها أضرحة عمرها خمسمئة عام؛ مناسبة لمشي الصباح.",
        },
      },
    ],
  },
  mumbai: {
    doThere: [
      {
        name: {
          zh: "日落时走海堤",
          hi: "सूर्यास्त में समुद्री दीवार पर चलें",
          es: "Camina el malecón al atardecer",
          ar: "امشِ على السور البحري عند الغروب",
        },
        desc: {
          zh: "傍晚时分，海滨大道的弧线会被人从头走到尾，所有人都朝同一个方向看。",
          hi: "शाम को मरीन ड्राइव का मोड़ सिरे से सिरे तक चला जाता है, सब एक ही दिशा में देखते हुए।",
          es: "Al atardecer se recorre entera la curva del paseo marítimo, todos mirando en la misma dirección.",
          ar: "عند المساء يُقطع منحنى الكورنيش من طرف إلى طرف، والجميع ينظرون في اتجاه واحد.",
        },
      },
      {
        name: {
          zh: "坐一趟市郊火车",
          hi: "लोकल ट्रेन में सफ़र करें",
          es: "Monta en un tren de cercanías",
          ar: "اركب القطار المحلّي",
        },
        desc: {
          zh: "这座城市的动脉。避开高峰时段上车，从门口看城市。",
          hi: "शहर की धमनी। भीड़ के घंटों के बाहर चढ़ें और दरवाज़े से शहर देखें।",
          es: "La arteria de la ciudad. Súbete fuera de hora punta y mira la ciudad desde la puerta.",
          ar: "شريان المدينة. اركب خارج ساعة الذروة وشاهد المدينة من الباب.",
        },
      },
      {
        name: {
          zh: "看岛上的石窟",
          hi: "द्वीप की गुफाएँ देखें",
          es: "Visita las cuevas de la isla",
          ar: "زُر كهوف الجزيرة",
        },
        desc: {
          zh: "从港口乘船一小时：凿在岩石里的庙宇，还有巨大的浮雕。",
          hi: "बंदरगाह से नाव से एक घंटा: चट्टान में कटे मंदिर और विशाल उभरी मूर्तियाँ।",
          es: "Una hora en barco desde el puerto: templos excavados en la roca y relieves colosales.",
          ar: "ساعة بالقارب من الميناء: معابد منحوتة في الصخر ونقوش بارزة ضخمة.",
        },
      },
      {
        name: {
          zh: "俯看露天洗衣场",
          hi: "खुली धोबीघाट देखें",
          es: "Mira desde arriba el lavadero al aire libre",
          ar: "انظر من فوق إلى المغسلة المكشوفة",
        },
        desc: {
          zh: "城市规模的手工洗衣，从上面的桥看下去。",
          hi: "शहर के पैमाने पर हाथ से धुलाई, ऊपर के पुल से दिखती है।",
          es: "Lavado a mano a escala de ciudad, visto desde el puente de arriba.",
          ar: "غسيل يدوي على مقياس المدينة، يُرى من الجسر فوقه.",
        },
      },
    ],
    food: [
      {
        name: {
          zh: "瓦达帕夫",
          hi: "वड़ा पाव",
          es: "Vada pav",
          ar: "فادا باف",
        },
        desc: {
          zh: "调味土豆球裹鹰嘴豆面糊炸好，夹进软面包。",
          hi: "मसालेदार आलू का गोला बेसन में तला और नरम पाव में रखा हुआ।",
          es: "Una bola de patata especiada frita en rebozado de garbanzo y metida en un panecillo.",
          ar: "كرة بطاطا متبّلة مقليّة في عجين الحمّص داخل خبزة طريّة.",
        },
      },
      {
        name: {
          zh: "帕夫巴吉",
          hi: "पाव भाजी",
          es: "Pav bhaji",
          ar: "الباف بهاجي",
        },
        desc: {
          zh: "捣碎的蔬菜杂烩，配抹黄油的面包。",
          hi: "मसली हुई सब्ज़ियों की भाजी, मक्खन लगे पाव के साथ।",
          es: "Un guiso de verduras machacadas servido con pan untado en mantequilla.",
          ar: "يخنة خضار مهروسة تُقدَّم مع خبز مدهون بالزبدة.",
        },
      },
      {
        name: {
          zh: "贝尔普里",
          hi: "भेल पूरी",
          es: "Bhel puri",
          ar: "البهيل بوري",
        },
        desc: {
          zh: "爆米花、洋葱、香菜和甜酸酱，装在海边的纸筒里。",
          hi: "मुरमुरे, प्याज़, धनिया और खट्टी-मीठी चटनी, समुद्र किनारे काग़ज़ के ठोंगे में।",
          es: "Arroz inflado, cebolla, cilantro y salsas agridulces, en un cucurucho de papel frente al mar.",
          ar: "أرز منفوش وبصل وكزبرة وصلصات حلوة حامضة، في مخروط ورقي على الواجهة البحرية.",
        },
      },
      {
        name: {
          zh: "孟买三明治",
          hi: "बॉम्बे सैंडविच",
          es: "Sándwich de Bombay",
          ar: "ساندويتش بومباي",
        },
        desc: {
          zh: "薄面包夹土豆、甜菜根、黄瓜和薄荷酸辣酱。",
          hi: "पतली ब्रेड में आलू, चुकंदर, खीरा और पुदीने की चटनी।",
          es: "Pan fino con capas de patata, remolacha, pepino y chutney de menta.",
          ar: "خبز رقيق بطبقات من البطاطا والشمندر والخيار وصلصة النعناع.",
        },
      },
    ],
    places: [
      {
        name: {
          zh: "海滨大道",
          hi: "मरीन ड्राइव",
          es: "Marine Drive",
          ar: "مارين درايف",
        },
        desc: {
          zh: "环绕海湾的弧形道路，后面是一排装饰艺术公寓楼。",
          hi: "खाड़ी के चारों ओर घुमावदार सड़क, पीछे आर्ट डेको इमारतों की कतार।",
          es: "La carretera curva alrededor de la bahía, con una hilera de bloques art déco detrás.",
          ar: "الطريق المنحني حول الخليج، وخلفه صفّ من عمارات الآرت ديكو.",
        },
      },
      {
        name: {
          zh: "象岛石窟",
          hi: "एलिफेंटा गुफाएँ",
          es: "Las cuevas de Elefanta",
          ar: "كهوف إليفانتا",
        },
        desc: {
          zh: "岛上凿岩而成的庙宇群，有一座三面巨像浮雕。",
          hi: "द्वीप पर चट्टान में कटा मंदिर परिसर, जिसमें तीन मुख वाली विशाल मूर्ति है।",
          es: "Un complejo de templos excavados en la roca en una isla, con un relieve colosal de tres rostros.",
          ar: "مجمّع معابد منحوت في الصخر على جزيرة، وفيه نقش ضخم بثلاثة وجوه.",
        },
      },
      {
        name: {
          zh: "卡拉戈达",
          hi: "काला घोड़ा",
          es: "Kala Ghoda",
          ar: "كالا غودا",
        },
        desc: {
          zh: "博物馆、画廊和十九世纪石造建筑集中的区域。",
          hi: "वह इलाक़ा जहाँ म्यूज़ियम, गैलरियाँ और उन्नीसवीं सदी की पत्थर की इमारतें इकट्ठी हैं।",
          es: "El distrito donde se reúnen los museos, las galerías y los edificios de piedra del siglo XIX.",
          ar: "الحيّ الذي تتجمّع فيه المتاحف والمعارض ومباني القرن التاسع عشر الحجرية.",
        },
      },
      {
        name: {
          zh: "桑贾伊甘地国家公园",
          hi: "संजय गांधी राष्ट्रीय उद्यान",
          es: "El Parque Nacional Sanjay Gandhi",
          ar: "حديقة سانجاي غاندي الوطنية",
        },
        desc: {
          zh: "城市范围内的森林，里面有两千年历史的凿岩洞窟。",
          hi: "शहर की सीमा के भीतर जंगल, और उसमें दो हज़ार साल पुरानी कटी हुई गुफाएँ।",
          es: "Bosque dentro de los límites de la ciudad, con cuevas excavadas de dos mil años.",
          ar: "غابة داخل حدود المدينة، وفيها كهوف منحوتة عمرها ألفا عام.",
        },
      },
    ],
  },
};
