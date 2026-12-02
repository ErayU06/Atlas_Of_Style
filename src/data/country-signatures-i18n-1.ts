type T4 = Record<"zh" | "hi" | "es" | "ar", string>;

export interface SignatureExtra {
  name: T4;
  era: T4;
  desc: T4;
}

/**
 * Stil imzalarının zh/hi/es/ar çevirileri — 1. bölüm. Modül yüklenirken
 * `countrySignatures` üzerine birleştirilir. Eşleşme sıraya göre yapıldığı
 * için buradaki girdi sırası `country-signatures.ts` ile birebir aynı olmalı.
 *
 * Marka adı geçmez; `country-signatures.ts` başındaki yasal sınır burada da
 * aynen geçerli.
 */
export const signatureExtras1: Record<string, SignatureExtra[]> = {
  turkiye: [
    {
      name: { zh: "卡夫坦长袍", hi: "काफ़्तान", es: "Kaftán", ar: "القفطان" },
      era: {
        zh: "奥斯曼宫廷，15至18世纪",
        hi: "उस्मानी दरबार, 15वीं-18वीं सदी",
        es: "Corte otomana, siglos XV-XVIII",
        ar: "البلاط العثماني، القرن 15-18",
      },
      desc: {
        zh: "前襟敞开的宽大长袍。在宫廷中，面料的厚重与刺绣决定品级；今天的长马甲与和服式大衣都由它而来。",
        hi: "सामने से खुलने वाला लंबा, ढीला चोगा। दरबार में कपड़े का भारीपन और कढ़ाई ओहदा बताती थी; आज की लंबी वास्कट और किमोनो-कोट इसी की संतान हैं।",
        es: "Una túnica larga y holgada, abierta por delante. En la corte el rango se leía en el peso y el bordado de la tela; los chalecos largos y los abrigos kimono de hoy descienden de ella.",
        ar: "رداء طويل فضفاض يُفتح من الأمام. في البلاط كانت الرتبة تُقرأ من ثقل القماش وتطريزه؛ ومنه انحدرت الصداري الطويلة ومعاطف الكيمونو اليوم.",
      },
    },
    {
      name: {
        zh: "丝绸与棉织",
        hi: "रेशम और सूती बुनाई",
        es: "Tejido de seda y algodón",
        ar: "نسيج الحرير والقطن",
      },
      era: {
        zh: "布尔萨与代尼兹利，15世纪以来",
        hi: "बुर्सा और देनिज़ली, 15वीं सदी से",
        es: "Bursa y Denizli, desde el siglo XV",
        ar: "بورصة ودنيزلي، منذ القرن الخامس عشر",
      },
      desc: {
        zh: "丝绸之路终点布尔萨织出的布料曾远销欧洲宫廷。棉质浴巾布与手织毛巾至今仍出自同一种织机。",
        hi: "रेशम मार्ग के आख़िरी पड़ाव बुर्सा में बुने कपड़े यूरोप के दरबारों तक जाते थे। सूती पेश्तमाल और बुने तौलिये आज भी उसी तरह के करघे से उतरते हैं।",
        es: "Las telas tejidas en Bursa, última parada de la Ruta de la Seda, llegaban a las cortes europeas. El peştamal de algodón y las toallas tejidas salen aún del mismo tipo de telar.",
        ar: "الأقمشة المنسوجة في بورصة، آخر محطات طريق الحرير، كانت تصل بلاطات أوروبا. وما زالت أقمشة البشتمال القطنية والمناشف المنسوجة تخرج من النول نفسه.",
      },
    },
    {
      name: {
        zh: "奥亚针织花边",
        hi: "ओया सुई-लेस",
        es: "Encaje de aguja oya",
        ar: "دانتيل الإبرة (أويا)",
      },
      era: {
        zh: "安纳托利亚，18世纪及更早",
        hi: "अनातोलिया, 18वीं सदी और उससे पहले",
        es: "Anatolia, siglo XVIII y antes",
        ar: "الأناضول، القرن الثامن عشر وما قبله",
      },
      desc: {
        zh: "缝在头巾边缘的针织花边曾是一种讯息：图案说明佩戴者是已婚还是寡居。",
        hi: "सिर के दुपट्टे के किनारे पर बुनी सुई-लेस कभी संदेश ले जाती थी: नमूना बताता था कि पहनने वाली विवाहित है या विधवा।",
        es: "El encaje de aguja cosido al borde del pañuelo llevaba antes un mensaje: el motivo decía si quien lo llevaba estaba casada o viuda.",
        ar: "كان دانتيل الإبرة المشغول على حافة الحجاب يحمل رسالة: الزخرفة تقول إن كانت صاحبته متزوجة أم أرملة.",
      },
    },
    {
      name: {
        zh: "分层的城市穿法",
        hi: "परतदार शहरी पहनावा",
        es: "Vestir la ciudad por capas",
        ar: "اللبس المدني المتعدد الطبقات",
      },
      era: {
        zh: "20世纪末，伊斯坦布尔",
        hi: "20वीं सदी का अंत, इस्तांबुल",
        es: "Finales del siglo XX, Estambul",
        ar: "أواخر القرن العشرين، إسطنبول",
      },
      desc: {
        zh: "在一天走过四季的城市里，薄开衫、披肩与过渡季风衣组成了一套系统；它靠比例而非张扬。",
        hi: "जिस शहर में एक ही दिन में चारों मौसम गुज़रते हैं, वहाँ हल्के कार्डिगन, शॉल और मध्य-मौसम ट्रेंच की एक व्यवस्था बनी; यह दिखावे से नहीं, अनुपात से चलती है।",
        es: "En una ciudad que atraviesa cuatro estaciones en un día se impuso un sistema de rebecas ligeras, chales y gabardinas de entretiempo; funciona por proporción, no por ostentación.",
        ar: "في مدينة تمرّ بأربعة فصول في يوم واحد، ترسّخ نظام من الكنزات الخفيفة والشالات والمعاطف الموسمية؛ يعمل بالتناسب لا بالمظهر.",
      },
    },
  ],
  france: [
    {
      name: {
        zh: "布列塔尼条纹",
        hi: "ब्रेटन धारी",
        es: "Rayas bretonas",
        ar: "الخطوط البريتونية",
      },
      era: {
        zh: "1858年，法国海军",
        hi: "1858, फ़्रांसीसी नौसेना",
        es: "1858, armada francesa",
        ar: "1858، البحرية الفرنسية",
      },
      desc: {
        zh: "1858年海军规定针织衫须有白底上的二十一道海军蓝条纹，以便落水的水手易被发现。1920年代它进入海滩装，再由此进入日常。",
        hi: "1858 में नौसेना ने सफ़ेद पर इक्कीस नेवी धारियों वाला बुना कपड़ा तय किया, ताकि पानी में गिरा नाविक आसानी से दिखे। 1920 के दशक में यह समुद्र-तट के कपड़ों में आया और वहीं से रोज़मर्रा में।",
        es: "En 1858 la armada fijó un punto de veintiuna rayas azul marino sobre blanco para que un marinero caído al agua fuera fácil de ver. Pasó a la ropa de playa en los años veinte y de ahí al uso diario.",
        ar: "في 1858 حدّدت البحرية قميصًا منسوجًا بواحد وعشرين خطًا كحليًا على أبيض ليسهل رصد البحّار إذا سقط في الماء. انتقل إلى ملابس الشاطئ في العشرينيات ومنها إلى اللباس اليومي.",
      },
    },
    {
      name: {
        zh: "高级定制",
        hi: "ओत कुत्यूर",
        es: "Alta costura",
        ar: "الخياطة الراقية",
      },
      era: {
        zh: "1858年，巴黎",
        hi: "1858, पेरिस",
        es: "1858, París",
        ar: "1858، باريس",
      },
      desc: {
        zh: "量体、单件、手工制作的服装被确立为一门行业的时刻。先设计系列、再向客户展示的做法从这里开始。",
        hi: "वह क्षण जब नाप पर बनी, एक-एक करके हाथ से तैयार पोशाक एक पेशा बनी। पहले संग्रह बनाना और फिर ग्राहकों को दिखाना यहीं से शुरू हुआ।",
        es: "El momento en que la ropa hecha a medida, única y construida a mano se definió como profesión. La idea de diseñar primero una colección y mostrarla después a los clientes nació aquí.",
        ar: "اللحظة التي صار فيها اللباس المفصّل يدويًا قطعةً فريدة مهنةً قائمة بذاتها. ومن هنا بدأت فكرة تصميم المجموعة أولًا ثم عرضها على الزبائن.",
      },
    },
    {
      name: {
        zh: "胶囊衣橱",
        hi: "कैप्सूल वॉर्डरोब",
        es: "El armario cápsula",
        ar: "خزانة الملابس المختصرة",
      },
      era: {
        zh: "1960年代，巴黎",
        hi: "1960 का दशक, पेरिस",
        es: "Años sesenta, París",
        ar: "ستينيات القرن العشرين، باريس",
      },
      desc: {
        zh: "少数几件剪裁精良的衣服应当彼此搭配的想法。它重比例而不重张扬：一件好外套、一双平底鞋、一件配饰。",
        hi: "यह विचार कि कुछ ही अच्छी कटाई वाले कपड़े आपस में चलने चाहिए। यह दिखावे से ज़्यादा अनुपात को तरजीह देता है: एक अच्छा कोट, एक सपाट जूता, एक ही एक्सेसरी।",
        es: "La idea de que unas pocas prendas bien cortadas deben combinar entre sí. Prefiere la proporción a la ostentación: un buen abrigo, un zapato plano, un solo accesorio.",
        ar: "فكرة أن بضع قطع جيدة القَصّ يجب أن تعمل معًا. تفضّل التناسب على المظهر: معطف جيد، وحذاء مسطّح، وقطعة إكسسوار واحدة.",
      },
    },
    {
      name: {
        zh: "贝雷帽",
        hi: "बेरे टोपी",
        es: "La boina",
        ar: "القبعة البيريه",
      },
      era: {
        zh: "19世纪，比利牛斯山",
        hi: "19वीं सदी, पिरिनीज़",
        es: "Siglo XIX, los Pirineos",
        ar: "القرن التاسع عشر، جبال البرانس",
      },
      desc: {
        zh: "贝雷帽原是巴斯克牧羊人的毡帽；1930年代军队使之流行，此后它成了知识分子的代称。",
        hi: "बेरे मूलतः बास्क चरवाहे की फेल्ट टोपी थी; 1930 के दशक में सैन्य टुकड़ियों ने इसे फैलाया, जिसके बाद यह बुद्धिजीवी का प्रतीक बन गई।",
        es: "La boina era el gorro de fieltro de un pastor vasco; las unidades militares la difundieron en los años treinta y desde entonces es sinónimo de intelectual.",
        ar: "كانت البيريه قبعة لبّاد لراعي أغنام باسكي؛ نشرتها الوحدات العسكرية في الثلاثينيات، فصارت بعدها رمزًا للمثقف.",
      },
    },
  ],
  italy: [
    {
      name: {
        zh: "那不勒斯肩",
        hi: "नेपल्स कंधा",
        es: "El hombro napolitano",
        ar: "الكتف النابوليتاني",
      },
      era: {
        zh: "1930年代，那不勒斯",
        hi: "1930 का दशक, नेपल्स",
        es: "Años treinta, Nápoles",
        ar: "ثلاثينيات القرن العشرين، نابولي",
      },
      desc: {
        zh: "没有垫肩、没有衬里、肩缝带褶的上衣。它的出现是为了让伦敦重量的西装在炎热中也能穿。",
        hi: "बिना गद्दी, बिना अस्तर और कंधे की सीवन में सिकुड़न वाला जैकेट। इसे इसलिए विकसित किया गया कि लंदन के भारी सूट को गर्मी में पहना जा सके।",
        es: "Una chaqueta sin hombreras, sin forro y con la costura del hombro fruncida. Se ideó para que un traje de peso londinense pudiera llevarse con calor.",
        ar: "سترة بلا حشوة ولا بطانة، وبدرزة كتف مكرمشة. طُوّرت لتجعل بدلة بثقل لندن قابلة للارتداء في الحر.",
      },
    },
    {
      name: {
        zh: "Sprezzatura（随性）",
        hi: "स्प्रेत्सातूरा",
        es: "Sprezzatura",
        ar: "سبريتساتورا",
      },
      era: {
        zh: "16世纪，宫廷礼仪书",
        hi: "16वीं सदी, दरबारी नियमावलियाँ",
        es: "Siglo XVI, manuales cortesanos",
        ar: "القرن السادس عشر، كتب آداب البلاط",
      },
      desc: {
        zh: "让一切显得毫不费力的本事：精心准备的穿着，看上去却像随手一搭。这个词在1528年的一部宫廷手册中被定义。",
        hi: "सहज दिखने की कला: पूरी तैयारी से पहने कपड़े, पर ऐसे जैसे सोचा ही न गया हो। यह शब्द 1528 की एक दरबारी नियमावली में परिभाषित हुआ।",
        es: "El arte de parecer sin esfuerzo: vestir preparado con cuidado pero llevado como si no se hubiera pensado. El término se definió en un manual cortesano de 1528.",
        ar: "فنّ أن تبدو بلا تكلّف: لباس مُعدّ بعناية لكنه يُرتدى كأنه لم يُفكَّر فيه. عُرِّف المصطلح في كتاب آداب بلاط سنة 1528.",
      },
    },
    {
      name: {
        zh: "皮革工艺",
        hi: "चमड़े का शिल्प",
        es: "Artesanía del cuero",
        ar: "حرفة الجلد",
      },
      era: {
        zh: "佛罗伦萨，13世纪以来",
        hi: "फ़्लोरेंस, 13वीं सदी से",
        es: "Florencia, desde el siglo XIII",
        ar: "فلورنسا، منذ القرن الثالث عشر",
      },
      desc: {
        zh: "植物鞣制与手工缝线；阿尔诺河畔作坊里建立的行会制度，是今天小工作室传统的源头。",
        hi: "वानस्पतिक चर्मशोधन और हाथ की सिलाई; आर्नो किनारे की कार्यशालाओं में बना श्रेणी-तंत्र आज की छोटी अटेलिए परंपरा का स्रोत है।",
        es: "Curtido vegetal y costura a mano; el sistema gremial nacido en los talleres junto al Arno es el origen de la tradición actual de los pequeños talleres.",
        ar: "الدباغة النباتية والخياطة اليدوية؛ ونظام النقابات الذي قام في ورش ضفاف نهر الأرنو هو أصل تقليد الورش الصغيرة اليوم.",
      },
    },
    {
      name: {
        zh: "羊毛与羊绒织造",
        hi: "ऊन और कश्मीरी बुनाई",
        es: "Tejido de lana y cachemira",
        ar: "نسيج الصوف والكشمير",
      },
      era: {
        zh: "比耶拉，19世纪",
        hi: "बिएल्ला, 19वीं सदी",
        es: "Biella, siglo XIX",
        ar: "بييلا، القرن التاسع عشر",
      },
      desc: {
        zh: "阿尔卑斯水质的柔软在洗呢环节决定了成败；这个地区因此成为精纺毛料的中心。",
        hi: "आल्प्स के पानी की कोमलता धुलाई के चरण में फ़र्क़ डालती थी; यही कारण है कि यह क्षेत्र बारीक ऊनी कपड़े का केंद्र बना।",
        es: "La suavidad del agua alpina marcaba la diferencia en el lavado; la región se convirtió en centro del paño de lana fina.",
        ar: "نعومة ماء جبال الألب كانت تصنع الفارق في مرحلة الغسل؛ فصارت المنطقة مركزًا لأقمشة الصوف الرفيعة.",
      },
    },
  ],
  "united-kingdom": [
    {
      name: {
        zh: "风衣（战壕大衣）",
        hi: "ट्रेंच कोट",
        es: "Gabardina trinchera",
        ar: "معطف الخندق",
      },
      era: {
        zh: "1914-18年，西线",
        hi: "1914-18, पश्चिमी मोर्चा",
        es: "1914-18, el frente occidental",
        ar: "1914-18، الجبهة الغربية",
      },
      desc: {
        zh: "它作为战壕里的军官外套诞生。战后进入平民衣橱，一个世纪里剪裁几乎未变。",
        hi: "यह खाइयों में अफ़सर के कोट के रूप में जन्मा। युद्ध के बाद यह आम पहनावे में आया और सदी भर इसकी कटाई लगभग नहीं बदली।",
        es: "Nació como abrigo de oficial en las trincheras. Pasó a la ropa civil tras la guerra y el corte apenas ha cambiado en un siglo.",
        ar: "وُلد معطفًا للضباط في الخنادق. انتقل إلى اللباس المدني بعد الحرب، ولم يتغيّر قَصّه تقريبًا طوال قرن.",
      },
    },
    {
      name: {
        zh: "萨维尔街裁缝",
        hi: "सैविल रो की दर्ज़ी-कला",
        es: "Sastrería de Savile Row",
        ar: "خياطة سافيل رو",
      },
      era: {
        zh: "19世纪，伦敦",
        hi: "1800 का दशक, लंदन",
        es: "Siglo XIX, Londres",
        ar: "القرن التاسع عشر، لندن",
      },
      desc: {
        zh: "手工塑形的胸衬、自然肩线与收腰。定制西装的规矩就是在这里写下的。",
        hi: "हाथ से आकार दिया गया छाती का कैनवास, प्राकृतिक कंधा और कसी हुई कमर। नाप के सूट के नियम यहीं लिखे गए।",
        es: "Un pecho con entretela moldeada a mano, hombro natural y cintura definida. Aquí se escribieron las reglas del traje a medida.",
        ar: "صدرية مشكَّلة يدويًا، وكتف طبيعي، وخصر محدّد. هنا كُتبت قواعد البدلة المفصّلة.",
      },
    },
    {
      name: {
        zh: "圆顶硬礼帽",
        hi: "बोलर हैट",
        es: "El bombín",
        ar: "قبعة البولر",
      },
      era: {
        zh: "1849年，伦敦",
        hi: "1849, लंदन",
        es: "1849, Londres",
        ar: "1849، لندن",
      },
      desc: {
        zh: "硬毡制成的低圆顶帽。最初受托用于保护猎场看守人不被低枝刮伤，后来成了城里职员的帽子。",
        hi: "सख़्त फेल्ट की नीची, गोल चोटी वाली टोपी। इसे शिकारगाह के रखवालों के सिर को नीची डालियों से बचाने के लिए बनवाया गया था, फिर यह शहर के क्लर्क की टोपी बन गई।",
        es: "Un sombrero bajo de copa redonda en fieltro duro. Se encargó para proteger la cabeza de los guardabosques de las ramas bajas y acabó siendo el sombrero del oficinista.",
        ar: "قبعة منخفضة مستديرة التاج من اللبّاد الصلب. طُلبت لحماية رؤوس حرّاس الصيد من الأغصان المنخفضة، ثم صارت قبعة موظف المدينة.",
      },
    },
    {
      name: {
        zh: "朋克与街头",
        hi: "पंक और सड़क",
        es: "El punk y la calle",
        ar: "البانك والشارع",
      },
      era: {
        zh: "1976年，伦敦",
        hi: "1976, लंदन",
        es: "1976, Londres",
        ar: "1976، لندن",
      },
      desc: {
        zh: "破洞、别针与手印衬衫：这次断裂证明时尚可以自下而上，而不只是自上而下。",
        hi: "फटे कपड़े, सेफ़्टी पिन और हाथ से छपी क़मीज़ें: वह दरार जिसने दिखाया कि फ़ैशन सड़क से ऊपर की ओर भी चल सकता है, सिर्फ़ ऊपर से नीचे नहीं।",
        es: "Rotos, imperdibles y camisas estampadas a mano: la ruptura que demostró que la moda puede subir desde la calle y no solo bajar desde arriba.",
        ar: "تمزيقات ودبابيس أمان وقمصان مطبوعة يدويًا: القطيعة التي أثبتت أن الموضة قد تصعد من الشارع، لا أن تنزل من الأعلى فقط.",
      },
    },
  ],
  germany: [
    {
      name: {
        zh: "包豪斯功能主义",
        hi: "बाउहाउस कार्यात्मकता",
        es: "Funcionalidad de la Bauhaus",
        ar: "وظيفية الباوهاوس",
      },
      era: {
        zh: "1919-33年，魏玛与德绍",
        hi: "1919-33, वाइमार और देसाउ",
        es: "1919-33, Weimar y Dessau",
        ar: "1919-33، فايمار وديساو",
      },
      desc: {
        zh: "一种舍弃装饰、以功能为先的设计语言。落到服装上，它表现为干净的线条、朴素的几何和毫不多余。",
        hi: "एक डिज़ाइन भाषा जिसने अलंकरण छोड़ा और कार्य को पहले रखा। कपड़ों में यह साफ़ रेखाओं, सादी ज्यामिति और किसी भी अतिरिक्त चीज़ के अभाव के रूप में दिखती है।",
        es: "Un lenguaje de diseño que renunció al ornamento y puso la función primero. En la ropa se lee como líneas limpias, geometría sencilla y nada superfluo.",
        ar: "لغة تصميم تخلّت عن الزخرفة وقدّمت الوظيفة. في اللباس تُقرأ خطوطًا نظيفة وهندسة بسيطة ولا شيء زائدًا.",
      },
    },
    {
      name: {
        zh: "洛登呢与毡",
        hi: "लोडन और फेल्ट",
        es: "Loden y fieltro",
        ar: "اللودن واللبّاد",
      },
      era: {
        zh: "阿尔卑斯山，16世纪",
        hi: "आल्प्स, 16वीं सदी",
        es: "Los Alpes, siglo XVI",
        ar: "جبال الألب، القرن السادس عشر",
      },
      desc: {
        zh: "织后反复缩绒直至致密的羊毛；它能挡风挡雨。本是山村的外套，后来成为城市大衣。",
        hi: "बुनाई के बाद तब तक कूटा गया ऊन कि वह घना हो जाए; यह हवा और बारिश रोकता है। पहाड़ी गाँवों का कोट, बाद में शहर का ओवरकोट।",
        es: "Lana abatanada tras el tejido hasta quedar densa; corta el viento y la lluvia. Era el abrigo de los pueblos de montaña y luego un abrigo de ciudad.",
        ar: "صوف يُلبَّد بعد النسج حتى يصير كثيفًا؛ يصدّ الريح والمطر. كان معطف قرى الجبل، ثم صار معطف المدينة.",
      },
    },
    {
      name: {
        zh: "运动休闲的源头",
        hi: "एथलीज़र की जड़ें",
        es: "Las raíces del athleisure",
        ar: "جذور الملابس الرياضية اليومية",
      },
      era: {
        zh: "1920至70年代",
        hi: "1920 से 1970 का दशक",
        es: "De los años veinte a los setenta",
        ar: "من العشرينيات إلى السبعينيات",
      },
      desc: {
        zh: "运动鞋与运动服进入日常穿着，依托的是德国的运动器材传统；柏林街头风格把它带向外面。",
        hi: "ट्रेनर और ट्रैकसूट का रोज़मर्रा के पहनावे में आना जर्मन खेल-उपकरण परंपरा पर टिका था; बर्लिन की सड़क शैली ने इसे बाहर पहुँचाया।",
        es: "La entrada de las zapatillas y los chándales en la ropa diaria se apoyó en una tradición alemana de material deportivo; el estilo callejero berlinés la llevó más lejos.",
        ar: "تسلّل الأحذية الرياضية وبدلات التدريب إلى اللباس اليومي استند إلى تقليد ألماني في معدات الرياضة؛ وحملته موضة شوارع برلين إلى الخارج.",
      },
    },
    {
      name: {
        zh: "柏林黑",
        hi: "बर्लिन काला",
        es: "El negro berlinés",
        ar: "الأسود البرليني",
      },
      era: {
        zh: "1990年之后",
        hi: "1990 के बाद",
        es: "Después de 1990",
        ar: "بعد 1990",
      },
      desc: {
        zh: "柏林墙倒后空置的工业建筑里生出的夜间文化，带来了一套朴素、黑色、技术面料的衣橱。",
        hi: "दीवार गिरने के बाद ख़ाली पड़ी औद्योगिक इमारतों को भरने वाली रात की संस्कृति ने एक सादा, काला, तकनीकी कपड़े वाला वॉर्डरोब पैदा किया।",
        es: "La cultura nocturna que ocupó los edificios industriales vacíos tras la caída del Muro produjo un vestuario sobrio, negro y de tejidos técnicos.",
        ar: "ثقافة الليل التي ملأت المباني الصناعية الفارغة بعد سقوط الجدار أنتجت خزانة سوداء بسيطة من الأقمشة التقنية.",
      },
    },
  ],
  spain: [
    {
      name: {
        zh: "弗拉门戈荷叶边",
        hi: "फ़्लामेंको की झालर",
        es: "El volante flamenco",
        ar: "كشكش الفلامنكو",
      },
      era: {
        zh: "19世纪，安达卢西亚",
        hi: "19वीं सदी, अंडालुसिया",
        es: "Siglo XIX, Andalucía",
        ar: "القرن التاسع عشر، الأندلس",
      },
      desc: {
        zh: "多层荷叶裙从市集走上舞台。它是为动作而做的：布料本身就是舞蹈的一部分。",
        hi: "परतदार झालरदार घाघरा बाज़ार से मंच तक पहुँचा। यह गति के लिए बना था: कपड़ा ख़ुद नृत्य का हिस्सा है।",
        es: "La falda de volantes pasó del mercado al escenario. Está hecha para el movimiento: la tela forma parte del baile.",
        ar: "انتقلت التنورة ذات الكشاكش من السوق إلى المسرح. صُنعت للحركة: القماش جزء من الرقصة.",
      },
    },
    {
      name: {
        zh: "麻底帆布鞋",
        hi: "एस्पाद्रिल",
        es: "Alpargata",
        ar: "الإسبادريل",
      },
      era: {
        zh: "13世纪，比利牛斯山",
        hi: "13वीं सदी, पिरिनीज़",
        es: "Siglo XIII, los Pirineos",
        ar: "القرن الثالث عشر، جبال البرانس",
      },
      desc: {
        zh: "黄麻绳底的帆布鞋。它曾是农人与士兵的鞋；二十世纪中叶进入夏季衣橱。",
        hi: "जूट की रस्सी के तले पर कैनवास का जूता। यह किसान और सिपाही का जूता था; बीसवीं सदी के मध्य में यह गर्मियों के पहनावे में आया।",
        es: "Un zapato de lona sobre suela de cuerda de yute. Fue el calzado del campesino y del soldado; entró en el armario de verano a mediados del siglo XX.",
        ar: "حذاء من القماش على نعل من حبل الجوت. كان حذاء الفلاح والجندي، ودخل خزانة الصيف في منتصف القرن العشرين.",
      },
    },
    {
      name: {
        zh: "马尼拉披肩",
        hi: "मंतोन दे मनीला",
        es: "Mantón de Manila",
        ar: "شال مانيلا",
      },
      era: {
        zh: "18至19世纪",
        hi: "18वीं-19वीं सदी",
        es: "Siglos XVIII-XIX",
        ar: "القرن 18-19",
      },
      desc: {
        zh: "经马尼拉运来的刺绣丝披肩。以菲律宾命名，在中国织绣，在西班牙穿着：贸易变成了衣服。",
        hi: "मनीला होकर आया कढ़ाईदार रेशमी शॉल। नाम फ़िलीपींस का, नमूना चीन का, पहना स्पेन में: व्यापार कपड़े में बदल गया।",
        es: "Un mantón de seda bordado que llegaba vía Manila. Lleva el nombre de Filipinas, se bordaba en China y se vestía en España: el comercio hecho ropa.",
        ar: "شال حريري مطرّز كان يصل عبر مانيلا. اسمه من الفلبين، ونقشه من الصين، ويُلبس في إسبانيا: تجارة تحوّلت إلى لباس.",
      },
    },
    {
      name: {
        zh: "快时尚中心",
        hi: "फ़ास्ट-फ़ैशन का केंद्र",
        es: "El núcleo de la moda rápida",
        ar: "مركز الموضة السريعة",
      },
      era: {
        zh: "1975年后，加利西亚",
        hi: "1975 के बाद, गैलिसिया",
        es: "Después de 1975, Galicia",
        ar: "بعد 1975، غاليسيا",
      },
      desc: {
        zh: "把从设计到上架的时间压缩到数周，是在这里建成的；这也是西班牙人很早接纳潮流的现实原因。",
        hi: "डिज़ाइन से दुकान तक के समय को हफ़्तों में सिकोड़ना यहीं बनाया गया; यही व्यावहारिक कारण है कि स्पेन के लोग चलन जल्दी अपना लेते हैं।",
        es: "Aquí se construyó la compresión del tiempo entre diseño y tienda hasta dejarlo en semanas; es la razón práctica de que en España las tendencias se adopten pronto.",
        ar: "هنا بُني ضغط الزمن بين التصميم والرفّ إلى أسابيع؛ وهذا السبب العملي لتبنّي الإسبان الموضات مبكرًا.",
      },
    },
  ],
  norway: [
    {
      name: {
        zh: "塞尔布编织",
        hi: "सेल्बू बुनाई",
        es: "Punto de Selbu",
        ar: "حياكة سيلبو",
      },
      era: {
        zh: "1857年，塞尔布",
        hi: "1857, सेल्बू",
        es: "1857, Selbu",
        ar: "1857، سيلبو",
      },
      desc: {
        zh: "用两色羊毛织出的八角星。它始于一位十九岁姑娘织的一副连指手套，后来成为这个地区的标志。",
        hi: "दो रंगों के ऊन से बुना आठ-कोनों वाला तारा। इसकी शुरुआत उन्नीस साल की एक लड़की के बुने दस्तानों से हुई और यह इलाक़े की पहचान बन गया।",
        es: "La estrella de ocho puntas tejida en lana de dos colores. Empezó con un par de manoplas hechas por una joven de diecinueve años y se volvió el sello de la región.",
        ar: "النجمة الثمانية المحاكة بصوف لونين. بدأت بزوج قفازات صنعته فتاة في التاسعة عشرة، فصارت علامة المنطقة.",
      },
    },
    {
      name: {
        zh: "卢瑟科夫特毛衣",
        hi: "लूसेकोफ़्ते",
        es: "Lusekofte",
        ar: "لوسيكوفته",
      },
      era: {
        zh: "19世纪，塞特斯达尔",
        hi: "19वीं सदी, सेतेसदाल",
        es: "Siglo XIX, Setesdal",
        ar: "القرن التاسع عشر، سيتسدال",
      },
      desc: {
        zh: "黑白斑点的羊毛外套。斑点给了它一个带民间幽默的名字，意思是虱子；银扣显示家族地位。",
        hi: "काले-सफ़ेद चित्तीदार ऊनी जैकेट। चित्तियों ने इसे लोक-हास्य वाला नाम दिया जिसका अर्थ है जूँ; इसके चाँदी के बकल परिवार की हैसियत बताते थे।",
        es: "Una chaqueta de lana moteada en blanco y negro. El moteado le dio un nombre de humor popular que significa piojos; sus broches de plata mostraban la posición de la familia.",
        ar: "سترة صوفية منقّطة بالأبيض والأسود. أعطاها التنقيط اسمًا شعبيًا ساخرًا معناه القمل؛ وكانت مشابكها الفضية تدل على مكانة العائلة.",
      },
    },
    {
      name: {
        zh: "功能性外层衣物",
        hi: "तकनीकी बाहरी पोशाक",
        es: "Prendas técnicas de abrigo",
        ar: "الملابس الخارجية التقنية",
      },
      era: {
        zh: "20世纪中叶",
        hi: "20वीं सदी का मध्य",
        es: "Mediados del siglo XX",
        ar: "منتصف القرن العشرين",
      },
      desc: {
        zh: "透气而防水的分层逻辑：里层羊毛、中层保暖、外层硬壳。它是在极地探险中验证的。",
        hi: "साँस लेने योग्य पर जलरोधी होने की परतदार तर्क-व्यवस्था: भीतर ऊन, बीच में इन्सुलेशन, बाहर शेल। इसे ध्रुवीय अभियानों में परखा गया।",
        es: "La lógica de capas de lo transpirable pero impermeable: lana dentro, aislante en medio, una capa exterior cortaviento. Se probó en expediciones polares.",
        ar: "منطق الطبقات بين التنفّس ومنع الماء: صوف في الداخل، وعازل في الوسط، وقشرة في الخارج. جُرّب في الرحلات القطبية.",
      },
    },
    {
      name: {
        zh: "天然染色与原色羊毛",
        hi: "प्राकृतिक रंग और बिना रँगा ऊन",
        es: "Tinte natural y lana sin teñir",
        ar: "الصبغ الطبيعي والصوف غير المصبوغ",
      },
      era: {
        zh: "传统",
        hi: "पारंपरिक",
        es: "Tradicional",
        ar: "تقليدي",
      },
      desc: {
        zh: "乳白、沙色、骨色与灰：都是羊本身的颜色。未染的羊毛更便宜，又因保留羊毛脂而更能排水。",
        hi: "क्रीम, रेत, हड्डी और स्लेटी: भेड़ के अपने रंग। बिना रँगा ऊन सस्ता था और अपना लैनोलिन बचाए रखने से पानी भी बेहतर छोड़ता था।",
        es: "Crema, arena, hueso y gris: los colores propios de la oveja. La lana sin teñir era más barata y, al conservar su lanolina, repelía mejor el agua.",
        ar: "كريمي ورملي وعظمي ورمادي: ألوان الخروف نفسه. كان الصوف غير المصبوغ أرخص، وبحفاظه على اللانولين يصدّ الماء أفضل.",
      },
    },
  ],
  morocco: [
    {
      name: {
        zh: "杰拉巴长袍",
        hi: "जेल्लाबा",
        es: "Chilaba",
        ar: "الجلابة",
      },
      era: {
        zh: "中世纪，马格里布",
        hi: "मध्यकाल, मग़रिब",
        es: "Medieval, el Magreb",
        ar: "العصر الوسيط، المغرب الكبير",
      },
      desc: {
        zh: "带兜帽、宽松的长袖长袍。兜帽应对沙漠烈日与风沙；剪裁让空气流动。",
        hi: "हुड वाला, ढीला, लंबी आस्तीन का चोगा। हुड रेगिस्तानी धूप और उड़ती रेत का जवाब है; कटाई हवा को बहने देती है।",
        es: "Una túnica holgada de manga larga con capucha. La capucha responde al sol del desierto y a la arena en el viento; el corte deja correr el aire.",
        ar: "رداء فضفاض بأكمام طويلة وقَلَنسوة. القلنسوة جواب على شمس الصحراء والرمل الذي تحمله الريح؛ والقَصّة تترك الهواء يمرّ.",
      },
    },
    {
      name: {
        zh: "巴布什拖鞋",
        hi: "बाबूश",
        es: "Babucha",
        ar: "البلغة",
      },
      era: {
        zh: "传统",
        hi: "पारंपरिक",
        es: "Tradicional",
        ar: "تقليدي",
      },
      desc: {
        zh: "尖头、无后跟的皮拖鞋。用非斯制革作坊植鞣的皮革手工缝制。",
        hi: "नुकीले पंजे वाली, बिना एड़ी की चमड़े की चप्पल। इसे फ़ेज़ की चर्मशालाओं में वानस्पतिक रूप से शोधित चमड़े से हाथ से सिला जाता है।",
        es: "Una babucha de cuero sin talón y con punta. Se cose a mano con piel curtida vegetalmente en las tenerías de Fez.",
        ar: "شبشب جلدي بلا كعب ومدبّب المقدمة. يُخاط يدويًا من جلد مدبوغ نباتيًا في مدابغ فاس.",
      },
    },
    {
      name: {
        zh: "泽利杰几何",
        hi: "ज़ेलीज ज्यामिति",
        es: "Geometría del zellige",
        ar: "هندسة الزليج",
      },
      era: {
        zh: "10世纪以来",
        hi: "10वीं सदी से",
        es: "Desde el siglo X",
        ar: "منذ القرن العاشر",
      },
      desc: {
        zh: "由手工切割的釉面瓷砖拼出的星形与多边形。同样的几何也出现在织物与刺绣上。",
        hi: "हाथ से काटी चमकदार टाइलों से बने तारे और बहुभुज। वही ज्यामिति बुनाई और कढ़ाई में भी दिखती है।",
        es: "Estrellas y polígonos construidos con azulejo vidriado cortado a mano. La misma geometría aparece en el tejido y el bordado.",
        ar: "نجوم ومضلّعات تُبنى من قطع قيشاني مقصوصة يدويًا. والهندسة نفسها تظهر في النسيج والتطريز.",
      },
    },
    {
      name: {
        zh: "大地色谱",
        hi: "मिट्टी का रंग-पट",
        es: "La paleta de la tierra",
        ar: "لوحة ألوان الأرض",
      },
      era: {
        zh: "传统",
        hi: "पारंपरिक",
        es: "Tradicional",
        ar: "تقليدي",
      },
      desc: {
        zh: "黏土、藏红花、薄荷与靛蓝：墙、香料与染缸的颜色直接进入布料。",
        hi: "मिट्टी, केसर, पुदीना और नील: दीवार, मसाले और रंगाई के बर्तन के रंग सीधे कपड़े में उतरते हैं।",
        es: "Arcilla, azafrán, menta e índigo: los colores del muro, la especia y la tina de tinte pasan directos a la tela.",
        ar: "الطين والزعفران والنعناع والنيلة: ألوان الجدار والتابل وحوض الصبغ تنتقل مباشرة إلى القماش.",
      },
    },
  ],
  nigeria: [
    {
      name: { zh: "阿迪雷扎染", hi: "अदीरे", es: "Adire", ar: "الأديري" },
      era: {
        zh: "19世纪，约鲁巴地区",
        hi: "19वीं सदी, योरूबा भूमि",
        es: "Siglo XIX, tierra yoruba",
        ar: "القرن التاسع عشر، بلاد اليوروبا",
      },
      desc: {
        zh: "靛蓝防染。布料被扎系、缝合或以木薯淀粉描画；受阻处不着色，图案便留在浅色中。",
        hi: "नील की रेज़िस्ट रंगाई। कपड़े को बाँधा, सिला या कसावा के लेई से चित्रित किया जाता है; जहाँ रंग नहीं चढ़ता, वहीं नमूना हल्का रह जाता है।",
        es: "Teñido de reserva con índigo. La tela se ata, se cose o se pinta con almidón de yuca; donde resiste el tinte, el motivo queda claro.",
        ar: "صباغة بالنيلة بطريقة المقاومة. يُربط القماش أو يُخاط أو يُرسم عليه بنشا الكسافا؛ وحيث يقاوم الصبغة يبقى النقش فاتحًا.",
      },
    },
    {
      name: { zh: "阿索奥克织布", hi: "असो ओके", es: "Aso oke", ar: "آسو أوكي" },
      era: {
        zh: "传统，约鲁巴",
        hi: "पारंपरिक, योरूबा",
        es: "Tradicional, yoruba",
        ar: "تقليدي، اليوروبا",
      },
      desc: {
        zh: "以窄幅条织成再拼接的礼仪布。婚礼上全家会穿同一种织料。",
        hi: "सँकरी पट्टियों में बुनकर जोड़ा गया समारोही कपड़ा। शादी में पूरा परिवार एक ही बुनाई से तैयार होता है।",
        es: "Un paño ceremonial tejido en tiras estrechas y luego unidas. En una boda, toda la familia viste del mismo tejido.",
        ar: "قماش احتفالي يُنسج شرائط ضيّقة ثم تُوصل. في العرس تلبس العائلة كلها من النسيج نفسه.",
      },
    },
    {
      name: { zh: "盖勒头巾", hi: "गेले", es: "Gele", ar: "الغيلي" },
      era: {
        zh: "传统",
        hi: "पारंपरिक",
        es: "Tradicional",
        ar: "تقليدي",
      },
      desc: {
        zh: "把上浆的布折叠成型的头巾。系法显示功力；场合越大，造型越张扬。",
        hi: "कड़े किए कपड़े को तह करके बनाया गया सिर का बंधन। बाँधने का ढंग कौशल दिखाता है; अवसर जितना बड़ा, संरचना उतनी ही दमदार।",
        es: "Un tocado construido plegando una tela almidonada. El atado demuestra destreza; cuanto mayor la ocasión, más audaz la estructura.",
        ar: "عصابة رأس تُبنى بطيّ قماش مقوّى. طريقة الربط تُظهر المهارة؛ وكلما كبرت المناسبة جرؤ البناء أكثر.",
      },
    },
    {
      name: {
        zh: "拉各斯街头风格",
        hi: "लागोस की सड़क शैली",
        es: "Estilo callejero de Lagos",
        ar: "موضة شوارع لاغوس",
      },
      era: {
        zh: "2000年代之后",
        hi: "2000 के दशक के बाद",
        es: "Después de los años dos mil",
        ar: "بعد العقد الأول من الألفية",
      },
      desc: {
        zh: "传统织料遇上现代剪裁；这座城市的音乐与设计圈把这种混合带了出去。",
        hi: "पारंपरिक बुनाई का आधुनिक कटाई से मिलन; शहर के संगीत और डिज़ाइन के माहौल ने इस मिश्रण को बाहर पहुँचाया।",
        es: "El tejido tradicional encontrándose con el corte moderno; la escena musical y de diseño de la ciudad llevó esa mezcla al exterior.",
        ar: "النسيج التقليدي يلتقي القَصّة الحديثة؛ وحمل مشهد الموسيقى والتصميم في المدينة هذا المزيج إلى الخارج.",
      },
    },
  ],
  "south-africa": [
    {
      name: { zh: "什韦什韦印花布", hi: "श्वेश्वे", es: "Shweshwe", ar: "الشويشوي" },
      era: {
        zh: "19世纪",
        hi: "19वीं सदी",
        es: "Siglo XIX",
        ar: "القرن التاسع عشر",
      },
      desc: {
        zh: "在靛蓝或棕色底上以酸印出细密几何纹的棉布。它最初发硬，越洗越软。",
        hi: "नील या भूरे आधार पर अम्ल से छोटे ज्यामितीय नमूने छापा सूती कपड़ा। इसका कड़ापन धुलाई के साथ नरम पड़ता है।",
        es: "Un algodón impreso con ácido sobre fondo índigo o marrón en pequeños motivos geométricos. Su rigidez se ablanda con los lavados.",
        ar: "قطن مطبوع بالحمض على أرضية نيلية أو بنية بزخارف هندسية صغيرة. وتليّن قساوته مع الغسل.",
      },
    },
    {
      name: {
        zh: "恩德贝莱色彩几何",
        hi: "नदेबेले रंग-ज्यामिति",
        es: "Geometría cromática ndebele",
        ar: "هندسة الألوان الندبيلية",
      },
      era: {
        zh: "20世纪初",
        hi: "20वीं सदी की शुरुआत",
        es: "Principios del siglo XX",
        ar: "أوائل القرن العشرين",
      },
      desc: {
        zh: "画在屋墙上的硬边色块进入了珠绣与布料；每一块都像一个词。",
        hi: "घर की दीवारों पर चित्रित तेज़ किनारों वाले रंग-खंड मनका-काम और कपड़े में पहुँचे; हर खंड एक शब्द की तरह पढ़ा जाता है।",
        es: "Los bloques de color de bordes nítidos pintados en los muros de las casas pasaron al abalorio y a la tela; cada bloque se lee como una palabra.",
        ar: "انتقلت كتل اللون الحادة المرسومة على جدران البيوت إلى الخرز والقماش؛ وتُقرأ كل كتلة كأنها كلمة.",
      },
    },
    {
      name: { zh: "珠饰工艺", hi: "मनका-कारी", es: "Abalorio", ar: "شغل الخرز" },
      era: {
        zh: "传统",
        hi: "पारंपरिक",
        es: "Tradicional",
        ar: "تقليدي",
      },
      desc: {
        zh: "颜色与排列携带讯息：年龄、婚姻状况与归属都写在珠子的语言里。",
        hi: "रंग और क्रम संदेश ले जाते हैं: उम्र, वैवाहिक स्थिति और निष्ठा मनके की भाषा में लिखी होती है।",
        es: "El color y la secuencia llevan un mensaje: la edad, el estado civil y la pertenencia se escriben en el idioma de la cuenta.",
        ar: "اللون والترتيب يحملان رسالة: العمر والحالة الزوجية والانتماء مكتوبة بلغة الخرزة.",
      },
    },
    {
      name: {
        zh: "马迪巴衬衫",
        hi: "मदीबा क़मीज़",
        es: "La camisa madiba",
        ar: "قميص ماديبا",
      },
      era: {
        zh: "1990年代",
        hi: "1990 का दशक",
        es: "Años noventa",
        ar: "تسعينيات القرن العشرين",
      },
      desc: {
        zh: "以印花丝衬衫代替西装：这是一种表态，正式着装不必是西方的。",
        hi: "सूट की जगह पहनी गई छपी रेशमी क़मीज़: एक चुनाव जो कहता है कि औपचारिक पहनावा पश्चिमी होना ज़रूरी नहीं।",
        es: "Una camisa de seda estampada en lugar de un traje: una elección que dice que la ropa formal no tiene por qué ser occidental.",
        ar: "قميص حريري مزخرف يحلّ محلّ البدلة: اختيار يقول إن اللباس الرسمي ليس بالضرورة غربيًا.",
      },
    },
  ],
  "united-states": [
    {
      name: {
        zh: "蓝色牛仔裤",
        hi: "ब्लू जीन्स",
        es: "Vaqueros azules",
        ar: "الجينز الأزرق",
      },
      era: {
        zh: "1873年，专利",
        hi: "1873, पेटेंट",
        es: "1873, patente",
        ar: "1873، براءة اختراع",
      },
      desc: {
        zh: "以铆钉加固的棉质丹宁工装裤。为矿工口袋不被撕裂而申请专利；一个世纪后成了全世界的共同衣物。",
        hi: "रिवेट से मज़बूत किया गया सूती डेनिम का काम-पतलून। खदान-मज़दूर की जेब न फटे, इसके लिए पेटेंट कराया गया; एक सदी बाद यह दुनिया का साझा कपड़ा है।",
        es: "Un pantalón de trabajo de mezclilla de algodón reforzado con remaches. Se patentó para que no se rompiera el bolsillo de un minero; un siglo después, la prenda común del mundo.",
        ar: "بنطال عمل من الدنيم القطني مقوّى بمسامير. سُجّلت براءته كي لا يتمزّق جيب عامل المنجم؛ وبعد قرن صار لباس العالم المشترك.",
      },
    },
    {
      name: {
        zh: "飞行夹克",
        hi: "बॉम्बर जैकेट",
        es: "Cazadora bómber",
        ar: "سترة البومبر",
      },
      era: {
        zh: "1930至50年代，空军",
        hi: "1930-50 का दशक, वायुसेनाएँ",
        es: "Años treinta a cincuenta, fuerzas aéreas",
        ar: "من الثلاثينيات إلى الخمسينيات، سلاح الجو",
      },
      desc: {
        zh: "因为座舱没有暖气，最早用皮革和羊毛皮制作；后来的尼龙与罗纹下摆把它带上街头。",
        hi: "कॉकपिट में हीटिंग नहीं थी, इसलिए यह चमड़े और भेड़-खाल में बना; बाद में नायलॉन और रिब वाली कमर इसे सड़क पर ले आई।",
        es: "Se hizo en cuero y borrego porque las cabinas no tenían calefacción; el nailon y la cintura de canalé llegaron después y la sacaron a la calle.",
        ar: "صُنعت من الجلد وفرو الغنم لأن قمرات القيادة بلا تدفئة؛ ثم جاء النايلون والخصر المضلّع فأخرجاها إلى الشارع.",
      },
    },
    {
      name: {
        zh: "奇诺裤",
        hi: "चीनो पतलून",
        es: "Chinos",
        ar: "بنطال التشينو",
      },
      era: {
        zh: "19世纪末，军用",
        hi: "19वीं सदी का अंत, सैन्य",
        es: "Finales del siglo XIX, militar",
        ar: "أواخر القرن التاسع عشر، عسكري",
      },
      desc: {
        zh: "轻质棉斜纹的制服裤。为热带驻地而开发，战后进入校园衣橱。",
        hi: "हल्के सूती ट्विल की वर्दी-पतलून। उष्णकटिबंधीय तैनाती के लिए बनी, युद्ध के बाद यह कैंपस के पहनावे में आई।",
        es: "Un pantalón de uniforme en sarga ligera de algodón. Se creó para destinos tropicales y tras la guerra pasó al armario universitario.",
        ar: "بنطال نظامي من تويل قطني خفيف. طُوّر للمواقع الاستوائية، وانتقل بعد الحرب إلى خزانة الجامعة.",
      },
    },
    {
      name: {
        zh: "街头风格与运动鞋",
        hi: "सड़क शैली और स्नीकर",
        es: "El estilo callejero y la zapatilla",
        ar: "موضة الشارع والحذاء الرياضي",
      },
      era: {
        zh: "1970年代之后，纽约",
        hi: "1970 के दशक के बाद, न्यूयॉर्क",
        es: "Después de los años setenta, Nueva York",
        ar: "بعد السبعينيات، نيويورك",
      },
      desc: {
        zh: "运动鞋离开运动场，成为身份的象征；嘻哈与滑板圈把它送上了设计师秀场。",
        hi: "ट्रेनर का खेल छोड़कर पहचान की वस्तु बन जाना; हिप हॉप और स्केट के माहौल ने इसे डिज़ाइनर रनवे तक पहुँचाया।",
        es: "La zapatilla saliendo del deporte para volverse objeto de identidad; las escenas del hip hop y del skate la llevaron a la pasarela de autor.",
        ar: "خروج الحذاء الرياضي من الملعب ليصير علامة هوية؛ وحمله مشهد الهيب هوب والتزلّج إلى منصّات المصمّمين.",
      },
    },
  ],
};
