type T4 = Record<"zh" | "hi" | "es" | "ar", string>;

export interface TravelEntryExtra {
  name: T4;
  desc: T4;
}

export interface CountryTravelExtra {
  whenNote: T4;
  /** Temel dosyadaki gibi opsiyonel: ay şeridi yazılıp gerisi atlanabiliyor. */
  food?: TravelEntryExtra[];
  doThere?: TravelEntryExtra[];
  etiquette?: TravelEntryExtra[];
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
    etiquette: [
      {
        name: {
          zh: "修道院里的穿着",
          hi: "मठ में पहनावा",
          es: "Vestir en un monasterio",
          ar: "اللباس في الدير",
        },
        desc: {
          zh: "肩膀或膝盖裸露不让进；女性被要求穿裙子而不是长裤，门口会借给你。修道院比教堂管得更严。",
          hi: "कंधे या घुटने खुले हों तो प्रवेश नहीं; महिलाओं से पतलून के बजाय घाघरा माँगा जाता है, जो द्वार पर उधार मिलता है। मठों में नियम गिरजाघरों से सख़्त है।",
          es: "No te dejan entrar con hombros o rodillas al aire, y a las mujeres se les pide falda en lugar de pantalón, que prestan en la puerta. En los monasterios la regla es más estricta que en las iglesias.",
          ar: "لا يُسمح بالدخول بكتفين أو ركبتين مكشوفتين، ويُطلب من النساء تنورة بدل البنطال تُعار عند البوابة. والقاعدة في الأديرة أشدّ منها في الكنائس.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "与陌生人握手，与熟人贴面两下，从右脸开始。进店要先打招呼，上来就提问显得唐突。",
          hi: "अनजान से हाथ मिलाया जाता है, परिचित से दाईं गाल से शुरू करके दो बार गाल मिलाए जाते हैं। दुकान में घुसते ही अभिवादन अपेक्षित है; सीधे सवाल से शुरू करना रूखा लगता है।",
          es: "Un apretón de manos con quien no conoces y dos besos empezando por la mejilla derecha con quien sí. Al entrar en una tienda se espera un saludo; empezar con una pregunta suena brusco.",
          ar: "مصافحة مع من لا تعرفه، وقبلتان على الخدّين تبدآن من اليمين مع من تعرفه. والتحية متوقّعة عند دخول المحل، أما البدء بسؤال مباشر فيبدو جافًّا.",
        },
      },
      {
        name: {
          zh: "账单与小费",
          hi: "बिल और टिप",
          es: "La cuenta y la propina",
          ar: "الحساب والبقشيش",
        },
        desc: {
          zh: "菜上在桌子中间，账单按总额分摊而不是各付各的。服务费多半已含，给百分之五到十或抹零即可。面包和餐位可能另收一小笔。",
          hi: "खाना बीच में आता है और बिल प्रति व्यक्ति नहीं, कुल मिलाकर बाँटा जाता है। सेवा शुल्क आमतौर पर शामिल है; पाँच से दस प्रतिशत या राशि गोल कर देना काफ़ी है। रोटी के लिए छोटा कवर चार्ज लग सकता है।",
          es: "Los platos van al centro y la cuenta se reparte entera, no por persona. El servicio suele estar incluido, así que basta con un cinco o diez por ciento o redondear. Puede aparecer un pequeño cubierto por el pan.",
          ar: "تُقدَّم الأطباق في الوسط ويُقسَّم الحساب إجمالًا لا على كل شخص. والخدمة مشمولة غالبًا، فيكفي خمسة إلى عشرة بالمئة أو تقريب المبلغ. وقد تظهر رسوم صغيرة للخبز.",
        },
      },
      {
        name: {
          zh: "摊开的手掌",
          hi: "खुली हथेली",
          es: "La palma abierta",
          ar: "الكفّ المفتوحة",
        },
        desc: {
          zh: "五指张开把手掌朝向别人是一种侮辱。挥手时把掌心转向自己更稳妥。",
          hi: "पाँचों उँगलियाँ फैलाकर हथेली किसी की ओर करना अपमान है। हाथ हिलाते समय हथेली अपनी ओर रखना सुरक्षित है।",
          es: "Mostrar la palma abierta con los dedos extendidos hacia alguien es un insulto. Saludar con la palma vuelta hacia uno mismo es más seguro.",
          ar: "مدّ الكفّ المفتوحة بأصابع مفرودة نحو أحد إهانة. والتلويح بالكفّ موجّهًا إلى نفسك أسلم.",
        },
      },
      {
        name: {
          zh: "午后的停顿",
          hi: "दोपहर का विराम",
          es: "La pausa de la tarde",
          ar: "استراحة العصر",
        },
        desc: {
          zh: "下午三点到五点之间小店可能关门，这个时段也不打电话。行程按这个安排比较好。",
          hi: "दोपहर तीन से पाँच के बीच छोटी दुकानें बंद हो सकती हैं और इस समय फ़ोन नहीं किया जाता। कार्यक्रम इसी हिसाब से बनाना बेहतर है।",
          es: "Entre las tres y las cinco de la tarde las tiendas pequeñas pueden estar cerradas y no se llama por teléfono. Conviene planificar alrededor de eso.",
          ar: "بين الثالثة والخامسة بعد الظهر قد تُغلق المحال الصغيرة ولا تُجرى المكالمات. ويُستحسن ترتيب البرنامج حول ذلك.",
        },
      },
      {
        name: {
          zh: "分食",
          hi: "मिल-बाँटकर खाना",
          es: "Compartir en la mesa",
          ar: "المشاركة على المائدة",
        },
        desc: {
          zh: "菜端到中间，大家从同一些盘子里取；点自己那一份并不是常态。账也常常不分摊。",
          hi: "व्यंजन बीच में आते हैं और सब एक ही थालियों से खाते हैं; अपनी अलग प्लेट मँगाना अपेक्षित नहीं। बिल भी अक्सर बाँटा नहीं जाता।",
          es: "Los platos llegan al centro y todos comen de ellos; pedir tu propia ración no es lo esperado. La cuenta también suele pagarse entera.",
          ar: "تصل الأطباق إلى الوسط ويأكل الجميع منها؛ وطلب حصّتك الخاصة ليس المتوقَّع. والفاتورة غالبًا تُدفع كاملة دون تقسيم.",
        },
      },
    ],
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
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "进教堂要遮住肩膀和膝盖。泳装留在海滩，进城要加一件。里斯本和波尔图磨光的石板路对细跟和光滑鞋底毫不留情，一定要穿抓地的鞋。",
          hi: "गिरजाघर में कंधे और घुटने ढके जाते हैं। समुद्रतट के कपड़े तट पर ही रहते हैं, शहर में ऊपर कुछ पहना जाता है। लिस्बन और पोर्तो के चिकने पत्थर पतली एड़ी और सपाट तलवे को नहीं बख़्शते; पकड़ वाले जूते ज़रूरी हैं।",
          es: "En una iglesia se cubren hombros y rodillas. La ropa de playa se queda en la playa; en la ciudad se pone algo encima. Los adoquines pulidos de Lisboa y Oporto castigan el tacón fino y la suela lisa: hace falta calzado con agarre.",
          ar: "تُغطّى الأكتاف والركب في الكنيسة. وثياب الشاطئ تبقى على الشاطئ، ويُلبس فوقها شيء في المدينة. وحجارة لشبونة وبورتو المصقولة لا ترحم الكعب الرفيع ولا النعل الأملس؛ فالحذاء الثابت ضرورة.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "女性之间以及男女之间贴面两下，从右脸开始；两位男士则握手。进店、进电梯、进候诊室都要说一声 bom dia 或 boa tarde。",
          hi: "महिलाओं के बीच और मिश्रित समूह में दाईं गाल से शुरू कर दो बार गाल मिलाए जाते हैं; दो पुरुषों के बीच हाथ मिलाया जाता है। दुकान, लिफ़्ट या प्रतीक्षा कक्ष में घुसते समय bom dia या boa tarde कहा जाता है।",
          es: "Dos besos empezando por la derecha entre mujeres y en grupo mixto, apretón de manos entre dos hombres. Se dice bom dia o boa tarde al entrar en una tienda, un ascensor o una sala de espera.",
          ar: "قبلتان على الخدّين تبدآن من اليمين بين النساء وفي المجالس المختلطة، ومصافحة بين رجلين. ويُقال bom dia أو boa tarde عند دخول محل أو مصعد أو غرفة انتظار.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "百分之五到十，或者干脆凑整就够。咖啡配点心留些零钱。",
          hi: "पाँच से दस प्रतिशत, या बस रक़म पूरी कर देना काफ़ी है। कॉफ़ी और पेस्ट्री के लिए छुट्टे छोड़े जाते हैं।",
          es: "Entre un cinco y un diez por ciento, o simplemente redondear, es suficiente. Para un café con un pastel se dejan monedas.",
          ar: "من خمسة إلى عشرة بالمئة، أو مجرّد تقريب المبلغ، يكفي. وتُترك الفكّة للقهوة والمعجّنات.",
        },
      },
      {
        name: {
          zh: "桌上自己来的那几碟",
          hi: "बिन माँगे आई थालियाँ",
          es: "Lo que llega sin pedirlo",
          ar: "ما يصل دون طلب",
        },
        desc: {
          zh: "没点就送上来的面包、橄榄和奶酪是要收费的；不动就不算账。不想要，退回去很正常。",
          hi: "बिना ऑर्डर आई रोटी, ज़ैतून और पनीर का पैसा लगता है; न छुएँ तो बिल से हट जाता है। न चाहिए तो लौटा देना बिलकुल सामान्य है।",
          es: "El pan, las aceitunas y el queso que llegan sin pedirlos se cobran; si no los tocas, salen de la cuenta. Devolverlos es de lo más normal.",
          ar: "الخبز والزيتون والجبن التي تصل دون طلب تُحتسب؛ وإن لم تُمسّ تُرفع من الفاتورة. وردّها أمر عادي تمامًا.",
        },
      },
      {
        name: {
          zh: "法朵响起的时候",
          hi: "जब फ़ादो बजता है",
          es: "Mientras suena el fado",
          ar: "أثناء الفادو",
        },
        desc: {
          zh: "歌一开口，谈话就停，也不拍照。掌声留到唱完。",
          hi: "गाना शुरू होते ही बातचीत रुक जाती है और तस्वीरें नहीं ली जातीं। तालियाँ टुकड़ा ख़त्म होने पर बजती हैं।",
          es: "Cuando empieza el canto, la conversación se detiene y no se hacen fotos. El aplauso llega al final de la pieza.",
          ar: "حين يبدأ الغناء يتوقّف الحديث ولا تُلتقط الصور. والتصفيق في نهاية المقطوعة.",
        },
      },
      {
        name: {
          zh: "说西班牙语",
          hi: "स्पेनिश बोलना",
          es: "Hablar español",
          ar: "التحدّث بالإسبانية",
        },
        desc: {
          zh: "不会葡萄牙语的话，试英语比讲西班牙语更受欢迎。把两种语言当成一回事，不是受欢迎的假设。",
          hi: "पुर्तगाली न आती हो तो अंग्रेज़ी आज़माना स्पेनिश बोलने से बेहतर लगता है। दोनों भाषाओं को एक मान लेना स्वागतयोग्य धारणा नहीं है।",
          es: "Si no sabes portugués, probar en inglés cae mejor que hablar español. Tratar las dos lenguas como intercambiables no es una suposición bien recibida.",
          ar: "إن لم تعرف البرتغالية فتجربة الإنجليزية أفضل من التحدّث بالإسبانية. واعتبار اللغتين واحدة افتراض غير مرحَّب به.",
        },
      },
    ],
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
    etiquette: [
      {
        name: {
          zh: "在寺庙和家中的穿着",
          hi: "मंदिर और घर में पहनावा",
          es: "Cómo vestir en un templo y en una casa",
          ar: "اللباس في المعبد والبيت",
        },
        desc: {
          zh: "进寺庙和进家门都要脱鞋，寺庙里肩膀和膝盖要遮住。不背对着神坛坐。",
          hi: "मंदिर और घर में घुसते समय जूते उतरते हैं, और मंदिर के भीतर कंधे तथा घुटने ढके रहते हैं। वेदी की ओर पीठ करके बैठने से बचा जाता है।",
          es: "Los zapatos se quitan en un templo y en una casa, y dentro del templo hombros y rodillas van cubiertos. Se evita sentarse de espaldas al altar.",
          ar: "تُخلع الأحذية في المعبد والبيت، ويبقى الكتفان والركبتان مغطّيين داخل المعبد. ويُتجنّب الجلوس مُديرًا ظهرك للمذبح.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "微微点头加一个微笑到哪儿都行；城里也常握手，对长辈要用双手。称呼不单用名字，前面要加一个按年龄对应的亲属称谓。",
          hi: "सिर हल्का झुकाना और मुस्कुराना हर जगह काम करता है; शहरों में हाथ मिलाना आम है, बड़ों को दोनों हाथों से। नाम अकेले नहीं लिया जाता: उससे पहले उम्र के मुताबिक़ एक रिश्ते का शब्द लगता है।",
          es: "Una leve inclinación de cabeza y una sonrisa valen en todas partes; en las ciudades también se da la mano, con las dos a alguien mayor. El nombre no se usa solo: delante va una palabra de parentesco acorde a la edad.",
          ar: "إيماءة خفيفة بالرأس وابتسامة تكفيان في كل مكان؛ والمصافحة شائعة في المدن، وتُقدَّم بكلتا اليدين لمن هو أكبر سنًا. ولا يُستعمل الاسم وحده: تسبقه كلمة قرابة تناسب عمر الشخص.",
        },
      },
      {
        name: {
          zh: "账单与小费",
          hi: "बिल और टिप",
          es: "La cuenta y la propina",
          ar: "الحساب والبقشيش",
        },
        desc: {
          zh: "路边摊和小饭馆不兴给小费，抹个零就行。酒店和游客餐厅可能加收百分之五到十的服务费，加了就不必再另给。",
          hi: "ठेले पर और छोटे भोजनालय में टिप का रिवाज़ नहीं, बस खुल्ले गोल कर दिए जाते हैं। होटल और पर्यटक रेस्तराँ में पाँच से दस प्रतिशत सेवा शुल्क जुड़ सकता है; जुड़ा हो तो अलग से देने की ज़रूरत नहीं।",
          es: "En un puesto callejero o un comedor pequeño la propina no es costumbre; se redondea el cambio. En hoteles y restaurantes turísticos puede añadirse un cinco o diez por ciento de servicio, y si está, no hace falta dejar más.",
          ar: "في بسطة الشارع والمطعم الصغير ليس البقشيش عادة، بل يُقرَّب الباقي. وفي الفنادق والمطاعم السياحية قد تُضاف خدمة من خمسة إلى عشرة بالمئة، وإن أُضيفت فلا حاجة لترك المزيد.",
        },
      },
      {
        name: {
          zh: "碰头",
          hi: "सिर छूना",
          es: "Tocar la cabeza",
          ar: "لمس الرأس",
        },
        desc: {
          zh: "不碰任何人的头，小孩也一样；头被认为是身体最受尊重的部位。用脚指东西同样不受欢迎。",
          hi: "किसी के सिर को नहीं छुआ जाता, बच्चे के भी नहीं; सिर शरीर का सबसे आदरणीय हिस्सा माना जाता है। पैर से किसी चीज़ की ओर इशारा करना भी पसंद नहीं किया जाता।",
          es: "No se toca la cabeza de nadie, tampoco la de un niño; se considera la parte más respetada del cuerpo. Señalar algo con el pie tampoco está bien visto.",
          ar: "لا يُلمس رأس أحد، ولا رأس طفل؛ فالرأس أكرم ما في الجسد. والإشارة إلى شيء بالقدم غير مستحبّة أيضًا.",
        },
      },
      {
        name: {
          zh: "用双手",
          hi: "दोनों हाथों से",
          es: "Con las dos manos",
          ar: "بكلتا اليدين",
        },
        desc: {
          zh: "钱、礼物和名片都用双手递。对年长的人更要如此。",
          hi: "पैसा, उपहार और कार्ड दोनों हाथों से दिए जाते हैं। बुज़ुर्ग के साथ यह और ज़्यादा मायने रखता है।",
          es: "El dinero, los regalos y las tarjetas se pasan con las dos manos. Con alguien mayor importa más.",
          ar: "يُمرَّر المال والهدايا والبطاقات بكلتا اليدين. ومع من هو أكبر سنًّا يزداد الأمر أهمية.",
        },
      },
      {
        name: {
          zh: "讲价",
          hi: "मोल-भाव",
          es: "Regatear",
          ar: "المساومة",
        },
        desc: {
          zh: "在街市和纪念品摊上讲价很正常，但在明码标价的店里不这样。讲价要带着笑，不施压。",
          hi: "सड़क बाज़ार और सोवेनियर ठेले पर मोल-भाव सामान्य है, पर क़ीमत लिखी दुकान में नहीं। यह मुस्कराकर और बिना दबाव के किया जाता है।",
          es: "Regatear es normal en un mercado callejero y en un puesto de recuerdos, pero no en una tienda con precios marcados. Se hace con una sonrisa y sin presionar.",
          ar: "المساومة عادية في سوق الشارع وبسطة التذكارات، لا في محلّ بأسعار معلَنة. وتجري بابتسامة ودون إلحاح.",
        },
      },
    ],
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
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "城里成年人很少穿短裤；长裤配一件素净上衣哪里都能去。进教堂要遮肩。探戈舞厅里的鞋是带进去换的，街上走过的鞋底不上舞池。",
          hi: "शहर में वयस्कों पर शॉर्ट्स कम दिखते हैं; लंबी पतलून और सादा ऊपरी कपड़ा हर जगह चल जाता है। गिरजाघर में कंधे ढके जाते हैं। टैंगो हॉल में जूते साथ ले जाकर वहीं बदले जाते हैं; सड़क पर चला तलवा डांस फ़्लोर पर नहीं जाता।",
          es: "El pantalón corto es raro en adultos en la ciudad; pantalón largo y una prenda sencilla entran en cualquier sitio. En una iglesia se cubren los hombros. En una milonga los zapatos se llevan y se cambian allí: una suela que ha pisado la calle no baila en la pista.",
          ar: "الشورت نادر على البالغين في المدينة؛ والبنطال الطويل مع قطعة بسيطة يدخلان كل مكان. وتُغطّى الأكتاف في الكنيسة. وفي صالة التانغو يُحمل الحذاء ويُبدَّل هناك؛ فالنعل الذي مشى في الشارع لا يرقص على الحلبة.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "贴面一下很平常，男人之间也是。见面与告辞时对每个人都要做。",
          hi: "गाल पर एक चुंबन सामान्य है और पुरुषों के बीच भी चलता है। आते और जाते समय हर व्यक्ति के साथ किया जाता है।",
          es: "Un beso en la mejilla es corriente y vale también entre hombres. Se hace con cada persona al llegar y al irse.",
          ar: "قبلة واحدة على الخدّ أمر عادي وتسري بين الرجال أيضًا. وتُؤدّى مع كل شخص عند الوصول والمغادرة.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "一成现金，因为很多地方没法加在卡上。账单上还可能有一项叫 cubierto 的座位费。",
          hi: "दस प्रतिशत नक़द, क्योंकि कई जगह कार्ड में जोड़ना मुमकिन नहीं। बिल में cubierto नाम का अलग मेज़-शुल्क भी आ सकता है।",
          es: "Un diez por ciento en efectivo, porque añadirlo a la tarjeta muchas veces no se puede. La cuenta puede traer además un cubierto aparte.",
          ar: "عشرة بالمئة نقدًا، لأن إضافتها إلى البطاقة غالبًا غير ممكنة. وقد تحمل الفاتورة أيضًا رسم طاولة باسم cubierto.",
        },
      },
      {
        name: {
          zh: "马黛茶的规矩",
          hi: "माते के नियम",
          es: "Las reglas del mate",
          ar: "قواعد المتة",
        },
        desc: {
          zh: "吸管不搅动，葫芦按顺序传。递到你手上时说谢谢，意思是你退出这一轮。",
          hi: "नली हिलाई नहीं जाती और लौकी क्रम से घूमती है। जब आपके पास आए और आप शुक्रिया कह दें, तो इसका अर्थ है कि आप इस दौर से बाहर हैं।",
          es: "La bombilla no se revuelve y el mate va en orden. Decir gracias cuando te llega significa que te sales de la ronda.",
          ar: "لا تُحرَّك الماصّة وتدور القرعة بالترتيب. وقول شكرًا حين تصلك يعني أنك خرجت من الجولة.",
        },
      },
      {
        name: {
          zh: "晚饭的时间",
          hi: "रात के खाने का वक़्त",
          es: "La hora de cenar",
          ar: "ساعة العشاء",
        },
        desc: {
          zh: "晚饭九点半到十点才开始，八点的餐厅通常是空的。按整点到人家家里算早到。",
          hi: "रात का खाना साढ़े नौ से दस के बीच शुरू होता है, और आठ बजे भोजनालय अक्सर ख़ाली रहते हैं। निमंत्रण पर ठीक समय पर पहुँचना जल्दी माना जाता है।",
          es: "La cena empieza entre las nueve y media y las diez, y a las ocho un comedor suele estar vacío. Llegar a una invitación en punto se considera temprano.",
          ar: "يبدأ العشاء بين التاسعة والنصف والعاشرة، وفي الثامنة تكون الصالة فارغة غالبًا. والوصول إلى دعوة في الموعد تمامًا يُعدّ مبكرًا.",
        },
      },
    ],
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
          hi: "ब्रेडक्रम्ब में लपेटकर तला गया पतला गोमांस। ऊपर टमाटर की चटनी और पनीर आ जाए तो नाम नापोलिताना हो जाता है।",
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
  italy: {
    whenNote: {
      zh: "四月到五月、九月到十月最稳妥。八月是这个国家自己放假的月份：城里许多店铺拉下卷帘，海边却挤满了人。七八月罗马以南和内陆会超过三十五度，北部的湖区还算凉爽。",
      hi: "अप्रैल-मई और सितंबर-अक्टूबर सबसे संतुलित हैं। अगस्त में देश ख़ुद छुट्टी पर चला जाता है: शहरों में कई दुकानें बंद हो जाती हैं और तट भर जाता है। जुलाई-अगस्त में रोम के दक्षिण और भीतरी इलाक़े 35 डिग्री पार कर जाते हैं, जबकि उत्तर की झीलें ठंडी रहती हैं।",
      es: "Abril-mayo y septiembre-octubre son lo más estable. En agosto el país se va de vacaciones: en las ciudades bajan muchas persianas y la costa se llena. Julio y agosto empujan el sur de Roma y el interior por encima de 35°C, aunque los lagos del norte siguen frescos.",
      ar: "أبريل-مايو وسبتمبر-أكتوبر أكثر الفترات اتزانًا. وفي أغسطس تذهب البلاد نفسها في إجازة: تُغلق محال كثيرة في المدن بينما يمتلئ الساحل. ويدفع يوليو وأغسطس جنوبَ روما والداخل فوق 35 درجة، بينما تبقى بحيرات الشمال باردة.",
    },
    etiquette: [
      {
        name: {
          zh: "教堂里的穿着",
          hi: "गिरजाघर में पहनावा",
          es: "Cómo vestir en una iglesia",
          ar: "اللباس في الكنيسة",
        },
        desc: {
          zh: "肩膀或膝盖裸露不让进，大教堂门口都贴着告示。随身带条围巾最实用。",
          hi: "कंधे या घुटने खुले हों तो भीतर नहीं जाने देते, और बड़े गिरजाघरों में दरवाज़े पर यह लिखा रहता है। एक दुपट्टा साथ रखना सबसे व्यावहारिक हल है।",
          es: "No te dejan entrar con hombros o rodillas al aire, y las iglesias grandes lo avisan en la puerta. Llevar un pañuelo es la solución práctica.",
          ar: "لا يُسمح بالدخول بكتفين أو ركبتين مكشوفتين، والكنائس الكبرى تعلن ذلك على الباب. وحمل وشاح هو الحلّ العملي.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "进店、进电梯、进餐厅要说 buongiorno 或 buonasera。与陌生人握手；ciao 和贴面两下只用于熟人。",
          hi: "दुकान, लिफ़्ट या रेस्तराँ में घुसते समय buongiorno या buonasera कहा जाता है। अनजान से हाथ मिलाया जाता है; ciao और दो बार गाल मिलाना सिर्फ़ जान-पहचान वालों के लिए है।",
          es: "Se dice buongiorno o buonasera al entrar en una tienda, un ascensor o un restaurante. Apretón de manos con quien no conoces; ciao y dos besos son para quien ya conoces.",
          ar: "يُقال buongiorno أو buonasera عند دخول محل أو مصعد أو مطعم. ومصافحة مع من لا تعرفه؛ أما ciao والقبلتان فللمعارف.",
        },
      },
      {
        name: {
          zh: "座位费",
          hi: "मेज़ का शुल्क",
          es: "El cubierto",
          ar: "رسم الطاولة",
        },
        desc: {
          zh: "账单上可能有一项 coperto，是座位费而不是小费。不必在上面再加。",
          hi: "बिल में coperto नाम का मेज़-शुल्क आ सकता है; यह टिप नहीं है। इसके ऊपर कुछ और देने की ज़रूरत नहीं।",
          es: "En la cuenta puede aparecer el coperto, un cargo por cubierto más que una propina. No hace falta añadir nada encima.",
          ar: "قد يظهر في الفاتورة بند coperto، وهو رسم طاولة لا بقشيش. ولا يلزم إضافة شيء فوقه.",
        },
      },
      {
        name: {
          zh: "什么时候喝咖啡",
          hi: "कॉफ़ी का समय",
          es: "Cuándo se toma café",
          ar: "وقت القهوة",
        },
        desc: {
          zh: "加奶的咖啡算早餐饮品，午饭后喝的是浓缩。站在吧台喝比坐下便宜。",
          hi: "दूध वाली कॉफ़ी सुबह का पेय मानी जाती है; दोपहर के बाद एस्प्रेसो पिया जाता है। बार पर खड़े होकर पीना बैठने से सस्ता पड़ता है।",
          es: "El café con leche es bebida de mañana; después de comer se toma espresso. De pie en la barra cuesta menos que sentado.",
          ar: "القهوة بالحليب مشروب صباحي؛ وبعد الغداء يُشرب الإسبريسو. والشرب واقفًا عند البار أرخص من الجلوس.",
        },
      },
      {
        name: {
          zh: "上菜的顺序",
          hi: "खाने का क्रम",
          es: "El orden de la comida",
          ar: "ترتيب الوجبة",
        },
        desc: {
          zh: "意面不是主菜，而是主菜之前单独的一道，也不配面包一起吃。",
          hi: "पास्ता मुख्य व्यंजन नहीं, उससे पहले का एक अलग चरण है, और इसे रोटी के साथ नहीं खाया जाता।",
          es: "La pasta no es el plato principal sino una fase aparte antes de él, y no se come con pan al lado.",
          ar: "المعكرونة ليست الطبق الرئيسي بل مرحلة منفصلة قبله، ولا تُؤكل مع الخبز.",
        },
      },
    ],
    food: [
      {
        name: { zh: "那不勒斯披萨", hi: "नेपल्स पिज़्ज़ा", es: "Pizza napolitana", ar: "بيتزا نابولي" },
        desc: {
          zh: "中间薄、边缘鼓起，柴火炉里九十秒出炉。用叉子吃不算失礼，把边折起来也不算。",
          hi: "बीच से पतला, किनारे से फूला हुआ, और लकड़ी के ओवन में नब्बे सेकंड। काँटे से खाना गुनाह नहीं, और किनारा मोड़ना भी नहीं।",
          es: "Definida por un centro fino, un borde hinchado y noventa segundos en horno de leña. Comerla con tenedor no es pecado, ni doblarla tampoco.",
          ar: "يحدّدها وسط رقيق وحافة منتفخة وتسعون ثانية في فرن الحطب. أكلها بالشوكة ليس عيبًا، ولا طيّها كذلك.",
        },
      },
      {
        name: { zh: "鲜面与肉酱", hi: "ताज़ा पास्ता और रागू", es: "Pasta fresca y ragú", ar: "معكرونة طازجة وراغو" },
        desc: {
          zh: "北方手擀蛋面的传统。肉酱在小火上炖几个小时，挂在宽面条上。",
          hi: "अंडे के आटे को हाथ से बेलने की उत्तरी परंपरा। रागू घंटों धीमी आँच पर रहता है और चौड़ी पट्टियों वाले पास्ता से चिपकता है।",
          es: "La tradición norteña de la masa al huevo estirada a mano. El ragú pasa horas a fuego bajo y se agarra a las cintas anchas.",
          ar: "تقليد الشمال في فرد عجين البيض باليد. ويبقى الراغو ساعات على نار هادئة فيتعلّق بشرائط المعكرونة العريضة.",
        },
      },
      {
        name: { zh: "烩饭", hi: "रिसोत्तो", es: "Risotto", ar: "الريزوتو" },
        desc: {
          zh: "慢慢把淀粉逼出来的短粒米。它应当是流动的，落在盘上会微微摊开。",
          hi: "छोटे दाने वाला चावल जिसका स्टार्च धीरे-धीरे निकाला जाता है। यह बहता हुआ रहना चाहिए और प्लेट में रखते ही थोड़ा फैल जाता है।",
          es: "Arroz de grano corto al que se le saca el almidón despacio. Debe quedar fluido y extenderse un poco al posarse en el plato.",
          ar: "أرز قصير الحبّة يُستخرَج نشاه ببطء. يجب أن يبقى سائلًا وينتشر قليلًا حين يستقرّ في الطبق.",
        },
      },
      {
        name: { zh: "奶酪黑椒面", hi: "काचो ए पेपे", es: "Cacio e pepe", ar: "كاتشو إي بيبي" },
        desc: {
          zh: "三样东西：面、羊奶酪、黑胡椒。酱汁靠煮面水的淀粉成形，难处正在这里。",
          hi: "तीन चीज़ें: पास्ता, भेड़ का पनीर, काली मिर्च। चटनी पकाने के पानी के स्टार्च से बनती है, और कठिनाई भी वहीं है।",
          es: "Tres ingredientes: pasta, queso de oveja, pimienta negra. La salsa se construye con el almidón del agua de cocción, y ahí está la dificultad.",
          ar: "ثلاثة مكوّنات: معكرونة وجبن غنم وفلفل أسود. تُبنى الصلصة من نشا ماء السلق، وهنا تكمن الصعوبة.",
        },
      },
      {
        name: { zh: "意式冰淇淋", hi: "जेलातो", es: "Gelato", ar: "الجيلاتو" },
        desc: {
          zh: "比冰淇淋含气少、脂肪低，出品温度也更高。所以味道读起来更浓。",
          hi: "आइसक्रीम से कम हवा, कम वसा और ज़्यादा तापमान पर परोसा जाता है। इसीलिए स्वाद ज़्यादा गाढ़ा लगता है।",
          es: "Menos aire que el helado, menos grasa y servido más templado. Por eso el sabor se percibe más intenso.",
          ar: "هواء أقلّ من الآيس كريم، ودهن أقلّ، ويُقدَّم أدفأ. ولهذا يُقرأ طعمه أقوى.",
        },
      },
      {
        name: { zh: "开胃时刻", hi: "अपेरितिवो", es: "Aperitivo", ar: "الأبيريتيفو" },
        desc: {
          zh: "傍晚的一杯苦味酒，以及随之而来的小碟。不是一餐，而是走向一餐的仪式。",
          hi: "शाम ढले एक कड़वा पेय और उसके साथ आने वाली छोटी प्लेटें। यह भोजन नहीं, भोजन की ओर बढ़ने की रस्म है।",
          es: "Una copa amarga a primera hora de la tarde y los platillos que la acompañan. No es una comida sino el rito de ir hacia una.",
          ar: "مشروب مرّ في أول المساء والأطباق الصغيرة التي تأتي معه. ليس وجبة بل طقس الانتقال إليها.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "罗马的古代中心", hi: "रोम का प्राचीन केंद्र", es: "El centro antiguo de Roma", ar: "المركز القديم في روما" },
        desc: {
          zh: "古罗马广场、斗兽场与万神殿都在步行距离内。万神殿穹顶上的开口至今仍是它唯一的光源。",
          hi: "फ़ोरम, कोलोसियम और पांथियोन पैदल दूरी पर हैं। पांथियोन के गुंबद का छेद आज भी उसका इकलौता प्रकाश-स्रोत है।",
          es: "El Foro, el Coliseo y el Panteón están a distancia de paseo. La abertura de la cúpula del Panteón sigue siendo su única fuente de luz.",
          ar: "المنتدى والكولوسيوم والبانثيون على مسافة مشي. وما زالت فتحة قبّة البانثيون مصدر ضوئه الوحيد.",
        },
      },
      {
        name: { zh: "佛罗伦萨的乌菲齐与主教座堂", hi: "फ़्लोरेंस में उफ़्फ़ित्ज़ी और दुओमो", es: "Los Uffizi y el Duomo en Florencia", ar: "الأوفيتزي والدومو في فلورنسا" },
        desc: {
          zh: "文艺复兴绘画的核心收藏，以及一座不用模架立起的穹顶。登顶的通道狭窄而多阶。",
          hi: "पुनर्जागरण चित्रकला का मुख्य संग्रह और बिना ढाँचे के उठाया गया गुंबद। उसके भीतर की चढ़ाई सँकरी और सीढ़ीदार है।",
          es: "La colección central de la pintura renacentista y una cúpula levantada sin cimbra. La subida por dentro es estrecha y escalonada.",
          ar: "المجموعة الأساسية لرسم عصر النهضة، وقبّة أُقيمت دون هيكل مساند. والصعود داخلها ضيّق ومدرّج.",
        },
      },
      {
        name: { zh: "威尼斯的清晨", hi: "वेनिस में सुबह-सुबह", es: "Venecia a primera hora", ar: "البواكير في البندقية" },
        desc: {
          zh: "当日往返的游客到来前的两个小时，呈现的是另一座城市。清晨的水上巴士班次稀疏而安静。",
          hi: "एक-दिनी सैलानियों के आने से पहले के दो घंटे एक अलग शहर दिखाते हैं। सुबह वापोरेत्तो कम और शांत चलता है।",
          es: "Las dos horas antes de que lleguen los visitantes del día muestran otra ciudad. El vaporetto va escaso y silencioso por la mañana.",
          ar: "الساعتان قبل وصول زوّار اليوم الواحد تُظهران مدينة أخرى. ويسير الفابوريتو صباحًا متباعدًا وهادئًا.",
        },
      },
      {
        name: { zh: "庞贝", hi: "पोम्पेई", es: "Pompeya", ar: "بومبي" },
        desc: {
          zh: "被火山灰保存下来的街道、店铺柜台与墙上的涂写。几乎没有阴凉，要早去并带水。",
          hi: "राख के नीचे सुरक्षित रहीं गलियाँ, दुकानों के काउंटर और दीवारों पर लिखावट। छाया नहीं है, इसलिए जल्दी जाएँ और पानी रखें।",
          es: "Calles, mostradores de tienda y escritura mural conservados bajo la ceniza. Hay poca sombra: ve temprano y lleva agua.",
          ar: "شوارع وطاولات حوانيت وكتابات جدارية حفظها الرماد. لا ظلّ يُذكر، فاذهب مبكرًا واحمل الماء.",
        },
      },
      {
        name: { zh: "阿马尔菲海岸公路", hi: "आमाल्फ़ी तट की सड़क", es: "La carretera de la costa amalfitana", ar: "طريق ساحل أمالفي" },
        desc: {
          zh: "凿进崖壁的盘山路，以及要走台阶才能到的小镇。坐巴士比自己开车省心，停车位几乎没有。",
          hi: "चट्टान में काटी गई घुमावदार सड़क और सीढ़ियों से पहुँचे जाने वाले क़स्बे। बस चलाने से आसान है; पार्किंग लगभग नहीं है।",
          es: "Una carretera sinuosa tallada en el acantilado y pueblos a los que se llega por escaleras. El autobús es más cómodo que conducir; aparcar casi no existe.",
          ar: "طريق متعرّج محفور في الجرف وبلدات يُوصل إليها بالدرج. الحافلة أيسر من القيادة، ومواقف السيارات تكاد تكون معدومة.",
        },
      },
      {
        name: { zh: "托斯卡纳的山城", hi: "तोस्काना के पहाड़ी क़स्बे", es: "Los pueblos de colina de la Toscana", ar: "بلدات التلال في توسكانا" },
        desc: {
          zh: "锡耶纳、圣吉米尼亚诺及周边：围墙广场与塔楼构成的天际线。它们之间的路本身就是风景。",
          hi: "सिएना, सान जिमिन्यानो और आसपास: दीवारों से घिरे चौक और मीनारों की रेखा। इनके बीच का रास्ता ही नज़ारा है।",
          es: "Siena, San Gimignano y su entorno: plazas amuralladas y perfiles de torres. La carretera entre ellos es la vista misma.",
          ar: "سيينا وسان جيمينيانو وما حولهما: ساحات مسوّرة وأفق من الأبراج. والطريق بينها هو المشهد نفسه.",
        },
      },
      {
        name: { zh: "米兰的布雷拉", hi: "मिलान में ब्रेरा", es: "Brera en Milán", ar: "بريرا في ميلانو" },
        desc: {
          zh: "设计与出版聚集的街区：窄巷、庭院和一座美术馆。四月的设计周会挤满整座城市。",
          hi: "वह मोहल्ला जहाँ डिज़ाइन और प्रकाशन इकट्ठा हैं: तंग गलियाँ, आँगन और चित्र-दीर्घा। अप्रैल में डिज़ाइन वीक पूरे शहर को भर देता है।",
          es: "El barrio donde se juntan el diseño y la edición: calles estrechas, patios y la pinacoteca. En abril la semana del diseño llena la ciudad.",
          ar: "الحيّ الذي يجتمع فيه التصميم والنشر: أزقّة وأفنية ومعرض للرسم. وفي أبريل يملأ أسبوع التصميم المدينة.",
        },
      },
    ],
  },
  germany: {
    whenNote: {
      zh: "五月到六月与九月最舒服：白天长、气温二十度上下、花园开放。十一月是全年最阴沉的月份，天四点就黑。十二月摆起圣诞市集，那是唯一值得为之忍受寒冷的冬季理由。",
      hi: "मई-जून और सितंबर सबसे आरामदेह हैं: दिन लंबे, तापमान 20 डिग्री के आसपास, बग़ीचे खुले। नवंबर साल का सबसे उदास महीना है, रोशनी जल्दी चली जाती है। दिसंबर में क्रिसमस बाज़ार लगते हैं — ठंड झेलने लायक़ इकलौती सर्दियों की वजह।",
      es: "Mayo-junio y septiembre son lo más cómodo: días largos, unos 20°C, jardines abiertos. Noviembre es el mes más gris y la luz se va temprano. En diciembre aparecen los mercados navideños, la única razón de invierno por la que vale la pena pasar frío.",
      ar: "مايو-يونيو وسبتمبر أكثر الفترات راحة: أيام طويلة، وحرارة حول 20 درجة، وحدائق مفتوحة. ونوفمبر أكثر الشهور كآبة، إذ يذهب الضوء باكرًا. وفي ديسمبر تُقام أسواق الميلاد، وهي السبب الشتوي الوحيد الذي يستحقّ احتمال البرد.",
    },
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "日常穿着朴素实用，招摇反而惹眼。看歌剧和戏剧要穿得正式。进教堂遮肩。慕尼黑啤酒节上的传统服装是当真的，廉价戏服式的并不受欢迎。",
          hi: "रोज़मर्रा का पहनावा सादा और उपयोगी है; दिखावा ध्यान खींचता है। ओपेरा और थिएटर के लिए सज-धज कर जाया जाता है। गिरजाघर में कंधे ढके जाते हैं। ऑक्टोबरफ़ेस्ट में पारंपरिक पोशाक को गंभीरता से लिया जाता है, सस्ती नक़ल पसंद नहीं की जाती।",
          es: "La ropa diaria es sobria y funcional; el alarde llama la atención. A la ópera y al teatro se va arreglado. En una iglesia se cubren los hombros. En el Oktoberfest el traje tradicional se toma en serio y la versión de disfraz no se recibe bien.",
          ar: "اللباس اليومي بسيط وعملي؛ والتباهي يلفت الأنظار. ويُتأنّق للأوبرا والمسرح. وتُغطّى الأكتاف في الكنيسة. وفي الأوكتوبرفست يُؤخذ الزيّ التقليدي على محمل الجدّ، ولا تُستحسن نسخته الرخيصة.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "握手要有力并对视，进屋的人要和在场每个人逐一握手。称呼用姓加 Herr 或 Frau；改用名字和非正式的“你”，要等对方先提。",
          hi: "मज़बूत हाथ मिलाना और आँख मिलाना अपेक्षित है; कमरे में आने वाला हर एक से बारी-बारी हाथ मिलाता है। संबोधन उपनाम के साथ Herr या Frau से शुरू होता है; नाम लेकर और अनौपचारिक संबोधन पर तब तक नहीं जाते जब तक सामने वाला न कहे।",
          es: "Se espera un apretón firme con contacto visual, y quien entra en una sala saluda a todos uno por uno. El trato empieza por el apellido con Herr o Frau; al nombre de pila y al tuteo se pasa solo cuando el otro lo ofrece.",
          ar: "تُتوقَّع مصافحة حازمة مع تواصل بالعينين، والداخل إلى الغرفة يصافح الجميع واحدًا واحدًا. ويبدأ المخاطبة باللقب مع Herr أو Frau؛ ولا يُنتقل إلى الاسم الأول وصيغة المخاطبة غير الرسمية إلا حين يعرض الطرف الآخر ذلك.",
        },
      },
      {
        name: {
          zh: "账单与小费",
          hi: "बिल और टिप",
          es: "La cuenta y la propina",
          ar: "الحساب والبقشيش",
        },
        desc: {
          zh: "在桌边付账，小费不是留在桌上，而是直接说出你要付的总数：十八欧元就说二十。百分之五到十足够。账单可以按人分开，这样要求很常见。一些小店至今只收现金。",
          hi: "भुगतान मेज़ पर होता है और टिप छोड़ी नहीं जाती, बल्कि आप कुल रक़म बोलते हैं: अठारह यूरो के बिल पर बीस कहा जाता है। पाँच से दस प्रतिशत काफ़ी है। बिल प्रति व्यक्ति बाँटा जा सकता है और यह माँगना आम है। कुछ छोटी दुकानें आज भी सिर्फ़ नक़द लेती हैं।",
          es: "Se paga en la mesa y la propina no se deja encima: dices el total que quieres pagar, así dieciocho euros se vuelven veinte. Con un cinco o diez por ciento basta. La cuenta puede dividirse por persona y pedirlo es normal. Algunos sitios pequeños siguen siendo solo efectivo.",
          ar: "يُدفع على الطاولة ولا يُترك البقشيش خلفك: تقول المبلغ الذي تريد دفعه، فثمانية عشر يورو تصير عشرين. وخمسة إلى عشرة بالمئة تكفي. ويمكن تقسيم الحساب على الأشخاص وطلب ذلك أمر عادي. وبعض المحال الصغيرة لا تزال نقدًا فقط.",
        },
      },
      {
        name: {
          zh: "准时",
          hi: "समय की पाबंदी",
          es: "Puntualidad",
          ar: "الالتزام بالوقت",
        },
        desc: {
          zh: "约好几点就几点到，不管是约会还是邀请；迟到十分钟就需要解释。火车和公交也按同一套逻辑走。",
          hi: "अपॉइंटमेंट हो या निमंत्रण, बताए गए समय पर पहुँचा जाता है; दस मिनट की देरी पर सफ़ाई देनी पड़ती है। ट्रेन और बस भी इसी तर्क पर चलती हैं।",
          es: "Se llega a la hora dada, sea una cita o una invitación; diez minutos tarde piden explicación. Los trenes y los autobuses van con la misma lógica.",
          ar: "تصل في الساعة المحدّدة، في موعد أو دعوة؛ وتأخّر عشر دقائق يستدعي اعتذارًا. والقطارات والحافلات تسير بالمنطق نفسه.",
        },
      },
      {
        name: {
          zh: "星期日的安静",
          hi: "रविवार की ख़ामोशी",
          es: "El silencio del domingo",
          ar: "هدوء الأحد",
        },
        desc: {
          zh: "星期日超市和多数商店关门，公寓里打孔、洗衣和大声都不受欢迎。买东西要提前到星期六。",
          hi: "रविवार को सुपरमार्केट और अधिकतर दुकानें बंद रहती हैं, और इमारत में ड्रिल, कपड़े धोना या तेज़ आवाज़ पसंद नहीं की जाती। ख़रीदारी शनिवार को कर लेनी होती है।",
          es: "El domingo los supermercados y casi todas las tiendas cierran, y taladrar, lavar o hacer ruido en un bloque no se tolera. Se compra el sábado.",
          ar: "يوم الأحد تُغلق المتاجر ومعظم المحال، ولا يُقبل الحفر أو الغسيل أو الصوت العالي في العمارة. فالتسوّق يكون السبت.",
        },
      },
      {
        name: {
          zh: "红灯",
          hi: "लाल बत्ती",
          es: "El semáforo en rojo",
          ar: "الإشارة الحمراء",
        },
        desc: {
          zh: "行人红灯时不过马路，哪怕一辆车都没有；旁边有小孩的话还会被说。不踩自行车道同样重要。",
          hi: "पैदल बत्ती लाल हो तो सड़क पार नहीं की जाती, चाहे कोई गाड़ी न हो; पास बच्चे हों तो टोक दिया जाता है। साइकिल लेन पर न चलना भी उतना ही ज़रूरी है।",
          es: "No se cruza con el semáforo peatonal en rojo aunque no venga ningún coche, y te lo dirán si hay niños cerca. Mantenerse fuera del carril bici importa igual.",
          ar: "لا تُعبَر الطريق والإشارة حمراء ولو لم تأتِ سيارة، وسيُنبّهك أحدهم إن كان حولك أطفال. والابتعاد عن مسار الدرّاجات لا يقلّ أهمية.",
        },
      },
    ],
    food: [
      {
        name: { zh: "面包的种类", hi: "रोटी की विविधता", es: "La variedad del pan", ar: "تنوّع الخبز" },
        desc: {
          zh: "登记在册的面包有三百多种，多数是黑麦与酸种。在许多家庭，晚餐就是一桌冷面包。",
          hi: "तीन सौ से अधिक दर्ज क़िस्में हैं, जिनमें अधिकतर राई और खट्टे ख़मीर की हैं। कई घरों में शाम का खाना ठंडी रोटी की मेज़ ही है।",
          es: "Hay más de trescientas clases registradas, la mayoría de centeno y masa madre. En muchas casas la cena es una mesa fría de pan.",
          ar: "أكثر من ثلاثمئة نوع مسجَّل، معظمها من الجاودار والعجين المخمَّر. وفي بيوت كثيرة يكون العشاء مائدة خبز باردة.",
        },
      },
      {
        name: { zh: "烤肠", hi: "ब्रातवुर्स्ट", es: "Bratwurst", ar: "براتفورست" },
        desc: {
          zh: "尺寸与香料随地区变化的烤香肠。纽伦堡的只有手指大，图林根的则很长。",
          hi: "भुना सॉसेज जिसका आकार और मसाला क्षेत्र के साथ बदलता है। नूरेम्बर्ग का उँगली जितना, थ्यूरिंगिया का लंबा।",
          es: "Una salchicha a la parrilla cuyo tamaño y especiado cambian según la región. La de Núremberg es del tamaño de un dedo; la de Turingia, larga.",
          ar: "سجق مشوي يختلف حجمه وتوابله بحسب المنطقة. سجق نورمبرغ بحجم الإصبع، وسجق تورينغيا طويل.",
        },
      },
      {
        name: { zh: "炸肉排", hi: "श्निट्सेल", es: "Schnitzel", ar: "الشنيتسل" },
        desc: {
          zh: "捶薄后裹粉油炸的肉；外壳稍稍脱离肉身，被视为做得好的标志。",
          hi: "पतला कूटकर ब्रेडक्रम्ब में लपेटा गया मांस; परत का मांस से थोड़ा अलग खड़ा होना अच्छे श्निट्सेल की पहचान माना जाता है।",
          es: "Carne batida fina y empanada; que la costra se separe un poco de la carne se considera señal de que está bien hecho.",
          ar: "لحم يُدقّ رفيعًا ويُغطّى بالبقسماط؛ وابتعاد القشرة قليلًا عن اللحم يُعدّ علامة الإتقان.",
        },
      },
      {
        name: { zh: "施佩茨勒面疙瘩", hi: "श्पेत्स्ले", es: "Spätzle", ar: "شبيتسله" },
        desc: {
          zh: "西南部的鸡蛋面，从木板上刮进沸水。加奶酪的那一种本身就是一顿饭。",
          hi: "दक्षिण-पश्चिम की अंडे वाली सेवई, जो तख़्ते से खौलते पानी में खुरची जाती है। पनीर वाला रूप अपने आप में पूरा भोजन है।",
          es: "El fideo al huevo del suroeste, raspado de una tabla al agua hirviendo. La versión con queso es una comida en sí misma.",
          ar: "شعيرية البيض في الجنوب الغربي، تُكشط من لوح إلى الماء المغلي. ونسختها بالجبن وجبة قائمة بذاتها.",
        },
      },
      {
        name: { zh: "土豆沙拉", hi: "आलू का सलाद", es: "Ensalada de patata", ar: "سلطة البطاطس" },
        desc: {
          zh: "北方用蛋黄酱，南方用高汤和醋。两种做法之间的边界，是这个国家自己的笑话。",
          hi: "उत्तर में मेयोनीज़, दक्षिण में शोरबा और सिरका। दोनों विधियों के बीच की सीमा इस देश का अपना चुटकुला है।",
          es: "Mayonesa en el norte, caldo y vinagre en el sur. La frontera entre ambas recetas es uno de los chistes propios del país.",
          ar: "مايونيز في الشمال، ومرق وخلّ في الجنوب. والحدّ بين الوصفتين إحدى نكات البلد عن نفسه.",
        },
      },
      {
        name: { zh: "咖喱香肠", hi: "करीवुर्स्ट", es: "Currywurst", ar: "كاريفورست" },
        desc: {
          zh: "切片香肠浇上番茄酱与咖喱粉。战后柏林诞生的街头小吃。",
          hi: "कटे हुए सॉसेज पर टमाटर की चटनी और करी पाउडर। युद्ध के बाद बर्लिन में जन्मा सड़क का खाना।",
          es: "Salchicha en rodajas bajo salsa de tomate y curry en polvo. Un plato de calle nacido en el Berlín de posguerra.",
          ar: "سجق مقطّع تحت صلصة الطماطم ومسحوق الكاري. طبق شارع وُلد في برلين بعد الحرب.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "柏林的博物馆岛", hi: "बर्लिन में म्यूज़ियम द्वीप", es: "La Isla de los Museos en Berlín", ar: "جزيرة المتاحف في برلين" },
        desc: {
          zh: "施普雷河中一座岛上并排五座博物馆。附近留存的那几段柏林墙可以走着看。",
          hi: "श्प्रे नदी के एक टापू पर पाँच संग्रहालय अग़ल-बग़ल। पास छोड़े गए दीवार के हिस्सों तक पैदल जाया जा सकता है।",
          es: "Cinco museos uno junto a otro en una isla del Spree. Los tramos del Muro que quedan en pie cerca se pueden recorrer a pie.",
          ar: "خمسة متاحف متجاورة على جزيرة في نهر الشبريه. ويمكن المشي على ما بقي قائمًا من الجدار قربها.",
        },
      },
      {
        name: { zh: "德绍的包豪斯建筑", hi: "देसाउ की बाउहाउस इमारतें", es: "Los edificios de la Bauhaus en Dessau", ar: "مباني الباوهاوس في ديساو" },
        desc: {
          zh: "学校自己的校舍与教师住宅，正是本应用那条德国风格标志的来处。可以进去看。",
          hi: "स्कूल की अपनी इमारत और उस्तादों के घर, जहाँ से इस ऐप की जर्मन पहचान आई। भीतर जाया जा सकता है।",
          es: "El edificio de la propia escuela y las casas de los maestros, de donde salió la seña alemana de esta app. Se puede entrar.",
          ar: "مبنى المدرسة نفسه وبيوت الأساتذة، ومنها جاءت بصمة ألمانيا في هذا التطبيق. ويمكن الدخول إليها.",
        },
      },
      {
        name: { zh: "莱茵河谷", hi: "राइन घाटी", es: "El valle del Rin", ar: "وادي الراين" },
        desc: {
          zh: "俯临河面的梯田葡萄园与山脊上的城堡。可以乘船，也可以坐沿岸的火车。",
          hi: "नदी के ऊपर सीढ़ीदार अंगूर-बाग़ और कगारों पर क़िले। नाव से भी जाया जा सकता है और किनारे-किनारे चलती ट्रेन से भी।",
          es: "Viñedos en terrazas sobre el río y castillos en las crestas. Se puede hacer en barco o en el tren que sigue la orilla.",
          ar: "كروم مدرّجة فوق النهر وقلاع على القمم. يمكن قطعه بالقارب أو بالقطار الذي يحاذي الضفة.",
        },
      },
      {
        name: { zh: "慕尼黑的英国花园", hi: "म्यूनिख का इंग्लिश गार्डन", es: "El Jardín Inglés de Múnich", ar: "الحديقة الإنجليزية في ميونخ" },
        desc: {
          zh: "市中心的大公园，园中一道定点波浪上有人冲浪。夏夜里满是露天长桌。",
          hi: "शहर के बीच बड़ा पार्क, जिसमें एक स्थिर लहर पर लोग सर्फ़ करते हैं। गर्मियों की शामों में यह बाग़ की मेज़ों से भर जाता है।",
          es: "Un gran parque en el centro con una ola fija donde la gente surfea. Las tardes de verano se llena de mesas al aire libre.",
          ar: "حديقة واسعة في وسط المدينة فيها موجة ثابتة يركبها الناس. وفي أمسيات الصيف تمتلئ بطاولات الهواء الطلق.",
        },
      },
      {
        name: { zh: "在黑森林徒步", hi: "ब्लैक फ़ॉरेस्ट में पैदल", es: "Caminar por la Selva Negra", ar: "المشي في الغابة السوداء" },
        desc: {
          zh: "数百公里有标记的步道，可以一村接一村地走。雾气与针叶林的覆盖解释了它的名字。",
          hi: "सैकड़ों किलोमीटर चिह्नित पगडंडियाँ, गाँव-दर-गाँव। कोहरा और चीड़ का आवरण इसका नाम समझा देते हैं।",
          es: "Cientos de kilómetros de sendero señalizado, de pueblo en pueblo. La niebla y la cubierta de coníferas explican el nombre.",
          ar: "مئات الكيلومترات من الدروب المعلَّمة، من قرية إلى قرية. والضباب وغطاء الصنوبر يفسّران الاسم.",
        },
      },
      {
        name: { zh: "汉堡的仓库城", hi: "हैम्बर्ग का गोदाम मोहल्ला", es: "El barrio de almacenes de Hamburgo", ar: "حيّ المخازن في هامبورغ" },
        desc: {
          zh: "建在运河上的砖砌仓库与桥。港口仍在运作，早班渡轮正好穿过其中。",
          hi: "नहरों पर बने ईंट के गोदाम और पुल। बंदरगाह आज भी चालू है, और सुबह की फ़ेरी ठीक उसी के बीच से गुज़रती है।",
          es: "Almacenes de ladrillo y puentes construidos sobre canales. El puerto sigue activo y el ferri de la mañana lo atraviesa.",
          ar: "مخازن من الطوب وجسور بُنيت فوق القنوات. وما زال الميناء يعمل، وتمرّ عبّارة الصباح من داخله.",
        },
      },
      {
        name: { zh: "撒克逊瑞士", hi: "सैक्सन स्विट्ज़रलैंड", es: "La Suiza Sajona", ar: "سويسرا السكسونية" },
        desc: {
          zh: "德累斯顿附近的砂岩石柱，中间架着一座桥。攀岩与徒步的路线彼此交错。",
          hi: "ड्रेसडेन के पास बलुआ पत्थर की मीनारें और उनके बीच टँगा एक पुल। चढ़ाई और पैदल मार्ग आपस में गुँथे हुए हैं।",
          es: "Torres de arenisca cerca de Dresde con un puente tendido entre ellas. Las rutas de escalada y de senderismo se entrecruzan.",
          ar: "أبراج من الحجر الرملي قرب دريسدن وجسر ممدود بينها. وتتشابك مسارات التسلّق والمشي.",
        },
      },
    ],
  },
  spain: {
    whenNote: {
      zh: "四月到五月、九月到十月最稳。七八月内陆与南部能到四十度，城市在正午到傍晚之间空掉。北部海岸即使夏天也凉而多雨；这个国家其实有两种气候。",
      hi: "अप्रैल-मई और सितंबर-अक्टूबर सबसे संतुलित हैं। जुलाई-अगस्त में भीतरी इलाक़ा और दक्षिण 40 डिग्री छू लेते हैं, और दोपहर से शाम तक शहर ख़ाली हो जाते हैं। उत्तरी तट गर्मियों में भी ठंडा और बरसाती रहता है; असल में देश में दो जलवायु हैं।",
      es: "Abril-mayo y septiembre-octubre son lo más estable. En julio y agosto el interior y el sur llegan a 40°C y las ciudades se vacían entre el mediodía y la tarde. La costa norte sigue fresca y lluviosa incluso en verano: el país tiene en realidad dos climas.",
      ar: "أبريل-مايو وسبتمبر-أكتوبر أكثر الفترات اتزانًا. وفي يوليو وأغسطس يبلغ الداخل والجنوب 40 درجة، وتفرغ المدن بين الظهيرة والمساء. أما الساحل الشمالي فيبقى باردًا ممطرًا حتى في الصيف؛ فللبلد في الحقيقة مناخان.",
    },
    etiquette: [
      {
        name: {
          zh: "大教堂里的穿着",
          hi: "कैथेड्रल में पहनावा",
          es: "Vestir en una catedral",
          ar: "اللباس في الكاتدرائية",
        },
        desc: {
          zh: "肩膀或膝盖裸露进不去，南方再热这条也照旧。一条薄围巾就够。",
          hi: "कंधे या घुटने खुले हों तो प्रवेश नहीं मिलता, और दक्षिण की गर्मी में भी यह नियम चलता है। एक पतला दुपट्टा काफ़ी है।",
          es: "No se entra con hombros o rodillas al aire, y la regla aguanta también con el calor del sur. Basta un pañuelo fino.",
          ar: "لا يُدخَل بكتفين أو ركبتين مكشوفتين، والقاعدة قائمة حتى في حرّ الجنوب. ويكفي وشاح رفيع.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "被介绍时，女性之间以及男女之间贴面两下，从左脸开始；两位男士握手。进店或进电梯要说 hola 或 buenos días。",
          hi: "परिचय के समय महिलाओं के बीच और मिश्रित समूह में बाईं गाल से शुरू कर दो बार गाल मिलाए जाते हैं; दो पुरुषों के बीच हाथ मिलाया जाता है। दुकान या लिफ़्ट में घुसते समय hola या buenos días कहा जाता है।",
          es: "Al presentarse, dos besos empezando por la izquierda entre mujeres y en grupo mixto, apretón de manos entre dos hombres. Se dice hola o buenos días al entrar en una tienda o un ascensor.",
          ar: "عند التعارف، قبلتان على الخدّين تبدآن من اليسار بين النساء وفي المجالس المختلطة، ومصافحة بين رجلين. ويُقال hola أو buenos días عند دخول محل أو مصعد.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "不是义务；把账单凑整或留两三欧元就够。咖啡和小吃留点零钱是习惯。",
          hi: "अनिवार्य नहीं; बिल पूरा कर देना या दो-तीन यूरो छोड़ना काफ़ी है। कॉफ़ी और तापास के लिए छुट्टे छोड़ने का चलन है।",
          es: "No es obligatoria: redondear la cuenta o dejar un par de euros la cubre. Para un café o unas tapas lo habitual son las monedas sueltas.",
          ar: "ليس إلزاميًا: يكفي تقريب الفاتورة أو ترك يورو أو اثنين. والعادة ترك الفكّة للقهوة والتاباس.",
        },
      },
      {
        name: {
          zh: "吃饭的时间",
          hi: "खाने का समय",
          es: "Las horas de comer",
          ar: "أوقات الطعام",
        },
        desc: {
          zh: "午饭两点开始，晚饭九点半。八点想找开张的厨房，在游客街之外多半不成。",
          hi: "दोपहर का खाना दो बजे और रात का साढ़े नौ बजे शुरू होता है। आठ बजे खुली रसोई ढूँढ़ना पर्यटक गलियों के बाहर शायद ही काम आता है।",
          es: "La comida empieza a las dos y la cena a las nueve y media. Buscar una cocina abierta a las ocho rara vez funciona fuera de las calles turísticas.",
          ar: "يبدأ الغداء عند الثانية والعشاء عند التاسعة والنصف. والبحث عن مطبخ مفتوح في الثامنة نادرًا ما ينجح خارج شوارع السيّاح.",
        },
      },
      {
        name: {
          zh: "说话的音量",
          hi: "आवाज़ की ऊँचाई",
          es: "El volumen",
          ar: "مستوى الصوت",
        },
        desc: {
          zh: "酒吧里和街上说话声音大，这不算无礼。但夜深时在楼里的天井要安静。",
          hi: "बार में और सड़क पर आवाज़ें ऊँची रहती हैं, और यह बदतमीज़ी नहीं है। लेकिन देर रात इमारत के आँगन में चुप्पी अपेक्षित है।",
          es: "Las voces son altas en un bar y en la calle, y eso no es mala educación. En el patio de un edificio de madrugada, en cambio, se espera silencio.",
          ar: "الأصوات مرتفعة في الحانة والشارع، وليس ذلك قلّة أدب. أما في فناء العمارة ليلًا فيُنتظر الهدوء.",
        },
      },
    ],
    food: [
      {
        name: { zh: "伊比利亚火腿", hi: "इबेरिको हैम", es: "Jamón ibérico", ar: "خامون إيبيريكو" },
        desc: {
          zh: "风干数年后切成纸一样薄。来自吃橡实的猪，脂肪在室温下就会融化。",
          hi: "वर्षों सुखाया गया हैम, काग़ज़ जितना पतला काटा जाता है। बलूत खाए सूअर से आता है, और इसकी चर्बी कमरे के तापमान पर पिघल जाती है।",
          es: "Jamón curado durante años y cortado fino como el papel. De cerdos de bellota, su grasa se funde a temperatura ambiente.",
          ar: "لحم مقدَّد لسنوات ويُقطَّع رقيقًا كالورق. من خنازير تتغذّى على البلّوط، ويذوب شحمه في حرارة الغرفة.",
        },
      },
      {
        name: { zh: "西班牙土豆饼", hi: "स्पैनिश तोर्तिया", es: "Tortilla española", ar: "التورتيا الإسبانية" },
        desc: {
          zh: "土豆与鸡蛋做的厚蛋饼。中心该流动还是该凝固，是分裂全国的争论。",
          hi: "आलू और अंडे का मोटा ऑमलेट। बीच का हिस्सा बहता रहे या जम जाए, यह बहस पूरे देश को बाँट देती है।",
          es: "Una tortilla gruesa de patata y huevo. Si el centro debe quedar jugoso o cuajado es una discusión que divide al país.",
          ar: "عجّة سميكة من البطاطس والبيض. وهل يبقى وسطها سائلًا أم متماسكًا؟ جدال يقسم البلاد.",
        },
      },
      {
        name: { zh: "海鲜饭", hi: "पाएया", es: "Paella", ar: "البايلا" },
        desc: {
          zh: "源自瓦伦西亚，在宽而浅的平底锅里煮的米。锅底结的那层焦脆才是大家要的，而且是午餐菜，不是晚餐。",
          hi: "वालेंसिया से आया चावल, चौड़े और उथले पैन में पकता है। तले में जमी कुरकुरी परत ही असली चीज़ है, और यह दोपहर का खाना है, रात का नहीं।",
          es: "Arroz valenciano hecho en una paellera ancha y baja. El socarrat del fondo es lo que la gente busca, y se come al mediodía, no de noche.",
          ar: "أرز من فالنسيا يُطهى في مقلاة عريضة ضحلة. والقشرة التي تلتصق في القاع هي المطلوبة، ويُؤكل ظهرًا لا مساءً.",
        },
      },
      {
        name: { zh: "冷番茄汤", hi: "गास्पाचो", es: "Gazpacho", ar: "الغازباتشو" },
        desc: {
          zh: "生番茄、黄瓜、彩椒与面包打成的冷汤。对安达卢西亚暑热的一个务实回答。",
          hi: "कच्चे टमाटर, खीरे, शिमला मिर्च और रोटी से बना ठंडा सूप। अंडालुसिया की गर्मी का व्यावहारिक जवाब।",
          es: "Una sopa fría de tomate crudo, pepino, pimiento y pan. Una respuesta práctica al calor andaluz.",
          ar: "شوربة باردة من الطماطم النيّئة والخيار والفلفل والخبز. جواب عملي على حرّ الأندلس.",
        },
      },
      {
        name: { zh: "加利西亚章鱼", hi: "गालिसियन ऑक्टोपस", es: "Pulpo a la gallega", ar: "أخطبوط غاليسيا" },
        desc: {
          zh: "章鱼煮熟切片，盛在木盘上，撒粗盐与甜椒粉。加利西亚的集市菜。",
          hi: "ऑक्टोपस उबालकर काटा जाता है, लकड़ी की थाली में मोटे नमक और पापरिका के साथ। गालिसिया का बाज़ारी खाना।",
          es: "Pulpo cocido y cortado, servido en plato de madera con sal gruesa y pimentón. El plato de feria de Galicia.",
          ar: "أخطبوط يُسلق ويُقطَّع، ويُقدَّم في طبق خشبي مع ملح خشن وبابريكا. طبق أسواق غاليسيا.",
        },
      },
      {
        name: { zh: "油条配热巧克力", hi: "चुर्रोस और गरम चॉकलेट", es: "Churros con chocolate", ar: "تشوروس مع شوكولاتة ساخنة" },
        desc: {
          zh: "炸面棍与一杯浓巧克力。既是早餐，也常在深夜之后出现。",
          hi: "तली हुई आटे की छड़ें और कप में गाढ़ी चॉकलेट। नाश्ते में भी और आधी रात के बाद भी।",
          es: "Palos de masa frita y chocolate espeso en taza. Se toman en el desayuno y también bien pasada la medianoche.",
          ar: "أصابع عجين مقلية وشوكولاتة ثخينة في كوب. تُؤكل في الفطور وبعد منتصف الليل أيضًا.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "格拉纳达的阿尔罕布拉", hi: "ग्रेनाडा में अलहम्ब्रा", es: "La Alhambra en Granada", ar: "قصر الحمراء في غرناطة" },
        desc: {
          zh: "庭院、水渠与雕花灰泥。与本应用里的几何标志同属一族；门票必须提前买。",
          hi: "आँगन, पानी की नालियाँ और तराशा हुआ प्लास्टर। इस ऐप की ज्यामिति-पहचानों का ही परिवार; टिकट पहले से लेना पड़ता है।",
          es: "Patios, canales de agua y yeso tallado. La misma familia que las señas geométricas de esta app; la entrada se compra con antelación.",
          ar: "أفنية وقنوات ماء وجصّ محفور. من عائلة البصمات الهندسية نفسها في هذا التطبيق؛ وتُحجز التذكرة مسبقًا.",
        },
      },
      {
        name: { zh: "科尔多瓦的清真寺主教座堂", hi: "कोर्दोबा में मेज़्किता", es: "La Mezquita de Córdoba", ar: "مسجد قرطبة" },
        desc: {
          zh: "双层拱券像森林一样排开的建筑。旁边的庭院种着成排的橘树。",
          hi: "दो-मंज़िला मेहराबों का जंगल-सा फैलाव। बग़ल के आँगन में संतरे के पेड़ क़तारों में लगे हैं।",
          es: "Un edificio donde los arcos de doble nivel se alinean como un bosque. El patio contiguo está plantado de naranjos en hileras.",
          ar: "بناء تصطفّ فيه العقود المزدوجة كغابة. والفناء المجاور مغروس بصفوف من أشجار البرتقال.",
        },
      },
      {
        name: { zh: "巴塞罗那的哥特区", hi: "बार्सिलोना का गोथिक क्वार्टर", es: "El Barrio Gótico de Barcelona", ar: "الحيّ القوطي في برشلونة" },
        desc: {
          zh: "窄巷、小广场与罗马城墙的残迹。再往上，居尔公园能同时看见城市与海。",
          hi: "तंग गलियाँ, छोटे चौक और रोमन दीवार के अवशेष। ऊपर पार्क गुएल से शहर और समंदर एक साथ दिखते हैं।",
          es: "Callejuelas, plazas pequeñas y restos de la muralla romana. Más arriba, el Park Güell enseña la ciudad y el mar a la vez.",
          ar: "أزقّة ضيّقة وساحات صغيرة وبقايا السور الروماني. وأعلى منها يُظهر بارك غويل المدينة والبحر معًا.",
        },
      },
      {
        name: { zh: "马德里的普拉多与丽池", hi: "मैड्रिड में प्राडो और रेतिरो", es: "El Prado y el Retiro en Madrid", ar: "البرادو والريتيرو في مدريد" },
        desc: {
          zh: "从收藏走到公园只要十分钟。丽池里有划船湖和一座玻璃宫。",
          hi: "संग्रह से पार्क तक दस मिनट। रेतिरो में नाव वाली झील और एक काँच का मंडप है।",
          es: "Diez minutos de la colección al parque. El Retiro tiene un estanque de barcas y un palacio de cristal.",
          ar: "عشر دقائق من المجموعة إلى الحديقة. وفي الريتيرو بحيرة للقوارب وجناح زجاجي.",
        },
      },
      {
        name: { zh: "走一段朝圣之路", hi: "कामिनो का एक चरण", es: "Una etapa del Camino", ar: "مرحلة من طريق القدّيس يعقوب" },
        desc: {
          zh: "不必走完全程；一段标好的路程正好一天。黄色箭头标示方向。",
          hi: "पूरा रास्ता चलना ज़रूरी नहीं; चिह्नित एक चरण एक दिन में पूरा होता है। पीले तीर रास्ता बताते हैं।",
          es: "No hace falta hacer el camino entero; una etapa señalizada cabe en un día. Las flechas amarillas marcan la ruta.",
          ar: "لا يلزم قطع الطريق كلّه؛ فمرحلة واحدة معلَّمة تكفي يومًا. والأسهم الصفراء تدلّ على المسار.",
        },
      },
      {
        name: { zh: "塞维利亚的王宫", hi: "सेविया में अल्कासार", es: "El Alcázar de Sevilla", ar: "قصر إشبيلية" },
        desc: {
          zh: "一座仍在使用的宫殿，以及它身后的花园。墙上的瓷砖与摩洛哥说着同一种几何语言。",
          hi: "आज भी इस्तेमाल में आने वाला महल और उसके पीछे के बाग़। इसकी टाइल वाली सतहें मोरक्को की ही ज्यामितीय भाषा बोलती हैं।",
          es: "Un palacio todavía en uso y los jardines que tiene detrás. Sus superficies de azulejo hablan la misma lengua geométrica que las de Marruecos.",
          ar: "قصر ما زال مستعمَلًا وحدائقه خلفه. وأسطحه المزيّنة بالقيشاني تتكلّم اللغة الهندسية نفسها التي في المغرب.",
        },
      },
      {
        name: { zh: "圣塞瓦斯蒂安的小食巡游", hi: "सान सेबास्तियान में पिंचो-सैर", es: "Una ruta de pintxos en San Sebastián", ar: "جولة بينتشو في سان سباستيان" },
        desc: {
          zh: "在老城一家家柜台走过去，站着吃一口就走。不坐下，一直往前。",
          hi: "पुराने शहर में एक काउंटर से दूसरे तक जाते हुए खड़े-खड़े एक कौर खाना। कहीं जमकर नहीं बैठते, आगे बढ़ते रहते हैं।",
          es: "Ir de barra en barra por la parte vieja comiendo un bocado de pie. No te instalas en ningún sitio: sigues.",
          ar: "الانتقال من منضدة إلى أخرى في البلدة القديمة وأكل لقمة واقفًا. لا تستقرّ في مكان، بل تمضي.",
        },
      },
    ],
  },
  "united-kingdom": {
    whenNote: {
      zh: "五月和六月是全年最干、白昼最长的一段，花园也在那时开放。九月是第二个窗口。十一月到二月四点天就黑，雨不停。防水外套不分季节都该在包里。",
      hi: "मई और जून साल के सबसे सूखे और सबसे लंबे दिनों वाले हैं, और बग़ीचे भी तभी खुलते हैं। सितंबर दूसरा अच्छा समय है। नवंबर से फ़रवरी तक चार बजे अँधेरा हो जाता है और बारिश लगातार रहती है। बरसाती हर मौसम में बैग में रहनी चाहिए।",
      es: "Mayo y junio son el tramo más seco y el de días más largos, y los jardines abren entonces. Septiembre es la segunda ventana. De noviembre a febrero la luz se va a las cuatro y la lluvia es constante. El impermeable se queda en la mochila sea la estación que sea.",
      ar: "مايو ويونيو أجفّ فترات السنة وأطولها نهارًا، وفيهما تُفتح الحدائق. وسبتمبر النافذة الثانية. ومن نوفمبر إلى فبراير يذهب الضوء عند الرابعة ويستمرّ المطر. ويبقى المعطف الواقي في الحقيبة في أي فصل.",
    },
    etiquette: [
      {
        name: {
          zh: "着装规定",
          hi: "पहनावे के नियम",
          es: "Códigos de vestimenta",
          ar: "قواعد اللباس",
        },
        desc: {
          zh: "有些俱乐部、剧院和餐厅写明着装要求，运动鞋和短裤可能在门口被挡下。出发前先看一眼比较妥。",
          hi: "कुछ क्लब, थिएटर और भोजनालय लिखित पहनावा-नियम रखते हैं, और स्नीकर या शॉर्ट्स दरवाज़े से लौटाए जा सकते हैं। जाने से पहले देख लेना बेहतर है।",
          es: "Algunos clubes, teatros y comedores tienen código escrito, y las zapatillas o los pantalones cortos pueden quedarse en la puerta. Conviene mirarlo antes de ir.",
          ar: "بعض النوادي والمسارح والمطاعم لها قواعد لباس مكتوبة، وقد يُردّ الحذاء الرياضي أو الشورت عند الباب. ويُستحسن التحقّق قبل الذهاب.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "握手很短；亲吻和拥抱留给熟朋友，初次见面并不期待。天气不是话题，而是问候的延续。道谢说得非常频繁，不说会被察觉。",
          hi: "हाथ मिलाना छोटा होता है; चुंबन और गले लगना क़रीबी दोस्तों के लिए है, पहली मुलाक़ात में अपेक्षित नहीं। मौसम कोई विषय नहीं, अभिवादन का ही अगला हिस्सा है। धन्यवाद बहुत बार कहा जाता है, और न कहना ध्यान में आ जाता है।",
          es: "El apretón es breve; los besos y los abrazos se reservan para los amigos cercanos y no se esperan en un primer encuentro. El tiempo no es un tema, es la continuación del saludo. Las gracias se dan muy a menudo y no darlas se nota.",
          ar: "المصافحة قصيرة؛ والقبلات والعناق للأصدقاء المقرّبين ولا تُتوقّع في أول لقاء. والطقس ليس موضوعًا بل تتمّة للتحية. ويُقال الشكر كثيرًا جدًا، وعدم قوله يُلاحَظ.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "坐下来吃饭约一成二五；在吧台买酒不给小费。账单上若有服务费，就不再另加。",
          hi: "बैठकर खाने पर लगभग साढ़े बारह प्रतिशत; बार पर पेय के लिए कुछ नहीं। बिल में सेवा शुल्क हो तो ऊपर से कुछ नहीं जोड़ा जाता।",
          es: "Alrededor de un doce y medio por ciento donde te sientas a comer; nada por una copa en la barra. Si la cuenta trae cargo por servicio, no se añade más.",
          ar: "نحو اثني عشر ونصف بالمئة حيث تجلس للأكل؛ ولا شيء على مشروب عند البار. وإن كان في الفاتورة رسم خدمة فلا يُضاف غيره.",
        },
      },
      {
        name: {
          zh: "排队",
          hi: "क़तार",
          es: "La cola",
          ar: "الطابور",
        },
        desc: {
          zh: "在站台、吧台、收银台，队伍是认真的，而且不用商量就排好。插队是最快制造摩擦的方式。",
          hi: "स्टॉप, बार और काउंटर पर क़तार को गंभीरता से लिया जाता है और वह बिना कहे बन जाती है। आगे घुस जाना तनाव पैदा करने का सबसे तेज़ तरीक़ा है।",
          es: "En la parada, en la barra o en la caja, la cola se toma en serio y se forma sin discusión. Colarse es la forma más rápida de crear fricción.",
          ar: "في الموقف والبار والصندوق يُؤخذ الطابور بجدّية ويتشكّل دون نقاش. والتقدّم عليه أسرع وسيلة لإثارة التوتر.",
        },
      },
      {
        name: {
          zh: "酒馆怎么运作",
          hi: "पब कैसे चलता है",
          es: "Cómo funciona un pub",
          ar: "كيف تعمل الحانة",
        },
        desc: {
          zh: "没人会到桌边服务；你到吧台点单并付钱。几个人一起时，轮流请一圈。",
          hi: "कोई मेज़ पर सेवा देने नहीं आता; आप बार पर जाकर ऑर्डर करते और वहीं भुगतान करते हैं। समूह में लोग बारी-बारी सबके लिए ख़रीदते हैं।",
          es: "Nadie viene a la mesa; se pide y se paga en la barra. En grupo, cada uno invita una ronda por turno.",
          ar: "لا أحد يأتي إلى الطاولة؛ تطلب وتدفع عند البار. وفي المجموعة يشتري كل واحد جولة بدوره.",
        },
      },
    ],
    food: [
      {
        name: { zh: "周日烤肉", hi: "संडे रोस्ट", es: "El asado del domingo", ar: "شواء الأحد" },
        desc: {
          zh: "周日午后的烤肉、烤土豆和约克郡布丁。与其说是一道菜，不如说是每周一次的聚会。",
          hi: "रविवार दोपहर भुना मांस, भुने आलू और यॉर्कशायर पुडिंग। किसी व्यंजन से ज़्यादा यह साप्ताहिक जमावड़ा है।",
          es: "Carne y patatas al horno y pudin de Yorkshire un domingo por la tarde. Más una reunión semanal que un plato.",
          ar: "لحم وبطاطس في الفرن وبودينغ يوركشاير بعد ظهر الأحد. لقاء أسبوعي أكثر منه طبقًا.",
        },
      },
      {
        name: { zh: "炸鱼薯条", hi: "फ़िश एंड चिप्स", es: "Fish and chips", ar: "السمك والبطاطس" },
        desc: {
          zh: "裹糊炸的白身鱼配粗切薯条。照规矩要从纸里吃，浇上醋。",
          hi: "घोल में लपेटकर तली सफ़ेद मछली और मोटे कटे चिप्स। रिवाज है काग़ज़ से खाना और ऊपर सिरका डालना।",
          es: "Pescado blanco rebozado con patatas de corte grueso. La costumbre es comerlo del papel con vinagre por encima.",
          ar: "سمك أبيض مغمور بالعجين مع بطاطس غليظة التقطيع. والعادة أن يُؤكل من الورق مع رشّ الخلّ.",
        },
      },
      {
        name: { zh: "全套早餐", hi: "फ़ुल ब्रेकफ़ास्ट", es: "El desayuno completo", ar: "الفطور الكامل" },
        desc: {
          zh: "鸡蛋、香肠、培根、豆子、番茄与蘑菇同在一盘。设计之初就是当天唯一的一餐。",
          hi: "अंडा, सॉसेज, बेकन, बीन्स, टमाटर और मशरूम एक ही प्लेट में। इसे दिन का इकलौता भोजन मानकर ही बनाया गया था।",
          es: "Huevo, salchicha, bacon, alubias, tomate y champiñón en un plato. Pensado como la única comida del día.",
          ar: "بيض وسجق ولحم مقدَّد وفاصولياء وطماطم وفطر في طبق واحد. صُمّم ليكون وجبة اليوم الوحيدة.",
        },
      },
      {
        name: { zh: "下午茶", hi: "दोपहर की चाय", es: "El té de la tarde", ar: "شاي العصر" },
        desc: {
          zh: "茶配司康、凝脂奶油与果酱。先抹奶油还是先抹果酱，是一桩地区性的分歧。",
          hi: "चाय के साथ स्कोन, मलाई और जैम। पहले मलाई लगे या जैम, यह क्षेत्रीय असहमति है।",
          es: "Té con scones, nata cuajada y mermelada. Si va antes la nata o la mermelada es un desacuerdo regional.",
          ar: "شاي مع السكون والقشدة والمربّى. وأيّهما يُدهن أولًا، القشدة أم المربّى، خلاف إقليمي.",
        },
      },
      {
        name: { zh: "咸味派", hi: "नमकीन पाई", es: "Pastel salado", ar: "فطيرة مالحة" },
        desc: {
          zh: "酥皮里慢炖的肉与肉汁，馅料常用啤酒调成。冬天的酒馆菜。",
          hi: "पेस्ट्री में धीमे पकाया मांस और ग्रेवी, भरावन अक्सर एल से बनता है। सर्दियों का पब-खाना।",
          es: "Carne guisada despacio y salsa dentro de hojaldre, el relleno hecho a menudo con cerveza. El plato de pub en invierno.",
          ar: "لحم مطهوّ ببطء ومرقه داخل عجين، وغالبًا تُبنى الحشوة بالجعة. طبق الحانة في الشتاء.",
        },
      },
      {
        name: { zh: "咖喱", hi: "करी", es: "Curry", ar: "الكاري" },
        desc: {
          zh: "本地化了的南亚菜，有些配方干脆就是在这些岛上发明的。周五晚上的习惯。",
          hi: "स्थानीय रूप ले चुका दक्षिण एशियाई खाना, जिसकी कुछ विधियाँ सीधे इन्हीं द्वीपों पर बनीं। शुक्रवार रात की आदत।",
          es: "Cocina del sur de Asia localizada, con recetas inventadas directamente en estas islas. Una costumbre de los viernes por la noche.",
          ar: "مطبخ جنوب آسيا بعد توطّنه، وبعض وصفاته ابتُكرت في هذه الجزر نفسها. عادة ليلة الجمعة.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "伦敦的免费博物馆", hi: "लंदन के मुफ़्त संग्रहालय", es: "Los museos gratuitos de Londres", ar: "متاحف لندن المجانية" },
        desc: {
          zh: "大收藏多数免费入场。与其想一天看完，不如挑两个展厅。",
          hi: "बड़े संग्रहों में प्रवेश अधिकतर मुफ़्त है। एक दिन में सब निपटाने की कोशिश से बेहतर है दो कमरे चुन लेना।",
          es: "La mayoría de las grandes colecciones son de entrada libre. Elegir dos salas funciona mejor que intentar acabar una en un día.",
          ar: "معظم المجموعات الكبرى مجانية الدخول. واختيار قاعتين أجدى من محاولة إنهاء واحدة في يوم.",
        },
      },
      {
        name: { zh: "在湖区徒步", hi: "लेक डिस्ट्रिक्ट में पैदल", es: "Caminar por el Distrito de los Lagos", ar: "المشي في منطقة البحيرات" },
        desc: {
          zh: "湖畔与山脊的路线彼此交错，小径被石墙分隔。天气一小时一变。",
          hi: "झील-किनारे और कगार के रास्ते आपस में मिलते हैं, पगडंडियाँ पत्थर की दीवारों से बँटी हैं। मौसम घंटे-घंटे बदलता है।",
          es: "Las rutas de orilla y de cresta se cruzan, con los senderos divididos por muros de piedra. El tiempo cambia cada hora.",
          ar: "تتقاطع دروب ضفاف البحيرات ودروب القمم، وتفصل الجدران الحجرية بين المسارات. ويتبدّل الطقس كل ساعة.",
        },
      },
      {
        name: { zh: "科茨沃尔德的村庄", hi: "कॉट्सवोल्ड्स के गाँव", es: "Los pueblos de los Cotswolds", ar: "قرى الكوتسوولدز" },
        desc: {
          zh: "黄色石灰岩的房子与穿过田野的标记步道。村与村之间近到可以走路。",
          hi: "पीले चूना-पत्थर के घर और खेतों से गुज़रती चिह्नित पगडंडियाँ। गाँव इतने पास हैं कि पैदल जाया जा सकता है।",
          es: "Casas de piedra caliza amarilla y senderos señalizados por los campos. Los pueblos están lo bastante cerca para ir a pie.",
          ar: "بيوت من الحجر الجيري الأصفر ودروب معلَّمة عبر الحقول. والقرى قريبة بما يكفي للمشي بينها.",
        },
      },
      {
        name: { zh: "斯诺多尼亚", hi: "स्नोडोनिया", es: "Snowdonia", ar: "سنودونيا" },
        desc: {
          zh: "威尔士北部的冰川谷与采石场小镇。也有一列齿轨火车直达山顶。",
          hi: "उत्तरी वेल्स की हिमनद घाटियाँ और खदान-क़स्बे। चोटी तक एक रैक रेलवे भी जाती है।",
          es: "Valles glaciares y pueblos de cantera en el norte de Gales. Un tren cremallera sube también a la cima.",
          ar: "أودية جليدية وبلدات محاجر في شمال ويلز. ويصعد قطار مسنّن إلى القمة أيضًا.",
        },
      },
      {
        name: { zh: "巴斯的罗马浴场", hi: "बाथ में रोमन स्नानागार", es: "Las termas romanas de Bath", ar: "حمّامات باث الرومانية" },
        desc: {
          zh: "建在一处至今仍涌热水的泉眼之上。周围整座城市都由同一种石头砌成。",
          hi: "एक ऐसे स्रोत पर बना परिसर जो आज भी गरम पानी देता है। चारों ओर का पूरा शहर एक ही पत्थर से बना है।",
          es: "Un complejo levantado sobre un manantial que todavía mana caliente. La ciudad que lo rodea es toda de la misma piedra.",
          ar: "مجمّع بُني فوق نبع ما زال يتدفّق ساخنًا. والمدينة حوله كلّها من حجر واحد.",
        },
      },
      {
        name: { zh: "康沃尔海岸步道", hi: "कॉर्नवॉल तट पथ", es: "El sendero costero de Cornualles", ar: "درب ساحل كورنوال" },
        desc: {
          zh: "沿崖不断的步行线，下到海湾又爬上来。风向决定这一天有多难走。",
          hi: "चट्टानों के साथ अटूट पैदल रेखा, जो खाड़ियों में उतरती और फिर चढ़ती है। हवा की दिशा तय करती है दिन कितना कठिन होगा।",
          es: "Una línea de marcha ininterrumpida por los acantilados, que baja a las calas y vuelve a subir. La dirección del viento decide lo dura que será la jornada.",
          ar: "خطّ مشي متّصل على الجروف، يهبط إلى الخلجان ويصعد منها. واتجاه الريح يقرّر مدى صعوبة اليوم.",
        },
      },
      {
        name: { zh: "约克城墙", hi: "यॉर्क की दीवारें", es: "Las murallas de York", ar: "أسوار يورك" },
        desc: {
          zh: "环城的城墙可以在上面走一圈，约两小时。墙内是狭窄的中世纪街巷。",
          hi: "शहर को घेरती दीवार पर ऊपर से चला जा सकता है, लगभग दो घंटे का चक्कर। भीतर मध्यकालीन तंग गलियाँ हैं।",
          es: "La muralla que rodea la ciudad se puede recorrer por arriba, un circuito de unas dos horas. Dentro hay callejuelas medievales.",
          ar: "يمكن المشي فوق السور المحيط بالمدينة في دورة نحو ساعتين. وفي داخله أزقّة ضيّقة من العصور الوسطى.",
        },
      },
    ],
  },
  scotland: {
    whenNote: {
      zh: "五月和九月最好：白昼长、雨相对少，小蠓虫要么还没出来，要么已经结束。从六月底到八月，高地的傍晚会被蠓虫弄得难以忍受，不过有风的地方没事。八月的爱丁堡被各种节日填满，住处很早就订光。",
      hi: "मई और सितंबर सबसे अच्छे हैं: दिन लंबे, बारिश अपेक्षाकृत कम, और मिज या तो अभी निकले नहीं होते या ख़त्म हो चुके होते हैं। जून के अंत से अगस्त तक हाइलैंड्स की शामें मिज के कारण असहनीय हो सकती हैं, हालाँकि हवादार जगहें साफ़ रहती हैं। अगस्त में एडिनबरा त्योहारों से भर जाता है और ठहरने की जगह जल्दी ख़त्म हो जाती है।",
      es: "Mayo y septiembre son lo mejor: días largos, relativamente poca lluvia y los mosquitos enanos aún sin salir o ya terminados. De finales de junio a agosto el midge puede hacer insoportables las tardes en las Highlands, aunque los sitios ventosos quedan libres. En agosto Edimburgo se llena de festivales y las camas se agotan pronto.",
      ar: "مايو وسبتمبر الأفضل: نهار طويل، ومطر أقلّ نسبيًا، والبعوض الصغير إمّا لم يخرج بعد أو انتهى موسمه. ومن أواخر يونيو إلى أغسطس قد يجعل هذا البعوض أمسيات المرتفعات لا تُحتمل، غير أن الأماكن المكشوفة للريح تبقى خالية منه. وفي أغسطس تمتلئ إدنبرة بالمهرجانات وتنفد أماكن الإقامة مبكرًا.",
    },
    etiquette: [
      {
        name: {
          zh: "苏格兰裙",
          hi: "किल्ट",
          es: "El kilt",
          ar: "الكِلت",
        },
        desc: {
          zh: "短裙是婚礼与典礼的正装，不是戏服。可以租来穿，但拿它开玩笑不受欢迎。",
          hi: "किल्ट शादी और समारोह की औपचारिक पोशाक है, पोशाक-नाटक नहीं। इसे किराए पर लिया जा सकता है, पर मज़ाक़ बनाना पसंद नहीं किया जाता।",
          es: "El kilt es traje formal de bodas y ceremonias, no un disfraz. Se puede alquilar, pero tomárselo a broma no sienta bien.",
          ar: "الكِلت لباس رسمي للأعراس والمناسبات لا زيّ تنكّري. ويمكن استئجاره، لكن المزاح به غير مستحبّ.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "握手短促，保持距离，不兴亲吻。在小镇或山路上擦肩而过要打声招呼，避开目光显得冷淡。开玩笑挖苦是闲谈的常态，不必往心里去。",
          hi: "हाथ मिलाना छोटा होता है और दूरी बनी रहती है; चुंबन अपेक्षित नहीं। छोटे क़स्बे में या पगडंडी पर आमने-सामने आने पर अभिवादन रिवाज़ है, नज़र फेरना ठंडा लगता है। मज़ाक़ और चुटकी बातचीत का सामान्य हिस्सा है, बुरा मानना अपेक्षित नहीं।",
          es: "El apretón es breve y la distancia se mantiene; no se esperan besos. En un pueblo pequeño o en un sendero se saluda al cruzarse, y apartar la mirada resulta frío. La guasa es parte normal de la conversación y no se espera que te ofendas.",
          ar: "المصافحة قصيرة وتُحفظ المسافة؛ ولا تُتوقَّع القبلات. وفي بلدة صغيرة أو على درب، التحية عند العبور عادة، وتحويل النظر يبدو فاترًا. والمزاح اللاذع جزء عادي من الحديث ولا يُتوقَّع أن تنزعج منه.",
        },
      },
      {
        name: {
          zh: "账单与小费",
          hi: "बिल और टिप",
          es: "La cuenta y la propina",
          ar: "الحساب والبقشيش",
        },
        desc: {
          zh: "坐下来吃的餐厅给百分之十；若账单已含服务费就不必再给。酒馆在吧台点单付款，酒水不给小费。坐出租车或理发抹个零即可。",
          hi: "बैठकर खाने वाले रेस्तराँ में दस प्रतिशत; बिल में सेवा शुल्क लिखा हो तो अलग से नहीं। पब में बार पर जाकर ऑर्डर और भुगतान होता है, और पेय पर टिप नहीं दी जाती। टैक्सी और नाई के यहाँ राशि गोल कर देना काफ़ी है।",
          es: "Un diez por ciento en un restaurante donde te sientas, y nada más si el servicio ya figura en la cuenta. En un pub se pide y se paga en la barra, y las bebidas no se propinan. Redondear basta en un taxi o en la peluquería.",
          ar: "عشرة بالمئة في مطعم تجلس فيه، ولا شيء إضافي إن كانت الخدمة مدرجة في الحساب. وفي الحانة تطلب وتدفع عند البار، ولا بقشيش على المشروبات. ويكفي تقريب المبلغ في سيارة أجرة أو عند الحلّاق.",
        },
      },
      {
        name: {
          zh: "用哪个名字",
          hi: "कौन-सा नाम",
          es: "Qué nombre usar",
          ar: "أيّ اسم",
        },
        desc: {
          zh: "苏格兰不是英格兰；该说不列颠或苏格兰。这不是讲究，而是基本区分。",
          hi: "स्कॉटलैंड इंग्लैंड नहीं है; ब्रिटेन या स्कॉटलैंड कहना सही है। यह नज़ाकत नहीं, बुनियादी फ़र्क़ है।",
          es: "Escocia no es Inglaterra; lo correcto es Gran Bretaña o Escocia. No es una sutileza sino una distinción básica.",
          ar: "إسكتلندا ليست إنجلترا؛ والصواب بريطانيا أو إسكتلندا. وهذا ليس تدقيقًا بل تمييز أساسي.",
        },
      },
      {
        name: {
          zh: "轮流请客",
          hi: "बारी-बारी ख़रीदना",
          es: "Pagar rondas",
          ar: "شراء الجولات",
        },
        desc: {
          zh: "在酒馆里，一群人每人轮流请全桌。跳过自己那一轮会被注意到。",
          hi: "पब में समूह का हर व्यक्ति बारी-बारी पूरी मेज़ के लिए ख़रीदता है। अपनी बारी छोड़ देना ध्यान में आ जाता है।",
          es: "En un pub, cada uno del grupo invita a toda la mesa por turno. Saltarte tu ronda se nota.",
          ar: "في الحانة يشتري كل فرد في المجموعة للمائدة كلها بدوره. وتخطّي دورك يُلاحَظ.",
        },
      },
      {
        name: {
          zh: "漫游权",
          hi: "घूमने का अधिकार",
          es: "El derecho a transitar",
          ar: "حقّ التجوال",
        },
        desc: {
          zh: "法律允许进入开阔土地，但也附带责任：关好门、不靠近牲畜、把垃圾带走。",
          hi: "क़ानून खुली ज़मीन में जाने की इजाज़त देता है पर ज़िम्मेदारी भी जोड़ता है: फाटक बंद किए जाते हैं, मवेशियों से दूरी रखी जाती है और कचरा साथ ले जाया जाता है।",
          es: "La ley permite el acceso a terreno abierto pero impone responsabilidad: se cierran las cancelas, no se molesta al ganado y la basura se la lleva uno.",
          ar: "يسمح القانون بدخول الأراضي المفتوحة لكنه يضع مسؤولية: تُغلَق البوابات، وتُترك الماشية وشأنها، وتُحمَل النفايات خارجًا.",
        },
      },
    ],
    food: [
      {
        name: { zh: "哈吉斯配芜菁与土豆", hi: "हैगिस, नीप्स और टैटीज़", es: "Haggis con nabo y patata", ar: "الهاغيس مع اللفت والبطاطس" },
        desc: {
          zh: "内脏与燕麦、香料混合，配芜菁泥和土豆泥。味道比人们想象的温和。",
          hi: "जई और मसालों के साथ बाँधी गई कलेजी, साथ में शलजम और आलू का भरता। स्वाद लोगों की अपेक्षा से हल्का है।",
          es: "Casquería ligada con avena y especias, servida con puré de nabo y de patata. Más suave de lo que la gente espera.",
          ar: "أحشاء ممزوجة بالشوفان والتوابل، تُقدَّم مع مهروس اللفت والبطاطس. وطعمها أخفّ ممّا يتوقّع الناس.",
        },
      },
      {
        name: { zh: "烟熏黑线鳕浓汤", hi: "कलेन स्किंक", es: "Cullen skink", ar: "كولن سكينك" },
        desc: {
          zh: "烟熏黑线鳕、土豆与牛奶做的浓汤。东北海岸的渔家菜。",
          hi: "धुएँ में पकी हैडॉक, आलू और दूध का गाढ़ा सूप। उत्तर-पूर्वी तट का मछुआरा खाना।",
          es: "Una sopa espesa de eglefino ahumado, patata y leche. El plato pesquero de la costa nordeste.",
          ar: "شوربة ثخينة من سمك الحدّوق المدخَّن والبطاطس والحليب. طبق الصيادين في الساحل الشمالي الشرقي.",
        },
      },
      {
        name: { zh: "烟熏三文鱼", hi: "स्मोक्ड सैल्मन", es: "Salmón ahumado", ar: "السلمون المدخَّن" },
        desc: {
          zh: "冷熏的传统已有几百年。切成薄片，配酸种面包吃。",
          hi: "ठंडे धुएँ की परंपरा सदियों पुरानी है। पतला काटकर खट्टे ख़मीर की रोटी के साथ खाया जाता है।",
          es: "Una tradición de ahumado en frío de siglos. Se corta fino y se come con pan de masa madre.",
          ar: "تقليد تدخين بارد عمره قرون. يُقطَّع رقيقًا ويُؤكل مع خبز العجين المخمَّر.",
        },
      },
      {
        name: { zh: "苏格兰浓汤", hi: "स्कॉच ब्रॉथ", es: "Scotch broth", ar: "مرق سكوتش" },
        desc: {
          zh: "大麦、根茎菜与羊肉长时间慢炖。属于整个冬天都搁在炉上的那种锅。",
          hi: "जौ, जड़-सब्ज़ियाँ और भेड़ का मांस देर तक उबाला जाता है। यह उस तरह का बर्तन है जो पूरी सर्दी चूल्हे पर रहता है।",
          es: "Cebada, raíces y cordero a fuego lento durante horas. De esas ollas que se quedan en el fogón todo el invierno.",
          ar: "شعير وخضار جذرية ولحم ضأن تُطهى طويلًا. من القدور التي تبقى على الموقد طوال الشتاء.",
        },
      },
      {
        name: { zh: "黄油酥饼", hi: "शॉर्टब्रेड", es: "Shortbread", ar: "شورتبريد" },
        desc: {
          zh: "只用面粉、黄油和糖做成的厚饼干，比例是三比二比一。",
          hi: "सिर्फ़ आटा, मक्खन और चीनी से बना मोटा बिस्किट, अनुपात तीन-दो-एक।",
          es: "Una galleta gruesa de nada más que harina, mantequilla y azúcar, en proporción tres a dos a uno.",
          ar: "بسكويت سميك من الدقيق والزبدة والسكر فقط، بنسبة ثلاثة إلى اثنين إلى واحد.",
        },
      },
      {
        name: { zh: "燕麦粥", hi: "दलिया", es: "Porridge", ar: "عصيدة الشوفان" },
        desc: {
          zh: "加盐煮的燕麦；加糖吃是比较晚近的习惯。寒冷早晨的燃料。",
          hi: "नमक के साथ पकाई गई जई; मीठा खाना अपेक्षाकृत नई आदत है। ठंडी सुबह का ईंधन।",
          es: "Avena cocida con sal; tomarla dulce es una costumbre relativamente reciente. Combustible para una mañana fría.",
          ar: "شوفان يُطهى بالملح؛ وأكله حلوًا عادة حديثة نسبيًا. وقود صباح بارد.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "爱丁堡的老城与亚瑟王座", hi: "एडिनबरा का ओल्ड टाउन और आर्थर्स सीट", es: "El casco viejo de Edimburgo y Arthur's Seat", ar: "البلدة القديمة في إدنبرة وآرثرز سيت" },
        desc: {
          zh: "自城堡而下的一道山脊，两旁岔出狭窄的小巷。城中那座死火山约一小时可以登顶。",
          hi: "क़िले से नीचे उतरती एक कगार और उसके दोनों ओर खुलती तंग गलियाँ। शहर के भीतर का बुझा ज्वालामुखी लगभग एक घंटे में चढ़ा जाता है।",
          es: "Una cresta que baja desde el castillo con callejones estrechos a los lados. El volcán extinto dentro de la ciudad se sube en una hora.",
          ar: "حافّة تنحدر من القلعة وتتفرّع عنها أزقّة ضيّقة. ويُصعَد البركان الخامد داخل المدينة في نحو ساعة.",
        },
      },
      {
        name: { zh: "斯凯岛", hi: "आइल ऑफ़ स्काई", es: "La isla de Skye", ar: "جزيرة سكاي" },
        desc: {
          zh: "锯齿状的山脊、海崖与说来就来的雾。道路是单车道，要在会车处排队等。",
          hi: "दाँतेदार कगारें, समुद्री चट्टानें और अचानक आता कोहरा। सड़कें एकल-लेन हैं, इसलिए पासिंग प्लेस में अपनी बारी का इंतज़ार करना पड़ता है।",
          es: "Crestas dentadas, acantilados marinos y niebla repentina. Las carreteras son de un solo carril: esperas tu turno en los apartaderos.",
          ar: "حوافّ مسنّنة وجروف بحرية وضباب مفاجئ. والطرق بمسرب واحد، فتنتظر دورك في جيوب التجاوز.",
        },
      },
      {
        name: { zh: "格伦科", hi: "ग्लेनको", es: "Glencoe", ar: "غلينكو" },
        desc: {
          zh: "冰川凿出的宽谷，两侧山体朝路面压过来。徒步路线就从路边开始。",
          hi: "हिमनद की तराशी चौड़ी घाटी जहाँ पहाड़ दोनों ओर से सिमट आते हैं। पैदल रास्ते सड़क के किनारे से ही शुरू होते हैं।",
          es: "Un valle glaciar ancho donde las montañas se cierran por ambos lados. Las rutas a pie empiezan al borde de la carretera.",
          ar: "وادٍ جليدي عريض تنغلق عليه الجبال من الجانبين. وتبدأ مسارات المشي من حافّة الطريق.",
        },
      },
      {
        name: { zh: "西部高地路", hi: "वेस्ट हाइलैंड वे", es: "La West Highland Way", ar: "درب المرتفعات الغربية" },
        desc: {
          zh: "一条约一周的标记路线。不必走完，也可以只走一天或两天的某一段。",
          hi: "लगभग एक हफ़्ते का चिह्नित मार्ग। पूरा किए बिना एक या दो दिन के चरण भी चले जा सकते हैं।",
          es: "Una ruta señalizada de aproximadamente una semana. Se pueden hacer etapas de uno o dos días sin recorrerla entera.",
          ar: "مسار معلَّم يستغرق نحو أسبوع. ويمكن قطع مرحلة من يوم أو يومين دون إتمامه كلّه.",
        },
      },
      {
        name: { zh: "奥克尼的新石器遗址", hi: "ऑर्कनी के नवपाषाण स्थल", es: "Los yacimientos neolíticos de Orkney", ar: "مواقع العصر الحجري في أوركني" },
        desc: {
          zh: "比金字塔还古老的石砌聚落与石圈。岛上多风无树，距离都不远。",
          hi: "पिरामिडों से भी पुरानी पत्थर की बस्तियाँ और वृत्त। द्वीप हवादार और वृक्षहीन हैं, और दूरियाँ कम।",
          es: "Asentamientos y círculos de piedra más antiguos que las pirámides. Las islas son ventosas y sin árboles, y las distancias cortas.",
          ar: "مستوطنات ودوائر حجرية أقدم من الأهرامات. والجزر عاصفة بلا أشجار، والمسافات قصيرة.",
        },
      },
      {
        name: { zh: "洛蒙德湖", hi: "लॉक लोमंड", es: "Loch Lomond", ar: "بحيرة لوموند" },
        desc: {
          zh: "离格拉斯哥最近的大湖，有环湖路和岛屿。坐火车到了再步行很方便。",
          hi: "ग्लासगो के सबसे नज़दीक की बड़ी झील, किनारे की सड़क और टापुओं के साथ। ट्रेन से पहुँचकर पैदल आगे बढ़ना आसान है।",
          es: "El lago grande más cercano a Glasgow, con carretera de orilla e islas. Fácil de alcanzar en tren y seguir a pie.",
          ar: "أكبر بحيرة قريبة من غلاسكو، بطريق على الضفّة وجزر. يسهل الوصول إليها بالقطار ومتابعة الطريق سيرًا.",
        },
      },
      {
        name: { zh: "哈里斯与刘易斯", hi: "हैरिस और लुइस", es: "Harris y Lewis", ar: "هاريس ولويس" },
        desc: {
          zh: "织工至今仍在自家织机前干活的岛屿，正是本应用那条粗花呢标志的来源。沙滩的颜色浅得出人意料。",
          hi: "वे द्वीप जहाँ बुनकर आज भी अपने घरों में करघे पर काम करते हैं, और जहाँ से इस ऐप की ट्वीड पहचान आई। यहाँ के समुद्र-तट अप्रत्याशित रूप से हल्के रंग के हैं।",
          es: "Islas donde los tejedores aún trabajan al telar en sus propias casas, origen de la seña de tweed de esta app. Las playas son de un color inesperadamente pálido.",
          ar: "جزر ما زال النسّاجون يعملون فيها على أنوال في بيوتهم، ومنها جاءت بصمة التويد في هذا التطبيق. وشواطئها فاتحة اللون على غير المتوقَّع.",
        },
      },
    ],
  },
  ireland: {
    whenNote: {
      zh: "五月和六月是全年最干、白昼最长的一段；六月里晚上十点天还亮着。九月是第二个窗口。冬天的雨不停，却不算严酷，气温很少降到零下。西海岸的天气一天要变好几回。",
      hi: "मई और जून सबसे सूखे और सबसे लंबे दिनों वाले हैं; जून में रात दस बजे भी उजाला रहता है। सितंबर दूसरा अच्छा समय है। सर्दियों की बारिश लगातार होती है पर कठोर नहीं, और तापमान शायद ही शून्य से नीचे जाता है। पश्चिमी तट पर मौसम दिन में कई बार पलटता है।",
      es: "Mayo y junio son el tramo más seco y con los días más largos; en junio aún hay luz a las diez de la noche. Septiembre es la segunda ventana. La lluvia de invierno es constante pero no dura, y la temperatura rara vez baja de cero. En la costa oeste el tiempo cambia varias veces al día.",
      ar: "مايو ويونيو أجفّ الفترات وأطولها نهارًا؛ وفي يونيو يبقى الضوء حتى العاشرة مساءً. وسبتمبر النافذة الثانية. ومطر الشتاء مستمرّ لكنه غير قاسٍ، ونادرًا ما تهبط الحرارة تحت الصفر. وعلى الساحل الغربي يتبدّل الطقس مرات في اليوم.",
    },
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "一天里天气能变四次；防水外套比雨伞管用，因为风会把伞吹翻。进教堂要遮肩。去酒馆不需要特别穿着，多数地方没有着装要求。",
          hi: "मौसम एक ही दिन में चार बार बदलता है; छाते से बेहतर एक वॉटरप्रूफ़ बाहरी परत है, क्योंकि हवा छाता उलट देती है। गिरजाघर में कंधे ढके जाते हैं। पब के लिए कोई ख़ास पहनावा नहीं चाहिए, अधिकतर जगह ड्रेस कोड नहीं है।",
          es: "El tiempo cambia cuatro veces en un día; una capa exterior impermeable gana al paraguas, porque el viento lo da la vuelta. En una iglesia se cubren los hombros. Para un pub no hace falta nada especial y casi ninguno tiene código de vestimenta.",
          ar: "يتقلّب الطقس أربع مرات في اليوم؛ وطبقة خارجية مقاومة للماء أجدى من المظلّة، لأن الريح تقلبها. وتُغطّى الأكتاف في الكنيسة. ولا يلزم لباس خاص للحانة، ومعظمها بلا شروط على الباب.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "握手短促，亲吻留给熟朋友。“How are you” 是问候不是提问，不必长篇作答。与陌生人搭话很平常，排队或坐车时被搭话并不算打扰。",
          hi: "हाथ मिलाना छोटा होता है और चुंबन क़रीबी दोस्तों के लिए है। “How are you” सवाल नहीं, अभिवादन है, लंबे जवाब की अपेक्षा नहीं। अजनबी से बात छेड़ना आम है; क़तार में या बस में कोई बोले तो वह दख़ल नहीं माना जाता।",
          es: "El apretón es breve y los besos son para los amigos cercanos. “How are you” es un saludo, no una pregunta, y no se espera una respuesta larga. Entablar conversación con un desconocido es normal, y que te hablen en una cola o en el autobús no es una intromisión.",
          ar: "المصافحة قصيرة والقبلات للأصدقاء المقرّبين. و“How are you” تحية لا سؤال، ولا يُنتظر جواب مطوّل. وبدء حديث مع غريب أمر عادي، وأن يكلّمك أحد في طابور أو في حافلة ليس تطفّلًا.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "餐厅一成；吧台的酒不给。账单上有服务费就不再加。",
          hi: "रेस्तराँ में दस प्रतिशत; बार पर पेय के लिए कुछ नहीं। बिल में सेवा शुल्क हो तो ऊपर से कुछ नहीं।",
          es: "Un diez por ciento en un restaurante; nada por una copa en la barra. Si el servicio está en la cuenta, no se añade más.",
          ar: "عشرة بالمئة في المطعم؛ ولا شيء لمشروب عند البار. وإن كانت الخدمة في الفاتورة فلا يُضاف شيء.",
        },
      },
      {
        name: {
          zh: "轮流请客",
          hi: "बारी-बारी ख़रीदना",
          es: "Pagar rondas",
          ar: "شراء الجولات",
        },
        desc: {
          zh: "一群人里，酒是轮流为全桌买的；只给自己买然后坐下会显得奇怪。就算不喝，接下自己那一轮也算数。",
          hi: "समूह में पेय बारी-बारी पूरी मेज़ के लिए ख़रीदे जाते हैं; सिर्फ़ अपने लिए लेकर बैठ जाना अटपटा लगता है। न पिएँ तब भी अपनी बारी लेना गिना जाता है।",
          es: "En un grupo, las copas se compran por turno para toda la mesa; pedir la tuya y sentarte queda raro. Aunque no bebas, tu ronda cuenta.",
          ar: "في المجموعة تُشترى المشروبات بالتناوب للمائدة كلها؛ وأن تأخذ لنفسك وتجلس يبدو غريبًا. وحتى إن لم تشرب فأخذ دورك يُحتسب.",
        },
      },
      {
        name: {
          zh: "哪个国家",
          hi: "कौन-सा देश",
          es: "Qué país",
          ar: "أيّ بلد",
        },
        desc: {
          zh: "共和国和北爱尔兰是两回事，把一个当另一个会碰到一个需要小心的话题。拿不准就说这座岛。",
          hi: "गणराज्य और उत्तरी आयरलैंड अलग हैं, और एक को दूसरा मान लेना एक संवेदनशील विषय छू जाता है। संदेह हो तो द्वीप कहना सुरक्षित है।",
          es: "La República e Irlanda del Norte son distintas, y usar una por otra toca un asunto delicado. En la duda, decir la isla es lo seguro.",
          ar: "الجمهورية وأيرلندا الشمالية مختلفتان، واستعمال إحداهما مكان الأخرى يمسّ موضوعًا حسّاسًا. وعند الشكّ قُل الجزيرة.",
        },
      },
    ],
    food: [
      {
        name: { zh: "爱尔兰炖肉", hi: "आयरिश स्ट्यू", es: "Estofado irlandés", ar: "يخنة أيرلندية" },
        desc: {
          zh: "羊肉、土豆、洋葱与胡萝卜长时间同煮。调味很少，时间很多。",
          hi: "भेड़ का मांस, आलू, प्याज़ और गाजर देर तक पकाए जाते हैं। मसाला कम, समय ज़्यादा।",
          es: "Cordero, patata, cebolla y zanahoria cocidos largo rato. Poco condimento y mucho tiempo.",
          ar: "ضأن وبطاطس وبصل وجزر تُطهى طويلًا. توابل قليلة ووقت كثير.",
        },
      },
      {
        name: { zh: "苏打面包", hi: "सोडा ब्रेड", es: "Pan de soda", ar: "خبز الصودا" },
        desc: {
          zh: "不用酵母，用小苏打和酸奶发起来的面包。不必揉，而且做出来就要当天吃。",
          hi: "ख़मीर नहीं, बेकिंग सोडा और खट्टे दूध से उठने वाली रोटी। गूँधने की ज़रूरत नहीं और उसी दिन खाने के लिए बनती है।",
          es: "Pan levantado con bicarbonato y leche agria en lugar de levadura. No se amasa y está hecho para comerse el mismo día.",
          ar: "خبز يختمر ببيكربونات الصودا والحليب الحامض بدل الخميرة. لا يحتاج عجنًا ويُصنع ليُؤكل في يومه.",
        },
      },
      {
        name: { zh: "海鲜奶油浓汤", hi: "सीफ़ूड चाउडर", es: "Chowder de marisco", ar: "شوربة المأكولات البحرية" },
        desc: {
          zh: "以牛奶为底的浓汤，里面有贻贝、鱼和土豆。西海岸每个港口都有自己的配比。",
          hi: "दूध पर आधारित गाढ़ा सूप, जिसमें सीपियाँ, मछली और आलू होते हैं। पश्चिमी तट के हर बंदरगाह का अपना अनुपात है।",
          es: "Una sopa espesa a base de leche con mejillones, pescado y patata. Cada puerto de la costa oeste tiene sus proporciones.",
          ar: "شوربة ثخينة قوامها الحليب مع بلح البحر والسمك والبطاطس. ولكل ميناء على الساحل الغربي نسبه الخاصة.",
        },
      },
      {
        name: { zh: "土豆煎饼", hi: "बॉक्सटी", es: "Boxty", ar: "البوكستي" },
        desc: {
          zh: "用擦丝土豆和煮土豆一起做的平底锅饼。北部的早餐项目。",
          hi: "कद्दूकस किए और उबले, दोनों तरह के आलू से बनी तवे की रोटी। उत्तर में नाश्ते का हिस्सा।",
          es: "Un pan de sartén hecho con patata rallada y cocida a la vez. Un clásico del desayuno en el norte.",
          ar: "خبز مقلاة يُصنع من البطاطس المبشورة والمسلوقة معًا. من أصناف الفطور في الشمال.",
        },
      },
      {
        name: { zh: "生蚝", hi: "सीप", es: "Ostras", ar: "المحار" },
        desc: {
          zh: "来自西海岸的冷水，九月开季。配黑面包和柠檬吃。",
          hi: "पश्चिमी तट के ठंडे पानी से, और मौसम सितंबर में खुलता है। भूरी रोटी और नींबू के साथ।",
          es: "Del agua fría de la costa oeste, con la temporada abriéndose en septiembre. Se comen con pan moreno y limón.",
          ar: "من مياه الساحل الغربي الباردة، ويُفتَح موسمها في سبتمبر. تُؤكل مع الخبز الأسمر والليمون.",
        },
      },
      {
        name: { zh: "全套爱尔兰早餐", hi: "फ़ुल आयरिश", es: "El desayuno irlandés completo", ar: "الفطور الأيرلندي الكامل" },
        desc: {
          zh: "鸡蛋、香肠、培根和两种布丁同在一盘。能撑到下午。",
          hi: "अंडा, सॉसेज, बेकन और दो तरह के पुडिंग एक ही प्लेट में। दोपहर तक चल जाता है।",
          es: "Huevo, salchicha, bacon y dos clases de morcilla en un plato. Aguanta hasta la tarde.",
          ar: "بيض وسجق ولحم مقدَّد ونوعان من البودينغ في طبق واحد. يكفي حتى بعد الظهر.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "都柏林的图书馆与运河", hi: "डबलिन में पुस्तकालय और नहर", es: "La biblioteca y el canal en Dublín", ar: "المكتبة والقناة في دبلن" },
        desc: {
          zh: "大学的长厅与手稿藏品，之后沿运河散步。城市小到可以走着穿过。",
          hi: "विश्वविद्यालय का लंबा कक्ष और उसका पांडुलिपि संग्रह, फिर नहर के किनारे टहलना। शहर इतना छोटा है कि पैदल पार हो जाता है।",
          es: "La sala larga de la universidad y su colección de manuscritos, y luego un paseo junto al canal. La ciudad es bastante pequeña para cruzarla a pie.",
          ar: "القاعة الطويلة في الجامعة ومجموعة مخطوطاتها، ثم تمشية على القناة. والمدينة صغيرة بما يكفي لعبورها سيرًا.",
        },
      },
      {
        name: { zh: "狂野大西洋之路", hi: "वाइल्ड अटलांटिक वे", es: "La Wild Atlantic Way", ar: "درب الأطلسي البرّي" },
        desc: {
          zh: "沿整条西海岸的标记路线，约两千五百公里。挑一段来走更合理。",
          hi: "पूरे पश्चिमी तट के साथ चलता चिह्नित मार्ग, लगभग ढाई हज़ार किलोमीटर। एक हिस्सा चुन लेना ज़्यादा समझदारी है।",
          es: "Una ruta señalizada a lo largo de toda la costa oeste, unos dos mil quinientos kilómetros. Elegir un tramo tiene más sentido.",
          ar: "مسار معلَّم على طول الساحل الغربي كلّه، نحو ألفين وخمسمئة كيلومتر. واختيار مقطع واحد أجدى.",
        },
      },
      {
        name: { zh: "莫赫悬崖", hi: "क्लिफ़्स ऑफ़ मोहर", es: "Los acantilados de Moher", ar: "جروف موهر" },
        desc: {
          zh: "直落海面两百米的海岸。风很强，不要越过标示线。",
          hi: "समुद्र तक सीधे दो सौ मीटर गिरता तट। हवा तेज़ है और चिह्नित रेखा के भीतर ही रहना होता है।",
          es: "Una costa que cae doscientos metros en vertical hasta el océano. El viento es fuerte y no se pasa de la línea marcada.",
          ar: "ساحل يهبط مئتي متر عموديًا إلى المحيط. الريح قوية، ويُلتزَم داخل الخطّ المعلَّم.",
        },
      },
      {
        name: { zh: "康尼马拉", hi: "कोनेमारा", es: "Connemara", ar: "كونيمارا" },
        desc: {
          zh: "泥炭地、湖泊与石墙分割的土地。这里日常生活中仍在讲爱尔兰语。",
          hi: "दलदली ज़मीन, झीलें और पत्थर की दीवारों से बँटी भूमि। यहाँ आज भी रोज़मर्रा में आयरिश बोली जाती है।",
          es: "Turbera, lagos y tierra dividida por muros de piedra. Aquí todavía se habla irlandés en la vida diaria.",
          ar: "أراضٍ خثّية وبحيرات وأرض تقسمها الجدران الحجرية. وما زالت الأيرلندية تُتكلَّم هنا في الحياة اليومية.",
        },
      },
      {
        name: { zh: "阿伦群岛", hi: "आरन द्वीप", es: "Las islas Aran", ar: "جزر آران" },
        desc: {
          zh: "坐渡轮抵达的三座岛，骑自行车转。本应用那件阿伦毛衣标志就来自这里。",
          hi: "फ़ेरी से पहुँचे जाने वाले तीन द्वीप, साइकिल से घूमे जाते हैं। इस ऐप की आरन स्वेटर पहचान यहीं से आई।",
          es: "Tres islas a las que se llega en ferri y que se recorren en bicicleta. De aquí viene la seña del jersey de Aran de esta app.",
          ar: "ثلاث جزر يُوصل إليها بالعبّارة وتُجال بالدرّاجة. ومنها جاءت بصمة كنزة آران في هذا التطبيق.",
        },
      },
      {
        name: { zh: "凯里之环", hi: "रिंग ऑफ़ केरी", es: "El Anillo de Kerry", ar: "حلقة كيري" },
        desc: {
          zh: "环绕半岛的环形路，山口与海岸轮番出现。大巴走顺时针，所以反方向开更轻松。",
          hi: "प्रायद्वीप के चारों ओर घूमती सड़क, जहाँ पहाड़ी दर्रा और तट बारी-बारी आते हैं। बसें घड़ी की दिशा में चलती हैं, इसलिए उल्टी दिशा में चलाना आसान है।",
          es: "Una carretera circular alrededor de la península, con puerto de montaña y costa por turnos. Los autocares van en sentido horario, así que conducir al revés es más cómodo.",
          ar: "طريق دائري حول شبه الجزيرة، يتناوب فيه ممرّ الجبل والساحل. تسير الحافلات باتجاه عقارب الساعة، فالقيادة عكسها أيسر.",
        },
      },
      {
        name: { zh: "多尼戈尔", hi: "डनिगॉल", es: "Donegal", ar: "دونيغال" },
        desc: {
          zh: "西北部的悬崖、沙丘与织造作坊。本应用那条多尼戈尔粗花呢标志的所在地。",
          hi: "उत्तर-पश्चिम की चट्टानें, रेत के टीले और बुनाई की कार्यशालाएँ। इस ऐप की डनिगॉल ट्वीड पहचान की जगह।",
          es: "Acantilados, dunas y talleres de tejido en el noroeste. El lugar detrás de la seña de tweed de Donegal de esta app.",
          ar: "جروف وكثبان وورش نسيج في الشمال الغربي. المكان الذي تقف خلفه بصمة تويد دونيغال في هذا التطبيق.",
        },
      },
    ],
  },
  norway: {
    whenNote: {
      zh: "峡湾看六月到八月：六月开始有午夜太阳，道路打开，又还没到七月那么挤。北极光从九月底持续到三月，要在北部、要遇上晴夜。四五月和十、十一月是过渡季，多数山路关闭。",
      hi: "फ़्योर्ड के लिए जून से अगस्त: जून में आधी रात का सूरज शुरू होता है, रास्ते खुलते हैं, और भीड़ जुलाई जितनी नहीं होती। उत्तरी ज्योति सितंबर के अंत से मार्च तक रहती है, उत्तर में और साफ़ रातों में। अप्रैल-मई और अक्टूबर-नवंबर संक्रमण का मौसम है, जब अधिकतर पहाड़ी सड़कें बंद रहती हैं।",
      es: "De junio a agosto para los fiordos: en junio empieza el sol de medianoche, se abren las carreteras y aún no hay el gentío de julio. La aurora va de finales de septiembre a marzo, en el norte y en noches despejadas. Abril-mayo y octubre-noviembre son temporada de paso, con la mayoría de las carreteras de montaña cerradas.",
      ar: "من يونيو إلى أغسطس للمضايق: في يونيو تبدأ شمس منتصف الليل وتُفتح الطرق ولم يأتِ زحام يوليو بعد. أما الشفق القطبي فمن أواخر سبتمبر إلى مارس، في الشمال وفي الليالي الصافية. وأبريل-مايو وأكتوبر-نوفمبر موسم انتقالي تُغلق فيه معظم طرق الجبال.",
    },
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "没有坏天气，只有穿错衣服：羊毛内层、保暖中层、防水外壳。棉质一湿就让人发冷。穿着朴素，张扬反而显眼。进屋要在门口脱鞋。",
          hi: "ख़राब मौसम जैसी कोई चीज़ नहीं, ग़लत कपड़े होते हैं: ऊन की भीतरी परत, गर्मी रोकने वाली बीच की परत और वॉटरप्रूफ़ बाहरी खोल। सूती भीगते ही ठंडा कर देता है। पहनावा सादा है; भड़कीला ध्यान खींचता है। घर में घुसते समय जूते दरवाज़े पर उतरते हैं।",
          es: "No hay mal tiempo, solo ropa equivocada: una base de lana, una capa aislante y una cáscara impermeable. El algodón enfría en cuanto se moja. El vestir es discreto y lo llamativo se nota. Los zapatos se quitan en la puerta de una casa.",
          ar: "لا يوجد طقس سيّئ، بل ثياب خاطئة: طبقة صوف داخلية، وطبقة عازلة، وقشرة خارجية مقاومة للماء. والقطن يُبرّدك ما إن يبتلّ. واللباس متحفّظ، واللافت منه يُلاحَظ. وتُخلع الأحذية عند باب البيت.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "握手加点头就够了；拥抱和亲吻属于亲近的人。公共交通上只要还有空位，没人会坐到你旁边，也不会攀谈，这是距离而非失礼。但在山间小路上遇见要打招呼，那里规矩正好相反。",
          hi: "हाथ मिलाना और सिर हिलाना काफ़ी है; गले लगना और चुंबन क़रीबी दायरे के लिए हैं। सार्वजनिक वाहन में जब तक सीटें ख़ाली हैं कोई आपके पास नहीं बैठता और न बात छेड़ता है — यह दूरी है, रूखापन नहीं। पर पहाड़ी पगडंडी पर मिलने वाले हर किसी को अभिवादन किया जाता है; वहाँ नियम उलट जाता है।",
          es: "Basta un apretón y un gesto con la cabeza; los abrazos y besos son del círculo cercano. En el transporte público nadie se sienta a tu lado mientras haya asientos libres ni entabla conversación, y eso es distancia, no descortesía. En un sendero de montaña se saluda a quien te cruzas: allí la regla se invierte.",
          ar: "تكفي مصافحة وإيماءة بالرأس؛ أما العناق والقبلات فللدائرة القريبة. وفي النقل العام لا يجلس أحد بجوارك ما دامت هناك مقاعد شاغرة ولا يبدأ حديثًا، وهذه مسافة لا جفاء. أما على درب الجبل فتُلقى التحية على كل من تعبر بجانبه؛ هناك تنقلب القاعدة.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "不作预期，因为工资就是照这个定的。满意的话把账单凑整就够。",
          hi: "अपेक्षित नहीं, क्योंकि वेतन उसी हिसाब से तय हैं। संतुष्ट हों तो बिल पूरा कर देना काफ़ी है।",
          es: "No se espera, porque los sueldos están fijados en consecuencia. Si quedaste contento, redondear la cuenta basta.",
          ar: "غير متوقَّع، لأن الأجور محدَّدة على هذا الأساس. وإن أعجبك المكان فتقريب الفاتورة يكفي.",
        },
      },
      {
        name: {
          zh: "室内脱鞋",
          hi: "घर में जूते",
          es: "Zapatos dentro de casa",
          ar: "الحذاء داخل البيت",
        },
        desc: {
          zh: "进门就脱鞋，冬天一概如此。正式的邀请也照此办理。",
          hi: "दरवाज़े पर जूते उतर जाते हैं, और सर्दियों में बिना किसी अपवाद के। औपचारिक निमंत्रणों पर भी यही नियम चलता है।",
          es: "Los zapatos se quitan en la puerta, en invierno sin excepción. La regla vale también en invitaciones formales.",
          ar: "تُخلع الأحذية عند الباب، وفي الشتاء بلا استثناء. والقاعدة سارية في الدعوات الرسمية أيضًا.",
        },
      },
      {
        name: {
          zh: "漫游权",
          hi: "घूमने का अधिकार",
          es: "El derecho a transitar",
          ar: "حقّ التجوال",
        },
        desc: {
          zh: "法律允许在开阔土地上行走与扎营；代价是带进去什么就带出来什么。留下垃圾是最严重的违背。",
          hi: "क़ानून खुली ज़मीन पर चलने और डेरा डालने की इजाज़त देता है; बदले में जो भीतर ले गए वही बाहर लाना होता है। कचरा छोड़ना सबसे बड़ा उल्लंघन है।",
          es: "La ley permite caminar y acampar en terreno abierto; a cambio, lo que entra contigo sale contigo. Dejar basura es la peor infracción.",
          ar: "يسمح القانون بالمشي والتخييم في الأرض المفتوحة؛ وفي المقابل تُخرج ما أدخلته. وترك النفايات أسوأ خرق له.",
        },
      },
    ],
    food: [
      {
        name: { zh: "腌三文鱼", hi: "ग्रावलाक्स", es: "Gravlaks", ar: "غرافلاكس" },
        desc: {
          zh: "用盐、糖与莳萝腌渍的三文鱼，从不加热。切薄片配芥末酱吃。",
          hi: "नमक, चीनी और सोआ में सहेजा गया सैल्मन, कभी पकाया नहीं जाता। पतले टुकड़ों में सरसों की चटनी के साथ।",
          es: "Salmón curado con sal, azúcar y eneldo, nunca cocinado. Se come en lonchas finas con salsa de mostaza.",
          ar: "سلمون يُعالَج بالملح والسكر والشبت، ولا يُطهى أبدًا. يُؤكل شرائح رقيقة مع صلصة الخردل.",
        },
      },
      {
        name: { zh: "棕色奶酪", hi: "ब्रूनुस्त", es: "Brunost", ar: "البرونوست" },
        desc: {
          zh: "把乳清熬到焦糖化做成的棕色奶酪。咸甜并存，要用刨刀削成薄片。",
          hi: "मट्ठे को कैरेमल होने तक उबालकर बनाया गया भूरा पनीर। नमकीन और मीठा एक साथ, और इसे छीलनी से पतला काटा जाता है।",
          es: "Un queso marrón hecho hirviendo el suero hasta que caramelice. Salado y dulce a la vez, se saca en láminas finas con una pala.",
          ar: "جبن بنّي يُصنع بغلي مصل اللبن حتى يتكرمل. مالح وحلو معًا، ويُقشَّر رقيقًا بمبشرة خاصة.",
        },
      },
      {
        name: { zh: "羊肉炖白菜", hi: "फ़ोरिकول", es: "Fårikål", ar: "فوريكول" },
        desc: {
          zh: "羊肉与卷心菜一层层码上整粒黑胡椒，长时间炖煮。被当作秋天的官方菜。",
          hi: "भेड़ का मांस और पत्तागोभी साबुत काली मिर्च के साथ परतों में रखकर देर तक पकाए जाते हैं। इसे पतझड़ का आधिकारिक व्यंजन माना जाता है।",
          es: "Cordero y col en capas con granos de pimienta enteros, cocidos largo rato. Se considera el plato oficial del otoño.",
          ar: "ضأن وملفوف يُرصّان بطبقات مع حبّات فلفل كاملة ويُطهيان طويلًا. ويُعدّ طبق الخريف الرسمي.",
        },
      },
      {
        name: { zh: "肉饼", hi: "शॉट्काके", es: "Kjøttkaker", ar: "كيوتكاكر" },
        desc: {
          zh: "厚肉饼配褐酱与豌豆。家常菜的代名词，食堂里也一样。",
          hi: "मोटी मांस की टिक्कियाँ, भूरी ग्रेवी और मटर। घर के खाने का पर्याय, और कैंटीनों में भी वही।",
          es: "Albóndigas planas y gruesas con salsa oscura y guisantes. Sinónimo de comida de casa, y lo mismo en los comedores.",
          ar: "أقراص لحم سميكة مع صلصة بنّية وبازلاء. مرادف لطعام البيت، والأمر نفسه في المطاعم الشعبية.",
        },
      },
      {
        name: { zh: "心形华夫饼", hi: "दिल के आकार का वैफ़ल", es: "Gofre en forma de corazón", ar: "وافل على شكل قلوب" },
        desc: {
          zh: "薄而软、几颗心连在一起，配酸奶油和果酱。咖啡时间少不了它。",
          hi: "पतला, नरम और जुड़े हुए दिलों के आकार में, खट्टी मलाई और जैम के साथ। कॉफ़ी-ब्रेक से अलग नहीं किया जा सकता।",
          es: "Fino, blando y en corazones unidos, con nata agria y mermelada. Inseparable de la pausa del café.",
          ar: "رقيق وطريّ على شكل قلوب متّصلة، مع قشدة حامضة ومربّى. لا ينفصل عن استراحة القهوة.",
        },
      },
      {
        name: { zh: "小虾", hi: "झींगा", es: "Gambas", ar: "الروبيان" },
        desc: {
          zh: "在船上煮好、按桶在码头卖的小虾。在露天剥壳，配面包、蛋黄酱和柠檬。",
          hi: "नाव पर उबाले गए और घाट पर बाल्टी से बिकने वाले छोटे झींगे। खुले में छीलकर रोटी, मेयोनीज़ और नींबू के साथ खाए जाते हैं।",
          es: "Gambas pequeñas cocidas en el barco y vendidas por cubos en el muelle. Se pelan al aire libre y se comen con pan, mayonesa y limón.",
          ar: "روبيان صغير يُسلق على القارب ويُباع بالدلو على الرصيف. يُقشَّر في الهواء الطلق ويُؤكل مع الخبز والمايونيز والليمون.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "盖朗厄尔与纳柔依峡湾", hi: "गाइरांगर और नैरोय फ़्योर्ड", es: "Los fiordos de Geiranger y Nærøy", ar: "مضيقا غايرانغر ونايروي" },
        desc: {
          zh: "两条又窄又陡又深的峡湾，瀑布顺着崖壁落下。坐渡轮看比开车看好。",
          hi: "दो सँकरे, खड़े और गहरे फ़्योर्ड जिनकी दीवारों से झरने गिरते हैं। गाड़ी से बेहतर इन्हें फ़ेरी से देखना है।",
          es: "Dos fiordos estrechos, verticales y profundos, con cascadas bajando por las paredes. Se ven mejor desde el ferri que desde el coche.",
          ar: "مضيقان ضيّقان شديدا الانحدار وعميقان، تنزل الشلالات على جدرانهما. ورؤيتهما من العبّارة أفضل من السيارة.",
        },
      },
      {
        name: { zh: "卑尔根的布吕根", hi: "बर्गन में ब्रीगन", es: "Bryggen en Bergen", ar: "بريغن في بيرغن" },
        desc: {
          zh: "码头上一排木制商行，后面是狭窄的通道。这座城市一年里有三分之二在下雨。",
          hi: "घाट पर लकड़ी के व्यापारिक घरों की क़तार और उनके पीछे तंग गलियाँ। यह शहर साल के दो-तिहाई हिस्से में भीगा रहता है।",
          es: "Una hilera de casas comerciales de madera en el muelle con pasajes estrechos detrás. La ciudad está mojada dos tercios del año.",
          ar: "صفّ من بيوت التجارة الخشبية على الرصيف وخلفها ممرّات ضيّقة. والمدينة ممطرة ثلثي السنة.",
        },
      },
      {
        name: { zh: "罗弗敦群岛", hi: "लोफ़ोतेन द्वीप", es: "Las islas Lofoten", ar: "جزر لوفوتن" },
        desc: {
          zh: "直接从海里升起的花岗岩墙、渔人小屋与晾鱼架。夏天没有夜晚。",
          hi: "समुद्र से सीधे उठती ग्रेनाइट दीवारें, मछुआरों की कुटिया और सुखाने के ढाँचे। गर्मियों में रात आती ही नहीं।",
          es: "Paredes de granito que salen directas del mar, cabañas de pescadores y secaderos. En verano la noche no llega.",
          ar: "جدران غرانيتية تنهض من البحر مباشرة، وأكواخ صيّادين ومصاطب تجفيف. وفي الصيف لا يأتي الليل.",
        },
      },
      {
        name: { zh: "徒步到布道台", hi: "प्रायकेस्तोलन तक पैदल", es: "La subida a Preikestolen", ar: "المشي إلى بريكستولن" },
        desc: {
          zh: "一块高出峡湾六百米的平坦岩台。往返四小时，没有护栏。",
          hi: "फ़्योर्ड से छह सौ मीटर ऊपर एक सपाट चट्टानी मंच। आने-जाने में चार घंटे, और कोई रेलिंग नहीं।",
          es: "Una plataforma de roca plana a seiscientos metros sobre el fiordo. Cuatro horas ida y vuelta, sin barandilla.",
          ar: "منصّة صخرية مسطّحة على ارتفاع ستمئة متر فوق المضيق. أربع ساعات ذهابًا وإيابًا، بلا حاجز.",
        },
      },
      {
        name: { zh: "特罗姆瑟的极光", hi: "त्रोम्सो में उत्तरी ज्योति", es: "Auroras en Tromsø", ar: "الشفق القطبي في ترومسو" },
        desc: {
          zh: "在北极圈以北，这意味着离开城市、走进黑暗。云层比极光本身更能决定结果。",
          hi: "आर्कटिक वृत्त के ऊपर, यानी शहर छोड़कर अँधेरे में जाना। नतीजा ऑरोरा से ज़्यादा बादल तय करते हैं।",
          es: "Por encima del Círculo Polar, lo que significa salir de la ciudad hacia la oscuridad. La nubosidad decide más que la propia aurora.",
          ar: "فوق الدائرة القطبية، أي مغادرة المدينة نحو العتمة. والغيوم تقرّر أكثر ممّا يقرّر الشفق نفسه.",
        },
      },
      {
        name: { zh: "奥斯陆的雕塑公园与岛屿", hi: "ओस्लो में मूर्ति उद्यान और टापू", es: "El parque de esculturas y las islas de Oslo", ar: "حديقة المنحوتات والجزر في أوسلو" },
        desc: {
          zh: "一座免费的露天公园，以及开往峡湾岛屿的市内渡轮。两样能安排在同一天。",
          hi: "एक मुफ़्त खुला पार्क और फ़्योर्ड के टापुओं तक जाती शहरी फ़ेरी। दोनों एक ही दिन में समा जाते हैं।",
          es: "Un parque al aire libre y gratuito y el ferri urbano a las islas del fiordo. Las dos cosas caben en un día.",
          ar: "حديقة مفتوحة مجانية وعبّارة المدينة إلى جزر المضيق. ويتّسع لهما يوم واحد.",
        },
      },
      {
        name: { zh: "大西洋之路", hi: "अटलांटिक रोड", es: "La Carretera del Atlántico", ar: "طريق الأطلسي" },
        desc: {
          zh: "由一座座桥连起小岛的海岸公路。风暴天里浪会直接扑上路面。",
          hi: "पुलों से टापुओं को जोड़ती तटीय सड़क। तूफ़ानी दिनों में लहरें इसके ऊपर से गुज़र जाती हैं।",
          es: "Una carretera costera de puentes que enlazan islotes. En días de tormenta las olas pasan por encima.",
          ar: "طريق ساحلي من جسور تربط جزرًا صغيرة. وفي الأيام العاصفة تعبره الأمواج.",
        },
      },
    ],
  },
  morocco: {
    whenNote: {
      zh: "三月到五月、十月到十一月最稳。七八月马拉喀什和沙漠能到四十五度，同样的日子里大西洋沿岸却凉而多风。冬天阿特拉斯山覆雪，沙漠夜里降到零度。斋月期间营业时间与用餐节奏都会变。",
      hi: "मार्च-मई और अक्टूबर-नवंबर सबसे संतुलित हैं। जुलाई-अगस्त में मराकेश और रेगिस्तान 45 डिग्री तक पहुँच सकते हैं, जबकि उन्हीं दिनों अटलांटिक तट ठंडा और हवादार रहता है। सर्दियों में एटलस बर्फ़ के नीचे होता है और रेगिस्तान की रातें शून्य तक गिरती हैं। रमज़ान में खुलने के समय और खाने की लय बदल जाती है।",
      es: "Marzo-mayo y octubre-noviembre son lo más estable. En julio y agosto Marrakech y el desierto pueden alcanzar 45°C, mientras la costa atlántica se mantiene fresca y ventosa esos mismos días. En invierno el Atlas está nevado y las noches del desierto bajan a cero. Durante el Ramadán cambian los horarios y el ritmo de las comidas.",
      ar: "مارس-مايو وأكتوبر-نوفمبر أكثر الفترات اتزانًا. وفي يوليو وأغسطس قد تبلغ مراكش والصحراء 45 درجة، بينما يبقى الساحل الأطلسي باردًا عاصفًا في الأيام نفسها. وفي الشتاء يكسو الثلج الأطلس وتهبط ليالي الصحراء إلى الصفر. وفي رمضان تتغيّر ساعات العمل وإيقاع الطعام.",
    },
    etiquette: [
      {
        name: {
          zh: "穿什么",
          hi: "क्या पहनें",
          es: "Qué ponerse",
          ar: "ماذا ترتدي",
        },
        desc: {
          zh: "遮住肩膀和膝盖会让每个地方都自在些，小城镇尤其如此。沿海度假地的要求要松一些。",
          hi: "कंधे और घुटने ढके रखना हर जगह सहूलियत देता है, ख़ासकर छोटे शहरों में। तटीय रिसॉर्ट में अपेक्षा ढीली रहती है।",
          es: "Llevar hombros y rodillas cubiertos hace todo más fácil, sobre todo en los pueblos. En los complejos de la costa la exigencia es menor.",
          ar: "تغطية الكتفين والركبتين تجعل كل مكان أيسر، خصوصًا في البلدات الصغيرة. وفي منتجعات الساحل تكون التوقّعات أخفّ.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "用右手轻握致意，之后常把手放到胸前。异性之间握手并非到处通行：等对方先伸手最稳妥。不先寒暄就直奔主题是不行的。",
          hi: "अभिवादन दाएँ हाथ से और हल्की पकड़ से किया जाता है; उसके बाद हाथ को दिल पर रखना आम है। विपरीत लिंग से हाथ मिलाना हर जगह रिवाज़ नहीं: हाथ बढ़ाए जाने का इंतज़ार करना सबसे सुरक्षित है। हाल-चाल पूछे बिना मुद्दे पर नहीं आया जाता।",
          es: "El saludo se da con la mano derecha y un apretón suave, seguido a menudo de llevarse la mano al corazón. Dar la mano entre hombres y mujeres no es costumbre en todas partes: lo más seguro es esperar a que te la tiendan. Nadie va al grano sin preguntar antes cómo estás.",
          ar: "تُقدَّم التحية باليد اليمنى وبقبضة ليّنة، ويتبعها غالبًا وضع اليد على القلب. والمصافحة بين الجنسين ليست عادة في كل مكان: والأسلم انتظار أن تُمدّ اليد. ولا يُدخل في الموضوع قبل السؤال عن الحال.",
        },
      },
      {
        name: {
          zh: "账单与小费",
          hi: "बिल और टिप",
          es: "La cuenta y la propina",
          ar: "الحساب والبقشيش",
        },
        desc: {
          zh: "餐厅给百分之十，咖啡馆抹零即可。市集里讲价是流程的一部分，第一个价不是最终价；不打算买就别久磨，这样更得体。有人主动带路或当向导通常是收费的，一开始就问清楚。",
          hi: "रेस्तराँ में दस प्रतिशत, कैफ़े में खुल्ले गोल कर दिए जाते हैं। बाज़ार में मोल-भाव प्रक्रिया का हिस्सा है और पहला दाम आख़िरी नहीं; जो ख़रीदना नहीं है उसके लिए लंबा मोल-भाव न करना ज़्यादा शिष्ट है। रास्ता दिखाने या गाइड करने की पेशकश आमतौर पर शुल्क वाली होती है, शुरू में ही पूछ लें।",
          es: "Un diez por ciento en un restaurante y redondear las monedas en un café. En el zoco regatear es parte del proceso y el primer precio no es el último; es más cortés no regatear largo por algo que no vas a comprar. Ofrecerse a guiarte o enseñarte el camino suele ser de pago: pregunta al principio.",
          ar: "عشرة بالمئة في المطعم وتقريب الفكّة في المقهى. وفي السوق المساومة جزء من العملية وأول سعر ليس الأخير؛ والأذوق ألّا تطيل المساومة على ما لن تشتريه. وعرض المرافقة أو الدلالة على الطريق مدفوع غالبًا، فاسأل من البداية.",
        },
      },
      {
        name: {
          zh: "进清真寺",
          hi: "मस्जिद में प्रवेश",
          es: "Entrar en una mezquita",
          ar: "دخول المسجد",
        },
        desc: {
          zh: "在用的清真寺一般不对非穆斯林开放，卡萨布兰卡那座大清真寺是明显的例外。能参观庭院或经学院的建筑另当别论。",
          hi: "चालू मस्जिदें आम तौर पर ग़ैर-मुस्लिमों के लिए नहीं खुलतीं; कासाब्लांका की बड़ी मस्जिद स्पष्ट अपवाद है। जिन इमारतों का आँगन या मदरसा देखा जा सकता है, वे अलग मामला हैं।",
          es: "Las mezquitas en uso no suelen abrirse a no musulmanes, con la gran mezquita de Casablanca como excepción clara. Los edificios cuyo patio o madraza se pueden visitar son otra cosa.",
          ar: "المساجد العاملة لا تُفتح عادةً لغير المسلمين، ومسجد الدار البيضاء الكبير استثناء واضح. أما المباني التي يمكن زيارة صحنها أو مدرستها فأمر آخر.",
        },
      },
      {
        name: {
          zh: "右手",
          hi: "दायाँ हाथ",
          es: "La mano derecha",
          ar: "اليد اليمنى",
        },
        desc: {
          zh: "吃饭、递钱、打招呼都用右手。用左手从公用盘里取食不受欢迎。",
          hi: "खाना, पैसे देना और अभिवादन दाएँ हाथ से होते हैं। साझा थाली से बाएँ हाथ से लेना पसंद नहीं किया जाता।",
          es: "Comer, entregar dinero y saludar se hacen con la mano derecha. Tomar de un plato común con la izquierda no está bien visto.",
          ar: "الأكل ومناولة المال والسلام تكون باليد اليمنى. والأخذ من الطبق المشترك باليسرى غير مستحبّ.",
        },
      },
      {
        name: {
          zh: "拍照",
          hi: "तस्वीरें",
          es: "Fotografías",
          ar: "التصوير",
        },
        desc: {
          zh: "拍人之前要先问，尤其是劳作的人和小孩。拍市场摊位也一样。",
          hi: "लोगों की, ख़ासकर काम करने वालों और बच्चों की, तस्वीर लेने से पहले पूछा जाता है। बाज़ार के ठेले पर भी यही लागू है।",
          es: "Se pregunta antes de fotografiar a personas, sobre todo a quien trabaja y a los niños. Lo mismo vale para un puesto del mercado.",
          ar: "يُستأذَن قبل تصوير الناس، ولا سيّما العاملين والأطفال. والأمر نفسه ينطبق على بسطة السوق.",
        },
      },
    ],
    food: [
      {
        name: { zh: "塔吉锅", hi: "ताजीन", es: "Tayín", ar: "الطاجين" },
        desc: {
          zh: "在锥形盖的陶锅里把蒸汽留住来慢煮。肉、干果与香料要在一起待上几个小时。",
          hi: "शंक्वाकार ढक्कन वाले मिट्टी के बर्तन में भाप रोककर पकाया जाने वाला खाना। मांस, सूखे मेवे और मसाले घंटों साथ रहते हैं।",
          es: "Un guiso cocinado bajo una tapa cónica de barro que retiene el vapor. Carne, fruta seca y especias pasan horas juntas.",
          ar: "طبق يُطهى تحت غطاء فخّاري مخروطي يحبس البخار. يبقى اللحم والفاكهة المجفّفة والتوابل ساعات معًا.",
        },
      },
      {
        name: { zh: "库斯库斯", hi: "कूसकूस", es: "Cuscús", ar: "الكسكس" },
        desc: {
          zh: "蒸三遍的粗麦粉，上面摆蔬菜和肉。按传统在星期五吃。",
          hi: "तीन बार भाप में पकाया सूजी का दाना, ऊपर सब्ज़ियाँ और मांस। परंपरा के अनुसार शुक्रवार को खाया जाता है।",
          es: "Sémola cocida al vapor tres veces, con verduras y carne encima. Tradicionalmente se come en viernes.",
          ar: "سميد يُبخَّر ثلاث مرات وفوقه خضار ولحم. ويُؤكل تقليديًا يوم الجمعة.",
        },
      },
      {
        name: { zh: "哈里拉汤", hi: "हरीरा", es: "Harira", ar: "الحريرة" },
        desc: {
          zh: "番茄、扁豆与鹰嘴豆熬成的浓汤。在斋月里，它是一天中的第一勺。",
          hi: "टमाटर, मसूर और चने का गाढ़ा सूप। रोज़े के महीने में यही शाम का पहला चम्मच होता है।",
          es: "Una sopa espesa de tomate, lenteja y garbanzo. En el mes de ayuno es la primera cucharada de la tarde.",
          ar: "شوربة ثخينة من الطماطم والعدس والحمّص. وفي شهر الصيام هي أول ملعقة في المساء.",
        },
      },
      {
        name: { zh: "帕斯蒂拉馅饼", hi: "पास्तिया", es: "Pastela", ar: "البسطيلة" },
        desc: {
          zh: "薄酥皮里包肉馅，表面撒糖粉与肉桂。甜与咸同在一盘，常让人意外。",
          hi: "पतली परतों में मांस का भरावन, ऊपर से पिसी चीनी और दालचीनी। मीठा और नमकीन एक ही थाली में, जो चौंकाता है।",
          es: "Relleno de carne en masa fina, espolvoreado con azúcar glas y canela. Dulce y salado en un mismo plato, lo que sorprende.",
          ar: "حشوة لحم في عجين رقيق، تُرشّ بالسكر الناعم والقرفة. حلو ومالح في طبق واحد، وهو ما يفاجئ.",
        },
      },
      {
        name: { zh: "薄荷茶", hi: "पुदीने की चाय", es: "Té a la menta", ar: "شاي النعناع" },
        desc: {
          zh: "绿茶、鲜薄荷与大量糖，高高地倒下去起泡。递过来的茶不会被拒绝。",
          hi: "हरी चाय, ताज़ा पुदीना और ख़ूब चीनी, ऊँचाई से डालकर झाग बनाया जाता है। पेशकश ठुकराई नहीं जाती।",
          es: "Té verde, menta fresca y mucho azúcar, vertido desde lo alto para que haga espuma. La invitación no se rechaza.",
          ar: "شاي أخضر ونعناع طازج وسكر كثير، يُصبّ من علوّ ليرغي. والعرض لا يُردّ.",
        },
      },
      {
        name: { zh: "千层饼与蜂窝饼", hi: "म्समेन और बग़रीर", es: "Msemen y baghrir", ar: "المسمّن والبغرير" },
        desc: {
          zh: "一种层层分明的煎饼，一种布满气孔的薄饼。早餐时都配黄油和蜂蜜。",
          hi: "एक परतदार तवा-रोटी और एक छेदों से भरी क्रेप। दोनों नाश्ते में मक्खन और शहद के साथ।",
          es: "Un pan de sartén hojaldrado y una crepe llena de agujeros. Los dos con mantequilla y miel, en el desayuno.",
          ar: "خبز مقلاة بطبقات وفطيرة مليئة بالثقوب. كلاهما مع الزبدة والعسل في الفطور.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "马拉喀什的老城", hi: "मराकेश का मदीना", es: "La medina de Marrakech", ar: "مدينة مراكش القديمة" },
        desc: {
          zh: "带城墙的旧城，以及傍晚才真正活过来的大广场。巷子对不上地图，迷路本身就是路线的一部分。",
          hi: "दीवारों से घिरा पुराना शहर और वह बड़ा चौक जो देर दोपहर जीवित होता है। गलियाँ नक़्शे से मेल नहीं खातीं; खो जाना भी रास्ते का हिस्सा है।",
          es: "Una ciudad vieja amurallada y la gran plaza que cobra vida al caer la tarde. Las callejas no coinciden con el mapa; perderse es parte del recorrido.",
          ar: "مدينة قديمة مسوَّرة وساحة كبرى تدبّ فيها الحياة عند العصر. والأزقّة لا تطابق الخريطة، والتيه جزء من المسار.",
        },
      },
      {
        name: { zh: "非斯的皮革染坊", hi: "फ़ेज़ की चर्मशालाएँ", es: "Las tenerías de Fez", ar: "مدابغ فاس" },
        desc: {
          zh: "在石槽里用几百年未变的方法鞣制皮革。本应用那条巴布什拖鞋标志的来源，气味很冲。",
          hi: "पत्थर के हौज़ों में सदियों से उसी तरीक़े से चमड़ा पकाया जाता है। इस ऐप की बाबूश पहचान का स्रोत, और गंध तीखी है।",
          es: "Cuero trabajado en cubas de piedra con el mismo método desde hace siglos. El origen de la seña de la babucha de esta app; el olor es fuerte.",
          ar: "جلد يُدبَغ في أحواض حجرية بالطريقة نفسها منذ قرون. مصدر بصمة البلغة في هذا التطبيق، والرائحة نفّاذة.",
        },
      },
      {
        name: { zh: "舍夫沙万", hi: "शेफ़शाउएन", es: "Chefchaouen", ar: "شفشاون" },
        desc: {
          zh: "里夫山里一座把墙刷成蓝色的小城。坡很陡，而巷子里最好的是清晨的光。",
          hi: "रिफ़ पहाड़ों में एक क़स्बा जिसकी दीवारें नीली रंगी हैं। चढ़ाई तेज़ है, और गलियों में सबसे अच्छी चीज़ सुबह की रोशनी है।",
          es: "Un pueblo del Rif con los muros pintados de azul. Es empinado, y lo mejor son las callejas con la luz de la mañana.",
          ar: "بلدة في جبال الريف جدرانها مطليّة بالأزرق. شديدة الانحدار، وأجمل ما فيها ضوء الصباح في أزقّتها.",
        },
      },
      {
        name: { zh: "切比沙丘", hi: "एर्ग शेब्बी के टीले", es: "Las dunas de Erg Chebbi", ar: "كثبان عرق الشبي" },
        desc: {
          zh: "撒哈拉边缘高达一百五十米的沙丘。白天热、夜里冷，要带可以叠穿的衣服。",
          hi: "सहारा के किनारे डेढ़ सौ मीटर तक ऊँचे रेत के टीले। दिन में गर्म और रात में ठंडा, इसलिए परतें साथ रखें।",
          es: "Dunas de hasta ciento cincuenta metros al borde del Sáhara. Calor de día y frío de noche: lleva capas.",
          ar: "كثبان تبلغ مئة وخمسين مترًا على حافة الصحراء. حارّ نهارًا وبارد ليلًا، فاحمل طبقات.",
        },
      },
      {
        name: { zh: "阿伊特本哈杜", hi: "आइत बेन हद्दू", es: "Ait Ben Haddou", ar: "آيت بن حدّو" },
        desc: {
          zh: "一座用夯土筑成、沿山坡向上攀的设防聚落。每场雨之后都要修补。",
          hi: "कूटी हुई मिट्टी से बनी, पहाड़ी पर चढ़ती किलेबंद बस्ती। हर बारिश के बाद इसकी मरम्मत होती है।",
          es: "Un poblado fortificado de tierra apisonada que trepa por la ladera. Se repara después de cada lluvia.",
          ar: "قرية محصَّنة من التراب المدكوك تتسلّق سفح التلّ. وتُرمَّم بعد كل مطر.",
        },
      },
      {
        name: { zh: "索维拉", hi: "एसाउइरा", es: "Essaouira", ar: "الصويرة" },
        desc: {
          zh: "常年有风的大西洋港口：城墙、渔船与冲浪。夏天内陆的人往这里躲。",
          hi: "लगातार हवा वाला अटलांटिक बंदरगाह: दीवारें, मछली की नावें और सर्फ़िंग। गर्मियों में भीतरी इलाक़े के लोग यहीं भागते हैं।",
          es: "Un puerto atlántico siempre con viento: murallas, barcas de pesca y surf. En verano la gente huye aquí del interior.",
          ar: "ميناء أطلسي في رياح دائمة: أسوار وقوارب صيد وركوب أمواج. وفي الصيف يهرب إليه أهل الداخل.",
        },
      },
      {
        name: { zh: "托德拉峡谷", hi: "तोद्रा घाटी", es: "La garganta del Todra", ar: "مضيق تودغا" },
        desc: {
          zh: "两百米高的岩壁之间一道狭窄的山谷，谷底有水和棕榈。",
          hi: "दो सौ मीटर ऊँची चट्टानी दीवारों के बीच एक सँकरी घाटी, जिसके तल में पानी और खजूर हैं।",
          es: "Un valle estrecho entre paredes de roca de doscientos metros, con agua y palmeras en el fondo.",
          ar: "وادٍ ضيّق بين جدران صخرية بارتفاع مئتي متر، وفي قاعه ماء ونخيل.",
        },
      },
    ],
  },
  nigeria: {
    whenNote: {
      zh: "十一月到二月是旱季，也是唯一合理的出行窗口。十二月和一月，从撒哈拉吹来的哈麦丹风把空气弄得灰蒙蒙，却也把气温压了下来。四月到十月是雨季，南部的路难走，北部则干一些。十二月也是侨民返乡的月份，城市因此热闹而拥挤。",
      hi: "नवंबर से फ़रवरी सूखा मौसम है और जाने की इकलौती समझदार खिड़की। दिसंबर-जनवरी में सहारा से आती हरमत्तान की धूल हवा को धुँधला कर देती है पर तापमान गिरा देती है। अप्रैल से अक्टूबर बारिश है, जब दक्षिण की सड़कें मुश्किल होती हैं और उत्तर अपेक्षाकृत सूखा रहता है। दिसंबर वह महीना भी है जब प्रवासी लौटते हैं, इसलिए शहर भरे और जीवंत रहते हैं।",
      es: "De noviembre a febrero es la estación seca y la única ventana sensata. En diciembre y enero el polvo del harmatán venido del Sáhara enturbia el aire pero baja la temperatura. De abril a octubre llueve, y las carreteras del sur lo sufren mientras el norte se mantiene más seco. Diciembre es además el mes en que vuelve la diáspora, así que las ciudades están llenas y animadas.",
      ar: "من نوفمبر إلى فبراير موسم الجفاف، وهو النافذة المعقولة الوحيدة. وفي ديسمبر ويناير يُعكّر غبار الهرمتان الآتي من الصحراء الهواء لكنه يخفض الحرارة. ومن أبريل إلى أكتوبر تهطل الأمطار، فتتعثّر طرق الجنوب بينما يبقى الشمال أجفّ. وديسمبر أيضًا شهر عودة المغتربين، فتزدحم المدن وتنبض.",
    },
    etiquette: [
      {
        name: {
          zh: "为场合穿衣",
          hi: "मौक़े के लिए पहनावा",
          es: "Vestirse para la ocasión",
          ar: "اللباس للمناسبة",
        },
        desc: {
          zh: "婚礼和庆典上盛装是预期之内，穿得随便反而可能被当作对主人的轻慢。有时还会请宾客用同一块布做衣服。",
          hi: "शादी या जश्न में सज-धजकर आना अपेक्षित है, और सादा रह जाना मेज़बान की उपेक्षा लग सकता है। कभी-कभी मेहमानों से एक ही कपड़े से पोशाक सिलवाने को कहा जाता है।",
          es: "En una boda o una celebración se espera que vayas arreglado, y ir sencillo puede leerse como un desaire al anfitrión. A veces se pide a los invitados que se hagan un traje con la misma tela.",
          ar: "في العرس أو الاحتفال يُتوقَّع التأنّق، وقد يُقرأ البساطة استخفافًا بالمضيف. وأحيانًا يُطلب من الضيوف تفصيل ثياب من القماش نفسه.",
        },
      },
      {
        name: {
          zh: "打招呼要花的时间",
          hi: "अभिवादन में लगने वाला समय",
          es: "El tiempo del saludo",
          ar: "وقت التحية",
        },
        desc: {
          zh: "进入正题前先问候对方，直接提要求会显得无礼。跟年长的人打招呼还要更久一些。",
          hi: "मुद्दे पर आने से पहले हाल पूछा जाता है, और सीधे माँग पर आना रूखा लगता है। बुज़ुर्ग से अभिवादन और भी लंबा चलता है।",
          es: "Se pregunta por la persona antes de ir al grano, y pasar directo a la petición suena grosero. Con alguien mayor el saludo dura aún más.",
          ar: "يُسأل عن حال الشخص قبل الدخول في الموضوع، والانتقال مباشرة إلى الطلب يبدو فظًّا. ومع من هو أكبر سنًّا تطول التحية أكثر.",
        },
      },
      {
        name: {
          zh: "账单与小费",
          hi: "बिल और टिप",
          es: "La cuenta y la propina",
          ar: "الحساب والبقشيش",
        },
        desc: {
          zh: "酒店和大餐厅可能在账单上加服务费和税，值得看一眼小票。没加的话给百分之五到十。市场里讲价很正常。刷卡并非处处可行，带些现金会省事。",
          hi: "होटल और बड़े रेस्तराँ बिल में सेवा शुल्क और कर जोड़ सकते हैं, रसीद देख लेना ठीक रहता है। न जुड़ा हो तो पाँच से दस प्रतिशत। बाज़ार में मोल-भाव आम है। कार्ड हर जगह नहीं चलता, नक़द साथ रखना काम आसान करता है।",
          es: "Los hoteles y los restaurantes grandes pueden añadir servicio e impuestos a la cuenta, así que conviene leer el recibo. Si no está añadido, un cinco o diez por ciento. Regatear es normal en un mercado. La tarjeta no se acepta en todas partes y llevar efectivo facilita las cosas.",
          ar: "قد تضيف الفنادق والمطاعم الكبيرة الخدمة والضريبة إلى الحساب، فيُستحسن قراءة الفاتورة. وإن لم تُضَف فخمسة إلى عشرة بالمئة. والمساومة عادية في السوق. والبطاقة لا تُقبل في كل مكان، وحمل النقد يسهّل الأمور.",
        },
      },
      {
        name: {
          zh: "对年长者的尊重",
          hi: "बड़ों के प्रति आदर",
          es: "Deferencia a los mayores",
          ar: "توقير الأكبر سنًّا",
        },
        desc: {
          zh: "称呼年长的人用 aunty 或 uncle，而不是直呼其名。约鲁巴的习俗里，问候时还要微微躬身或屈膝。",
          hi: "बड़ों को नाम से नहीं, aunty या uncle कहकर पुकारा जाता है। योरूबा रिवाज़ में अभिवादन के साथ हल्का झुकना या घुटना मोड़ना भी होता है।",
          es: "A las personas mayores se las llama aunty o uncle y no por su nombre. En la costumbre yoruba, el saludo va con una leve inclinación o una rodilla doblada.",
          ar: "يُنادى الأكبر سنًّا بـ aunty أو uncle لا باسمه. وفي عرف اليوروبا تصاحب التحية انحناءة خفيفة أو ثني ركبة.",
        },
      },
      {
        name: {
          zh: "拍照",
          hi: "तस्वीरें",
          es: "Fotografías",
          ar: "التصوير",
        },
        desc: {
          zh: "机场、桥梁、军事与政府建筑禁止拍摄。拍人之前也要先问。",
          hi: "हवाई अड्डे, पुल, सैन्य और सरकारी इमारतों की तस्वीरें मना हैं। किसी व्यक्ति की तस्वीर लेने से पहले भी पूछा जाता है।",
          es: "Está prohibido fotografiar aeropuertos, puentes y edificios militares o de gobierno. También se pregunta antes de fotografiar a alguien.",
          ar: "يُمنع تصوير المطارات والجسور والمباني العسكرية والحكومية. ويُستأذَن كذلك قبل تصوير أي شخص.",
        },
      },
    ],
    food: [
      {
        name: { zh: "乔洛夫饭", hi: "जोलोफ़ चावल", es: "Arroz jollof", ar: "أرز الجولوف" },
        desc: {
          zh: "在番茄、辣椒与洋葱打底的汤汁里煮成的米饭。谁家做得最好，是西非最古老的争论。",
          hi: "टमाटर, मिर्च और प्याज़ के आधार में पकाया चावल। कौन-सा देश इसे बेहतर बनाता है, यह पश्चिम अफ़्रीका की सबसे पुरानी बहस है।",
          es: "Arroz cocido en una base de tomate, pimiento y cebolla. Qué país lo hace mejor es la discusión más antigua de África Occidental.",
          ar: "أرز يُطهى في قاعدة من الطماطم والفلفل والبصل. وأيّ بلد يصنعه أفضل؟ أقدم جدال في غرب أفريقيا.",
        },
      },
      {
        name: { zh: "埃古西汤", hi: "एगुसी सूप", es: "Sopa de egusi", ar: "شوربة الإيغوسي" },
        desc: {
          zh: "用磨碎的瓜籽勾浓、满是绿叶的炖菜。配捣碎的山药，用手吃。",
          hi: "पिसे खरबूज़े के बीजों से गाढ़ा किया गया, हरी पत्तियों से भरा सालन। कुटे हुए याम के साथ हाथ से खाया जाता है।",
          es: "Un guiso espesado con semilla de melón molida y lleno de verduras de hoja. Se come con ñame majado, con la mano.",
          ar: "يخنة تُثخَّن ببذور البطيخ المطحونة ومليئة بالخضار الورقية. تُؤكل باليد مع اليام المهروس.",
        },
      },
      {
        name: { zh: "苏亚烤肉", hi: "सूया", es: "Suya", ar: "السويا" },
        desc: {
          zh: "薄肉片抹上花生与香料的混合粉，再上炭火串烤。夜市摊上的主角。",
          hi: "पतले मांस पर मूँगफली और मसालों का मिश्रण मलकर सीख पर भुना जाता है। शाम के ठेले का खाना।",
          es: "Carne fina frotada con una mezcla de cacahuete y especias y asada en brocheta. La comida del puesto callejero de la noche.",
          ar: "لحم رقيق يُفرك بخليط الفول السوداني والتوابل ويُشوى على أسياخ. طعام بسطة المساء.",
        },
      },
      {
        name: { zh: "莫因莫因", hi: "मोइन मोइन", es: "Moin moin", ar: "موين موين" },
        desc: {
          zh: "豆子打成糊、裹进叶子蒸熟。早餐出现，当配菜也出现。",
          hi: "फलियों को पीसकर पत्तों में लपेटकर भाप में पकाया जाता है। नाश्ते में भी आता है और साइड डिश के रूप में भी।",
          es: "Alubias trituradas, envueltas en hojas y cocidas al vapor. Aparece en el desayuno y como guarnición por igual.",
          ar: "فاصولياء تُطحَن وتُلفّ في أوراق وتُطهى بالبخار. تظهر في الفطور وكطبق جانبي على السواء.",
        },
      },
      {
        name: { zh: "炸面团球", hi: "पफ़-पफ़", es: "Puff-puff", ar: "البف بف" },
        desc: {
          zh: "发酵面团炸成的圆球，外脆而微甜。每场庆典上都摆着一盘。",
          hi: "ख़मीरी आटे के तले हुए गोले, बाहर से कुरकुरे और हल्के मीठे। हर जश्न में इनकी एक थाली रखी रहती है।",
          es: "Bolas de masa fermentada y frita, crujientes por fuera y algo dulces. En cada celebración hay una bandeja.",
          ar: "كرات من العجين المخمَّر تُقلى، مقرمشة من الخارج وحلوة قليلًا. وفي كل احتفال صينية منها.",
        },
      },
      {
        name: { zh: "胡椒汤", hi: "पेपर सूप", es: "Pepper soup", ar: "شوربة الفلفل" },
        desc: {
          zh: "清澈却极辣的肉汤或鱼汤。给病人喝，也在深夜里喝。",
          hi: "साफ़ पर बेहद तीखा मांस या मछली का शोरबा। बीमार को भी दिया जाता है और देर रात भी पिया जाता है।",
          es: "Un caldo claro pero ferozmente picante de carne o pescado. Se da a los enfermos y se toma de madrugada.",
          ar: "مرق صافٍ لكنه حارّ جدًا من اللحم أو السمك. يُعطى للمريض ويُشرب في جوف الليل.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "拉各斯的艺术与音乐现场", hi: "लागोस का कला और संगीत परिदृश्य", es: "La escena de arte y música de Lagos", ar: "مشهد الفن والموسيقى في لاغوس" },
        desc: {
          zh: "画廊、录音室与设计工作室分散在潟湖两岸。堵车比距离更要紧，要挑好时间。",
          hi: "गैलरियाँ, रिकॉर्डिंग स्टूडियो और डिज़ाइन कार्यशालाएँ लैगून के दोनों किनारों पर फैली हैं। दूरी से ज़्यादा ट्रैफ़िक मायने रखता है, इसलिए समय सोचकर चुनें।",
          es: "Galerías, estudios de grabación y talleres de diseño repartidos a ambos lados de la laguna. El tráfico importa más que la distancia: elige bien la hora.",
          ar: "صالات عرض واستوديوهات تسجيل وورش تصميم موزّعة على ضفّتي البحيرة. والازدحام أهمّ من المسافة، فاختر ساعتك.",
        },
      },
      {
        name: { zh: "奥孙-奥索博圣林", hi: "ओसुन-ओशोग्बो पवित्र उपवन", es: "El bosque sagrado de Osun-Osogbo", ar: "غابة أوسون-أوشوغبو المقدّسة" },
        desc: {
          zh: "沿河的森林，里面立着雕塑，已列入世界遗产。这是礼拜之地，安静与许可最重要。",
          hi: "नदी के साथ फैला जंगल और उसके भीतर मूर्तियाँ, विश्व धरोहर सूची में शामिल। यह उपासना का स्थान है, इसलिए शांति और अनुमति पहले आती है।",
          es: "Bosque a lo largo del río con esculturas dentro, en la lista del patrimonio mundial. Es un lugar de culto: el silencio y el permiso van primero.",
          ar: "غابة على النهر تتخلّلها منحوتات، مدرجة في قائمة التراث العالمي. وهي مكان عبادة، فالصمت والإذن أولًا.",
        },
      },
      {
        name: { zh: "扬卡里国家公园", hi: "यांकारी राष्ट्रीय उद्यान", es: "El parque nacional de Yankari", ar: "منتزه يانكاري الوطني" },
        desc: {
          zh: "全国最大的野生动物保护区，有象群与一处温泉。旱季里动物会下到水边。",
          hi: "देश का सबसे बड़ा वन्यजीव अभयारण्य, जहाँ हाथियों के झुंड और एक गरम सोता है। सूखे मौसम में जानवर पानी तक उतर आते हैं।",
          es: "La mayor reserva de fauna del país, con manadas de elefantes y un manantial templado. En la estación seca los animales bajan al agua.",
          ar: "أكبر محمية حياة برّية في البلاد، فيها قطعان أفيال ونبع دافئ. وفي موسم الجفاف تنزل الحيوانات إلى الماء.",
        },
      },
      {
        name: { zh: "祖马巨岩", hi: "ज़ूमा चट्टान", es: "La roca Zuma", ar: "صخرة زوما" },
        desc: {
          zh: "阿布贾附近从平原上独自拔起的三百米整块岩石。从路边观看；不开放攀登。",
          hi: "अबुजा के पास मैदान से अकेली उठती तीन सौ मीटर की चट्टान। सड़क किनारे से देखी जाती है; चढ़ाई खुली नहीं है।",
          es: "Un monolito de trescientos metros que se alza solo en la llanura cerca de Abuya. Se ve desde la carretera; la escalada no está abierta.",
          ar: "كتلة صخرية بارتفاع ثلاثمئة متر تنهض وحدها في السهل قرب أبوجا. تُشاهَد من الطريق، والتسلّق غير مُتاح.",
        },
      },
      {
        name: { zh: "阿贝奥库塔的奥卢莫岩", hi: "अबेओकुता में ओलुमो चट्टान", es: "La roca Olumo en Abeokuta", ar: "صخرة أولومو في أبيوكوتا" },
        desc: {
          zh: "战时曾用作掩蔽的岩体。有台阶通到顶上，整座城镇尽收眼底。",
          hi: "युद्ध के समय आश्रय के रूप में इस्तेमाल हुई चट्टान। सीढ़ियाँ ऊपर तक जाती हैं, जहाँ से पूरा क़स्बा दिखता है।",
          es: "Una formación rocosa usada antaño como refugio en tiempos de guerra. Unas escaleras llevan arriba, desde donde se ve todo el pueblo.",
          ar: "تشكيل صخري استُخدم ملجأً في زمن الحرب. وتصعد إليه أدراج يُرى منها كامل البلدة.",
        },
      },
      {
        name: { zh: "伊丹雷山丘", hi: "इदानरे पहाड़ियाँ", es: "Las colinas de Idanre", ar: "تلال إيدانري" },
        desc: {
          zh: "要爬六百多级台阶才到的山上，有一处被废弃的旧聚落。趁清晨凉快时上去。",
          hi: "छह सौ से अधिक सीढ़ियाँ चढ़कर पहुँची जाने वाली पहाड़ियों पर एक परित्यक्त पुरानी बस्ती। सुबह की ठंडक में चढ़ें।",
          es: "Un viejo asentamiento abandonado en unas colinas a las que se llega por más de seiscientos escalones. Sube con el fresco de la mañana.",
          ar: "مستوطنة قديمة مهجورة على تلال يُصعد إليها بأكثر من ستمئة درجة. اصعدها في برودة الصباح.",
        },
      },
      {
        name: { zh: "十二月的卡拉巴尔狂欢节", hi: "दिसंबर में कैलाबार कार्निवल", es: "El carnaval de Calabar en diciembre", ar: "كرنفال كالابار في ديسمبر" },
        desc: {
          zh: "长达一个月的街头游行，其服装作坊全年无休。本应用里的纺织标志，走到了街上。",
          hi: "एक महीने चलने वाला सड़क जुलूस, जिसकी पोशाक कार्यशालाएँ साल भर चलती हैं। इस ऐप की वस्त्र-पहचानें, सड़क पर।",
          es: "Un desfile callejero de un mes entero cuyos talleres de vestuario trabajan todo el año. Las señas textiles de esta app, sacadas a la calle.",
          ar: "موكب شوارع يمتدّ شهرًا كاملًا وورش أزيائه تعمل طوال العام. بصمات النسيج في هذا التطبيق، خارجةً إلى الشارع.",
        },
      },
    ],
  },
  "south-africa": {
    whenNote: {
      zh: "南半球，季节相反。国土辽阔，实际上跑着两套日历：开普地区的夏天是十一月到三月，而看野生动物则以五月到九月的旱季更好，因为灌木变稀、动物聚到水边。九月到十月两头都能兼顾，西开普的野花也在那时开放。十二月是本地的假期，价格与人潮都到顶。",
      hi: "दक्षिणी गोलार्ध, इसलिए मौसम उलटे हैं। देश बड़ा है और सचमुच दो कैलेंडर पर चलता है: केप में गर्मी नवंबर से मार्च तक है, जबकि सफ़ारी के लिए मई से सितंबर का सूखा मौसम बेहतर है, क्योंकि झाड़ियाँ पतली हो जाती हैं और जानवर पानी पर इकट्ठा होते हैं। सितंबर-अक्टूबर दोनों को साध लेता है, और तभी पश्चिमी केप के जंगली फूल खिलते हैं। दिसंबर स्थानीय छुट्टियों का मौसम है, जब क़ीमतें और भीड़ चरम पर होती हैं।",
      es: "Hemisferio sur, así que las estaciones se invierten. El país es grande y en realidad lleva dos calendarios: el verano del Cabo va de noviembre a marzo, mientras que para safari es mejor la estación seca de mayo a septiembre, porque el matorral se aclara y los animales se juntan en el agua. Septiembre-octubre atrapa las dos cosas, y es cuando abren las flores silvestres del Cabo Occidental. Diciembre es la temporada de vacaciones local, con precios y gentío en su punto más alto.",
      ar: "نصف الكرة الجنوبي، فتنقلب الفصول. والبلد واسع ويسير فعليًا على تقويمين: صيف الكاب من نوفمبر إلى مارس، أما للسفاري فموسم الجفاف من مايو إلى سبتمبر أفضل، لأن الأدغال تخفّ وتتجمّع الحيوانات عند الماء. وسبتمبر-أكتوبر يلتقط الاثنين معًا، وفيه تتفتّح أزهار الكاب الغربية البرّية. وديسمبر موسم العطلات المحلّي، وفيه تبلغ الأسعار والزحام ذروتها.",
    },
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "白天暖、傍晚凉：开普敦即便夏天也得带一件外搭，风还很大。日照毒辣，帽子和遮住手臂的衣服有用。在城里建议不要显露贵重首饰或手机。",
          hi: "दिन में गर्म, शाम को ठंडा: केप टाउन में गर्मियों में भी एक परत चाहिए और हवा तेज़ चलती है। धूप जलाती है, इसलिए टोपी और बाँह ढकने वाला कपड़ा काम आता है। शहर में भड़कीले गहने और फ़ोन खुले में न रखने की सलाह दी जाती है।",
          es: "Cálido de día y fresco al anochecer: incluso en verano Ciudad del Cabo pide una capa, y el viento sopla fuerte. El sol quema, así que ayudan un sombrero y los brazos cubiertos. En la ciudad se aconseja no llevar joyas llamativas ni el móvil a la vista.",
          ar: "دافئ نهارًا وبارد مساءً: حتى في الصيف تطلب كيب تاون طبقة إضافية، والريح قوية. والشمس حارقة، فالقبّعة وتغطية الذراعين تساعدان. ويُنصح في المدينة بعدم حمل حليّ لافتة أو إظهار الهاتف.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "问任何事之前先说早上好或你好；直接提问会落得不好。官方语言有十一种，英语到处都通。",
          hi: "कुछ भी पूछने से पहले गुड मॉर्निंग या हलो कहा जाता है; सीधे सवाल पर आना अच्छा नहीं लगता। ग्यारह राजभाषाएँ हैं और अंग्रेज़ी हर जगह चलती है।",
          es: "Se dice buenos días u hola antes de preguntar nada; ir directo a la pregunta cae mal. Hay once lenguas oficiales y el inglés funciona en todas partes.",
          ar: "يُقال صباح الخير أو مرحبًا قبل أي سؤال؛ والانتقال مباشرة إلى السؤال يقع موقعًا سيّئًا. وهناك إحدى عشرة لغة رسمية، والإنجليزية تعمل في كل مكان.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "餐厅一成到一成五，加油站和停车场帮忙的人给点零钱。很多地方这些活就是靠小费的。",
          hi: "रेस्तराँ में दस से पंद्रह प्रतिशत, और पेट्रोल पंप या पार्किंग में मदद करने वाले को छुट्टे। कई जगह यह काम बख़्शीश पर ही चलता है।",
          es: "Entre un diez y un quince por ciento en el restaurante, y monedas para quien ayuda en la gasolinera o el aparcamiento. En muchos sitios ese trabajo vive de la propina.",
          ar: "من عشرة إلى خمسة عشر بالمئة في المطعم، وفكّة لمن يساعدك في محطة الوقود أو الموقف. وفي أماكن كثيرة يقوم هذا العمل على البقشيش.",
        },
      },
      {
        name: {
          zh: "被请去 braai",
          hi: "ब्राई का न्योता",
          es: "Una invitación a un braai",
          ar: "دعوة إلى براي",
        },
        desc: {
          zh: "被叫去 braai 是正经的邀请，带上酒或肉是惯例。时间有弹性，不去可没有。",
          hi: "ब्राई में बुलाया जाना असली निमंत्रण है, और पेय या मांस ले जाना रिवाज़ है। समय लचीला है, न पहुँचना नहीं।",
          es: "Que te inviten a un braai es una invitación de verdad, y llevar bebida o carne es la costumbre. La hora es flexible; no aparecer no lo es.",
          ar: "الدعوة إلى براي دعوة حقيقية، والعادة أن تحمل شرابًا أو لحمًا. والساعة مرنة، أما التخلّف فلا.",
        },
      },
      {
        name: {
          zh: "谈起过去",
          hi: "अतीत की बात",
          es: "Hablar del pasado",
          ar: "الحديث عن الماضي",
        },
        desc: {
          zh: "种族隔离与种族问题是日常生活的一部分，但不是轻松的谈资。发问没问题，下判断就不是了。",
          hi: "रंगभेद और नस्ल के सवाल रोज़मर्रा का हिस्सा हैं, पर हल्की बातचीत के विषय नहीं। पूछना ठीक है; फ़ैसला सुनाना नहीं।",
          es: "El apartheid y las cuestiones de raza forman parte de la vida diaria pero no son conversación ligera. Preguntar está bien; dictaminar no.",
          ar: "الفصل العنصري ومسائل العرق جزء من الحياة اليومية لكنها ليست حديثًا خفيفًا. السؤال مقبول، أما إصدار الأحكام فلا.",
        },
      },
    ],
    food: [
      {
        name: { zh: "braai 柴火烤肉", hi: "ब्राई", es: "Braai", ar: "البراي" },
        desc: {
          zh: "在柴火上烤肉，与一般烧烤的区别在燃料和时间。它不是一道菜，而是邀请本身。",
          hi: "लकड़ी की आग पर पकाया मांस; बारबेक्यू से फ़र्क़ ईंधन और समय का है। यह व्यंजन नहीं, न्योता ही है।",
          es: "Carne hecha sobre leña, distinta de una barbacoa por el combustible y por el tiempo. No es un plato sino la invitación misma.",
          ar: "لحم يُطهى على حطب، ويختلف عن الشواء بالوقود وبالوقت. ليس طبقًا بل هو الدعوة نفسها.",
        },
      },
      {
        name: { zh: "博博蒂烤肉糜", hi: "बोबोटी", es: "Bobotie", ar: "البوبوتي" },
        desc: {
          zh: "加香料的肉糜上盖一层烤蛋液，里面还有干果。甜与香料同在。",
          hi: "मसालेदार क़ीमे के ऊपर अंडे की पकी परत, और भीतर सूखे मेवे। मीठा और मसालेदार साथ-साथ।",
          es: "Carne picada especiada bajo una capa de huevo al horno, con fruta seca dentro. Dulce y especiado a la vez.",
          ar: "لحم مفروم متبّل تحت طبقة بيض مخبوزة، وفي داخله فاكهة مجفّفة. حلو ومتبّل معًا.",
        },
      },
      {
        name: { zh: "布尔香肠", hi: "बूरवोर्स", es: "Boerewors", ar: "البوريفورس" },
        desc: {
          zh: "以芫荽与香料调味、盘成螺旋的长香肠。braai 炉火上的固定成员。",
          hi: "धनिया और मसालों से बना, गोल लपेटा गया लंबा सॉसेज। ब्राई की आग का स्थायी हिस्सा।",
          es: "Una salchicha larga especiada con cilantro y enrollada en espiral. Un fijo en el fuego del braai.",
          ar: "سجق طويل متبّل بالكزبرة وملفوف حلزونيًا. عنصر ثابت على نار البراي.",
        },
      },
      {
        name: { zh: "邦尼乔咖喱面包", hi: "बनी चाउ", es: "Bunny chow", ar: "باني تشاو" },
        desc: {
          zh: "挖空的面包里填满咖喱。源自德班印度裔社区的街头小吃。",
          hi: "रोटी का बीच खोखला करके करी से भरा जाता है। डरबन के भारतीय समुदाय से निकला सड़क का खाना।",
          es: "Un pan vaciado y relleno de curry. Un plato de calle que salió de la comunidad india de Durban.",
          ar: "رغيف يُفرَّغ ويُملأ بالكاري. طبق شارع خرج من الجالية الهندية في ديربان.",
        },
      },
      {
        name: { zh: "风干肉条", hi: "बिल्टॉन्ग", es: "Biltong", ar: "البيلتونغ" },
        desc: {
          zh: "用醋与芫荽腌过再风干的肉。它不是 jerky：既不煮也不熏。",
          hi: "सिरके और धनिये में सहेजकर हवा में सुखाया गया मांस। यह जर्की नहीं है: न पकाया जाता है, न धुएँ में रखा जाता है।",
          es: "Carne curada con vinagre y cilantro y secada al aire. No es jerky: ni se cuece ni se ahúma.",
          ar: "لحم يُعالَج بالخلّ والكزبرة ويُجفَّف بالهواء. ليس جيركي: لا يُطهى ولا يُدخَّن.",
        },
      },
      {
        name: { zh: "马尔瓦布丁", hi: "माल्वा पुडिंग", es: "Pudin malva", ar: "بودينغ المالفا" },
        desc: {
          zh: "温热的杏酱海绵蛋糕，浇上奶油酱。braai 之后的甜点。",
          hi: "खुबानी के जैम वाला गरम स्पंज केक, ऊपर क्रीम सॉस। ब्राई के बाद की मिठाई।",
          es: "Un bizcocho tibio de mermelada de albaricoque con salsa de nata por encima. El postre después de un braai.",
          ar: "كعكة إسفنجية دافئة بمربّى المشمش وفوقها صلصة قشدة. حلوى ما بعد البراي.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "开普敦的桌山", hi: "केप टाउन में टेबल माउंटेन", es: "Table Mountain en Ciudad del Cabo", ar: "جبل الطاولة في كيب تاون" },
        desc: {
          zh: "城市背后一座平顶山，徒步或缆车都能上去。大风常让缆车停运，计划要留余地。",
          hi: "शहर के पीछे चपटी चोटी वाला पहाड़, जहाँ पैदल या केबल कार से जाया जा सकता है। हवा अक्सर केबल कार बंद करा देती है, इसलिए योजना ढीली रखें।",
          es: "Una montaña de cima plana detrás de la ciudad, a la que se sube a pie o en teleférico. El viento cierra el teleférico a menudo: deja el plan flexible.",
          ar: "جبل مسطّح القمّة خلف المدينة، يُصعَد سيرًا أو بالتلفريك. والريح تغلق التلفريك كثيرًا، فاترك خطّتك مرنة.",
        },
      },
      {
        name: { zh: "好望角与海岸公路", hi: "केप ऑफ़ गुड होप और तटीय सड़क", es: "El Cabo de Buena Esperanza y la carretera costera", ar: "رأس الرجاء الصالح والطريق الساحلي" },
        desc: {
          zh: "沿半岛凿在崖上的公路、一处企鹅栖地，以及海角本身。一天就能走完。",
          hi: "प्रायद्वीप के साथ चट्टान में काटी गई सड़क, एक पेंगुइन बस्ती और ख़ुद वह अंतरीप। एक दिन में पूरा हो जाता है।",
          es: "Una carretera tallada en el acantilado a lo largo de la península, una colonia de pingüinos y el cabo en sí. Cabe en un día.",
          ar: "طريق محفور في الجرف على امتداد شبه الجزيرة، ومستعمرة بطاريق، والرأس نفسه. يتّسع له يوم واحد.",
        },
      },
      {
        name: { zh: "克鲁格国家公园", hi: "क्रूगर राष्ट्रीय उद्यान", es: "El parque nacional Kruger", ar: "منتزه كروغر الوطني" },
        desc: {
          zh: "可以自己开车进入的大公园，道路有标识、营地有围栏。清晨与傍晚动物最活跃。",
          hi: "बड़ा उद्यान जिसमें आप ख़ुद गाड़ी चला सकते हैं; रास्ते चिह्नित और शिविर घिरे हुए हैं। जानवर सुबह जल्दी और देर शाम सबसे सक्रिय रहते हैं।",
          es: "Un parque grande que puedes recorrer conduciendo tú mismo, con caminos señalizados y campamentos vallados. Los animales están más activos temprano y al atardecer.",
          ar: "منتزه كبير يمكنك قيادة سيارتك فيه، بطرق معلَّمة ومخيّمات مسيَّجة. والحيوانات أنشط باكرًا وعند الغروب.",
        },
      },
      {
        name: { zh: "花园大道", hi: "गार्डन रूट", es: "La Garden Route", ar: "طريق الحدائق" },
        desc: {
          zh: "沿海的森林、潟湖与沙丘。没有车很难完成的一条路线。",
          hi: "तट के साथ जंगल, लैगून और रेत के टीले। बिना गाड़ी के यह रास्ता मुश्किल है।",
          es: "Bosque, laguna y duna a lo largo de la costa. Una ruta difícil de hacer sin coche.",
          ar: "غابات وبحيرات شاطئية وكثبان على طول الساحل. مسار يصعب قطعه دون سيارة.",
        },
      },
      {
        name: { zh: "在德拉肯斯堡徒步", hi: "ड्रेकन्सबर्ग में पैदल", es: "Caminar por los Drakensberg", ar: "المشي في جبال دراكنزبرغ" },
        desc: {
          zh: "玄武岩崖壁、瀑布与岩画。夏天午后会突然来暴雨，要早点出发。",
          hi: "बेसाल्ट की दीवारें, झरने और शैलचित्र। गर्मियों की दोपहरों में अचानक तूफ़ान आते हैं, इसलिए सुबह जल्दी निकलें।",
          es: "Paredes de basalto, cascadas y pinturas rupestres. Las tardes de verano traen tormentas repentinas: camina temprano.",
          ar: "جدران بازلتية وشلالات ورسوم صخرية. وتجلب أصائل الصيف عواصف مفاجئة، فامشِ باكرًا.",
        },
      },
      {
        name: { zh: "罗本岛", hi: "रॉबेन द्वीप", es: "Robben Island", ar: "جزيرة روبن" },
        desc: {
          zh: "开普敦外海一座被改成监狱的岛。靠渡轮前往，要看天气。",
          hi: "केप टाउन के सामने समुद्र में एक द्वीप, जिसे जेल में बदला गया था। फ़ेरी से जाया जाता है और मौसम पर निर्भर है।",
          es: "Una isla frente a Ciudad del Cabo convertida en prisión. Se llega en ferri y depende del tiempo.",
          ar: "جزيرة قبالة كيب تاون حُوّلت إلى سجن. يُوصل إليها بالعبّارة وتبعًا للطقس.",
        },
      },
      {
        name: { zh: "纳马夸兰的野花", hi: "नामाक्वालैंड के जंगली फूल", es: "Las flores silvestres de Namaqualand", ar: "أزهار ناماكوالاند البرّية" },
        desc: {
          zh: "八九月间，半沙漠会有几个星期从头到尾开满花。花要见到太阳才张开，所以接近中午去。",
          hi: "अगस्त-सितंबर में अर्ध-रेगिस्तान कुछ हफ़्तों के लिए छोर से छोर तक खिल उठता है। फूल धूप पड़ने पर खुलते हैं, इसलिए दोपहर के आसपास जाएँ।",
          es: "En agosto y septiembre el semidesierto florece de punta a punta durante unas semanas. Las flores se abren con el sol, así que ve hacia el mediodía.",
          ar: "في أغسطس وسبتمبر تُزهر شبه الصحراء من طرفها إلى طرفها أسابيع. وتتفتّح الأزهار مع الشمس، فاذهب قرب الظهيرة.",
        },
      },
    ],
  },
  mexico: {
    whenNote: {
      zh: "十一月到四月是旱季。亡灵节落在十月底与十一月初，墓园和广场整夜开放，所以十一月在天气和日历两头都最好。五月到十月是雨季，加勒比沿岸八月到十月还有飓风窗口。内陆在海拔两千米以上，就算夏天夜里也凉；只有海岸一直热。",
      hi: "नवंबर से अप्रैल सूखा मौसम है। मृतकों का दिन अक्टूबर के अंत और नवंबर की शुरुआत में पड़ता है, जब क़ब्रिस्तान और चौक रात भर खुले रहते हैं — इसलिए मौसम और कैलेंडर दोनों के लिहाज़ से नवंबर सबसे अच्छा है। मई से अक्टूबर बारिश है, और कैरिबियन तट पर अगस्त से अक्टूबर तक तूफ़ान की खिड़की रहती है। भीतरी इलाक़ा दो हज़ार मीटर से ऊपर है, इसलिए गर्मियों में भी शामें ठंडी रहती हैं; सिर्फ़ तट लगातार गर्म है।",
      es: "De noviembre a abril es la estación seca. El Día de Muertos cae a finales de octubre y principios de noviembre, con panteones y plazas abiertos toda la noche, lo que hace de noviembre el mejor mes por clima y por calendario. De mayo a octubre llueve, y la costa del Caribe tiene ventana de huracanes de agosto a octubre. El interior está por encima de los dos mil metros, así que las noches son frescas incluso en verano; solo la costa es calurosa todo el tiempo.",
      ar: "من نوفمبر إلى أبريل موسم الجفاف. ويقع يوم الموتى في أواخر أكتوبر وأوائل نوفمبر، حيث تبقى المقابر والساحات مفتوحة طوال الليل، ما يجعل نوفمبر الأفضل مناخًا وتقويمًا. ومن مايو إلى أكتوبر تهطل الأمطار، ولساحل الكاريبي نافذة أعاصير من أغسطس إلى أكتوبر. والداخل فوق ألفي متر، فتبقى أمسياته باردة حتى في الصيف؛ والساحل وحده حارّ على الدوام.",
    },
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "进教堂要遮住肩膀和膝盖，像瓜达卢佩这样的朝圣地更严格。泳装留在海滩。高原城市白天暖和，日落后气温骤降，需要一件薄外搭。",
          hi: "गिरजाघर में कंधे और घुटने ढके जाते हैं; ग्वादालूपे जैसे तीर्थ स्थलों पर यह और सख़्त है। समुद्रतट के कपड़े तट पर रहते हैं। पठारी शहरों में दिन गर्म रहता है और सूरज ढलते ही तापमान तेज़ी से गिरता है; एक हल्की परत चाहिए।",
          es: "En una iglesia se cubren hombros y rodillas, y con más rigor en un lugar de peregrinación como Guadalupe. La ropa de playa se queda en la playa. En las ciudades del altiplano el día es cálido y la temperatura cae rápido al ponerse el sol: hace falta una capa ligera.",
          ar: "تُغطّى الأكتاف والركب في الكنيسة، وبصرامة أكبر في موضع حجّ مثل غوادالوبي. وثياب الشاطئ تبقى على الشاطئ. وفي مدن الهضبة يكون النهار دافئًا وتهبط الحرارة سريعًا بعد الغروب، فتلزم طبقة خفيفة.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "见面和告辞都要和每个人单独打招呼，对着一群人挥一下手是不够的。和女性之间、熟人之间，贴面一下很平常。",
          hi: "मिलते और विदा लेते समय हर व्यक्ति से अलग-अलग अभिवादन होता है; समूह को एक बार हाथ हिला देना कम पड़ता है। महिलाओं के साथ और परिचितों के बीच गाल पर एक चुंबन आम है।",
          es: "Se saluda y se despide a cada persona por separado; un solo gesto al grupo se queda corto. Un beso en la mejilla es normal con mujeres y entre conocidos.",
          ar: "يُسلَّم ويُودَّع كلُّ شخص على حدة؛ وتلويحة واحدة للمجموعة لا تكفي. وقبلة واحدة على الخدّ أمر عادي مع النساء وبين المعارف.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "餐厅一成到一成五，给装袋的人和看车的人一点零钱。身上要带现金。",
          hi: "रेस्तराँ में दस से पंद्रह प्रतिशत, और सामान बाँधने या गाड़ी देखने वाले को छुट्टे। नक़द साथ रखना पड़ता है।",
          es: "Entre un diez y un quince por ciento en el restaurante, y monedas para quien empaca la compra o cuida el coche. Hay que llevar efectivo.",
          ar: "من عشرة إلى خمسة عشر بالمئة في المطعم، وفكّة لمن يعبّئ مشترياتك أو يحرس سيارتك. ويلزم حمل النقد.",
        },
      },
      {
        name: {
          zh: "亡灵节",
          hi: "मृतकों का दिन",
          es: "Día de Muertos",
          ar: "يوم الموتى",
        },
        desc: {
          zh: "这是纪念的日子而不是哀悼，但同样私密。在墓园里拍家属或祭坛之前要先问。",
          hi: "यह शोक नहीं, स्मरण का दिन है, फिर भी निजी है। क़ब्रिस्तान में परिवारों या वेदियों की तस्वीर लेने से पहले पूछा जाता है।",
          es: "Es un día de recuerdo más que de duelo, pero igual de íntimo. En el panteón se pregunta antes de fotografiar a las familias o los altares.",
          ar: "يوم ذكرى لا حداد، لكنه خاصّ على أي حال. وفي المقبرة يُستأذَن قبل تصوير العائلات أو المذابح.",
        },
      },
      {
        name: {
          zh: "有弹性的时间",
          hi: "लचीला समय",
          es: "El tiempo elástico",
          ar: "الوقت المرن",
        },
        desc: {
          zh: "社交邀约说的时间是大概，晚半小时到很正常。同样的弹性不适用于工作约会。",
          hi: "सामाजिक निमंत्रण में बताया गया समय अनुमानित होता है, और आधा घंटा देर से पहुँचना सामान्य है। कारोबारी भेंट पर यही छूट लागू नहीं होती।",
          es: "En una invitación social la hora es aproximada y llegar media hora después es normal. Esa flexibilidad no vale para una cita de trabajo.",
          ar: "في الدعوة الاجتماعية تكون الساعة تقريبية، والوصول بعد نصف ساعة عادي. ولا تنطبق هذه المرونة على موعد العمل.",
        },
      },
    ],
    food: [
      {
        name: { zh: "牧人塔可", hi: "ताको आल पास्तोर", es: "Taco al pastor", ar: "تاكو آل باستور" },
        desc: {
          zh: "立式烤架上的香料猪肉，连同菠萝一起削到小玉米饼上。黎巴嫩移民带来的旋转烤肉技法，在这里本地化了。",
          hi: "खड़े भुन्ने से उतरता मसालेदार सूअर का मांस, अनानास के साथ छोटे मक्के के तोर्तिया पर। लेबनानी प्रवासियों के लाए शावर्मा तरीक़े का स्थानीय रूप।",
          es: "Cerdo adobado del trompo, rebanado junto con piña sobre tortillas pequeñas de maíz. Una versión local de la técnica del asador vertical que trajeron los migrantes libaneses.",
          ar: "لحم خنزير متبّل من سيخ عمودي، يُقشَّر مع الأناناس على خبز ذرة صغير. صيغة محلية لتقنية السيخ الدوّار التي جلبها المهاجرون اللبنانيون.",
        },
      },
      {
        name: { zh: "普埃布拉摩尔酱", hi: "मोले पोब्लानो", es: "Mole poblano", ar: "مولي بوبلانو" },
        desc: {
          zh: "二十多种材料做成的深色酱，其中有辣椒、香料和巧克力。做一次要花掉大半天。",
          hi: "बीस से अधिक सामग्रियों से बनी गहरी चटनी, जिसमें मिर्च, मसाले और चॉकलेट शामिल हैं। इसे बनाने में आधा दिन से ज़्यादा लगता है।",
          es: "Una salsa oscura de más de veinte ingredientes, entre ellos chile, especias y chocolate. Prepararlo lleva casi un día entero.",
          ar: "صلصة داكنة من أكثر من عشرين مكوّنًا، منها الفلفل والتوابل والشوكولاتة. ويستغرق إعدادها معظم اليوم.",
        },
      },
      {
        name: { zh: "玉米粽", hi: "तामाले", es: "Tamales", ar: "التامالي" },
        desc: {
          zh: "玉米面团裹进叶子里蒸熟。清早的摊子上有卖；叶子不吃。",
          hi: "मक्के का आटा पत्ते में लपेटकर भाप में पकाया जाता है। सुबह-सुबह ठेलों पर मिलता है; पत्ता खाया नहीं जाता।",
          es: "Masa de maíz envuelta en hoja y cocida al vapor. Se vende en puestos desde muy temprano; la hoja no se come.",
          ar: "عجين ذرة يُلفّ في ورقة ويُطهى بالبخار. يُباع من بسطات الصباح الباكر، والورقة لا تُؤكل.",
        },
      },
      {
        name: { zh: "波索雷汤", hi: "पोसोले", es: "Pozole", ar: "البوزولي" },
        desc: {
          zh: "用大颗玉米粒煮的汤，上桌后自己加萝卜、生菜和青柠。属于庆典菜。",
          hi: "बड़े मक्के के दानों से बना सूप, जिसे मेज़ पर मूली, सलाद और नींबू के साथ अपने हिसाब से बनाया जाता है। यह जश्न का खाना है।",
          es: "Una sopa de granos grandes de maíz que se termina en la mesa con rábano, lechuga y limón. Es un plato de fiesta.",
          ar: "شوربة من حبّات ذرة كبيرة تُكمَّل على المائدة بالفجل والخسّ والليمون. طبق احتفالي.",
        },
      },
      {
        name: { zh: "核桃酱酿辣椒", hi: "चिलेस एन नोगादा", es: "Chiles en nogada", ar: "فلفل بصلصة الجوز" },
        desc: {
          zh: "填馅辣椒浇上核桃酱，再撒石榴籽。只在八九月做，因为那时材料才同时上市。",
          hi: "भरी हुई मिर्च पर अखरोट की चटनी और अनार के दाने। यह सिर्फ़ अगस्त-सितंबर में बनता है, जब सामग्री एक साथ मिलती है।",
          es: "Un chile relleno bajo salsa de nuez y granada. Solo se hace en agosto y septiembre, cuando coinciden los ingredientes.",
          ar: "فلفل محشوّ تحت صلصة الجوز وحبّ الرمّان. لا يُصنع إلا في أغسطس وسبتمبر حين تتوافر مكوّناته معًا.",
        },
      },
      {
        name: { zh: "尤卡坦焖猪肉", hi: "कोचिनिता पिबिल", es: "Cochinita pibil", ar: "كوتشينيتا بيبيل" },
        desc: {
          zh: "用胭脂树红与酸橙腌过的猪肉，裹香蕉叶埋在地下烤熟。尤卡坦的菜。",
          hi: "अनात्तो और खट्टे संतरे में मैरिनेट किया सूअर का मांस, केले के पत्ते में ज़मीन के नीचे पकाया जाता है। युकातान का व्यंजन।",
          es: "Cerdo marinado en achiote y naranja agria, cocido bajo tierra en hoja de plátano. El plato de Yucatán.",
          ar: "لحم خنزير منقوع بالأناتو والبرتقال الحامض، يُطهى تحت الأرض في ورق الموز. طبق يوكاتان.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "墨西哥城的人类学博物馆", hi: "मेक्सिको सिटी में मानवविज्ञान संग्रहालय", es: "El Museo de Antropología en Ciudad de México", ar: "متحف الأنثروبولوجيا في مكسيكو سيتي" },
        desc: {
          zh: "前哥伦布文化的主要收藏，就在查普特佩克公园里。要留出半天。",
          hi: "कोलंबस-पूर्व संस्कृतियों का मुख्य संग्रह, चापुल्तेपेक पार्क के भीतर। आधा दिन रखें।",
          es: "La colección principal de culturas precolombinas, dentro del parque de Chapultepec. Reserva medio día.",
          ar: "المجموعة الأساسية لثقافات ما قبل كولومبوس، داخل حديقة تشابولتيبيك. خصّص نصف يوم.",
        },
      },
      {
        name: { zh: "特奥蒂瓦坎", hi: "तेओतिउआकान", es: "Teotihuacán", ar: "تيوتيهواكان" },
        desc: {
          zh: "城北的两座大金字塔与它们之间宽阔的大道。没有遮荫，要早去并戴帽子。",
          hi: "शहर के उत्तर में दो बड़े पिरामिड और उनके बीच चौड़ा मार्ग। छाया नहीं है, इसलिए जल्दी जाएँ और टोपी पहनें।",
          es: "Dos grandes pirámides y la ancha calzada entre ellas, al norte de la ciudad. No hay sombra: ve temprano y con sombrero.",
          ar: "هرمان كبيران والجادّة العريضة بينهما، شمال المدينة. لا ظلّ هناك، فاذهب باكرًا والبس قبّعة.",
        },
      },
      {
        name: { zh: "瓦哈卡周边的手工艺村", hi: "ओआहाका के शिल्प गाँव", es: "Los pueblos artesanos de Oaxaca", ar: "قرى الحرف حول واهاكا" },
        desc: {
          zh: "织造、陶器与木雕按村分工，每个村只做一样。本应用里 rebozo 与 huipil 标志的故乡。",
          hi: "बुनाई, मिट्टी के बर्तन और लकड़ी की नक़्क़ाशी गाँव-दर-गाँव बँटी है, हर गाँव एक ही काम करता है। इस ऐप की रेबोसो और विपिल पहचानों का घर।",
          es: "Tejido, cerámica y talla en madera repartidos pueblo por pueblo, cada uno con un solo oficio. La casa de las señas de rebozo y huipil de esta app.",
          ar: "النسيج والفخّار ونحت الخشب موزّعة قرية بقرية، لكلٍّ حرفة واحدة. موطن بصمتَي الريبوسو والويبيل في هذا التطبيق.",
        },
      },
      {
        name: { zh: "奇琴伊察与天然井", hi: "चिचेन इत्ज़ा और सेनोते", es: "Chichén Itzá y los cenotes", ar: "تشيتشن إيتزا والسينوتات" },
        desc: {
          zh: "金字塔，以及它周围天然形成的地下水洞。上午先去遗址、再趁热下水，是合理的顺序。",
          hi: "पिरामिड और उसके आसपास के प्राकृतिक भूमिगत जलकुंड। दोपहर से पहले जाकर फिर गर्मी में पानी में उतरना समझदारी का क्रम है।",
          es: "La pirámide y los pozos naturales a su alrededor. Ir antes del mediodía y luego meterse al agua con el calor es el orden sensato.",
          ar: "الهرم والآبار الطبيعية حوله. والذهاب قبل الظهر ثم النزول إلى الماء في الحرّ هو الترتيب المعقول.",
        },
      },
      {
        name: { zh: "瓜纳华托的街巷", hi: "गुआनाहुआतो की गलियाँ", es: "Las calles de Guanajuato", ar: "شوارع غواناخواتو" },
        desc: {
          zh: "一座建在峡谷里的彩色陡城，部分车流走地下隧道。走路就意味着爬楼梯。",
          hi: "खड्ड में बसा रंगीन और खड़ा शहर, जिसका कुछ ट्रैफ़िक नीचे सुरंगों से गुज़रता है। यहाँ चलने का मतलब सीढ़ियाँ हैं।",
          es: "Una ciudad empinada y de colores metida en una cañada, con parte del tráfico por túneles subterráneos. Caminar aquí significa escaleras.",
          ar: "مدينة ملوّنة شديدة الانحدار داخل واد، وجزء من حركة سيّاراتها يمرّ في أنفاق تحتها. والمشي فيها يعني الدرج.",
        },
      },
      {
        name: { zh: "铜峡谷火车", hi: "कॉपर कैन्यन ट्रेन", es: "El tren de las Barrancas del Cobre", ar: "قطار وادي النحاس" },
        desc: {
          zh: "穿越马德雷山脉的铁路，一整天都是桥梁与隧道。这片峡谷系统比大峡谷还宽。",
          hi: "सिएरा मादरे को पार करती रेल लाइन, पूरा दिन पुलों और सुरंगों का। यह कैन्यन तंत्र ग्रैंड कैन्यन से चौड़ा है।",
          es: "Una línea que cruza la Sierra Madre, un día entero de puentes y túneles. El sistema de cañones es más ancho que el Gran Cañón.",
          ar: "خطّ يعبر سييرا مادري، يوم كامل من الجسور والأنفاق. ومنظومة الأودية هذه أعرض من الغراند كانيون.",
        },
      },
      {
        name: { zh: "帝王蝶越冬林", hi: "मोनार्क तितली के जंगल", es: "Los bosques de la mariposa monarca", ar: "غابات فراشة المونارك" },
        desc: {
          zh: "十一月到三月，数百万只蝴蝶落进冷杉林，把树枝压弯。在那里要保持安静。",
          hi: "नवंबर से मार्च तक लाखों तितलियाँ देवदार के जंगल में बैठती हैं और अपने भार से डालियाँ झुका देती हैं। वहाँ चुप रहना होता है।",
          es: "De noviembre a marzo millones de mariposas se posan en el bosque de oyamel y doblan las ramas con su peso. Allí se guarda silencio.",
          ar: "من نوفمبر إلى مارس تحطّ ملايين الفراشات في غابة التنّوب فتُحني الأغصان بثقلها. وهناك يُلتزَم الصمت.",
        },
      },
    ],
  },
  "south-korea": {
    whenNote: {
      zh: "四月到五月、十月到十一月。四月里樱花以一周为间隔自南向北推进；十月天空是一年中最清澈的，山也开始转色。六月底到七月是梅雨，八月又湿又三十三度。冬天干燥却严酷，北部能到零下十度。",
      hi: "अप्रैल-मई और अक्टूबर-नवंबर। अप्रैल में चेरी के फूल हफ़्ते-हफ़्ते उत्तर की ओर बढ़ते हैं; अक्टूबर में आसमान साल का सबसे साफ़ होता है और पहाड़ रंग बदलते हैं। जून के अंत और जुलाई में मानसून रहता है, और अगस्त 33 डिग्री पर उमस भरा होता है। सर्दी सूखी पर कठोर है, उत्तर में शून्य से दस नीचे तक।",
      es: "Abril-mayo y octubre-noviembre. En abril el cerezo avanza hacia el norte de semana en semana; en octubre el cielo está en su punto más limpio del año y la montaña cambia de color. Finales de junio y julio son el monzón, y agosto es húmedo a 33°C. El invierno es seco pero duro, hasta diez bajo cero en el norte.",
      ar: "أبريل-مايو وأكتوبر-نوفمبر. في أبريل يتقدّم أزهار الكرز شمالًا أسبوعًا بأسبوع؛ وفي أكتوبر تكون السماء أصفى ما تكون في السنة وتتبدّل ألوان الجبال. وأواخر يونيو ويوليو موسم الأمطار، وأغسطس رطب عند 33 درجة. والشتاء جافّ لكنه قاسٍ، ويبلغ عشر درجات تحت الصفر في الشمال.",
    },
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "穿着讲究整洁；上身遮、下身短很常见，反过来则少见：低胸和露肩不多。进寺庙要遮肩盖膝。进屋、进韩屋、进席地而坐的餐厅都要脱鞋，所以好穿脱的鞋和没破洞的袜子很实用。",
          hi: "पहनावा सुथरा होता है; ऊपर ढका और नीचे छोटा सामान्य है, उल्टा कम: गहरा गला या खुला कंधा कम दिखता है। मंदिर में कंधे और घुटने ढके जाते हैं। घर, हानोक और ज़मीन पर बैठने वाले रेस्तराँ में जूते उतारे जाते हैं, इसलिए आसानी से निकलने वाले जूते और बिना छेद के मोज़े काम आसान करते हैं।",
          es: "El vestir es pulcro; cubierto arriba y corto abajo no llama la atención, al revés sí: un escote profundo o un hombro al aire son raros. En un templo se cubren hombros y rodillas. Los zapatos se quitan en las casas, en las hanok y en los restaurantes de suelo, así que un calzado fácil de sacar y calcetines sin agujeros ayudan.",
          ar: "اللباس مرتّب؛ التغطية في الأعلى والقِصر في الأسفل أمر عادي، والعكس أقلّ: فالياقة الغائرة والكتف العاري نادران. وتُغطّى الأكتاف والركب في المعبد. وتُخلع الأحذية في البيوت وبيوت الهانوك والمطاعم ذات الجلوس الأرضي، فحذاء سهل الخلع وجوارب بلا ثقوب يسهّلان الأمر.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "微微鞠躬是基本礼节；若要握手，左手托住右腕或右肘。递接钱、卡、礼物和酒水都用双手。年龄决定称呼方式，所以初次见面被问年纪不是好奇，而是在确定该怎么跟你说话。",
          hi: "हल्का झुकना बुनियादी अभिवादन है; हाथ मिलाना हो तो बायाँ हाथ दाईं कलाई या कोहनी को सहारा देता है। पैसा, कार्ड, उपहार और पेय दोनों हाथों से दिए-लिए जाते हैं। उम्र तय करती है कि कौन किसे कैसे संबोधित करे, इसलिए मुलाक़ात में उम्र पूछा जाना जिज्ञासा नहीं, आपसे कैसे बात करनी है यह तय करने का तरीक़ा है।",
          es: "Una leve inclinación es el saludo básico; si se da la mano, la izquierda sostiene la muñeca o el codo derechos. El dinero, las tarjetas, los regalos y las bebidas se dan y se reciben con las dos manos. La edad decide el trato, así que que te pregunten la edad al conocerte no es curiosidad sino la forma de saber cómo hablarte.",
          ar: "الانحناء الخفيف هو التحية الأساسية؛ وإن صافحت، تسند اليد اليسرى الرسغَ أو المرفقَ الأيمن. ويُعطى المال والبطاقات والهدايا والمشروبات ويُؤخذ بكلتا اليدين. والعمر يحدّد صيغة المخاطبة، فسؤالك عن عمرك عند التعارف ليس فضولًا بل طريقة لمعرفة كيف يُحدَّث إليك.",
        },
      },
      {
        name: {
          zh: "账单与小费",
          hi: "बिल और टिप",
          es: "La cuenta y la propina",
          ar: "الحساب والبقشيش",
        },
        desc: {
          zh: "不兴给小费，留下的钱可能会被追着还给你。账在出门时到柜台结，不在桌上付。一群人吃饭通常由一个人请客而不是分摊，下次换别人请。",
          hi: "टिप का रिवाज़ नहीं और छोड़ा हुआ पैसा पीछे से लौटाया जा सकता है। बिल मेज़ पर नहीं, बाहर निकलते समय काउंटर पर चुकाया जाता है। समूह में बिल बाँटने के बजाय आमतौर पर एक व्यक्ति पूरा देता है, और अगली बार कोई और।",
          es: "La propina no es costumbre y el dinero que dejas puede salir detrás de ti. La cuenta se paga en el mostrador al salir, no en la mesa. En grupo suele pagar una sola persona en vez de dividir, y la próxima vez paga otra.",
          ar: "البقشيش ليس عادة، وقد يُلحق بك المال الذي تتركه. ويُدفع الحساب عند الكاشير أثناء الخروج لا على الطاولة. وفي المجموعة يدفع شخص واحد عادةً بدل التقسيم، ويدفع غيره في المرة التالية.",
        },
      },
      {
        name: {
          zh: "鞋",
          hi: "जूते",
          es: "Los zapatos",
          ar: "الأحذية",
        },
        desc: {
          zh: "进家门、传统韩屋和席地而坐的餐厅都要脱鞋。地面抬高的地方就是那条线。",
          hi: "घर, पारंपरिक हानोक और ज़मीन पर बैठने वाले भोजनालयों में जूते उतर जाते हैं। जहाँ फ़र्श ऊँचा होता है, वही सीमा है।",
          es: "Los zapatos se quitan en una casa, en un hanok tradicional y en los restaurantes donde se come en el suelo. Donde el suelo se eleva, esa es la línea.",
          ar: "تُخلع الأحذية في البيت والهانوك التقليدي والمطاعم التي يُجلَس فيها على الأرض. وحيث ترتفع الأرضية يكون الحدّ.",
        },
      },
      {
        name: {
          zh: "斟酒与喝酒",
          hi: "डालना और पीना",
          es: "Servir y beber",
          ar: "الصبّ والشرب",
        },
        desc: {
          zh: "自己的杯子不自己倒，而是倒给对方。和长辈同席喝酒时，头要略微转开。",
          hi: "अपना गिलास ख़ुद नहीं भरते, सामने वाले का भरते हैं। बुज़ुर्ग के पास बैठकर पीते समय सिर थोड़ा बग़ल कर लिया जाता है।",
          es: "No te llenas tu propio vaso sino el del otro. Al beber junto a alguien mayor, se gira un poco la cabeza.",
          ar: "لا تملأ كأسك بل كأس الآخر. وعند الشرب بجوار من هو أكبر سنًّا تُدار الرأس قليلًا جانبًا.",
        },
      },
    ],
    food: [
      {
        name: { zh: "泡菜", hi: "किमची", es: "Kimchi", ar: "الكيمتشي" },
        desc: {
          zh: "腌渍、加香料后发酵的蔬菜，有数百种做法。每餐都在桌上，不算一道菜。",
          hi: "नमक और मसालों के साथ किण्वित की गई सब्ज़ियाँ, सैकड़ों रूपों में। हर भोजन में मेज़ पर रहती है और इसे व्यंजन नहीं गिना जाता।",
          es: "Verduras saladas, especiadas y fermentadas, en cientos de versiones. Está en la mesa en cada comida y no cuenta como plato.",
          ar: "خضار تُملَّح وتُتبَّل وتُخمَّر، بمئات الأشكال. توجد على المائدة في كل وجبة ولا تُحسَب طبقًا.",
        },
      },
      {
        name: { zh: "拌饭", hi: "बिबिमबाप", es: "Bibimbap", ar: "بيبيمباب" },
        desc: {
          zh: "蔬菜、肉与鸡蛋分别摆在米饭上，再用辣椒酱拌开。用石锅时，底下会结出锅巴。",
          hi: "सब्ज़ियाँ, मांस और अंडा चावल पर अलग-अलग सजाए जाते हैं और मिर्च की चटनी के साथ मिलाए जाते हैं। पत्थर के कटोरे में तली की परत कुरकुरी हो जाती है।",
          es: "Verduras, carne y huevo dispuestos por separado sobre arroz y mezclados con pasta de chile. En cuenco de piedra, el fondo se tuesta.",
          ar: "خضار ولحم وبيض تُرتَّب منفصلة فوق الأرز وتُخلَط بمعجون الفلفل. وفي الوعاء الحجري تتقرمش القاعدة.",
        },
      },
      {
        name: { zh: "烤肉与排骨", hi: "बुल्गोगी और गाल्बी", es: "Bulgogi y galbi", ar: "البولغوغي والغالبي" },
        desc: {
          zh: "在嵌进餐桌的炉子上烤的腌肉。照规矩要用生菜叶包着，加蒜和酱。",
          hi: "मेज़ में लगे ग्रिल पर पकाया गया मैरिनेट मांस। रिवाज है इसे सलाद-पत्ते में लहसुन और चटनी के साथ लपेटना।",
          es: "Carne marinada hecha en una parrilla empotrada en la mesa. La costumbre es envolverla en hoja de lechuga con ajo y pasta.",
          ar: "لحم منقوع يُشوى على شوّاية مثبّتة في المائدة. والعادة لفّه في ورقة خسّ مع الثوم والمعجون.",
        },
      },
      {
        name: { zh: "辣炒年糕", hi: "त्तोकबोक्की", es: "Tteokbokki", ar: "التوكبوكي" },
        desc: {
          zh: "圆柱形年糕在甜辣酱里慢煮。街头摊子上最常见的一盘。",
          hi: "बेलनाकार चावल-केक मीठी-तीखी चटनी में पकाए जाते हैं। सड़क के ठेलों की सबसे आम थाली।",
          es: "Cilindros de pastel de arroz guisados en una salsa dulce y picante. El plato más común del puesto callejero.",
          ar: "أسطوانات كعك الأرز تُطهى في صلصة حلوة حارّة. أشهر أطباق بسطات الشارع.",
        },
      },
      {
        name: { zh: "参鸡汤", hi: "सामगयेतांग", es: "Samgyetang", ar: "سامغيتانغ" },
        desc: {
          zh: "整只童子鸡塞进人参与米，煮成汤。在夏天最热的日子里喝，道理是以热制热。",
          hi: "जिनसेंग और चावल से भरा पूरा मुर्ग़ा, शोरबे में। गर्मियों के सबसे गरम दिनों में खाया जाता है, तर्क यह कि गर्मी का जवाब गर्मी से।",
          es: "Un pollo joven entero relleno de ginseng y arroz, en caldo. Se toma en los días más calurosos del verano, con la lógica de combatir el calor con calor.",
          ar: "دجاجة صغيرة كاملة محشوّة بالجينسنغ والأرز في مرق. تُؤكل في أشدّ أيام الصيف حرًّا، بمنطق مواجهة الحرّ بالحرّ.",
        },
      },
      {
        name: { zh: "小菜", hi: "बानचान", es: "Banchan", ar: "البانتشان" },
        desc: {
          zh: "随主菜一起上桌的小碟，免费而且常常续。碟数多少，看得出这桌有多认真。",
          hi: "मुख्य व्यंजन के साथ आने वाली छोटी तश्तरियाँ, मुफ़्त और अक्सर फिर से भरी जाने वाली। इनकी संख्या बताती है कि मेज़ कितनी गंभीर है।",
          es: "Los platillos que acompañan al principal, gratuitos y a menudo repuestos. Cuántos hay dice lo seria que es la mesa.",
          ar: "الأطباق الصغيرة التي تأتي مع الطبق الرئيسي، مجانية وتُملأ مرارًا. وعددها يدلّ على جدّية المائدة.",
        },
      },
    ],
    doThere: [
      {
        name: { zh: "首尔的北村与宫殿", hi: "सियोल में बुकचोन और महल", es: "Bukchon y los palacios en Seúl", ar: "بوكتشون والقصور في سيول" },
        desc: {
          zh: "一片沿坡而建的传统韩屋街区，就在宫殿旁边。穿韩服的人可以免费入宫。",
          hi: "पारंपरिक हानोक घरों का ढलान पर बसा मोहल्ला, महल के परिसर से सटा हुआ। हानबोक पहनने वालों को महल में मुफ़्त प्रवेश मिलता है।",
          es: "Un barrio en cuesta de casas hanok tradicionales junto al recinto del palacio. Quien va en hanbok entra gratis al palacio.",
          ar: "حيّ منحدر من بيوت الهانوك التقليدية بجوار حرم القصر. ومن يرتدي الهانبوك يدخل القصر مجانًا.",
        },
      },
      {
        name: { zh: "庆州", hi: "ग्योंगजू", es: "Gyeongju", ar: "غيونغجو" },
        desc: {
          zh: "旧都，封土墓、湖与寺院散落在城中。像一座没有围墙的露天博物馆。",
          hi: "पुरानी राजधानी, जहाँ टीला-क़ब्रें, झील और मंदिर शहर भर में बिखरे हैं। जैसे बिना दीवारों का खुला संग्रहालय।",
          es: "La antigua capital, con túmulos funerarios, un lago y templos repartidos por la ciudad. Como un museo al aire libre sin muros.",
          ar: "العاصمة القديمة، وفيها أضرحة مرتفعة وبحيرة ومعابد منتشرة في المدينة. كأنها متحف مفتوح بلا أسوار.",
        },
      },
      {
        name: { zh: "济州岛与汉拿山", hi: "जेजू द्वीप और हल्लासान", es: "La isla de Jeju y el Hallasan", ar: "جزيرة جيجو وهالّاسان" },
        desc: {
          zh: "一座火山岛，有沿岸步道和中央那座死火山口。海女潜水的传统仍在延续。",
          hi: "ज्वालामुखीय द्वीप, जिसमें तटीय पैदल मार्ग और बीच में बुझा हुआ क्रेटर है। समुद्र में गोता लगाने वाली महिलाओं की परंपरा आज भी चलती है।",
          es: "Una isla volcánica con rutas costeras a pie y un cráter apagado en el centro. La tradición de las mujeres buceadoras continúa.",
          ar: "جزيرة بركانية فيها مسارات مشي ساحلية وفوّهة خامدة في وسطها. وما زال تقليد الغوّاصات قائمًا.",
        },
      },
      {
        name: { zh: "釜山的甘川与海岸", hi: "बुसान में गमचेओन और तट", es: "Gamcheon y la costa en Busan", ar: "غامتشون والساحل في بوسان" },
        desc: {
          zh: "沿山坡层层而上的彩色街区，下面就是鱼市。这座城市挤在山与海之间。",
          hi: "पहाड़ी ढलान पर सीढ़ीदार चढ़ता रंगीन मोहल्ला और नीचे मछली बाज़ार। शहर पहाड़ और समुद्र के बीच दबा हुआ है।",
          es: "Un barrio de colores escalonado por la ladera con la lonja de pescado abajo. La ciudad está encajada entre la montaña y el mar.",
          ar: "حيّ ملوّن يتدرّج على سفح التلّ وتحته سوق السمك. والمدينة محشورة بين الجبل والبحر.",
        },
      },
      {
        name: { zh: "雪岳山国立公园", hi: "सेओराक्सान राष्ट्रीय उद्यान", es: "El parque nacional Seoraksan", ar: "منتزه سيوراكسان الوطني" },
        desc: {
          zh: "花岗岩峰与寺院，十月里叶子自北向南转色。周末步道会很挤。",
          hi: "ग्रेनाइट की चोटियाँ और मंदिर, और अक्टूबर में पत्ते उत्तर से दक्षिण की ओर रंग बदलते हैं। सप्ताहांत पर रास्ते भीड़ भरे रहते हैं।",
          es: "Picos de granito y templos, con las hojas cambiando de norte a sur en octubre. Los senderos se llenan los fines de semana.",
          ar: "قمم غرانيتية ومعابد، وتتبدّل ألوان الأوراق من الشمال إلى الجنوب في أكتوبر. وتزدحم الدروب في عطلات الأسبوع.",
        },
      },
      {
        name: { zh: "安东的传统村落", hi: "आंदोंग का पारंपरिक गाँव", es: "La aldea tradicional de Andong", ar: "قرية أندونغ التقليدية" },
        desc: {
          zh: "一座至今仍有人居住的古村，木屋建在河湾上。假面舞的传统出自这里。",
          hi: "आज भी बसा हुआ ऐतिहासिक गाँव, नदी के मोड़ पर लकड़ी के घर। मुखौटा-नृत्य की परंपरा यहीं से आती है।",
          es: "Una aldea histórica todavía habitada, de casas de madera en un recodo del río. De aquí viene la tradición de la danza de máscaras.",
          ar: "قرية تاريخية ما زالت مأهولة، ببيوت خشبية على منعطف النهر. ومنها جاء تقليد رقصة الأقنعة.",
        },
      },
      {
        name: { zh: "边境地带参访", hi: "सीमा क्षेत्र का दौरा", es: "Una visita a la zona fronteriza", ar: "جولة في المنطقة الحدودية" },
        desc: {
          zh: "非军事区，从首尔出发半天。必须带身份证件，路线与拍照规定都很严。",
          hi: "असैन्यीकृत पट्टी, सियोल से आधे दिन की दूरी पर। पहचान-पत्र अनिवार्य है और रास्ते तथा तस्वीरों के नियम सख़्त हैं।",
          es: "La franja desmilitarizada, a medio día de Seúl. Hace falta identificación y las normas de ruta y fotografía son estrictas.",
          ar: "الشريط المنزوع السلاح، على بعد نصف يوم من سيول. الهوية إلزامية، وقواعد المسار والتصوير صارمة.",
        },
      },
    ],
  },
  // --- Şehri olan dokuz ülke: yalnızca ay şeridi metni -----------------
  turkiye: {
    whenNote: {
      zh: "四月到五月、九月到十月最稳。七八月的海岸把三十五度和人潮一起带来，同样的日子里中部安纳托利亚是干热。东部的冬天很硬，卡帕多奇亚在雪下像是另一个地方。伊斯坦布尔任何月份都能走，只是十一月到三月多雨多风。",
      hi: "अप्रैल-मई और सितंबर-अक्टूबर सबसे संतुलित हैं। जुलाई-अगस्त में तट 35 डिग्री और भीड़ दोनों एक साथ लाता है, जबकि उन्हीं दिनों मध्य अनातोलिया सूखा-गर्म रहता है। पूर्व में सर्दी कठोर होती है, और कपादोकिया बर्फ़ के नीचे बिलकुल दूसरी जगह लगता है। इस्तांबुल किसी भी महीने में चलता है, बस नवंबर से मार्च तक बरसाती और हवादार रहता है।",
      es: "Abril-mayo y septiembre-octubre son lo más estable. En julio y agosto la costa trae a la vez 35°C y la multitud, mientras que Anatolia central es calor seco esos mismos días. El invierno es duro en el este y Capadocia parece otro lugar bajo la nieve. Estambul funciona cualquier mes, aunque de noviembre a marzo es lluvioso y ventoso.",
      ar: "أبريل-مايو وسبتمبر-أكتوبر أكثر الفترات اتزانًا. وفي يوليو وأغسطس يجلب الساحل 35 درجة والزحام معًا، بينما يكون وسط الأناضول حارًّا جافًّا في الأيام نفسها. والشتاء قاسٍ في الشرق، وتبدو كابادوكيا مكانًا آخر تحت الثلج. وإسطنبول تصلح في أي شهر، غير أن ما بين نوفمبر ومارس ممطر وعاصف.",
    },
    food: [
      {
        name: {
          zh: "曼蒂饺",
          hi: "मांती",
          es: "Mantı",
          ar: "المانتي",
        },
        desc: {
          zh: "小到能放进掌心的肉馅面饺，煮熟后浇上蒜酸奶和焦化黄油。面皮擀得多薄，是厨娘的手艺标志。",
          hi: "हथेली में समा जाने लायक़ छोटे क़ीमा-भरे पकौड़े उबाले जाते हैं, ऊपर लहसुनी दही और भुना मक्खन डाला जाता है। आटा कितना बारीक़ है, यही पकाने वाले की पहचान मानी जाती है।",
          es: "Paquetitos de masa lo bastante pequeños para caber en la palma, rellenos de carne picada, hervidos y cubiertos de yogur con ajo y mantequilla tostada. Lo fina que sea la masa es la firma de quien cocina.",
          ar: "عجينة صغيرة تكفي راحة اليد محشوّة باللحم المفروم، تُسلق ويُسكب فوقها لبن بالثوم وزبدة مُحمّرة. ورِقّة العجين هي توقيع الطاهية.",
        },
      },
      {
        name: {
          zh: "土耳其肉馅薄饼",
          hi: "लहमाजुन",
          es: "Lahmacun",
          ar: "اللحم بعجين",
        },
        desc: {
          zh: "纸一样薄的面饼抹上肉馅、辣椒和欧芹，在石窑里几分钟就烤好。挤上柠檬、放上芝麻菜，卷起来吃。",
          hi: "काग़ज़-सी पतली रोटी पर क़ीमा, मिर्च और अजमोद फैलाकर पत्थर के तंदूर में मिनटों में सेंका जाता है। नींबू निचोड़कर, रॉकेट पत्ते रखकर, लपेटकर खाया जाता है।",
          es: "Carne picada, pimiento y perejil extendidos sobre una masa fina como el papel y horneados en horno de piedra en minutos. Se exprime limón, se pone rúcula y se come enrollado.",
          ar: "لحم مفروم وفلفل وبقدونس تُفرد على عجين رقيق كالورق وتُخبز في فرن حجري خلال دقائق. يُعصر عليها الليمون ويُوضع الجرجير وتُلفّ لتؤكل.",
        },
      },
      {
        name: {
          zh: "番茄青椒炒蛋",
          hi: "मेनेमेन",
          es: "Menemen",
          ar: "المنمن",
        },
        desc: {
          zh: "尖椒和番茄用油炒到软烂，再打进鸡蛋。要炒老还是要留汁，是餐桌上最经久的争论。",
          hi: "हरी लंबी मिर्च और टमाटर तेल में गलने तक पकाए जाते हैं, ऊपर अंडे तोड़े जाते हैं। यह जमा हुआ हो या बहता हुआ — मेज़ की सबसे पुरानी बहस यही है।",
          es: "Pimientos verdes largos y tomates cocinados en aceite hasta deshacerse, con huevos cascados encima. Si debe quedar cuajado o jugoso es la discusión más vieja de la mesa.",
          ar: "فلفل أخضر طويل وطماطم تُطهى بالزيت حتى تذوب، ثم يُكسر فوقها البيض. وهل يُترك متماسكًا أم سائلًا؟ ذاك أقدم جدال على المائدة.",
        },
      },
      {
        name: {
          zh: "橄榄油冷菜",
          hi: "ज़ैतून-तेल के व्यंजन",
          es: "Los platos al aceite de oliva",
          ar: "أطباق زيت الزيتون",
        },
        desc: {
          zh: "朝鲜蓟、四季豆、葡萄叶卷和酿茄子，用橄榄油煮好后放凉吃。这是爱琴海菜系的骨架，大多不含肉。",
          hi: "आर्टिचोक, हरी फलियाँ, अंगूर-पत्ते के रोल और भरे बैंगन — ज़ैतून तेल में पकाकर ठंडे खाए जाते हैं। यही ईजियन रसोई की रीढ़ है और अधिकतर में माँस नहीं होता।",
          es: "Alcachofa, judías verdes, hojas de parra rellenas y berenjena rellena, cocinadas en aceite de oliva y comidas frías. Son la columna de la cocina egea y en su mayoría no llevan carne.",
          ar: "خرشوف وفاصولياء خضراء وورق عنب محشي وباذنجان محشي، تُطهى بزيت الزيتون وتُؤكل باردة. هذا عمود المطبخ الإيجي، ومعظمه بلا لحم.",
        },
      },
      {
        name: {
          zh: "土耳其船形烤饼",
          hi: "पीदे",
          es: "Pide",
          ar: "البيدة",
        },
        desc: {
          zh: "面团擀成小船形，里面放肉馅、奶酪或风干牛肉后烘烤。切条用手拿着吃，没人等叉子。",
          hi: "नाव के आकार में बेली गई रोटी में क़ीमा, पनीर या सूखा गोमांस भरकर सेंका जाता है। पट्टियों में काटकर हाथ से उठाया जाता है, काँटे का इंतज़ार कोई नहीं करता।",
          es: "Masa abierta en forma de barca y horneada con carne picada, queso o cecina dentro. Se corta en tiras y se coge con la mano; nadie espera un tenedor.",
          ar: "عجين يُفرد على شكل قارب ويُخبز بداخله لحم مفروم أو جبن أو بسطرمة. يُقطّع شرائح ويُؤخذ باليد، ولا أحد ينتظر شوكة.",
        },
      },
      {
        name: {
          zh: "酥丝奶酪甜点",
          hi: "कुनेफ़े",
          es: "Künefe",
          ar: "الكنافة",
        },
        desc: {
          zh: "细丝酥皮里夹无盐奶酪，在铜盘里两面煎透，趁热浇糖浆。奶酪能拉出丝，被看作现做的证明。",
          hi: "बारीक़ सेवइयों के बीच बिना नमक का पनीर रखकर ताँबे की थाली में दोनों तरफ़ सेंका जाता है, गरम रहते ही चाशनी डाली जाती है। पनीर का तार खिंचना ताज़गी की निशानी मानी जाती है।",
          es: "Pasta en hebras rellena de queso sin sal, dorada por ambas caras en una bandeja de cobre y bañada en almíbar en caliente. Que el queso se estire en hilos se lee como señal de que es recién hecho.",
          ar: "عجين مفتول يُحشى بجبن غير مملّح ويُحمّر على وجهيه في صينية نحاسية ثم يُسقى بالقطر ساخنًا. وتمطّط الجبن خيوطًا دليل أنها طازجة.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "清晨的苏丹艾哈迈德区",
          hi: "सुबह-सुबह सुल्तानअहमत",
          es: "Sultanahmet a primera hora",
          ar: "السلطان أحمد في ساعة مبكّرة",
        },
        desc: {
          zh: "圣索菲亚、托普卡帕宫和地下水宫相距不过几百米。开门就到可以躲开排队和正午人潮；托普卡帕的后宫要另买票。",
          hi: "हागिया सोफ़िया, तोपकापी और बेसिलिका सिस्टर्न कुछ सौ मीटर के भीतर हैं। दरवाज़े खुलते ही पहुँचना क़तार और दोपहर की भीड़ दोनों से बचाता है; तोपकापी के हरम का टिकट अलग लगता है।",
          es: "Santa Sofía, Topkapı y la Cisterna Basílica están a unos cientos de metros entre sí. Llegar al abrir las puertas evita la cola y el gentío del mediodía; el harén de Topkapı pide entrada aparte.",
          ar: "آيا صوفيا وتوبكابي وصهريج البازيليك تفصلها مئات الأمتار. والوصول مع فتح الأبواب يتجنّب الطابور وزحمة الظهيرة؛ وحرملك توبكابي يحتاج تذكرة منفصلة.",
        },
      },
      {
        name: {
          zh: "大巴扎与香料市场",
          hi: "ग्रैंड बाज़ार और मसाला बाज़ार",
          es: "El Gran Bazar y el Bazar de las Especias",
          ar: "السوق المسقوف وسوق التوابل",
        },
        desc: {
          zh: "六百年历史的有顶街巷网络，地毯、铜器与布料至今各聚在自己的商栈里。讲价是惯例，第一个价钱很少是最终价钱。",
          hi: "छह सौ साल पुराना ढका हुआ गलियों का जाल, जहाँ क़ालीन, ताँबा और कपड़ा आज भी अपने-अपने सरायों में इकट्ठा होते हैं। मोल-भाव रिवाज़ है, और पहला दाम शायद ही आख़िरी होता है।",
          es: "Una red de calles cubiertas de seiscientos años, donde alfombra, cobre y tela siguen agrupados en sus propios patios. Regatear es costumbre y el primer precio rara vez es el último.",
          ar: "شبكة أزقّة مسقوفة عمرها ستّمئة عام، لا يزال فيها السجّاد والنحاس والقماش يتجمّع كلٌّ في خانه. والمساومة عادة، وأول سعر نادرًا ما يكون الأخير.",
        },
      },
      {
        name: {
          zh: "博斯普鲁斯渡轮",
          hi: "बोस्फ़ोरस पर फ़ेरी",
          es: "Un ferri por el Bósforo",
          ar: "عبّارة في البوسفور",
        },
        desc: {
          zh: "市营渡轮不是观光船而是公共交通：用同一张交通卡，票价只是零头。坐上层甲板，一趟就看遍海边宅邸和两块大陆。",
          hi: "शहर की फ़ेरी पर्यटक नाव नहीं, सार्वजनिक परिवहन है: वही यात्रा कार्ड चलता है और किराया कई गुना कम। ऊपरी डेक पर बैठिए, एक ही फेरे में किनारे की हवेलियाँ और दोनों महाद्वीप दिख जाते हैं।",
          es: "Los ferris de línea son transporte público, no barcos turísticos: vale la misma tarjeta y el billete cuesta una fracción. Sentarse en la cubierta alta enseña las casonas de la orilla y los dos continentes en una sola travesía.",
          ar: "عبّارات خطوط المدينة وسيلة نقل عام لا قوارب سياحية: تعمل بالبطاقة نفسها وبجزء من الأجرة. والجلوس على السطح العلوي يُريك قصور الضفّة والقارّتين في عبور واحد.",
        },
      },
      {
        name: {
          zh: "卡帕多奇亚的山谷",
          hi: "कप्पादोकिया की घाटियाँ",
          es: "Los valles de Capadocia",
          ar: "وديان كبادوكيا",
        },
        desc: {
          zh: "鸽子谷、红谷和伊赫拉拉谷都可徒步，沿途是凿在岩石里的教堂和地下城。热气球要看风向，随时可能取消。",
          hi: "कबूतर, लाल और इहलारा घाटियाँ पैदल पार की जा सकती हैं; रास्ते में चट्टान में तराशे गिरजाघर और भूमिगत शहर हैं। गुब्बारे की उड़ान हवा पर निर्भर है, रद्द होने की गुंजाइश हमेशा रहती है।",
          es: "Los valles de las Palomas, Rojo e Ihlara se recorren a pie, con iglesias excavadas en la roca y ciudades subterráneas por el camino. Los vuelos en globo dependen del viento y siempre pueden cancelarse.",
          ar: "يمكن قطع وديان الحمام والأحمر وإهلارا سيرًا، وعلى الطريق كنائس منحوتة في الصخر ومدن تحت الأرض. ورحلات المناطيد رهن الريح، والإلغاء وارد دائمًا.",
        },
      },
      {
        name: {
          zh: "以弗所与帕加马",
          hi: "इफ़िसुस और पेर्गमोन",
          es: "Éfeso y Pérgamo",
          ar: "أفسس وبرغامون",
        },
        desc: {
          zh: "大理石街道、图书馆立面和能容两万五千人的剧场仍然矗立。几乎没有遮荫；带帽子和水，清晨或傍晚更轻松。",
          hi: "संगमरमर की सड़क, पुस्तकालय का अग्रभाग और पच्चीस हज़ार लोगों का रंगमंच आज भी खड़े हैं। छाया लगभग नहीं है; टोपी और पानी साथ रखें, सुबह या तीसरे पहर जाना आसान रहता है।",
          es: "La calle de mármol, la fachada de la biblioteca y un teatro para veinticinco mil siguen en pie. Apenas hay sombra; lleva sombrero y agua, y ve temprano o al caer la tarde.",
          ar: "شارع الرخام وواجهة المكتبة ومسرح يتّسع لخمسة وعشرين ألفًا ما زالت قائمة. ولا ظلّ يُذكر؛ خذ قبّعة وماءً، واذهب باكرًا أو في العصر.",
        },
      },
      {
        name: {
          zh: "棉花堡与希拉波利斯",
          hi: "पामुक्कले और हिएरापोलिस",
          es: "Pamukkale y Hierápolis",
          ar: "باموكّالي وهيرابوليس",
        },
        desc: {
          zh: "石灰岩梯田要赤脚走上去，不准穿鞋。顶上是古城和泉水池，午后的光把台地染成橙色。",
          hi: "चूना-पत्थर की सीढ़ियाँ ऊपर जाते समय नंगे पाँव पार की जाती हैं, जूते मना हैं। ऊपर प्राचीन नगर और झरने का कुंड है, और दोपहर बाद की रोशनी इन्हें नारंगी कर देती है।",
          es: "Las terrazas de caliza se suben descalzo; el calzado no está permitido. Arriba están la ciudad antigua y una piscina de manantial, y la luz de la tarde vuelve naranjas las terrazas.",
          ar: "تُقطع المدرّجات الكلسية حافي القدمين صعودًا، والأحذية ممنوعة. وفي الأعلى المدينة الأثرية وبِركة من نبع، وضوء العصر يصبغ المدرّجات بالبرتقالي.",
        },
      },
      {
        name: {
          zh: "吕基亚海岸",
          hi: "लिशियन तट",
          es: "La costa licia",
          ar: "الساحل الليكي",
        },
        desc: {
          zh: "从费特希耶到安塔利亚的海岸上排列着古代港口城、岩墓和海湾。吕基亚之路是有标记的步道；走完要几周，但可以只走其中一天。",
          hi: "फ़ेतिये से अंताल्या तक के तट पर प्राचीन बंदरगाह नगर, चट्टानी क़ब्रें और खाड़ियाँ क़तार में हैं। लिशियन वे एक चिह्नित पगडंडी है; पूरा रास्ता हफ़्तों का है, पर एक दिन के हिस्से भी चले जा सकते हैं।",
          es: "Entre Fethiye y Antalya la costa alinea ciudades portuarias antiguas, tumbas excavadas en la roca y calas. La Vía Licia es un sendero señalizado; entero lleva semanas, pero se pueden caminar tramos de un día.",
          ar: "بين فتحية وأنطاليا يصطفّ على الساحل مدن موانئ قديمة ومقابر منحوتة في الصخر وخلجان. ودرب ليكيا مسار مُعلَّم؛ قطعه كاملًا يستغرق أسابيع، لكن يمكن السير في مقاطع ليوم واحد.",
        },
      },
    ],
    etiquette: [
      {
        name: {
          zh: "清真寺里的穿着",
          hi: "मस्जिद में पहनावा",
          es: "Vestir en una mezquita",
          ar: "اللباس في المسجد",
        },
        desc: {
          zh: "进门脱鞋，肩膀和膝盖要遮住，女性包头。门口免费提供头巾与围裙，不必自带。",
          hi: "दरवाज़े पर जूते उतरते हैं, कंधे और घुटने ढके रहते हैं और महिलाएँ सिर ढकती हैं। प्रवेश पर दुपट्टा और लपेटने वाला घाघरा मुफ़्त मिलता है, इसलिए साथ लाना ज़रूरी नहीं।",
          es: "Los zapatos se quitan en la puerta, hombros y rodillas van cubiertos y las mujeres se cubren el pelo. En la entrada prestan pañuelo y falda gratis, así que no hace falta llevarlos.",
          ar: "تُخلع الأحذية عند الباب، ويبقى الكتفان والركبتان مغطّيين، وتغطّي النساء شعورهنّ. ويُقدَّم الحجاب والتنورة مجانًا عند المدخل، فلا حاجة لإحضارهما.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "初次见面握手，熟人之间贴面两下。对长辈要亲手背再贴到额头，节庆时尤其如此。异性之间握手并非在所有圈子里通行，等对方先伸手比较稳妥。",
          hi: "परिचय पर हाथ मिलाया जाता है; परिचित से दो बार गाल मिलाए जाते हैं। बड़ों का हाथ चूमकर माथे से लगाया जाता है, ख़ासकर त्योहार पर। विपरीत लिंग से हाथ मिलाना हर हलक़े में रिवाज़ नहीं, इसलिए हाथ बढ़ाए जाने का इंतज़ार सुरक्षित है।",
          es: "Apretón de manos al presentarse y dos besos con alguien conocido. A un mayor se le besa la mano y se lleva a la frente, sobre todo en las fiestas religiosas. Dar la mano entre hombres y mujeres no es costumbre en todos los círculos: esperar a que te la tiendan es lo seguro.",
          ar: "مصافحة عند التعارف، وقبلتان على الخدّين مع من تعرفه. وتُقبَّل يد الكبير وتُرفع إلى الجبين، خاصة في العيد. والمصافحة بين الجنسين ليست عادة في كل الأوساط، فانتظار أن تُمدّ اليد هو الأسلم.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "餐厅留账单的一成现金，放在桌上而不是加在卡上。出租车和咖啡凑个整就够。",
          hi: "रेस्तराँ में बिल का दस प्रतिशत नक़द, मेज़ पर छोड़ा जाता है, कार्ड में जोड़ा नहीं जाता। टैक्सी और कॉफ़ी के लिए रक़म पूरी कर देना काफ़ी है।",
          es: "En un restaurante, un diez por ciento en efectivo dejado en la mesa y no añadido a la tarjeta. Para un taxi o un café basta con redondear.",
          ar: "في المطعم عشرة بالمئة نقدًا تُترك على الطاولة لا تُضاف إلى البطاقة. ويكفي تقريب المبلغ في سيارة الأجرة والقهوة.",
        },
      },
      {
        name: {
          zh: "请你喝茶",
          hi: "चाय की पेशकश",
          es: "El té que te ofrecen",
          ar: "دعوة الشاي",
        },
        desc: {
          zh: "店里或家里端上来的茶是待客，不是生意。接下来是礼貌的做法；道过谢后放着不喝也不算失礼。",
          hi: "दुकान या घर में आई चाय मेहमाननवाज़ी है, सौदा नहीं। इसे स्वीकार करना शिष्ट माना जाता है, और शुक्रिया कहकर गिलास छोड़ देना भी ठीक है।",
          es: "El té en una tienda o en una casa es hospitalidad, no una venta. Aceptarlo es lo cortés, y dejar el vaso sin tocar después de dar las gracias también está bien.",
          ar: "الشاي في المحل أو البيت ضيافة لا بيع. وقبوله هو المجاملة، وترك الكأس دون شرب بعد الشكر لا بأس به أيضًا.",
        },
      },
      {
        name: {
          zh: "室内脱鞋",
          hi: "घर में जूते",
          es: "Zapatos dentro de casa",
          ar: "الحذاء داخل البيت",
        },
        desc: {
          zh: "进屋不穿鞋，门口备着拖鞋。这件事不等主人开口就自己做。",
          hi: "घर के भीतर जूते नहीं पहने जाते; दरवाज़े पर चप्पलें रखी रहती हैं। यह बिना कहे ख़ुद किया जाता है।",
          es: "No se entra con zapatos en una casa; en la puerta esperan unas zapatillas. Esto se hace sin que nadie lo pida.",
          ar: "لا يُدخَل البيت بالحذاء؛ وتنتظر الشباشب عند الباب. ويُفعل هذا دون أن يُطلَب.",
        },
      },
    ],
  },
  france: {
    whenNote: {
      zh: "五月到六月与九月。八月巴黎人把城市腾空：多数小店关门，海边却正相反，挤得满满当当。九月开始采收葡萄，天气仍然温和，博物馆的队伍也短了。十二月东部摆起圣诞市集；除此之外，冬天灰暗而白昼短促。",
      hi: "मई-जून और सितंबर। अगस्त में पेरिस के लोग शहर ख़ाली कर देते हैं: अधिकतर छोटी दुकानें बंद रहती हैं जबकि तट इसके उलट भरा रहता है। सितंबर में अंगूर की फ़सल शुरू होती है, हवा अब भी नरम रहती है और संग्रहालयों की क़तारें छोटी हो जाती हैं। दिसंबर में पूर्व में क्रिसमस बाज़ार लगते हैं; बाक़ी सर्दी धूसर और छोटे दिनों वाली है।",
      es: "Mayo-junio y septiembre. En agosto los parisinos vacían la ciudad: la mayoría de los comercios pequeños cierran mientras la costa va al revés, abarrotada. Septiembre trae la vendimia, el aire sigue templado y las colas de los museos se acortan. En diciembre aparecen los mercados navideños en el este; por lo demás el invierno es gris y de días cortos.",
      ar: "مايو-يونيو وسبتمبر. في أغسطس يُفرغ الباريسيون مدينتهم: تُغلق معظم المحال الصغيرة بينما يفعل الساحل العكس فيمتلئ. وفي سبتمبر يبدأ قطاف العنب، ويبقى الجوّ معتدلًا وتقصر طوابير المتاحف. وفي ديسمبر تُقام أسواق الميلاد في الشرق؛ وما عدا ذلك فالشتاء رمادي قصير النهار.",
    },
    food: [
      {
        name: {
          zh: "可颂与维也纳酥点",
          hi: "क्रोसां और वियनोज़री",
          es: "Cruasán y bollería",
          ar: "الكرواسان والمعجّنات",
        },
        desc: {
          zh: "黄油一层层叠进面团再醒发；做得好的外酥内似蜂巢。早晨站着吃，配咖啡。",
          hi: "आटे में परत-दर-परत मक्खन मोड़कर रखा जाता है; अच्छा बना हो तो बाहर कुरकुरा और भीतर मधुमक्खी के छत्ते जैसा छिद्रदार होता है। सुबह खड़े-खड़े, कॉफ़ी के साथ।",
          es: "Mantequilla plegada capa a capa en la masa y dejada reposar; uno bueno queda crujiente por fuera y alveolado por dentro. Se toma de pie por la mañana, con café.",
          ar: "زبدة تُطوى في العجين طبقةً طبقة ثم يرتاح؛ والجيّد منه مقرمش من الخارج ومسامي كخليّة النحل من الداخل. يُؤخذ واقفًا صباحًا مع القهوة.",
        },
      },
      {
        name: {
          zh: "荞麦薄饼",
          hi: "गलेत",
          es: "Galette",
          ar: "الغاليت",
        },
        desc: {
          zh: "布列塔尼的荞麦薄饼：咸口、灰色、很薄。里面放鸡蛋、火腿和奶酪，四边折起；与甜可丽饼不同，它顶一顿饭。",
          hi: "ब्रिटनी का कुट्टू का क्रेप: नमकीन, धूसर और पतला। भीतर अंडा, हैम और पनीर रखकर चारों किनारे मोड़े जाते हैं; मीठे क्रेप से अलग, यह पूरा भोजन है।",
          es: "La crepe de alforfón de Bretaña: salada, grisácea y fina. Dentro van huevo, jamón y queso, y se doblan los cuatro bordes; a diferencia de la crepe dulce, hace las veces de comida.",
          ar: "كريب الحنطة السوداء في بريتاني: مالح، رماديّ، رقيق. يُوضع فيه بيض وجامبون وجبن وتُطوى حوافه الأربع؛ وخلافًا للكريب الحلو يقوم مقام وجبة.",
        },
      },
      {
        name: {
          zh: "勃艮第红酒炖牛肉",
          hi: "बोफ़ बुर्गिन्यों",
          es: "Bœuf bourguignon",
          ar: "بوف بورغينيون",
        },
        desc: {
          zh: "牛肉配洋葱和蘑菇，在红酒里小火慢炖数小时。本是勃艮第的乡村菜，后来进了餐厅菜单。",
          hi: "गोमांस को लाल शराब में प्याज़ और मशरूम के साथ घंटों धीमी आँच पर पकाया जाता है। यह बरगंडी का गाँव का खाना था, बाद में रेस्तराँ की सूची में पहुँचा।",
          es: "Ternera estofada durante horas en vino tinto con cebolla y champiñones a fuego lento. Nació como cocina de pueblo en Borgoña y pasó a las cartas de restaurante.",
          ar: "لحم بقر يُطهى ساعات على نار هادئة في نبيذ أحمر مع بصل وفطر. بدأ طبخًا قرويًا في بورغوندي ثم انتقل إلى قوائم المطاعم.",
        },
      },
      {
        name: {
          zh: "马赛鱼汤",
          hi: "बुयाबेस",
          es: "Bullabesa",
          ar: "البويابيس",
        },
        desc: {
          zh: "马赛渔民的汤：卖不掉的礁石鱼，加藏红花和茴香慢煮。先上汤配面包，鱼随后单独上一盘。",
          hi: "मार्से के मछुआरों का सूप: जो चट्टानी मछलियाँ बिकीं नहीं, उन्हें केसर और सौंफ़ के साथ उबाला जाता है। पहले शोरबा रोटी के साथ आता है, मछली बाद में अलग थाली में।",
          es: "La sopa de los pescadores de Marsella: el pescado de roca que no se vendió, hervido con azafrán e hinojo. Primero llega el caldo con pan y después el pescado en plato aparte.",
          ar: "حساء صيّادي مرسيليا: سمك الصخور الذي لم يُبَع، يُغلى بالزعفران والشمر. يأتي المرق أولًا مع الخبز، ثم السمك بعده في طبق منفصل.",
        },
      },
      {
        name: {
          zh: "融化奶酪餐",
          hi: "पिघले पनीर की मेज़",
          es: "La mesa del queso fundido",
          ar: "مائدة الجبن المذاب",
        },
        desc: {
          zh: "阿尔卑斯的冬季食物：整轮奶酪在火边融化后刮到土豆和腌菜上，或在锅里化开蘸面包。大家在桌边一起做，不等人上菜。",
          hi: "आल्प्स का सर्दियों का खाना: पनीर का पहिया आग पर पिघलाकर आलू और अचार पर खुरचा जाता है, या बर्तन में पिघलाकर उसमें रोटी डुबोई जाती है। मेज़ पर सब मिलकर पकाते हैं, परोसे जाने का इंतज़ार नहीं होता।",
          es: "Comida de invierno en los Alpes: una rueda de queso fundida al fuego y raspada sobre patatas y encurtidos, o derretida en una olla para mojar pan. Se cocina en la mesa entre todos; nadie espera a que le sirvan.",
          ar: "طعام الشتاء في الألب: عجلة جبن تُذاب على النار وتُكشط فوق البطاطس والمخلّل، أو تُذاب في قِدر ليُغمس فيها الخبز. يُطهى على المائدة معًا، ولا أحد ينتظر أن يُخدَم.",
        },
      },
      {
        name: {
          zh: "翻转苹果塔",
          hi: "तार्त तातां",
          es: "Tarta Tatin",
          ar: "تارت تاتان",
        },
        desc: {
          zh: "苹果用黄油和糖焦糖化，盖上面皮烤好后把盘子倒扣。名字来自据说不小心把它做反了的两姐妹。",
          hi: "सेब मक्खन और चीनी में कैरेमल किए जाते हैं, ऊपर आटा ढककर सेंकने के बाद थाली उलट दी जाती है। नाम उन दो बहनों से आया है जिन्होंने कथित तौर पर इसे ग़लती से उलटा बनाया था।",
          es: "Manzanas caramelizadas en mantequilla y azúcar, cubiertas con masa y volcadas al salir del horno. Lleva el nombre de dos hermanas que, se dice, la hornearon del revés por accidente.",
          ar: "تفّاح يُكرمل بالزبدة والسكر ويُغطّى بالعجين، ثم تُقلب الصينية بعد الخَبز. سُمّي على أختين يُقال إنهما خبزتاه مقلوبًا بالخطأ.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "卢浮宫与奥赛博物馆",
          hi: "लूव्र और ओरसे",
          es: "El Louvre y el Orsay",
          ar: "اللوفر وأورسيه",
        },
        desc: {
          zh: "把两座挤进同一天会很累；卢浮宫一次看一翼，奥赛一次看一层。奥赛原是火车站，十九世纪的绘画都在同一屋顶下。",
          hi: "दोनों को एक ही दिन में ठूँसना थका देता है; लूव्र एक विंग और ओरसे एक मंज़िल लेकर देखना ठीक रहता है। ओरसे पुराना रेलवे स्टेशन है और उन्नीसवीं सदी की चित्रकला एक ही छत के नीचे रखता है।",
          es: "Meter los dos en un día agota; el Louvre se ve mejor por alas y el Orsay por plantas. El Orsay, antigua estación de tren, reúne el siglo XIX bajo un mismo techo.",
          ar: "حشر الاثنين في يوم واحد مُرهِق؛ يُزار اللوفر جناحًا جناحًا وأورسيه طابقًا طابقًا. وأورسيه، وهو محطة قطار سابقة، يجمع القرن التاسع عشر تحت سقف واحد.",
        },
      },
      {
        name: {
          zh: "玛黑区与塞纳河畔",
          hi: "मारे और सेन का किनारा",
          es: "El Marais y la orilla del Sena",
          ar: "الماريه وضفّة السين",
        },
        desc: {
          zh: "玛黑区的小街保留着战前肌理，孚日广场和带庭院的宅邸都在其间。河畔有一段禁车，可一路步行到西岱岛。",
          hi: "मारे की सँकरी गलियाँ युद्ध-पूर्व बुनावट बचाए हुए हैं; प्लास दे वोज़ और आँगन वाली हवेलियाँ यहीं हैं। नदी किनारे का एक हिस्सा वाहनों के लिए बंद है और पैदल सीधे इल दे ला सिते तक ले जाता है।",
          es: "Las calles estrechas del Marais conservan su trama de antes de la guerra, con la Place des Vosges y los palacetes con patio. Parte de la orilla está cerrada al tráfico y lleva andando hasta la Île de la Cité.",
          ar: "تحتفظ أزقّة الماريه الضيّقة بنسيج ما قبل الحرب، وفيها ساحة الفوج والقصور ذات الأفنية. وجزء من الضفّة مغلق أمام السيارات ويصل سيرًا إلى جزيرة السيتيه.",
        },
      },
      {
        name: {
          zh: "凡尔赛",
          hi: "वर्साय",
          es: "Versalles",
          ar: "فرساي",
        },
        desc: {
          zh: "花园比宫殿更大：运河、两座特里亚农和王后村步行走不完，可以租自行车。宫殿本身临近中午会非常拥挤。",
          hi: "बाग़ ही बड़ा हिस्सा है: नहर, त्रियानों और रानी का गाँव पैदल पूरे नहीं होते, साइकिल किराए पर मिलती है। महल दोपहर तक बहुत भीड़भाड़ वाला हो जाता है।",
          es: "El jardín es la mitad más grande: el canal, los Trianones y la aldea de la reina no se abarcan a pie y se pueden alquilar bicicletas. El palacio se llena mucho hacia el mediodía.",
          ar: "الحديقة هي النصف الأكبر: القناة والتريانونان وقرية الملكة أبعد من أن تُقطع سيرًا، وتُستأجر الدرّاجات. أما القصر نفسه فيزدحم كثيرًا قرب الظهيرة.",
        },
      },
      {
        name: {
          zh: "卢瓦尔河城堡",
          hi: "लोआर के शातो",
          es: "Los castillos del Loira",
          ar: "قصور اللوار",
        },
        desc: {
          zh: "河畔排列着几十座文艺复兴城堡，香波堡、舍农索和维朗德里最为人知。之间铺有自行车道，一天看两座并不吃力。",
          hi: "नदी के किनारे दर्जनों पुनर्जागरण शातो हैं; शांबोर, शेनोंसो और विलांद्री सबसे जाने-पहचाने। इनके बीच साइकिल मार्ग बना है, और एक दिन में दो क़िले आराम से देखे जा सकते हैं।",
          es: "Decenas de castillos renacentistas jalonan el río, con Chambord, Chenonceau y Villandry entre los más conocidos. Hay una ruta ciclista entre ellos y dos castillos caben bien en un día.",
          ar: "عشرات القصور من عصر النهضة تصطفّ على النهر، أشهرها شامبور وشينونسو وفيلاندري. ويمتدّ بينها مسار للدرّاجات، ويتّسع اليوم لقصرين براحة.",
        },
      },
      {
        name: {
          zh: "普罗旺斯的村庄",
          hi: "प्रोवांस के गाँव",
          es: "Los pueblos de Provenza",
          ar: "قرى بروفانس",
        },
        desc: {
          zh: "吕贝隆的石头村庄建在山顶；村与村之间需要开车，公交很少。薰衣草从六月底开到七月中，到八月多半已经收割。",
          hi: "लुबेरों के पत्थर के गाँव पहाड़ियों पर बसे हैं; इनके बीच कार चाहिए, बसें कम हैं। लैवेंडर जून के अंत से जुलाई के मध्य तक खिलता है, अगस्त तक अधिकतर कट चुका होता है।",
          es: "Los pueblos de piedra del Luberon se asientan en lo alto; entre ellos hace falta coche y los autobuses escasean. La lavanda florece de finales de junio a mediados de julio y en agosto ya está casi toda segada.",
          ar: "تقوم قرى الحجر في اللوبيرون على قمم التلال؛ ويلزم بينها سيارة، والحافلات نادرة. ويزهر الخزامى من أواخر يونيو إلى منتصف يوليو، وفي أغسطس يكون أكثره قد حُصد.",
        },
      },
      {
        name: {
          zh: "圣米歇尔山",
          hi: "मों-सें-मिशेल",
          es: "Mont-Saint-Michel",
          ar: "مون سان ميشيل",
        },
        desc: {
          zh: "潮汐岛上的修道院俯瞰欧洲潮差最大的海域之一。退潮后可以走上沙滩，但独自前往很危险；傍晚人群散去，岛上就空了。",
          hi: "ज्वारीय द्वीप पर बना मठ यूरोप के सबसे बड़े ज्वार-भाटा अंतरों में से एक के सामने है। पानी हटने पर रेत के मैदान पर चला जा सकता है, पर अकेले जाना ख़तरनाक है; शाम को भीड़ छँटते ही द्वीप ख़ाली हो जाता है।",
          es: "La abadía, en su isla mareal, mira a una de las mayores carreras de marea de Europa. Cuando el agua se retira se puede caminar por la arena, aunque no en solitario: es peligroso. Al atardecer la multitud se disuelve y la isla se vacía.",
          ar: "يطلّ الدير على جزيرته المدّية على واحد من أكبر فوارق المدّ والجزر في أوروبا. وحين ينحسر الماء يمكن السير على السهول الرملية، لكن لا وحدك فذلك خطر؛ وفي المساء تتفرّق الحشود وتخلو الجزيرة.",
        },
      },
      {
        name: {
          zh: "集市日",
          hi: "बाज़ार के दिन",
          es: "Los días de mercado",
          ar: "أيام السوق",
        },
        desc: {
          zh: "每座小镇每周有一两个集市日，清早摆摊、近午收摊。奶酪、橄榄和应季蔬菜都在这里，这是看懂一个镇子节奏最简单的办法。",
          hi: "हर क़स्बे में हफ़्ते में एक-दो बाज़ार के दिन होते हैं, सुबह जल्दी लगते हैं और दोपहर तक समेट लिए जाते हैं। पनीर, ज़ैतून और मौसमी सब्ज़ियाँ यहीं मिलती हैं, और क़स्बे की लय देखने का यह सबसे आसान तरीक़ा है।",
          es: "Cada pueblo tiene uno o dos días de mercado por semana, montado temprano y recogido hacia el mediodía. Allí están el queso, las aceitunas y lo que da la temporada, y es la forma más fácil de ver el ritmo del pueblo.",
          ar: "لكل بلدة يوم سوق أو يومان في الأسبوع، يُنصب باكرًا ويُطوى قرب الظهيرة. فيه الجبن والزيتون وما في الموسم، وهو أسهل طريق لرؤية إيقاع البلدة.",
        },
      },
    ],
    etiquette: [
      {
        name: {
          zh: "教堂里的穿着",
          hi: "चर्च में पहनावा",
          es: "Vestir en una iglesia",
          ar: "اللباس في الكنيسة",
        },
        desc: {
          zh: "仍在举行礼拜的教堂里，肩膀与膝盖要遮住，帽子要摘下。就算是游客多的教堂，弥撒时间也要安静。",
          hi: "जिन गिरजाघरों में आज भी उपासना होती है, वहाँ कंधे और घुटने ढके रहते हैं और टोपी उतारी जाती है। पर्यटक वाले गिरजाघरों में भी प्रार्थना के समय चुप्पी अपेक्षित है।",
          es: "En las iglesias que siguen en uso, hombros y rodillas van cubiertos y el sombrero se quita. Incluso en las más turísticas se espera silencio durante la misa.",
          ar: "في الكنائس التي ما زالت تُقام فيها الصلوات يبقى الكتفان والركبتان مغطّيين وتُخلع القبّعة. وحتى في المزدحمة بالسيّاح يُنتظر الصمت أثناء القدّاس.",
        },
      },
      {
        name: {
          zh: "先问好",
          hi: "पहले अभिवादन",
          es: "Saluda antes de hablar",
          ar: "السلام أولًا",
        },
        desc: {
          zh: "进店、进面包房、进电梯先说 bonjour，再开口问事。省掉这一句，比问题本身更失礼。",
          hi: "दुकान, बेकरी या लिफ़्ट में घुसते ही पहले bonjour कहा जाता है, फिर बात की जाती है। इसे छोड़ देना उस सवाल से ज़्यादा रूखा लगता है जो आप पूछने वाले थे।",
          es: "En una tienda, una panadería o un ascensor se dice bonjour primero y se pregunta después. Saltárselo suena más brusco que la pregunta misma.",
          ar: "في المحل والمخبز والمصعد يُقال bonjour أولًا ثم يُسأل. وتجاوزها يبدو أفظّ من السؤال نفسه.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "服务费依法已含在账单里，不必另给。若觉得满意，凑个两三欧元是惯常的表示。",
          hi: "क़ानूनन सेवा शुल्क बिल में शामिल है, इसलिए अलग से कुछ देना ज़रूरी नहीं। संतुष्ट हों तो दो-तीन यूरो छोड़ना आम तरीक़ा है।",
          es: "El servicio va incluido por ley, así que no hace falta nada extra. Si quedaste contento, un par de euros es el gesto habitual.",
          ar: "الخدمة مشمولة بالقانون، فلا يلزم شيء إضافي. وإن أعجبك المكان فتَرْك يورو أو اثنين هو المعتاد.",
        },
      },
      {
        name: {
          zh: "餐桌上",
          hi: "मेज़ पर",
          es: "En la mesa",
          ar: "على المائدة",
        },
        desc: {
          zh: "手放在桌面上，而不是放在腿上。面包放桌上而不是碟子里，随餐一起吃。",
          hi: "हाथ मेज़ पर रहते हैं, गोद में नहीं। रोटी प्लेट पर नहीं, मेज़ पर रखी जाती है और खाने के साथ खाई जाती है।",
          es: "Las manos van sobre la mesa, no en el regazo. El pan se deja en la mesa y no en un plato, y se come con la comida.",
          ar: "تبقى اليدان فوق المائدة لا في الحِجر. ويُوضع الخبز على المائدة لا في الطبق، ويُؤكل مع الطعام.",
        },
      },
      {
        name: {
          zh: "店里的规矩",
          hi: "दुकान का तरीक़ा",
          es: "Cómo funciona una tienda",
          ar: "نظام المتجر",
        },
        desc: {
          zh: "在集市和果蔬店不自己挑拣，要请店家拿。小店里橱窗中的东西都有次序，不插队。出门说 au revoir，和进门说 bonjour 一样是本分。",
          hi: "बाज़ार और सब्ज़ी की दुकान पर सामान ख़ुद नहीं छुआ जाता, दुकानदार से माँगा जाता है। छोटी दुकान में शोकेस की हर चीज़ की अपनी बारी है और क़तार नहीं तोड़ी जाती। निकलते समय au revoir कहना उतना ही अपेक्षित है जितना घुसते समय bonjour।",
          es: "En un mercado o una frutería no se toca el género: se pide. En una tienda pequeña todo lo del escaparate tiene su turno y no se cuela nadie. Decir au revoir al salir se espera tanto como bonjour al entrar.",
          ar: "في السوق أو عند الخضري لا تلمس البضاعة بنفسك، بل تطلبها. وفي المحل الصغير لكل ما في الواجهة دوره ولا يُتخطّى الطابور. وقول au revoir عند الخروج متوقَّع بقدر bonjour عند الدخول.",
        },
      },
    ],
  },
  japan: {
    whenNote: {
      zh: "三月底到四月看樱花，十一月看红枫。两段都是最美也最挤的时候；十一月略微安静，天空也更清。六月是梅雨，八月湿热三十五度，九月有台风的可能。四月底到五月初的黄金周里，国内交通与住宿都会满。",
      hi: "मार्च के अंत और अप्रैल में चेरी के फूल, नवंबर में लाल मेपल। दोनों सबसे सुंदर और सबसे भीड़भाड़ वाले हैं; नवंबर थोड़ा शांत रहता है और आसमान ज़्यादा साफ़। जून त्सुयु की बारिश है, अगस्त 35 डिग्री पर उमस भरा, और सितंबर में तूफ़ान का ख़तरा रहता है। अप्रैल के अंत और मई की शुरुआत के गोल्डन वीक में घरेलू यात्रा और ठहरने की जगह भर जाती है।",
      es: "Finales de marzo y abril para los cerezos, noviembre para el arce rojo. Ambos son lo más bonito y lo más concurrido; noviembre está algo más tranquilo y el cielo más limpio. Junio es la lluvia tsuyu, agosto es húmedo a 35°C y septiembre trae riesgo de tifón. Durante la Golden Week de finales de abril y principios de mayo, el transporte interno y el alojamiento se llenan.",
      ar: "أواخر مارس وأبريل لأزهار الكرز، ونوفمبر للقيقب الأحمر. وكلاهما الأجمل والأكثر ازدحامًا؛ ونوفمبر أهدأ قليلًا وسماؤه أصفى. ويونيو موسم أمطار التسويو، وأغسطس رطب عند 35 درجة، وسبتمبر يحمل احتمال الأعاصير. وفي الأسبوع الذهبي بين أواخر أبريل وأوائل مايو يمتلئ النقل الداخلي وأماكن الإقامة.",
    },
    food: [
      {
        name: {
          zh: "寿司",
          hi: "सुशी",
          es: "Sushi",
          ar: "السوشي",
        },
        desc: {
          zh: "醋饭上放生鱼；手艺不在鱼，而在饭的温度与松紧。在板前是一口一个，用手拿也可以。",
          hi: "सिरके वाले चावल पर कच्ची मछली रखी जाती है; कारीगरी मछली से ज़्यादा चावल की गर्माहट और दबाव में है। काउंटर पर यह एक कौर है, और हाथ से उठाना भी ठीक है।",
          es: "Pescado crudo sobre arroz avinagrado; el oficio está menos en el pescado que en la temperatura y la presión del arroz. En la barra es un solo bocado, y cogerlo con la mano está bien.",
          ar: "سمك نيّئ يُوضع فوق أرز مخلّل بالخل؛ والحرفة في حرارة الأرز وضغطه أكثر منها في السمك. على الطاولة هو لقمة واحدة، وتناوله باليد مقبول.",
        },
      },
      {
        name: {
          zh: "拉面",
          hi: "रामेन",
          es: "Ramen",
          ar: "الرامن",
        },
        desc: {
          zh: "面条浸在熬了几小时的肉汤或鱼汤里；每个地方有自己的汤底和咸度。吃得快，出声也不算失礼。",
          hi: "घंटों उबाले गए माँस या मछली के शोरबे में नूडल्स; हर इलाक़े का अपना शोरबा और अपना नमक है। जल्दी खाया जाता है, और आवाज़ करना दोष नहीं माना जाता।",
          es: "Fideos en un caldo cocido durante horas a partir de carne o pescado; cada región tiene su fondo y su punto de sal. Se come deprisa, y sorber no es un defecto.",
          ar: "نودلز في مرق يُغلى ساعات من اللحم أو السمك؛ ولكل إقليم مرقه وملحه. يُؤكل سريعًا، وارتشافه بصوت ليس عيبًا.",
        },
      },
      {
        name: {
          zh: "御好烧",
          hi: "ओकोनोमियाकी",
          es: "Okonomiyaki",
          ar: "الأوكونوميياكي",
        },
        desc: {
          zh: "卷心菜和面糊在铁板上煎成的厚饼。名字意思是\"随你喜欢\"：放什么由吃的人挑，很多店就在桌上的铁板自己煎。",
          hi: "पत्तागोभी और घोल से तवे पर बनी मोटी नमकीन रोटी। नाम का अर्थ है \"जो आपको पसंद हो\": भरावन खाने वाला चुनता है, और कई जगह मेज़ में लगे तवे पर ख़ुद ही पकाता है।",
          es: "Una torta salada y gruesa de col y masa hecha en plancha. El nombre significa \"lo que te guste\": quien come elige lo que lleva, y en muchos sitios lo cocina él mismo en la plancha de la mesa.",
          ar: "فطيرة مالحة سميكة من الملفوف والعجين تُطهى على صفيحة ساخنة. والاسم يعني \"ما تحب\": الآكل يختار الحشو، وفي أماكن كثيرة يطهوها بنفسه على الصفيحة المثبتة في الطاولة.",
        },
      },
      {
        name: {
          zh: "天妇罗",
          hi: "तेंपुरा",
          es: "Tempura",
          ar: "التمبورا",
        },
        desc: {
          zh: "虾和蔬菜裹上冰凉的稀面糊短时油炸；外衣要薄而几乎无色。蘸盐或清淡的汁吃。",
          hi: "झींगे और सब्ज़ियाँ बर्फ़-ठंडे पतले घोल में डुबोकर थोड़ी देर तली जाती हैं; परत हल्की और लगभग बेरंग रहनी चाहिए। नमक या हल्की चटनी के साथ खाया जाता है।",
          es: "Gambas y verduras rebozadas en una masa muy fría y ligera y fritas brevemente; la capa debe quedar fina y casi incolora. Se come con sal o una salsa suave.",
          ar: "جمبري وخضار تُغمس في عجين سائل مثلّج وتُقلى سريعًا؛ ويجب أن تبقى الطبقة رقيقة تكاد تكون بلا لون. تُؤكل بالملح أو بصلصة خفيفة.",
        },
      },
      {
        name: {
          zh: "荞麦面",
          hi: "सोबा",
          es: "Soba",
          ar: "السوبا",
        },
        desc: {
          zh: "荞麦面条；冬天泡在热汤里，夏天盛在木屉上配蘸汁。最后会把煮面的水当饮品端上来。",
          hi: "कुट्टू के नूडल्स; सर्दियों में गरम शोरबे में, गर्मियों में लकड़ी की ट्रे पर ठंडे, साथ में डुबोने की चटनी। अंत में नूडल्स उबालने का पानी पेय की तरह परोसा जाता है।",
          es: "Fideos de alforfón; calientes en caldo en invierno, fríos en bandeja de madera en verano con una salsa para mojar. Al final se sirve como bebida el agua en que se cocieron.",
          ar: "نودلز الحنطة السوداء؛ ساخنة في مرق شتاءً، وباردة على صينية خشبية صيفًا مع صلصة للغمس. ويُقدَّم في النهاية ماء سلقها كمشروب.",
        },
      },
      {
        name: {
          zh: "和菓子与抹茶",
          hi: "वागाशी और मात्चा",
          es: "Wagashi y matcha",
          ar: "الواغاشي والماتشا",
        },
        desc: {
          zh: "用豆沙和米粉做的小点心，随季节换形状和颜色。先吃点心，用来平衡茶的苦。",
          hi: "फलियों की लेई और चावल के आटे से बनी छोटी मिठाइयाँ, जो मौसम के साथ आकार और रंग बदलती हैं। चाय की कड़वाहट संतुलित करने के लिए मिठाई पहले खाई जाती है।",
          es: "Dulces pequeños de pasta de judía y harina de arroz que cambian de forma y color con la estación. El dulce se come primero, para equilibrar el amargor del té.",
          ar: "حلويات صغيرة من معجون الفاصولياء ودقيق الأرز تتبدّل أشكالها وألوانها مع الفصول. تُؤكل الحلوى أولًا لموازنة مرارة الشاي.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "京都的寺庙",
          hi: "क्योतो के मंदिर",
          es: "Los templos de Kioto",
          ar: "معابد كيوتو",
        },
        desc: {
          zh: "金阁寺、龙安寺和伏见稻荷的千本鸟居可以一天走完，但要七点出发。伏见越往上人越少，走到山顶约两小时。",
          hi: "किंकाकु-जी, र्योआन-जी और फ़ुशिमी इनारी के तोरण एक दिन में समा सकते हैं, बशर्ते सात बजे शुरू करें। फ़ुशिमी में जितना ऊपर चढ़ें भीड़ उतनी कम; चोटी तक दो घंटे।",
          es: "Kinkaku-ji, Ryoan-ji y las puertas de Fushimi Inari caben en un día si empiezas a las siete. En Fushimi la gente va quedando atrás cuanto más subes; la cima está a dos horas.",
          ar: "يتّسع اليوم لكينكاكو-جي وريوآن-جي وبوّابات فوشيمي إيناري إن بدأت في السابعة. وفي فوشيمي تخفّ الحشود كلّما صعدت؛ والقمّة على بُعد ساعتين.",
        },
      },
      {
        name: {
          zh: "按街区步行东京",
          hi: "मोहल्ले-दर-मोहल्ले टोक्यो",
          es: "Caminar Tokio por barrios",
          ar: "المشي في طوكيو حيًّا حيًّا",
        },
        desc: {
          zh: "这座城市无法整体游览：谷中的旧木屋街巷、下北泽的二手店和明治神宫的林地，各自需要一天。地铁都能到。",
          hi: "शहर को समूचा घूमना मुमकिन नहीं: यानाका की पुरानी लकड़ी की गलियाँ, शिमोकितज़ावा की सेकंड-हैंड दुकानें और मेइजी जिंगू का जंगल — हर एक को अपना दिन चाहिए। मेट्रो हर जगह पहुँचती है।",
          es: "La ciudad no se abarca entera: las viejas calles de madera de Yanaka, las tiendas de segunda mano de Shimokitazawa y el bosque de Meiji Jingu piden cada uno su día. El metro llega a todos.",
          ar: "لا تُزار المدينة ككلّ: شوارع ياناكا الخشبية القديمة، ومحال شيموكيتازاوا المستعملة، وغابة مَيجي جينغو، كلٌّ يطلب يومه. والمترو يصل إليها جميعًا.",
        },
      },
      {
        name: {
          zh: "坐新干线换地方",
          hi: "शिंकानसेन से इलाक़ा बदलना",
          es: "Cambiar de región en shinkansen",
          ar: "تبديل الإقليم بالشينكانسن",
        },
        desc: {
          zh: "东京到京都两小时十五分，分秒不差。若要跑多座城市，从境外买的铁路通票比单张票便宜，另有自由席车厢。",
          hi: "टोक्यो से क्योतो दो घंटे पंद्रह मिनट, मिनट के हिसाब से। कई शहर घूमने हों तो विदेश से ख़रीदा रेल पास अलग-अलग टिकटों से सस्ता पड़ता है, और बिना आरक्षण वाले डिब्बे भी होते हैं।",
          es: "De Tokio a Kioto, dos horas y cuarto, al minuto. Si vas a moverte entre varias ciudades, el abono de tren comprado desde el extranjero sale más barato que los billetes sueltos, y además hay vagones sin reserva.",
          ar: "من طوكيو إلى كيوتو ساعتان وربع، بالدقيقة. وإن كنت تتنقّل بين مدن عدّة فبطاقة القطار المشتراة من الخارج أرخص من التذاكر المفردة، وثمّة عربات بلا حجز أيضًا.",
        },
      },
      {
        name: {
          zh: "温泉",
          hi: "ओनसेन",
          es: "El onsen",
          ar: "الأونسن",
        },
        desc: {
          zh: "泡火山温泉是日常习惯。入池前必须坐着先洗净，不穿泳衣，毛巾不下水；有些地方至今不接待有纹身的人。",
          hi: "ज्वालामुखीय झरने के पानी में नहाना रोज़मर्रा की आदत है। कुंड में उतरने से पहले बैठकर नहाना ज़रूरी है, तैराकी के कपड़े नहीं पहने जाते और तौलिया पानी में नहीं जाता; कुछ जगहों पर गोदना आज भी स्वीकार नहीं।",
          es: "Bañarse en agua de manantial volcánico es una costumbre diaria. Hay que lavarse sentado antes de entrar, no se usa bañador y la toalla no entra en el agua; los tatuajes aún no se admiten en algunos sitios.",
          ar: "الاستحمام في ماء الينابيع البركانية عادة يومية. يجب الاغتسال جالسًا قبل الدخول، ولا يُلبس لباس سباحة، ولا تدخل المنشفة الماء؛ والوشم لا يزال مرفوضًا في بعض الأماكن.",
        },
      },
      {
        name: {
          zh: "奈良与宫岛",
          hi: "नारा और मियाजिमा",
          es: "Nara y Miyajima",
          ar: "نارا وميّاجيما",
        },
        desc: {
          zh: "两地都有自由走动的鹿，被视为神使；有卖鹿饼，但别手里拎着袋子。宫岛海上的鸟居随潮水或立在水中或立在沙上。",
          hi: "दोनों जगह हिरण खुले घूमते हैं और पवित्र माने जाते हैं; खिलाने के बिस्किट बिकते हैं, पर हाथ में थैली न रखें। मियाजिमा का समुद्री तोरण ज्वार के हिसाब से कभी पानी में, कभी सूखी रेत पर खड़ा होता है।",
          es: "En ambos los ciervos andan sueltos y se consideran sagrados; venden galletas para darles, pero no lleves una bolsa en la mano. La puerta marina de Miyajima queda en el agua o sobre la arena según la marea.",
          ar: "في كليهما تسرح الغزلان حرّة وتُعدّ مقدّسة؛ وتُباع بسكويتات لإطعامها، لكن لا تحمل كيسًا بيدك. وبوّابة ميّاجيما البحرية تقف في الماء أو على الرمل تبعًا للمدّ.",
        },
      },
      {
        name: {
          zh: "追着季节走",
          hi: "मौसम के पीछे चलना",
          es: "Seguir la estación",
          ar: "تتبّع الفصل",
        },
        desc: {
          zh: "樱花自南向北推进，红叶自北向南回落；每年都会逐周预报花期和叶期。坐在公园里看，本身就算一桩正事。",
          hi: "चेरी के फूल दक्षिण से उत्तर की ओर बढ़ते हैं और पतझड़ के पत्ते उलटी दिशा में उतरते हैं; दोनों की तारीख़ें हर साल हफ़्ता-दर-हफ़्ता बताई जाती हैं। पार्क में बैठकर उन्हें देखना अपने आप में एक आयोजन है।",
          es: "El cerezo en flor avanza de sur a norte y la hoja de otoño baja al revés; las fechas de ambos se pronostican semana a semana cada año. Sentarse en un parque a mirarlos cuenta como plan en sí mismo.",
          ar: "يتقدّم إزهار الكرز من الجنوب إلى الشمال، وينزل ورق الخريف في الاتجاه المعاكس؛ وتُتوقَّع مواعيدهما أسبوعًا بأسبوع كل عام. والجلوس في حديقة للنظر إليهما مناسبة بحدّ ذاتها.",
        },
      },
      {
        name: {
          zh: "艺术之岛与庭园",
          hi: "कला-द्वीप और बाग़",
          es: "Las islas del arte y los jardines",
          ar: "جزر الفن والحدائق",
        },
        desc: {
          zh: "濑户内海诸岛上，废弃的民居和矿场被改造成当代艺术空间，坐渡轮往返。金泽与冈山那些数百年的庭园，也以同样的心思布置。",
          hi: "सेतो भीतरी सागर के द्वीपों पर उजड़े घर और खदानें समकालीन कला के ठिकानों में बदल दी गई हैं; फ़ेरी से पहुँचा जाता है। कानाज़ावा और ओकायामा के सदियों पुराने बाग़ भी उसी बारीकी से सजाए गए हैं।",
          es: "En las islas del mar interior de Seto, casas y minas abandonadas se han convertido en espacios de arte contemporáneo, a los que se llega en ferri. Los jardines centenarios de Kanazawa y Okayama están compuestos con el mismo cuidado.",
          ar: "في جزر بحر سيتو الداخلي حُوّلت بيوت ومناجم مهجورة إلى فضاءات فنّ معاصر، يُوصل إليها بالعبّارة. وحدائق كانازاوا وأوكاياما التي يرجع عمرها لقرون منسّقة بالعناية نفسها.",
        },
      },
    ],
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "穿着朴素整洁，张扬反而显眼。进住宅、传统旅馆、寺庙木地板和部分餐厅都不能穿鞋，所以好穿脱的鞋和没破洞的袜子能救急。寺庙里要遮肩。",
          hi: "पहनावा सादा और सुथरा होता है; भड़कीला ध्यान खींचता है। घर, पारंपरिक सराय, मंदिर के लकड़ी के फ़र्श और कुछ रेस्तराँ में जूते नहीं जाते, इसलिए आसानी से उतरने वाले जूते और बिना छेद के मोज़े दिन बचा लेते हैं। मंदिर में कंधे ढके रखे जाते हैं।",
          es: "El vestir es sencillo y pulcro; lo llamativo destaca. Los zapatos no entran en una casa, en una posada tradicional, en el suelo de madera de un templo ni en algunos restaurantes, así que un calzado fácil de quitar y calcetines sin agujeros salvan el día. En un templo se llevan los hombros cubiertos.",
          ar: "اللباس بسيط ومرتّب؛ واللافت منه يُلاحَظ. ولا تدخل الأحذية البيوت ولا النزل التقليدية ولا أرضية المعبد الخشبية ولا بعض المطاعم، فحذاء سهل الخلع وجوارب بلا ثقوب ينقذان اليوم. وتبقى الأكتاف مغطّاة في المعبد.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "鞠躬是问候：弯多少取决于对方是谁，对访客来说微微点头就够了。握手不常见，只有对方先伸手才握。名片要双手递上，接过后要先看，不立刻塞进口袋。",
          hi: "झुककर अभिवादन किया जाता है: कितना झुकेंगे यह सामने वाले पर निर्भर है, और मेहमान से सिर का हल्का झुकाव ही अपेक्षित है। हाथ मिलाना आम नहीं, सामने वाला बढ़ाए तभी। विज़िटिंग कार्ड दोनों हाथों से दिया जाता है, लेते ही पढ़ा जाता है और सीधे जेब में नहीं रखा जाता।",
          es: "La reverencia es el saludo: cuánto te inclinas depende de quién tienes delante, y a un visitante solo se le pide una leve inclinación de cabeza. Darse la mano es poco común y solo ocurre si el otro la tiende. La tarjeta se entrega con las dos manos, se lee al recibirla y no se guarda enseguida en el bolsillo.",
          ar: "الانحناء هو التحية: ومقداره يتبع من أمامك، ولا يُطلب من الزائر سوى إيماءة خفيفة بالرأس. والمصافحة غير شائعة ولا تحدث إلا إن مدّ الآخر يده. وتُعطى بطاقة العمل بكلتا اليدين، وتُقرأ عند استلامها، ولا تُوضع في الجيب فورًا.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "不给小费，留下的钱通常会被追上来还给你。好的服务被认为已经含在价钱里。",
          hi: "बख़्शीश नहीं दी जाती, और छोड़ा हुआ पैसा अक्सर पीछे आकर लौटा दिया जाता है। अच्छी सेवा को क़ीमत का हिस्सा माना जाता है।",
          es: "No se dan propinas, y el dinero que dejas suele devolvértelo alguien que te alcanza. El buen servicio se considera parte del precio.",
          ar: "لا يُعطى بقشيش، والمال المتروك يُلحَق بك ويُعاد إليك غالبًا. والخدمة الجيدة تُعدّ جزءًا من السعر.",
        },
      },
      {
        name: {
          zh: "鞋",
          hi: "जूते",
          es: "Los zapatos",
          ar: "الأحذية",
        },
        desc: {
          zh: "进家门、传统旅馆、寺院的木地板和一些餐厅都要脱鞋。穿没有破洞的袜子会让这一天省心。",
          hi: "घर, पारंपरिक सराय, मंदिर के लकड़ी के फ़र्श और कुछ भोजनालयों में जूते उतर जाते हैं। बिना छेद वाले मोज़े दिन आसान कर देते हैं।",
          es: "Los zapatos se quitan en una casa, una posada tradicional, el suelo de madera de un templo y algunos restaurantes. Unos calcetines sin agujeros facilitan el día.",
          ar: "تُخلع الأحذية في البيت والنزل التقليدي وأرضية المعبد الخشبية وبعض المطاعم. والجوارب السليمة تجعل اليوم أيسر.",
        },
      },
      {
        name: {
          zh: "筷子",
          hi: "चॉपस्टिक",
          es: "Los palillos",
          ar: "عيدان الطعام",
        },
        desc: {
          zh: "筷子不插在米饭上，也不用筷子对筷子传菜；两者都属于丧葬仪式。不用时横放在碟子边上。",
          hi: "चॉपस्टिक चावल में खड़ी नहीं गाड़ी जातीं और खाना चॉपस्टिक से चॉपस्टिक को नहीं दिया जाता; दोनों अंतिम-संस्कार की रस्मों से जुड़े हैं। न इस्तेमाल में हों तो थाली के किनारे पर रखी जाती हैं।",
          es: "Los palillos no se clavan de pie en el arroz ni se pasa comida de palillo a palillo; ambas cosas pertenecen a los ritos funerarios. En reposo se dejan cruzados en el borde del plato.",
          ar: "لا تُغرَز العيدان في الأرز ولا يُناوَل الطعام من عود إلى عود؛ وكلاهما من طقوس الجنازة. وعند عدم الاستعمال تُوضَع على حافة الطبق.",
        },
      },
      {
        name: {
          zh: "安静",
          hi: "ख़ामोशी",
          es: "El silencio",
          ar: "الهدوء",
        },
        desc: {
          zh: "在火车和地铁上不打电话，说话声音放低。边走边吃也基本不做。",
          hi: "ट्रेन और मेट्रो में फ़ोन पर बात नहीं की जाती और आवाज़ धीमी रखी जाती है। चलते-चलते खाना भी प्रायः नहीं किया जाता।",
          es: "No se habla por teléfono en el tren ni en el metro, y las voces se mantienen bajas. Comer caminando tampoco suele hacerse.",
          ar: "لا يُتحدَّث في الهاتف داخل القطار أو المترو، وتبقى الأصوات منخفضة. والأكل أثناء المشي نادر أيضًا.",
        },
      },
    ],
  },
  china: {
    whenNote: {
      zh: "四月到五月、九月到十月。十月一日到七日的国庆假期里，火车和知名景点在全国范围内爆满，要避开那一周；一月或二月的春节同理。国土是大陆性的：北方冬天到零下二十度，南方夏天湿热三十五度。",
      hi: "अप्रैल-मई और सितंबर-अक्टूबर। 1 से 7 अक्टूबर के राष्ट्रीय अवकाश में ट्रेनें और प्रसिद्ध स्थल पूरे देश में भर जाते हैं, इसलिए उस हफ़्ते से बचें; जनवरी या फ़रवरी के वसंत उत्सव पर भी यही लागू होता है। देश महाद्वीपीय है: उत्तर में सर्दी शून्य से बीस नीचे जाती है, जबकि दक्षिण की गर्मी 35 डिग्री पर उमस भरी रहती है।",
      es: "Abril-mayo y septiembre-octubre. En la fiesta nacional del 1 al 7 de octubre los trenes y los sitios conocidos se llenan en todo el país, así que conviene evitar esa semana; lo mismo con la Fiesta de la Primavera en enero o febrero. El país es continental: el invierno baja a veinte bajo cero en el norte mientras los veranos del sur son húmedos a 35°C.",
      ar: "أبريل-مايو وسبتمبر-أكتوبر. وفي العطلة الوطنية من 1 إلى 7 أكتوبر تمتلئ القطارات والمواقع المشهورة في عموم البلاد، فتجنّب ذلك الأسبوع؛ والأمر نفسه في عيد الربيع في يناير أو فبراير. والبلد قارّي: ينزل الشتاء إلى عشرين تحت الصفر في الشمال، بينما صيف الجنوب رطب عند 35 درجة.",
    },
    food: [
      {
        name: {
          zh: "北京烤鸭",
          hi: "पेकिंग बत्तख़",
          es: "Pato pekinés",
          ar: "بطّ بكين",
        },
        desc: {
          zh: "鸭子充气晾干后挂在炉中烤，上桌现片。皮用薄饼卷上葱和甜面酱吃。",
          hi: "बत्तख़ में हवा भरकर सुखाया जाता है और भट्टी में लटकाकर भूना जाता है, फिर मेज़ पर पतला काटा जाता है। खाल को पतली रोटी में हरे प्याज़ और गाढ़ी चटनी के साथ लपेटकर खाया जाता है।",
          es: "Pato inflado con aire, secado y asado colgado en el horno, y después cortado fino en la mesa. La piel se envuelve en una crepe fina con cebolleta y una salsa oscura.",
          ar: "بطّ يُنفخ بالهواء ويُجفّف ثم يُشوى معلّقًا في الفرن، ويُقطّع رقيقًا على المائدة. يُلفّ الجلد في رقاقة رفيعة مع البصل الأخضر وصلصة داكنة.",
        },
      },
      {
        name: {
          zh: "点心",
          hi: "दिम सम",
          es: "Dim sum",
          ar: "الديم سم",
        },
        desc: {
          zh: "竹笼里蒸的小碟，上午到中午配着茶一道上。广东话叫\"饮茶\"，重点在于在桌边消磨的时间。",
          hi: "बाँस की टोकरियों में भाप से बनी छोटी तश्तरियाँ, सुबह से दोपहर तक चाय के साथ आती हैं। कैंटोनीज़ में इसे यम चा यानी चाय पीना कहते हैं: असल बात मेज़ पर बिताया गया समय है।",
          es: "Platillos cocidos al vapor en cestas de bambú, servidos con té durante la mañana y el mediodía. En cantonés se llama yam cha, beber té: lo importante es el rato que se pasa en la mesa.",
          ar: "أطباق صغيرة تُطهى بالبخار في سلال خيزران، تُقدَّم مع الشاي صباحًا وظهرًا. تُسمّى بالكانتونية يام تشا أي شرب الشاي: والمقصود هو الوقت الذي يُقضى على المائدة.",
        },
      },
      {
        name: {
          zh: "麻婆豆腐",
          hi: "मापो तोफ़ू",
          es: "Mapo tofu",
          ar: "مابو توفو",
        },
        desc: {
          zh: "川菜的招牌：豆腐配豆瓣酱和花椒同烧。辣椒给辣，花椒给麻；二者合称\"麻辣\"。",
          hi: "सिचुआन की पहचान: तोफ़ू को किण्वित बाक़ला लेई और सिचुआन काली मिर्च के साथ पकाया जाता है। मिर्च तीखापन देती है, सिचुआन दाना ज़बान को सुन्न करता है; दोनों को मिलाकर माला कहते हैं।",
          es: "La firma de Sichuan: tofu cocinado con pasta de haba fermentada y pimienta de Sichuan. El chile da el picante y el grano da el cosquilleo adormecedor; juntos se llaman málà.",
          ar: "توقيع سيتشوان: توفو يُطهى بمعجون الفول المخمَّر وفلفل سيتشوان. الفلفل الحار يعطي الحرارة، وحبّة سيتشوان تعطي خدرًا واخزًا؛ ويُسمّى الاثنان معًا مالا.",
        },
      },
      {
        name: {
          zh: "小笼包",
          hi: "शाओलोंगबाओ",
          es: "Xiaolongbao",
          ar: "شياو لونغ باو",
        },
        desc: {
          zh: "蒸制的小包子里裹着汤：汤冻包进面皮，一蒸就化成汤水。先在勺上开口喝汤，再咬。",
          hi: "भाप से बने छोटे पोटले भीतर शोरबा लिए होते हैं: शोरबे को जमाकर आटे में भरा जाता है और पकते ही वह तरल हो जाता है। चम्मच पर खोलकर पहले शोरबा पिएँ, फिर काटें।",
          es: "Pequeños paquetes al vapor que llevan caldo dentro: el caldo se cuaja, se pliega en la masa y se vuelve líquido al cocerse. Ábrelo sobre una cuchara y bebe el caldo antes de morder.",
          ar: "لفائف صغيرة تُطهى بالبخار تحمل مرقًا في داخلها: يُجمَّد المرق هلامًا ويُطوى في العجين فيعود سائلًا بالطهي. افتحها على ملعقة واشرب المرق قبل القضم.",
        },
      },
      {
        name: {
          zh: "火锅",
          hi: "हॉट पॉट",
          es: "Olla caliente",
          ar: "القِدر الساخنة",
        },
        desc: {
          zh: "桌子中间一锅滚汤，各人把自己的肉和菜涮进去。多数店用鸳鸯锅：一边辣，一边清。",
          hi: "मेज़ के बीच उबलते बर्तन में हर कोई अपना माँस और सब्ज़ी डुबोता है। ज़्यादातर जगह बर्तन दो हिस्सों में बँटा होता है: एक तरफ़ तीखा, एक तरफ़ सादा।",
          es: "Cada cual sumerge su carne y sus verduras en una olla que hierve en el centro de la mesa. En casi todos los sitios la olla está dividida en dos: un lado picante y otro suave.",
          ar: "يغمس كلٌّ لحمه وخضاره في قِدر يغلي وسط المائدة. وفي معظم الأماكن يُقسَم القِدر نصفين: جانب حارّ وجانب عاديّ.",
        },
      },
      {
        name: {
          zh: "手工拉面",
          hi: "हाथ से खींचे नूडल्स",
          es: "Fideos estirados a mano",
          ar: "النودلز المسحوبة يدويًا",
        },
        desc: {
          zh: "一块面团反复对折拉扯，抻成数百根面丝。西北一带配牛肉汤、香菜和辣油，点餐时自己选粗细。",
          hi: "आटे का एक लोंदा बार-बार मोड़कर खींचा जाता है जब तक सैकड़ों लच्छे न बन जाएँ। उत्तर-पश्चिम में यह गोमांस के शोरबे, धनिया और मिर्च के तेल के साथ आता है, और ऑर्डर देते समय मोटाई आप चुनते हैं।",
          es: "Una bola de masa plegada y estirada una y otra vez hasta volverse cientos de hebras. En el noroeste se sirve en caldo de ternera con cilantro y aceite de chile, y eliges el grosor al pedir.",
          ar: "كتلة عجين تُطوى وتُسحب مرارًا حتى تصير مئات الخيوط. في الشمال الغربي تُقدَّم في مرق لحم بقر مع الكزبرة وزيت الفلفل، وتختار السماكة عند الطلب.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "长城的安静段落",
          hi: "चीन की दीवार के शांत हिस्से",
          es: "Los tramos tranquilos de la Gran Muralla",
          ar: "المقاطع الهادئة من سور الصين",
        },
        desc: {
          zh: "八达岭人多；慕田峪和金山岭空得多，景致一样。金山岭有未修缮的段落，更像一段徒步，要走几个钟头。",
          hi: "बादालिंग पर भीड़ रहती है; मुतियान्यू और जिनशानलिंग कहीं ज़्यादा ख़ाली हैं और नज़ारा वही है। जिनशानलिंग के बिना मरम्मत वाले हिस्से ट्रेक जैसे हैं, कुछ घंटे लगते हैं।",
          es: "Badaling está abarrotado; Mutianyu y Jinshanling están mucho más vacíos y la vista es la misma. Jinshanling, con tramos sin restaurar, se parece más a una caminata y lleva unas horas.",
          ar: "بادالينغ مزدحم؛ أما موتيانيو وجينشانلينغ فأخلى بكثير والمنظر نفسه. وجينشانلينغ بمقاطعه غير المرمّمة أقرب إلى مسار مشي يستغرق ساعات.",
        },
      },
      {
        name: {
          zh: "紫禁城与胡同",
          hi: "निषिद्ध नगर और हुतोंग",
          es: "La Ciudad Prohibida y los hutong",
          ar: "المدينة المحرّمة والهوتونغ",
        },
        desc: {
          zh: "故宫是自南向北单向参观，门票需凭护照提前预订。出了北门，就是胡同的灰色窄巷和四合院。",
          hi: "महल दक्षिण से उत्तर की ओर एकतरफ़ा देखा जाता है, टिकट पहले से और पासपोर्ट पर लिया जाता है। उत्तरी द्वार से निकलते ही हुतोंग की सँकरी धूसर गलियाँ और आँगन वाले घर शुरू होते हैं।",
          es: "El palacio se recorre en un solo sentido, de sur a norte, y la entrada se compra por adelantado con el pasaporte. Al salir por la puerta norte empiezan los callejones grises de los hutong y las casas con patio.",
          ar: "يُزار القصر باتجاه واحد من الجنوب إلى الشمال، وتُشترى التذكرة مسبقًا بجواز السفر. وعند الخروج من البوّابة الشمالية تبدأ أزقّة الهوتونغ الرمادية الضيّقة والبيوت ذات الأفنية.",
        },
      },
      {
        name: {
          zh: "西安与兵马俑",
          hi: "शीआन और टेराकोटा सेना",
          es: "Xi'an y los Guerreros de Terracota",
          ar: "شيآن وجيش التيراكوتا",
        },
        desc: {
          zh: "八千名士兵仍留在出土的坑中，三座展厅里第一号最震撼。城里的明代城墙是完整一圈，可以骑车绕行。",
          hi: "आठ हज़ार सैनिक आज भी उन्हीं गड्ढों में खड़े हैं जहाँ से निकाले गए; तीन हैंगरों में पहला सबसे असरदार है। शहर की मिंग-कालीन चारदीवारी पूरा घेरा बनाती है और उस पर साइकिल चलाई जा सकती है।",
          es: "Ocho mil soldados siguen en las fosas de las que se excavaron, y de los tres pabellones el primero es el que impresiona. La muralla Ming de la ciudad forma un anillo completo por cuyo adarve se puede pedalear.",
          ar: "ثمانية آلاف جندي ما زالوا في الحُفر التي استُخرجوا منها، وأول العنابر الثلاثة أشدّها أثرًا. وسور المدينة من عهد مينغ حلقة كاملة يمكن ركوب الدرّاجة فوقها.",
        },
      },
      {
        name: {
          zh: "漓江与阳朔",
          hi: "ली नदी और यांगशुओ",
          es: "El río Li y Yangshuo",
          ar: "نهر لي ويانغشو",
        },
        desc: {
          zh: "从桂林到阳朔，沿江石灰岩山峰连绵，坐船要四五个小时。过了阳朔是自行车和田间小路，这一带也以攀岩闻名。",
          hi: "गुइलिन से यांगशुओ तक नदी के किनारे चूना-पत्थर की पहाड़ियाँ क़तार में हैं; नाव में चार-पाँच घंटे लगते हैं। यांगशुओ के आगे साइकिल और खेतों की पगडंडियाँ हैं, और यह इलाक़ा चट्टान चढ़ाई के लिए भी जाना जाता है।",
          es: "Colinas calizas bordean el río desde Guilin hasta Yangshuo, y el barco tarda cuatro o cinco horas. Pasado Yangshuo vienen las bicicletas y los caminos entre campos, y la zona también es conocida por la escalada.",
          ar: "تصطفّ تلال كلسية على النهر من غويلين إلى يانغشو، ويستغرق القارب أربع أو خمس ساعات. وبعد يانغشو درّاجات ودروب بين الحقول، وتُعرف المنطقة بتسلّق الصخور أيضًا.",
        },
      },
      {
        name: {
          zh: "苏州园林",
          hi: "सूज़ौ के बाग़",
          es: "Los jardines de Suzhou",
          ar: "حدائق سوتشو",
        },
        desc: {
          zh: "九座古典园林留存至今，各以水、石和窗框在封闭院落里造景。小园通常更清静，章法也看得更明白。",
          hi: "नौ शास्त्रीय बाग़ बचे हैं; हर एक बंद आँगन में पानी, पत्थर और खिड़की की चौखट से दृश्य रचता है। छोटे बाग़ आमतौर पर ज़्यादा शांत होते हैं और उनकी बनावट साफ़ पढ़ी जाती है।",
          es: "Sobreviven nueve jardines clásicos, cada uno componiendo una vista con agua, roca y el marco de una ventana dentro de un patio cerrado. Los pequeños suelen estar más tranquilos y su diseño se lee mejor.",
          ar: "بقيت تسع حدائق كلاسيكية، كلٌّ منها تؤلّف منظرًا من الماء والصخر وإطار نافذة داخل فناء مغلق. والصغيرة منها أهدأ عادةً، وتصميمها أوضح قراءة.",
        },
      },
      {
        name: {
          zh: "上海的两岸",
          hi: "शांघाई के दो किनारे",
          es: "Las dos orillas de Shanghái",
          ar: "ضفّتا شنغهاي",
        },
        desc: {
          zh: "一岸是二十世纪初的石砌立面，对岸是近三十年的高楼。旧法租界里梧桐成荫的街道和里弄住宅最适合步行。",
          hi: "एक किनारे बीसवीं सदी के आरंभ के पत्थर के अग्रभाग, दूसरी ओर पिछले तीस साल की मीनारें। पुराने फ़्रांसीसी इलाक़े में चिनार की छाँव वाली गलियाँ और आँगन वाले मकान पैदल चलने लायक़ हैं।",
          es: "En una orilla, las fachadas de piedra de principios del siglo XX; en la otra, las torres de los últimos treinta años. En la antigua concesión francesa, las calles con plátanos y las viviendas con patio están hechas para andar.",
          ar: "على ضفّة واجهات حجرية من مطلع القرن العشرين، وعلى الأخرى أبراج الثلاثين سنة الأخيرة. وفي الحيّ الفرنسي القديم شوارع يظلّلها الدلب ومساكن ذات أفنية تصلح للمشي.",
        },
      },
      {
        name: {
          zh: "成都与茶馆习惯",
          hi: "छंगदू और चायघर की आदत",
          es: "Chengdu y la costumbre de la casa de té",
          ar: "تشنغدو وعادة بيت الشاي",
        },
        desc: {
          zh: "在公园的竹椅茶馆里一坐几个钟头，是这座城市自己的节奏，杯子会一直续水。大熊猫繁育基地清早最活跃。",
          hi: "पार्क के चायघरों में बाँस की कुर्सी पर घंटों बैठना इस शहर की अपनी लय है, और प्याला बार-बार भरता रहता है। पांडा प्रजनन केंद्र सुबह जल्दी सबसे ज़्यादा चहल-पहल में रहता है।",
          es: "Pasar horas en una casa de té del parque, en una silla de bambú, es el ritmo propio de la ciudad, y la taza se rellena sin parar. El centro de cría de pandas está más animado a primera hora de la mañana.",
          ar: "الجلوس ساعات في بيت شاي داخل حديقة على كرسيّ خيزران هو إيقاع المدينة الخاص، والكوب يُملأ باستمرار. ومركز تكاثر الباندا في أنشط حالاته في الصباح الباكر.",
        },
      },
    ],
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "城市里穿着自由多样；进寺庙和道观要遮肩盖膝，有些地方还要脱帽。北方冬天严寒而室内有暖气，外面厚、里面薄的分层最合适。用伞遮阳很常见，没人觉得奇怪。",
          hi: "शहरों में पहनावा स्वतंत्र और विविध है; मंदिर या मठ में कंधे और घुटने ढके जाते हैं, कहीं-कहीं टोपी भी उतारी जाती है। उत्तर में सर्दी कड़ी होती है जबकि भीतर हीटिंग रहती है, इसलिए बाहर मोटी और भीतर पतली परत ठीक रहती है। धूप से बचने के लिए छाता आम है और कोई इसे अजीब नहीं मानता।",
          es: "En las ciudades el vestir es libre y variado; en un templo o monasterio se cubren hombros y rodillas y en algunos se quita el sombrero. El invierno del norte es duro y los interiores van con calefacción, así que una capa gruesa fuera sobre una fina dentro funciona. Usar paraguas contra el sol es común y a nadie le extraña.",
          ar: "اللباس في المدن حرّ ومتنوّع؛ وتُغطّى الأكتاف والركب في المعابد والأديرة وتُخلع القبّعات في بعضها. وشتاء الشمال قاسٍ بينما الدواخل مدفّأة، فطبقة سميكة في الخارج فوق أخرى رقيقة في الداخل تفي بالغرض. واستخدام المظلّة ضدّ الشمس شائع ولا يستغربه أحد.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "点头致意或短促握手就够了，不兴拥抱和亲吻。一群人里先问候年长或职位最高的。姓在前，所以王伟要称王先生。",
          hi: "हल्का सिर हिलाना या छोटा-सा हाथ मिलाना काफ़ी है; गले लगना और चुंबन अपेक्षित नहीं। समूह में सबसे बड़े या सबसे वरिष्ठ व्यक्ति का अभिवादन पहले होता है। उपनाम पहले आता है, यानी वांग वेई को मिस्टर वांग कहा जाता है।",
          es: "Basta un leve gesto con la cabeza o un apretón corto; no se esperan abrazos ni besos. En un grupo se saluda primero a la persona de más edad o más rango. El apellido va delante, así que a Wang Wei se le llama señor Wang.",
          ar: "تكفي إيماءة خفيفة بالرأس أو مصافحة قصيرة؛ ولا يُتوقَّع العناق أو التقبيل. وفي المجموعة يُحيَّا الأكبر سنًا أو الأعلى رتبة أولًا. واسم العائلة يأتي أولًا، فيُنادى وانغ وي بالسيد وانغ.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "一般不作预期，有些地方还会退回来。旅游酒店和导游是例外。",
          hi: "आम तौर पर अपेक्षित नहीं और कुछ जगह लौटा भी दी जाती है। पर्यटक होटल और गाइड इसका अपवाद हैं।",
          es: "En general no se espera, y en algunos sitios te la devuelven. Los hoteles turísticos y los guías son la excepción.",
          ar: "غير متوقَّع عمومًا، وفي بعض الأماكن يُعاد إليك. وفنادق السيّاح والمرشدون استثناء.",
        },
      },
      {
        name: {
          zh: "付款",
          hi: "भुगतान",
          es: "Pagar",
          ar: "الدفع",
        },
        desc: {
          zh: "日常支付几乎都走手机应用；现金收，但找零可能成问题。出发前先把付款方式弄清楚。",
          hi: "रोज़मर्रा का लगभग सारा भुगतान फ़ोन ऐप से होता है; नक़द लिया तो जाता है पर खुले पैसे मुश्किल हो सकते हैं। जाने से पहले भुगतान का तरीक़ा तय कर लें।",
          es: "Casi todo el pago diario va por aplicación de móvil; el efectivo se acepta, pero el cambio puede ser un problema. Resuelve cómo vas a pagar antes de ir.",
          ar: "يمرّ معظم الدفع اليومي عبر تطبيق الهاتف؛ والنقد مقبول لكن الفكّة قد تكون مشكلة. فاحسم طريقة الدفع قبل السفر.",
        },
      },
      {
        name: {
          zh: "筷子",
          hi: "चॉपस्टिक",
          es: "Los palillos",
          ar: "عيدان الطعام",
        },
        desc: {
          zh: "筷子不插在米饭上，因为那会让人想到给亡者的供奉。公用菜上若备了公筷，就用公筷。",
          hi: "चॉपस्टिक चावल में खड़ी नहीं गाड़ी जातीं, क्योंकि यह मृतकों को चढ़ावे की याद दिलाता है। साझा व्यंजनों के लिए अलग चॉपस्टिक रखी हों तो वही इस्तेमाल होती हैं।",
          es: "Los palillos no se clavan de pie en el arroz, porque recuerda a una ofrenda a los muertos. Donde hay palillos de servir, se usan esos para los platos comunes.",
          ar: "لا تُغرَز العيدان في الأرز لأن ذلك يذكّر بقربان للموتى. وحيث تُوضَع عيدان للتقديم تُستعمل هي للأطباق المشتركة.",
        },
      },
      {
        name: {
          zh: "双手递名片",
          hi: "दोनों हाथों से कार्ड",
          es: "Tarjetas con ambas manos",
          ar: "البطاقة بكلتا اليدين",
        },
        desc: {
          zh: "名片或文件要用双手递上，接过来要看一眼而不是直接装进口袋。在工作场合这是看得见的礼数。",
          hi: "विज़िटिंग कार्ड या दस्तावेज़ दोनों हाथों से दिया जाता है, और लेकर तुरंत जेब में रखने के बजाय पढ़ा जाता है। कामकाजी जीवन में यह ध्यान दी जाने वाली शिष्टता है।",
          es: "Una tarjeta o un documento se entrega con las dos manos, y se lee en lugar de guardarlo al instante. En el trabajo es una cortesía que se nota.",
          ar: "تُسلَّم البطاقة أو الوثيقة بكلتا اليدين، وتُقرأ بدل وضعها في الجيب فورًا. وفي بيئة العمل مجاملة ملحوظة.",
        },
      },
    ],
  },
  india: {
    whenNote: {
      zh: "十一月到二月在北方与平原上最舒服。四月到六月季风前的暑热能到四十五度，六月到九月是季风。南部与喀拉拉的季风日程不同，那里十月到三月更稳妥。十月底或十一月的排灯节期间城市亮起来，但交通会满。",
      hi: "नवंबर से फ़रवरी उत्तर और मैदानों में सबसे आरामदेह है। अप्रैल से जून के बीच मानसून-पूर्व की गर्मी 45 डिग्री तक पहुँच सकती है, और जून से सितंबर मानसून रहता है। दक्षिण और केरल का मानसून कैलेंडर अलग है, वहाँ अक्टूबर से मार्च ज़्यादा सुरक्षित है। अक्टूबर के अंत या नवंबर में दिवाली पर शहर जगमगा उठते हैं पर यातायात भर जाता है।",
      es: "De noviembre a febrero es lo más cómodo en el norte y en las llanuras. Entre abril y junio el calor previo al monzón puede llegar a 45°C, y de junio a septiembre llueve el monzón. El sur y Kerala van con otro calendario monzónico, donde de octubre a marzo es más seguro. En Diwali, a finales de octubre o en noviembre, las ciudades se iluminan pero el transporte se llena.",
      ar: "من نوفمبر إلى فبراير الأيسر في الشمال والسهول. وبين أبريل ويونيو قد يبلغ حرّ ما قبل الموسم 45 درجة، ومن يونيو إلى سبتمبر تهطل الأمطار الموسمية. أما الجنوب وكيرالا فلهما تقويم موسمي آخر، وفيهما أكتوبر إلى مارس أكثر أمانًا. وفي ديوالي أواخر أكتوبر أو في نوفمبر تتلألأ المدن لكن يمتلئ النقل.",
    },
    food: [
      {
        name: {
          zh: "塔利拼盘",
          hi: "थाली",
          es: "Thali",
          ar: "الثالي",
        },
        desc: {
          zh: "圆盘上用小碗盛的整顿饭：米饭、饼、豆类、蔬菜、腌菜和甜点一并上桌。内容逐邦不同，差别极大。",
          hi: "गोल थाली में छोटी कटोरियों के साथ पूरा भोजन: चावल, रोटी, दाल, सब्ज़ी, अचार और मीठा एक साथ। इसमें क्या होगा, यह राज्य-दर-राज्य पूरी तरह बदल जाता है।",
          es: "Una comida completa en una bandeja redonda con cuencos pequeños: arroz, pan, legumbres, verdura, encurtido y algo dulce a la vez. Lo que lleva cambia por completo de un estado a otro.",
          ar: "وجبة كاملة على صينية مستديرة في أوعية صغيرة: أرز وخبز وبقول وخضار ومخلّل وشيء حلو معًا. ومحتواها يتبدّل كليًا من ولاية إلى أخرى.",
        },
      },
      {
        name: {
          zh: "马萨拉多萨",
          hi: "मसाला डोसा",
          es: "Masala dosa",
          ar: "ماسالا دوسا",
        },
        desc: {
          zh: "米和扁豆的面糊隔夜发酵，在铁板上摊成纸一样薄，裹上香料土豆。这是南方的早餐，配椰子酱。",
          hi: "चावल और दाल का घोल रातभर ख़मीर उठाकर तवे पर काग़ज़-सा पतला फैलाया जाता है और मसालेदार आलू भरा जाता है। यह दक्षिण का नाश्ता है, साथ में नारियल की चटनी।",
          es: "Masa de arroz y lentejas fermentada toda la noche, extendida fina como el papel en una plancha y doblada sobre patata especiada. Es el desayuno del sur, con chutney de coco.",
          ar: "عجين من الأرز والعدس يُخمَّر ليلة، ثم يُفرد رقيقًا كالورق على صاج ويُطوى على بطاطس متبّلة. فطور الجنوب، ويُقدَّم مع صلصة جوز الهند.",
        },
      },
      {
        name: {
          zh: "比尔亚尼饭",
          hi: "बिरयानी",
          es: "Biryani",
          ar: "البرياني",
        },
        desc: {
          zh: "香料腌过的肉或蔬菜与巴斯马蒂米层层相叠，锅口用面封死后焖熟。每座城市都有自己的版本，也都有人为之辩护。",
          hi: "मसालेदार माँस या सब्ज़ियाँ बासमती चावल के साथ परतों में रखकर आटे से मुँह बंद किए बर्तन में दम पर पकाई जाती हैं। हर शहर का अपना रूप है, और उसकी पैरवी करने वाला एक पक्ष भी।",
          es: "Carne o verduras especiadas en capas con arroz basmati, cocinadas al vapor en una olla sellada con masa. Cada ciudad tiene su versión y alguien que la defiende.",
          ar: "لحم أو خضار متبّلة تُرصّ طبقات مع أرز البسمتي وتُطهى بالبخار في قِدر يُغلق بالعجين. لكل مدينة نسختها، ولكل نسخة من يدافع عنها.",
        },
      },
      {
        name: {
          zh: "恰特小吃",
          hi: "चाट",
          es: "Chaat",
          ar: "الشاط",
        },
        desc: {
          zh: "街头小吃的一大家族：脆皮、土豆、鹰嘴豆、酸奶、罗望子和薄荷酱混在一起。酸、甜、辣、咸都在同一口里。",
          hi: "सड़क के नाश्तों का एक पूरा कुनबा: कुरकुरी पापड़ी, आलू, छोले, दही, इमली और पुदीने की चटनी एक साथ। खट्टा, मीठा, तीखा और नमकीन एक ही कौर में मिलते हैं।",
          es: "Toda una familia de aperitivos callejeros: masa crujiente, patata, garbanzo, yogur, tamarindo y salsa de menta juntos. Ácido, dulce, picante y salado caen en el mismo bocado.",
          ar: "عائلة من وجبات الشارع: عجين مقرمش وبطاطس وحمّص ولبن وتمر هندي وصلصة نعناع معًا. الحامض والحلو والحارّ والمالح كلها في لقمة واحدة.",
        },
      },
      {
        name: {
          zh: "坦都炉烤饼",
          hi: "तंदूरी रोटियाँ",
          es: "Los panes del tandoor",
          ar: "أخباز التنّور",
        },
        desc: {
          zh: "馕、罗提、帕拉塔和库尔恰：有的贴在泥炉壁上烤，有的在铁板上折叠着煎。吃饭是用掰下的饼夹，不是用叉子。",
          hi: "नान, रोटी, पराठा और कुलचा: कुछ मिट्टी के तंदूर की दीवार पर चिपकाए जाते हैं, कुछ तवे पर तह करके सेंके जाते हैं। खाना काँटे से नहीं, रोटी के टुकड़े से उठाया जाता है।",
          es: "Naan, roti, paratha y kulcha: unos se pegan a la pared de un horno de barro, otros se pliegan y se hacen en plancha. La comida se recoge con un trozo de pan, no con tenedor.",
          ar: "النان والروتي والبراثا والكُلتشا: بعضها يُلصق على جدار تنّور طيني، وبعضها يُطوى ويُطهى على صاج. ويُلتقط الطعام بقطعة خبز لا بشوكة.",
        },
      },
      {
        name: {
          zh: "马萨拉奶茶",
          hi: "मसाला चाय",
          es: "Masala chai",
          ar: "شاي الماسالا",
        },
        desc: {
          zh: "茶叶、牛奶、糖、姜和小豆蔻一起煮开，再从高处倒下打出泡沫。一天任何时辰都喝，用小杯。",
          hi: "चाय, दूध, चीनी, अदरक और इलायची एक साथ उबाले जाते हैं, फिर ऊँचाई से डालकर झाग उठाया जाता है। दिन के किसी भी पहर, छोटे गिलासों में।",
          es: "Té, leche, azúcar, jengibre y cardamomo hervidos juntos y luego vertidos desde alto para que hagan espuma. Se bebe a cualquier hora y en vasos pequeños.",
          ar: "شاي وحليب وسكر وزنجبيل وهيل تُغلى معًا، ثم تُسكب من علٍ لترغي. تُشرب في أي ساعة من النهار وفي أكواب صغيرة.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "阿格拉与泰姬陵",
          hi: "आगरा और ताजमहल",
          es: "Agra y el Taj Mahal",
          ar: "أغرا وتاج محل",
        },
        desc: {
          zh: "日出时大理石由粉转白，人也最少。周五对游客关闭；从不远处的阿格拉堡可以看到它立在河上的样子。",
          hi: "सूर्योदय पर संगमरमर गुलाबी से सफ़ेद हो जाता है और भीड़ सबसे कम होती है। शुक्रवार को दर्शन बंद रहते हैं; पास के आगरा क़िले से मक़बरा नदी के ऊपर खड़ा दिखता है।",
          es: "Al amanecer el mármol pasa de rosa a blanco y hay menos gente que nunca. Los viernes cierra a las visitas; desde el cercano Fuerte de Agra se ve el mausoleo alzado sobre el río.",
          ar: "عند الشروق يتحوّل الرخام من الوردي إلى الأبيض، وتكون الحشود في أقلّها. ويُغلق أمام الزوّار يوم الجمعة؛ ومن قلعة أغرا القريبة يُرى الضريح قائمًا فوق النهر.",
        },
      },
      {
        name: {
          zh: "拉贾斯坦的城市",
          hi: "राजस्थान के शहर",
          es: "Las ciudades de Rajastán",
          ar: "مدن راجستان",
        },
        desc: {
          zh: "斋浦尔是粉色，焦特布尔是蓝色，乌代布尔临湖，彼此之间有火车和长途汽车。宫殿与堡垒多已改为博物馆，阶梯井则免费或几乎免费。",
          hi: "जयपुर गुलाबी, जोधपुर नीला, उदयपुर झीलों पर; बीच में रेल और बसें चलती हैं। महल और क़िले अधिकतर संग्रहालय बन चुके हैं, और बावड़ियाँ मुफ़्त या नाममात्र शुल्क पर हैं।",
          es: "Jaipur es rosa, Jodhpur azul, Udaipur está sobre sus lagos, y entre ellas hay trenes y autobuses. Palacios y fuertes son hoy casi todos museos, y los pozos escalonados son gratis o casi.",
          ar: "جايبور وردية، وجودبور زرقاء، وأودايبور على بحيراتها، وبينها قطارات وحافلات. ومعظم القصور والقلاع صارت متاحف، والآبار المدرّجة مجّانية أو تكاد.",
        },
      },
      {
        name: {
          zh: "瓦拉纳西的河坛",
          hi: "वाराणसी के घाट",
          es: "Los ghats de Benarés",
          ar: "أدراج فاراناسي",
        },
        desc: {
          zh: "恒河边的石阶上，沐浴、洗衣与丧礼同时进行。清晨乘船沿岸而行最为安静；火葬处不可拍照。",
          hi: "गंगा किनारे की सीढ़ियों पर स्नान, कपड़े धोना और अंतिम संस्कार एक ही समय चलते रहते हैं। भोर में नाव से किनारा पार करना सबसे शांत घड़ी है; श्मशान घाटों पर तस्वीर नहीं ली जाती।",
          es: "En las escalinatas del Ganges, el baño, la colada y los ritos funerarios transcurren a la vez. Recorrer la orilla en barca al amanecer es el momento más sereno, y en los crematorios no se hacen fotos.",
          ar: "على درجات ضفّة الغانج يجري الاغتسال وغسل الثياب وطقوس الجنائز في الساعات نفسها. والتجوّل بقارب عند الفجر أهدأ الأوقات، ولا تُلتقط الصور عند مواقع حرق الجثامين.",
        },
      },
      {
        name: {
          zh: "喀拉拉的回水",
          hi: "केरल के बैकवॉटर",
          es: "Los remansos de Kerala",
          ar: "قنوات كيرالا",
        },
        desc: {
          zh: "由湖泊与运河织成的水网，坐竹顶船游览，也可以在船上过一夜。更便宜也更安静的办法，是乘当地人日常使用的公共渡轮。",
          hi: "झीलों और नहरों के जाल में बाँस की छत वाली नावों से घूमा जाता है; नाव पर एक रात ठहरा भी जा सकता है। सस्ता और शांत विकल्प वे सार्वजनिक फ़ेरी हैं जिन्हें वहाँ के लोग रोज़ इस्तेमाल करते हैं।",
          es: "Una red de lagos y canales que se recorre en barcas con techo de bambú, con la opción de dormir a bordo. La alternativa barata y tranquila son los ferris públicos que usa la gente de allí.",
          ar: "شبكة من البحيرات والقنوات تُجاب بقوارب ذات سقوف من الخيزران، مع إمكان المبيت على متنها. والخيار الأرخص والأهدأ هو العبّارات العامّة التي يستخدمها أهل المكان.",
        },
      },
      {
        name: {
          zh: "阿旃陀与埃洛拉石窟",
          hi: "अजंता और एलोरा की गुफाएँ",
          es: "Las cuevas de Ajanta y Ellora",
          ar: "كهوف أجانتا وإيلورا",
        },
        desc: {
          zh: "数十座凿入岩石的庙宇，埃洛拉的凯拉萨由整块岩石自上而下雕出。阿旃陀的壁画有两千年历史，洞内灯光刻意保持昏暗。",
          hi: "चट्टान में तराशे दर्जनों मंदिर; एलोरा का कैलास एक ही शिला से ऊपर से नीचे गढ़ा गया है। अजंता के भित्तिचित्र दो हज़ार साल पुराने हैं और भीतर रोशनी जान-बूझकर बहुत कम रखी जाती है।",
          es: "Decenas de templos excavados en la roca, con el Kailasa de Ellora tallado de arriba abajo en una sola piedra. Las pinturas murales de Ajanta tienen dos mil años y la luz dentro se mantiene deliberadamente baja.",
          ar: "عشرات المعابد منحوتة في الصخر، وكايلاسا في إيلورا نُحت من صخرة واحدة من أعلى إلى أسفل. ورسوم أجانتا الجدارية عمرها ألفا عام، والإضاءة في الداخل خافتة عمدًا.",
        },
      },
      {
        name: {
          zh: "山地铁路",
          hi: "पहाड़ी रेलगाड़ियाँ",
          es: "Los trenes de montaña",
          ar: "سكك الجبال",
        },
        desc: {
          zh: "大吉岭、尼尔吉里和卡尔卡-西姆拉线是窄轨慢车；它们并非为看风景而建，风景却最好。车票可能提前数周售罄。",
          hi: "दार्जिलिंग, नीलगिरि और कालका-शिमला लाइनें छोटी पटरी की और धीमी हैं; ये नज़ारे के लिए नहीं बनीं, पर सबसे अच्छा नज़ारा इन्हीं में है। टिकट हफ़्तों पहले ख़त्म हो सकते हैं।",
          es: "Las líneas de Darjeeling, Nilgiri y Kalka-Shimla son de vía estrecha y lentas; no se construyeron por las vistas, pero tienen las mejores. Los billetes pueden agotarse con semanas de antelación.",
          ar: "خطوط دارجيلنغ ونيلغيري وكالكا-شيملا ضيّقة السكّة وبطيئة؛ لم تُبنَ للمنظر لكنّ أجمل المناظر فيها. وقد تنفد التذاكر قبل أسابيع.",
        },
      },
      {
        name: {
          zh: "亨比",
          hi: "हम्पी",
          es: "Hampi",
          ar: "هامبي",
        },
        desc: {
          zh: "一座帝国都城的遗迹散落在滚落的花岗岩巨石之间；范围很大，骑车最合适。日落时登上某座小山眺望是惯常做法。",
          hi: "ढह चुके ग्रेनाइट शिलाखंडों के बीच फैली एक साम्राज्य-राजधानी के अवशेष; क्षेत्र बहुत बड़ा है, साइकिल से देखना ठीक रहता है। सूर्यास्त किसी पहाड़ी से देखना आम रिवाज़ है।",
          es: "Los restos de una capital imperial repartidos entre bloques de granito caídos; el recinto es amplio y se recorre mejor en bicicleta. Ver la puesta de sol desde una de las colinas es la costumbre.",
          ar: "بقايا عاصمة إمبراطورية منبسطة بين كتل غرانيت متساقطة؛ الموقع واسع وأفضل ما يُقطع بالدرّاجة. ومشاهدة الغروب من إحدى التلال عادة شائعة.",
        },
      },
    ],
    etiquette: [
      {
        name: {
          zh: "寺庙里的穿着",
          hi: "मंदिर में पहनावा",
          es: "Vestir en un templo",
          ar: "اللباس في المعبد",
        },
        desc: {
          zh: "进门脱鞋，肩膀和膝盖要遮住；有些寺庙还要求把皮制品留在外面。锡克教谒师所里人人都要包头。",
          hi: "प्रवेश पर जूते उतरते हैं और कंधे तथा घुटने ढके रहते हैं; कुछ मंदिर चमड़े की चीज़ें बाहर रखने को भी कहते हैं। सिख गुरुद्वारों में हर कोई सिर ढकता है।",
          es: "Los zapatos se quitan en la entrada y hombros y rodillas van cubiertos; algunos templos piden además dejar el cuero fuera. En un gurdwara sij todo el mundo se cubre la cabeza.",
          ar: "تُخلع الأحذية عند المدخل ويبقى الكتفان والركبتان مغطّيين؛ وبعض المعابد تطلب ترك الجلد في الخارج. وفي الغوردوارا السيخي يغطّي الجميع رؤوسهم.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "双掌合十说 namaste 在任何场合都管用，也不需要肢体接触。对女性，除非对方先伸手，否则不主动握手。",
          hi: "हथेलियाँ जोड़कर नमस्ते कहना हर स्थिति में काम आता है और इसमें छूना नहीं पड़ता। महिला से हाथ तब तक नहीं मिलाया जाता जब तक वह ख़ुद हाथ न बढ़ाए।",
          es: "Juntar las palmas y decir namaste sirve en cualquier situación y no requiere contacto. A una mujer no se le ofrece la mano salvo que la extienda ella primero.",
          ar: "ضمّ الكفّين وقول ناماستي يصلح في أي موقف ولا يحتاج ملامسة. ولا تُمدّ اليد لامرأة ما لم تمدّها هي أولًا.",
        },
      },
      {
        name: {
          zh: "账单与小费",
          hi: "बिल और टिप",
          es: "La cuenta y la propina",
          ar: "الحساب والبقشيش",
        },
        desc: {
          zh: "大餐厅可能收服务费；收了就不必再给小费，没收则给百分之五到十。小饭馆和路边摊不兴给。坐出租车或三轮车，出发前谈好价钱或要求打表，可以省去纠纷。",
          hi: "बड़े रेस्तराँ में सेवा शुल्क जुड़ सकता है; जुड़ा हो तो टिप की ज़रूरत नहीं, न जुड़ा हो तो पाँच से दस प्रतिशत। छोटे भोजनालय और ठेले पर अपेक्षित नहीं। टैक्सी या ऑटो में चलने से पहले किराया तय करना या मीटर माँगना उलझन से बचाता है।",
          es: "Un restaurante grande puede añadir un cargo por servicio; si está, no hace falta propina, y si no, un cinco o diez por ciento. No se espera en un comedor pequeño ni en un puesto callejero. En un taxi o un auto, acordar el precio antes de salir o pedir el taxímetro evita líos.",
          ar: "قد يضيف المطعم الكبير رسم خدمة؛ فإن أُضيف فلا حاجة لبقشيش، وإن لم يُضف فخمسة إلى عشرة بالمئة. ولا يُتوقَّع في مطعم صغير أو بسطة شارع. وفي سيارة الأجرة أو التوك توك، الاتفاق على الأجرة قبل الانطلاق أو طلب العدّاد يوفّر اللبس.",
        },
      },
      {
        name: {
          zh: "右手",
          hi: "दायाँ हाथ",
          es: "La mano derecha",
          ar: "اليد اليمنى",
        },
        desc: {
          zh: "吃饭、递钱和传递东西都用右手。左手被视为留给清洁的。",
          hi: "खाना, पैसे देना और कोई चीज़ बढ़ाना दाएँ हाथ से होता है। बायाँ हाथ सफ़ाई के लिए माना जाता है।",
          es: "Comer, dar dinero y pasar cualquier cosa se hace con la mano derecha. La izquierda se considera reservada al aseo.",
          ar: "الأكل ومناولة المال وتمرير أي شيء تكون باليد اليمنى. وتُعدّ اليسرى مخصَّصة للنظافة.",
        },
      },
      {
        name: {
          zh: "摇头的动作",
          hi: "सिर हिलाने का इशारा",
          es: "El gesto de la cabeza",
          ar: "حركة الرأس",
        },
        desc: {
          zh: "头左右轻摆不是否定；多半表示明白了或可以。要拒绝的话，需要更明确的表达。",
          hi: "सिर का दाएँ-बाएँ झुकना ना नहीं है; अक्सर इसका अर्थ समझ गया या ठीक है होता है। मना करने के लिए कुछ साफ़ कहना पड़ता है।",
          es: "Inclinar la cabeza de lado a lado no es un no; suele significar entendido o está bien. Para una negativa hace falta algo más claro.",
          ar: "إمالة الرأس يمنة ويسرة ليست رفضًا؛ بل تعني غالبًا فهمتُ أو لا بأس. أما الرفض فيحتاج شيئًا أوضح.",
        },
      },
    ],
  },
  brazil: {
    whenNote: {
      zh: "南半球，季节相反，而且国土有一个大洲那么大。里约与南部的夏天是十二月到三月：炎热、潮湿、人最多，狂欢节落在二月或三月。四月到五月、九月到十月更稳。亚马逊全年有雨，六月到十一月相对干。东北海岸几乎每个月都暖。",
      hi: "दक्षिणी गोलार्ध, मौसम उलटे हैं, और देश एक महाद्वीप जितना बड़ा है। रियो और दक्षिण में गर्मी दिसंबर से मार्च तक रहती है: गरम, उमस भरी और सबसे भीड़ वाली, और कार्निवल फ़रवरी या मार्च में पड़ता है। अप्रैल-मई और सितंबर-अक्टूबर ज़्यादा संतुलित हैं। अमेज़न में साल भर बारिश होती है, जून से नवंबर अपेक्षाकृत सूखा। उत्तर-पूर्वी तट लगभग हर महीने गरम रहता है।",
      es: "Hemisferio sur, estaciones invertidas, y un país del tamaño de un continente. En Río y el sur el verano va de diciembre a marzo: caluroso, húmedo y el más concurrido, con el carnaval en febrero o marzo. Abril-mayo y septiembre-octubre son más estables. En la Amazonia llueve todo el año, con junio a noviembre relativamente seco. La costa nordeste es cálida casi cualquier mes.",
      ar: "نصف الكرة الجنوبي، فتنقلب الفصول، والبلد بحجم قارّة. في ريو والجنوب يمتدّ الصيف من ديسمبر إلى مارس: حارّ ورطب وأكثر ازدحامًا، ويقع الكرنفال في فبراير أو مارس. وأبريل-مايو وسبتمبر-أكتوبر أكثر اتزانًا. وفي الأمازون يمطر طوال العام، ويونيو إلى نوفمبر أجفّ نسبيًا. أما الساحل الشمالي الشرقي فدافئ في كل شهر تقريبًا.",
    },
    food: [
      {
        name: {
          zh: "黑豆炖肉",
          hi: "फ़ेइजोआदा",
          es: "Feijoada",
          ar: "الفيجوادا",
        },
        desc: {
          zh: "黑豆与数种猪肉部位同炖数小时，配米饭、橙片和炒木薯粉。传统上是午餐，在一周中段吃。",
          hi: "काली फलियाँ और सूअर के कई हिस्से घंटों साथ पकाए जाते हैं; साथ में चावल, संतरे की फाँकें और भुना कसावा आटा। परंपरागत रूप से यह दोपहर का भोजन है, सप्ताह के बीच में।",
          es: "Alubias negras y varios cortes de cerdo cocidos juntos durante horas, con arroz, gajos de naranja y harina de mandioca tostada. Tradicionalmente es comida de mediodía, entre semana.",
          ar: "فاصولياء سوداء وقطع عدّة من لحم الخنزير تُطهى معًا ساعات، وتُقدَّم مع الأرز وشرائح البرتقال ودقيق الكسافا المحمَّص. وهي تقليديًا وجبة ظهيرة في منتصف الأسبوع.",
        },
      },
      {
        name: {
          zh: "巴西奶酪球",
          hi: "पाओं दे केइजो",
          es: "Pão de queijo",
          ar: "باو دي كيجو",
        },
        desc: {
          zh: "用木薯淀粉和奶酪做的小圆面包；内里弹牙，外面结一层薄壳。不含小麦，早餐趁热吃。",
          hi: "कसावा स्टार्च और पनीर से बनी छोटी गोल रोटियाँ; भीतर रबड़-सी लचीली, बाहर पतली पपड़ी। इनमें गेहूँ नहीं होता, नाश्ते में गरम खाई जाती हैं।",
          es: "Panecillos redondos de almidón de mandioca y queso; por dentro elásticos y chiclosos, por fuera con una costra fina. No llevan trigo y se comen calientes en el desayuno.",
          ar: "أرغفة صغيرة مستديرة من نشا الكسافا والجبن؛ داخلها مطّاطيّ وخارجها قشرة رقيقة. لا قمح فيها، وتُؤكل دافئة على الفطور.",
        },
      },
      {
        name: {
          zh: "巴西海鲜炖锅",
          hi: "मोकेका",
          es: "Moqueca",
          ar: "الموكيكا",
        },
        desc: {
          zh: "鱼或虾在陶锅里用椰奶、棕榈油、番茄和香菜同煮。巴伊亚和圣埃斯皮里图至今仍在争哪一版才算正宗。",
          hi: "मछली या झींगे मिट्टी के बर्तन में नारियल के दूध, ताड़ के तेल, टमाटर और धनिये के साथ पकाए जाते हैं। बाहिया और एस्पिरितु सांतो आज भी बहस करते हैं कि असली रूप कौन-सा है।",
          es: "Pescado o gambas cocinados en cazuela de barro con leche de coco, aceite de dendê, tomate y cilantro. Bahía y Espírito Santo siguen discutiendo cuál es la versión auténtica.",
          ar: "سمك أو جمبري يُطهى في قِدر فخّاري مع حليب جوز الهند وزيت النخيل والطماطم والكزبرة. ولا تزال باهيا وإسبيريتو سانتو تتجادلان أيّ النسختين الأصل.",
        },
      },
      {
        name: {
          zh: "巴西烤肉",
          hi: "शुहास्को",
          es: "Churrasco",
          ar: "الشوراسكو",
        },
        desc: {
          zh: "南方牧人的传统：厚切肉块撒粗盐串上铁钎，在炭火上缓慢转动。连钎子一起上桌，要多少切多少。",
          hi: "दक्षिण की चरवाहा परंपरा: मोटे टुकड़ों पर मोटा नमक लगाकर सीख में पिरोया जाता है और अंगारों पर धीरे-धीरे घुमाया जाता है। सीख समेत मेज़ पर आता है और जितना चाहो उतना काटा जाता है।",
          es: "La tradición ganadera del sur: cortes gruesos salados en grano, ensartados en un espetón y girados despacio sobre brasas. Llega a la mesa en el espetón y se corta lo que quieras.",
          ar: "تقليد الرعاة في الجنوب: قطع سميكة تُملّح بملح خشن وتُنظَم في سيخ وتُدار ببطء فوق الجمر. تصل المائدة على السيخ ويُقتطع منها ما تشاء.",
        },
      },
      {
        name: {
          zh: "阿萨伊果碗",
          hi: "असाई बाउल",
          es: "Bol de açaí",
          ar: "طبق الأساي",
        },
        desc: {
          zh: "亚马孙棕榈的冷冻果实打成泥盛在碗里。北部吃咸的，配鱼和木薯；南部海岸吃甜的，配香蕉和燕麦脆。",
          hi: "अमेज़न के ताड़ का जमा हुआ फल पीसकर कटोरे में खाया जाता है। उत्तर में यह नमकीन होता है, मछली और कसावा के साथ; दक्षिणी तट पर मीठा, केले और ग्रेनोला के साथ।",
          es: "El fruto congelado de una palmera amazónica, triturado y comido en bol. En el norte es salado, con pescado y mandioca; en la costa sur es dulce, con plátano y granola.",
          ar: "ثمرة نخيل أمازونية مجمَّدة تُهرس وتُؤكل في طبق. في الشمال تُقدَّم مالحة مع السمك والكسافا، وعلى الساحل الجنوبي حلوة مع الموز والغرانولا.",
        },
      },
      {
        name: {
          zh: "巧克力球",
          hi: "ब्रिगदेइरो",
          es: "Brigadeiro",
          ar: "البريغاديرو",
        },
        desc: {
          zh: "炼乳、可可和黄油熬稠后搓成球，裹上巧克力碎。生日餐桌上少不了它。",
          hi: "गाढ़ा दूध, कोको और मक्खन गाढ़ा होने तक पकाकर गोलियाँ बनाई जाती हैं और चॉकलेट के दानों में लपेटी जाती हैं। जन्मदिन की मेज़ इसके बिना नहीं सजती।",
          es: "Leche condensada, cacao y mantequilla cocidos hasta espesar, formados en bolitas y rebozados en fideos de chocolate. No hay mesa de cumpleaños sin ellos.",
          ar: "حليب مكثّف وكاكاو وزبدة تُطهى حتى تثخن، ثم تُكوَّر وتُغلَّف بحبيبات الشوكولاتة. ولا تُعدّ مائدة عيد ميلاد من دونها.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "里约的海岸与森林",
          hi: "रियो का तट और जंगल",
          es: "La costa y el bosque de Río",
          ar: "ساحل ريو وغابتها",
        },
        desc: {
          zh: "科帕卡巴纳和伊帕内马的海滩是全城共享的院子：早上散步，傍晚打排球。蒂茹卡是城中的雨林，步道半天可走完。",
          hi: "कोपाकबाना और इपानेमा के समुद्रतट शहर का साझा बाग़ हैं: सुबह टहलना, शाम को वॉलीबॉल। तिजुका शहर के भीतर का वर्षावन है, इसकी पगडंडियाँ आधे दिन में पूरी हो जाती हैं।",
          es: "Las playas de Copacabana e Ipanema son el jardín común de la ciudad: paseo por la mañana, vóley por la tarde. Tijuca es selva dentro de la ciudad y sus senderos ocupan media jornada.",
          ar: "شاطئا كوباكابانا وإيبانيما حديقة المدينة المشتركة: المشي صباحًا والكرة الطائرة مساءً. وتيجوكا غابة مطيرة داخل المدينة، ومساراتها تستغرق نصف يوم.",
        },
      },
      {
        name: {
          zh: "伊瓜苏瀑布",
          hi: "इगुआसू जलप्रपात",
          es: "Las cataratas del Iguazú",
          ar: "شلالات إيغواسو",
        },
        desc: {
          zh: "两百多道瀑布分属巴西与阿根廷；巴西一侧看全景，阿根廷一侧能走进去。两边都看需要两天并过一次边境。",
          hi: "दो सौ से अधिक जलप्रपात ब्राज़ील और अर्जेंटीना में बँटे हैं; ब्राज़ील की ओर से पूरा नज़ारा मिलता है, अर्जेंटीना की ओर से भीतर तक जाया जा सकता है। दोनों देखने का मतलब दो दिन और एक सीमा पार करना है।",
          es: "Más de doscientos saltos repartidos entre Brasil y Argentina; el lado brasileño da la panorámica y el argentino deja meterse dentro. Ver los dos supone dos días y cruzar la frontera.",
          ar: "أكثر من مئتي شلّال موزّعة بين البرازيل والأرجنتين؛ الجانب البرازيلي يمنح المشهد الكامل، والأرجنتيني يتيح الدخول بينها. ورؤية الجانبين تعني يومين وعبور حدود.",
        },
      },
      {
        name: {
          zh: "亚马孙河",
          hi: "अमेज़न नदी",
          es: "El río Amazonas",
          ar: "نهر الأمازون",
        },
        desc: {
          zh: "从马瑙斯出发的内河船一走就是几天，床就是一张吊床，也有较短的向导行程。两条河并行而不相融的交汇处就在城外。",
          hi: "मनौस से नदी-स्टीमर कई दिन चलते हैं, बिस्तर के नाम पर झूला होता है; छोटे निर्देशित दौरे भी हैं। दो नदियाँ जहाँ साथ-साथ बहती हैं पर मिलती नहीं, वह संगम शहर से बाहर ही है।",
          es: "Desde Manaos los barcos fluviales navegan durante días con una hamaca por cama, y también hay salidas guiadas más cortas. El encuentro de dos ríos que corren juntos sin mezclarse está a las afueras.",
          ar: "من ماناوس تسير بواخر النهر أيامًا والسرير أرجوحة قماشية، وثمّة رحلات أقصر بمرشد. وملتقى النهرين اللذين يجريان متجاورين دون أن يمتزجا يقع خارج المدينة مباشرة.",
        },
      },
      {
        name: {
          zh: "萨尔瓦多与佩洛里尼奥",
          hi: "साल्वादोर और पेलोरिन्यो",
          es: "Salvador y el Pelourinho",
          ar: "سلفادور والبيلورينيو",
        },
        desc: {
          zh: "在彩色殖民时期房屋之间，鼓队就在街上排练。这里是卡波耶拉、坎东布雷和非裔巴西饮食的中心，也是这个国家奴隶制历史讲得最直白的地方。",
          hi: "रंगीन औपनिवेशिक मकानों के बीच ताल-वाद्य मंडलियाँ सड़क पर ही रियाज़ करती हैं। यह कापोइरा, कांदोम्ब्ले और अफ़्रो-ब्राज़ीली रसोई का केंद्र है, और वह जगह भी जहाँ देश का ग़ुलामी का इतिहास सबसे खुलकर बताया जाता है।",
          es: "Entre las casas coloniales de colores, los grupos de percusión ensayan en la calle. Es el centro de la capoeira, el candomblé y la cocina afrobrasileña, y donde la historia de la esclavitud del país se cuenta con más franqueza.",
          ar: "بين البيوت الاستعمارية الملوّنة تتدرّب فرق الإيقاع في الشارع. هنا مركز الكابويرا والكاندومبليه والمطبخ الأفريقي البرازيلي، وهنا يُروى تاريخ الرقّ في البلاد بأوضح صورة.",
        },
      },
      {
        name: {
          zh: "潘塔纳尔湿地",
          hi: "पंतानाल",
          es: "El Pantanal",
          ar: "البانتانال",
        },
        desc: {
          zh: "世界上最大的淡水湿地，论看动物比亚马孙更合适：树稀疏，野生动物就在开阔处。旱季七月到十月，动物聚在水边。",
          hi: "दुनिया की सबसे बड़ी मीठे पानी की आर्द्रभूमि, और जानवर देखने के लिए अमेज़न से बेहतर: पेड़ कम हैं और वन्यजीव खुले में दिखते हैं। सूखे मौसम में, जुलाई से अक्टूबर, जानवर पानी के किनारे जमा होते हैं।",
          es: "El mayor humedal de agua dulce del mundo y mejor que el Amazonas para ver animales de verdad: los árboles escasean y la fauna queda a la vista. En la estación seca, de julio a octubre, los animales se juntan junto al agua.",
          ar: "أكبر أرض رطبة عذبة في العالم، وأفضل من الأمازون لرؤية الحيوانات فعلًا: الأشجار متفرّقة والحياة البرّية في العراء. وفي موسم الجفاف من يوليو إلى أكتوبر تتجمّع الحيوانات عند الماء.",
        },
      },
      {
        name: {
          zh: "伦索伊斯沙丘",
          hi: "लेंसोइस मारान्येंसिस",
          es: "Lençóis Maranhenses",
          ar: "لينسويس مارانينسيس",
        },
        desc: {
          zh: "白色沙丘之间由雨水积成数千个湖泊。只有七月到九月才蓄满水，其余时候同一片地方就是干燥的沙漠。",
          hi: "सफ़ेद बालू के टीलों के बीच बारिश से भरकर हज़ारों झीलें बन जाती हैं। इनमें पानी सिर्फ़ जुलाई से सितंबर तक रहता है; बाक़ी समय वही जगह सूखा रेगिस्तान है।",
          es: "Entre dunas de arena blanca se forman miles de lagunas llenadas por la lluvia. Solo tienen agua de julio a septiembre; fuera de eso el mismo lugar es un desierto seco.",
          ar: "تتشكّل آلاف البرك بين كثبان رملية بيضاء تملؤها الأمطار. ولا تحمل الماء إلا من يوليو إلى سبتمبر؛ وفي ما عدا ذلك المكان نفسه صحراء جافّة.",
        },
      },
      {
        name: {
          zh: "狂欢节与街头乐队",
          hi: "कार्निवाल और सड़क के ब्लोको",
          es: "El carnaval y los blocos de calle",
          ar: "الكرنفال وفرق الشوارع",
        },
        desc: {
          zh: "除了售票的游行，还有数百支乐队在街上免费演奏，称作 blocos，人人可加入。日期每年变动，落在二月或三月。",
          hi: "टिकट वाली परेड के अलावा सैकड़ों समूह सड़क पर मुफ़्त बजाते हैं; इन्हें ब्लोको कहते हैं और ये सबके लिए खुले हैं। तारीख़ हर साल बदलती है और फ़रवरी या मार्च में पड़ती है।",
          es: "Además del desfile con entrada, hay cientos de grupos tocando gratis en la calle, los blocos, abiertos a cualquiera. La fecha cambia cada año y cae en febrero o marzo.",
          ar: "إلى جانب الاستعراض المدفوع ثمّة مئات الفرق تعزف مجّانًا في الشارع، تُسمّى بلوكوس، ومفتوحة للجميع. والموعد يتبدّل كل عام ويقع في فبراير أو مارس.",
        },
      },
    ],
    etiquette: [
      {
        name: {
          zh: "沙滩装",
          hi: "समुद्र-तट का पहनावा",
          es: "La ropa de playa",
          ar: "لباس الشاطئ",
        },
        desc: {
          zh: "泳装留在沙滩和海滨路上；进店或进餐厅要加件衣服。在里约也一样。",
          hi: "तैराकी के कपड़े समुद्र-तट और तटीय सड़क तक ही रहते हैं; दुकान या रेस्तराँ में घुसते समय ऊपर कुछ पहना जाता है। यह रियो में भी लागू है।",
          es: "El bañador se queda en la playa y el paseo marítimo; para entrar en una tienda o un restaurante te pones algo encima. Eso vale también en Río.",
          ar: "ملابس السباحة تبقى على الشاطئ والكورنيش؛ ولدخول محل أو مطعم تُلبَس فوقها قطعة. وهذا سارٍ حتى في ريو.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "女性之间以及男女之间贴面亲吻，次数因城市而异：里约两下，圣保罗一下。两位男士之间握手或拍背式拥抱。交谈时距离很近，往后退会被看作冷淡。",
          hi: "महिलाओं के बीच और मिश्रित समूह में गाल पर चुंबन; संख्या शहर के हिसाब से बदलती है — रियो में दो, साओ पाउलो में एक। दो पुरुषों के बीच हाथ मिलाना या पीठ थपथपाकर गले लगना। बात करते समय दूरी कम होती है; पीछे हटना ठंडेपन जैसा लगता है।",
          es: "Besos en la mejilla entre mujeres y en grupo mixto, y el número cambia según la ciudad: dos en Río, uno en São Paulo. Entre dos hombres, apretón de manos o abrazo con palmada en la espalda. Se habla a poca distancia y echarse atrás se lee como frialdad.",
          ar: "قبلات على الخدّ بين النساء وفي المجالس المختلطة، وعددها يتبدّل بحسب المدينة: اثنتان في ريو وواحدة في ساو باولو. وبين رجلين مصافحة أو عناق مع ربتة على الظهر. والمسافة قريبة أثناء الحديث، والتراجع للخلف يُقرأ فتورًا.",
        },
      },
      {
        name: {
          zh: "账单",
          hi: "बिल",
          es: "La cuenta",
          ar: "الفاتورة",
        },
        desc: {
          zh: "账单通常已加一成服务费，而且预期是要付的。上面不必再加。",
          hi: "बिल में आम तौर पर दस प्रतिशत सेवा शुल्क जुड़ा होता है और उसे चुकाना अपेक्षित है। ऊपर से कुछ और देने की ज़रूरत नहीं।",
          es: "Suele añadirse un diez por ciento de servicio y se espera que se pague. No hace falta nada más encima.",
          ar: "يُضاف عادةً عشرة بالمئة رسم خدمة ويُتوقَّع دفعه. ولا يلزم شيء فوقه.",
        },
      },
      {
        name: {
          zh: "一个手势",
          hi: "एक इशारा",
          es: "Un gesto",
          ar: "إشارة باليد",
        },
        desc: {
          zh: "拇指与食指围成的圈在这里是粗话；表示同意用竖大拇指。",
          hi: "अँगूठे और तर्जनी से बना गोल यहाँ अश्लील है; हाँ कहने के लिए अँगूठा ऊपर किया जाता है।",
          es: "El círculo que forman pulgar e índice es una obscenidad aquí; para decir que sí se usa el pulgar hacia arriba.",
          ar: "الحلقة التي يصنعها الإبهام والسبّابة فاحشة هنا؛ وللموافقة يُرفع الإبهام.",
        },
      },
      {
        name: {
          zh: "亲近",
          hi: "नज़दीकी",
          es: "La cercanía",
          ar: "القرب",
        },
        desc: {
          zh: "说话时站得近，碰触和拥抱都很自然。往后退一步可能被读成在拉开距离。",
          hi: "बात करते समय लोग पास खड़े होते हैं, और छूना या गले लगना सामान्य है। पीछे हट जाना दूरी बनाने जैसा पढ़ा जा सकता है।",
          es: "Al hablar la gente se acerca, y tocar y abrazar es corriente. Dar un paso atrás puede leerse como poner distancia.",
          ar: "يقف الناس قريبين أثناء الحديث، واللمس والعناق أمر عادي. والتراجع خطوة قد يُقرأ وضعًا للمسافة.",
        },
      },
    ],
  },
  "united-states": {
    whenNote: {
      zh: "国土本身就是一个大洲，没有统一答案。东北与中西部看五月到六月、九月到十月，十月有秋色。西南与沙漠是冬天去的，夏天能到四十五度。佛罗里达与墨西哥湾沿岸六月到十一月是飓风季。七月初与十一月底的假期里，哪里都贵、哪里都满。",
      hi: "देश ख़ुद एक महाद्वीप है; कोई एक उत्तर नहीं। उत्तर-पूर्व और मध्य-पश्चिम के लिए मई-जून और सितंबर-अक्टूबर, और अक्टूबर में पतझड़ के रंग। दक्षिण-पश्चिम और रेगिस्तान सर्दियों की यात्रा हैं, गर्मियों में वहाँ 45 डिग्री हो जाता है। फ़्लोरिडा और खाड़ी तट पर जून से नवंबर तक तूफ़ान का मौसम रहता है। जुलाई की शुरुआत और नवंबर के अंत की छुट्टियों में हर जगह महँगी और भरी रहती है।",
      es: "El país es un continente en sí mismo; no hay una sola respuesta. Para el noreste y el medio oeste, mayo-junio y septiembre-octubre, con el color del otoño en octubre. El suroeste y el desierto son viaje de invierno y llegan a 45°C en verano. Florida y la costa del Golfo tienen temporada de huracanes de junio a noviembre. En las fiestas de principios de julio y finales de noviembre, todo está caro y lleno.",
      ar: "البلد قارّة بذاته؛ فلا جواب واحد. للشمال الشرقي والغرب الأوسط: مايو-يونيو وسبتمبر-أكتوبر، وألوان الخريف في أكتوبر. أما الجنوب الغربي والصحراء فسفر شتوي، ويبلغان 45 درجة في الصيف. ولفلوريدا وساحل الخليج موسم أعاصير من يونيو إلى نوفمبر. وفي عطلات أوائل يوليو وأواخر نوفمبر يصير كل مكان غاليًا وممتلئًا.",
    },
    food: [
      {
        name: {
          zh: "慢熏烤肉",
          hi: "बारबेक्यू",
          es: "Barbacoa",
          ar: "الشواء البطيء",
        },
        desc: {
          zh: "肉在木柴烟里低温慢烤数小时。德州是只用盐和胡椒的牛胸肉，卡罗来纳是配醋汁的猪肉；谁才算正宗，吵不完。",
          hi: "माँस घंटों तक कम आँच पर लकड़ी के धुएँ में पकाया जाता है। टेक्सस में सिर्फ़ नमक-काली मिर्च वाला गोमांस का ब्रिस्केट, कैरोलाइना में सिरके की चटनी वाला सूअर; असली कौन-सा है, यह झगड़ा कभी ख़त्म नहीं होता।",
          es: "Carne cocinada horas a baja temperatura en humo de leña. En Texas es pecho de ternera con sal y pimienta y nada más; en Carolina, cerdo con salsa de vinagre. Cuál es el auténtico es una pelea sin final.",
          ar: "لحم يُطهى ساعات على حرارة منخفضة في دخان الحطب. في تكساس صدر بقر بالملح والفلفل فقط، وفي كارولاينا لحم خنزير بصلصة الخلّ؛ وأيّهما الأصل خصومة لا تنتهي.",
        },
      },
      {
        name: {
          zh: "蛤蜊浓汤",
          hi: "क्लैम चाउडर",
          es: "Sopa de almejas",
          ar: "شوربة المحار",
        },
        desc: {
          zh: "新英格兰的蛤蜊汤：用牛奶、土豆和腌猪肉熬稠，上面撒碎饼干。曼哈顿那种加番茄的做法，在北边被当成冒犯。",
          hi: "न्यू इंग्लैंड का क्लैम सूप: दूध, आलू और नमकीन सूअर से गाढ़ा किया जाता है, ऊपर क्रैकर चूरकर डाले जाते हैं। मैनहैटन वाला टमाटर वाला रूप उत्तर में अपमान माना जाता है।",
          es: "La sopa de almejas de Nueva Inglaterra, espesada con leche, patata y panceta salada, con galletas saladas desmenuzadas encima. La versión de Manhattan, con tomate, se toma como una ofensa más al norte.",
          ar: "شوربة المحار في نيو إنغلاند: تُثخَّن بالحليب والبطاطس ولحم الخنزير المملّح، ويُفتّ فوقها البسكويت المالح. ونسخة مانهاتن بالطماطم تُعدّ إهانة في الشمال.",
        },
      },
      {
        name: {
          zh: "秋葵浓汤",
          hi: "गंबो",
          es: "Gumbo",
          ar: "الغامبو",
        },
        desc: {
          zh: "路易斯安那的炖菜：面粉与油炒到深褐色，再加秋葵、辣椒和海鲜或香肠。这是西非、法国与原住民烹饪交汇之处。",
          hi: "लुइज़ियाना का स्ट्यू: आटा और चर्बी गहरे भूरे होने तक भूने जाते हैं, फिर भिंडी, मिर्च और समुद्री भोजन या सॉसेज। यह वह जगह है जहाँ पश्चिम अफ़्रीक़ी, फ़्रांसीसी और मूल-निवासी रसोई मिलती हैं।",
          es: "El guiso de Luisiana: harina y grasa removidas hasta que el roux se vuelve marrón oscuro, y luego okra, pimientos y marisco o salchicha. Es donde se cruzan la cocina africana occidental, la francesa y la indígena.",
          ar: "يخنة لويزيانا: دقيق ودهن يُقلَّبان حتى تصير العجينة بنّية داكنة، ثم البامية والفلفل ومأكولات بحرية أو سجق. هنا يلتقي المطبخ الإفريقي الغربي والفرنسي والأصلاني.",
        },
      },
      {
        name: {
          zh: "汉堡与路边餐馆",
          hi: "बर्गर और डाइनर की थाली",
          es: "La hamburguesa y el plato de diner",
          ar: "البرغر وطبق المطعم الشعبي",
        },
        desc: {
          zh: "路边餐馆本身就是一种菜系：在铁板上压扁的肉饼、炒蛋、薄煎饼和续杯不停的咖啡。多数店里早餐菜单全天供应。",
          hi: "सड़क किनारे का डाइनर अपने आप में एक रसोई है: तवे पर दबाया गया पैटी, फेंटे अंडे, पैनकेक और बिना गिनती की कॉफ़ी। ज़्यादातर जगह नाश्ते की सूची दिनभर चलती है।",
          es: "El diner de carretera es una cocina en sí misma: una hamburguesa aplastada en la plancha, huevos revueltos, tortitas y café sin fondo. En casi todos, el menú de desayuno dura todo el día.",
          ar: "المطعم الشعبي على الطريق مطبخ قائم بذاته: قرص لحم يُضغط على الصاج، بيض مخفوق، بان كيك، وقهوة بلا نهاية. وفي معظمها تُقدَّم قائمة الفطور طوال اليوم.",
        },
      },
      {
        name: {
          zh: "玉米面包与南方餐桌",
          hi: "कॉर्नब्रेड और दक्षिणी मेज़",
          es: "Pan de maíz y la mesa del sur",
          ar: "خبز الذرة والمائدة الجنوبية",
        },
        desc: {
          zh: "铸铁锅里烤的玉米面包，配久煮的青菜、豇豆和炸鸡。它的根在被奴役的非洲人的厨房里。",
          hi: "ढलवाँ लोहे की कड़ाही में सेंका कॉर्नब्रेड, साथ में देर तक पकी हरी पत्तियाँ, मटर और तली मुर्ग़ी। इसकी जड़ें ग़ुलाम बनाए गए अफ़्रीक़ी लोगों की रसोई में हैं।",
          es: "Pan de maíz horneado en sartén de hierro, junto a verduras cocidas largo rato, guisantes de campo y pollo frito. Sus raíces están en la cocina de los africanos esclavizados.",
          ar: "خبز ذرة يُخبز في مقلاة حديدية، إلى جانب خضار مطهوّة طويلًا وبازلاء حقلية ودجاج مقلي. وجذوره في مطبخ الأفارقة المستعبَدين.",
        },
      },
      {
        name: {
          zh: "派",
          hi: "पाई",
          es: "Las tartas",
          ar: "الفطائر الحلوة",
        },
        desc: {
          zh: "苹果、南瓜、樱桃或山核桃；每个地区、每个家庭都有自己的酥皮配方。感恩节餐桌上，它与其说是甜点，不如说是争论的题目。",
          hi: "सेब, कद्दू, चेरी या पीकन; हर इलाक़े और हर परिवार का अपना पपड़ी का नुस्ख़ा है। थैंक्सगिविंग की मेज़ पर यह मिठाई से ज़्यादा बहस का विषय होती है।",
          es: "De manzana, calabaza, cereza o pacana; cada región y cada familia tiene su masa. En la mesa de Acción de Gracias funciona menos como postre que como tema de discusión.",
          ar: "بالتفّاح أو اليقطين أو الكرز أو البيكان؛ ولكل إقليم وكل عائلة عجينتها. وعلى مائدة عيد الشكر هي موضوع جدال أكثر منها حلوى.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "西部的国家公园",
          hi: "पश्चिम के राष्ट्रीय उद्यान",
          es: "Los parques nacionales del Oeste",
          ar: "المتنزّهات الوطنية في الغرب",
        },
        desc: {
          zh: "大峡谷、锡安、优胜美地和黄石彼此并不相邻，但能串进同一趟公路旅行。若要去好几座，年票比单次门票便宜；夏季有些公园会限制入园车辆数量。",
          hi: "ग्रैंड कैन्यन, ज़ायन, योसेमिटी और येलोस्टोन एक-दूसरे के पड़ोस में नहीं हैं, पर एक ही सड़क-यात्रा में समा जाते हैं। कई पार्क देखने हों तो सालाना पास अलग-अलग टिकटों से सस्ता है; गर्मियों में कुछ पार्क गाड़ियों की संख्या सीमित कर देते हैं।",
          es: "El Gran Cañón, Zion, Yosemite y Yellowstone no están al lado unos de otros, pero caben en un mismo viaje por carretera. El pase anual sale más barato que las entradas sueltas si visitas varios, y en verano algunos parques limitan los coches que entran.",
          ar: "الغراند كانيون وزايون ويوسيميتي ويلوستون ليست متجاورة، لكنها تتّسع لرحلة طريق واحدة. وبطاقة المتنزّهات السنوية أرخص من التذاكر المفردة إن زرت عدّة منها، وفي الصيف تحدّ بعض المتنزّهات عدد السيارات الداخلة.",
        },
      },
      {
        name: {
          zh: "纽约的公园与博物馆",
          hi: "न्यूयॉर्क के पार्क और संग्रहालय",
          es: "Los parques y museos de Nueva York",
          ar: "حدائق نيويورك ومتاحفها",
        },
        desc: {
          zh: "中央公园可以从头走到尾，高线公园则建在废弃铁路上。几家大博物馆对本地居民实行\"随意付\"，对外来访客则是固定票价。",
          hi: "सेंट्रल पार्क एक सिरे से दूसरे सिरे तक पैदल पार किया जा सकता है, और हाई लाइन एक बेकार पड़ी रेल पटरी पर बना है। कुछ बड़े संग्रहालयों में शहरवासियों के लिए प्रवेश \"जो चाहें दें\" है, बाहरी आगंतुकों के लिए तय शुल्क।",
          es: "Central Park se puede recorrer de punta a punta y la High Line va sobre una vía de tren en desuso. En algunos grandes museos la entrada es a voluntad para los residentes, aunque de precio fijo para los visitantes.",
          ar: "يمكن قطع سنترال بارك من طرفه إلى طرفه، ويمتدّ الهاي لاين فوق سكّة حديد مهجورة. وفي بعض المتاحف الكبرى الدخول بما تشاء للمقيمين، أما الزوّار فبسعر ثابت.",
        },
      },
      {
        name: {
          zh: "公路旅行",
          hi: "सड़क-यात्रा",
          es: "El viaje por carretera",
          ar: "رحلة الطريق",
        },
        desc: {
          zh: "全国范围的铁路网很薄弱，长距离靠开车或国内航班。太平洋岸的1号公路和旧的66号公路，本身就各算一趟旅行。",
          hi: "देश के पैमाने पर रेल जाल कमज़ोर है; दूरियाँ कार या घरेलू उड़ानों से तय होती हैं। प्रशांत तट की हाईवे 1 और पुराना रूट 66, दोनों अपने आप में एक-एक यात्रा माने जाते हैं।",
          es: "La red ferroviaria es escasa a escala nacional, así que las distancias se cubren en coche o en vuelos internos. La Highway 1 del Pacífico y la vieja Ruta 66 se consideran cada una un viaje en sí.",
          ar: "شبكة السكك ضعيفة على مستوى البلاد، فتُقطع المسافات بالسيارة أو بالرحلات الداخلية. والطريق رقم 1 على المحيط الهادئ والطريق 66 القديم يُعدّ كلّ منهما رحلة بذاته.",
        },
      },
      {
        name: {
          zh: "新奥尔良",
          hi: "न्यू ऑर्लिअंस",
          es: "Nueva Orleans",
          ar: "نيو أورلينز",
        },
        desc: {
          zh: "美国唯一一座法、西、非三重遗产层层叠加的城市；爵士乐诞生于此，街头至今还在演奏。有轨电车线把老城区串在一起。",
          hi: "यह अकेला अमेरिकी शहर है जहाँ फ़्रांसीसी, स्पेनी और अफ़्रीक़ी विरासतें एक-दूसरे पर चढ़ी हुई हैं; जैज़ यहीं जन्मा और आज भी सड़कों पर बजता है। ट्राम लाइनें पुराने मोहल्लों को आपस में जोड़ती हैं।",
          es: "La única ciudad estadounidense donde las herencias francesa, española y africana se superponen; el jazz nació aquí y sigue sonando en la calle. Las líneas de tranvía unen los barrios antiguos.",
          ar: "المدينة الأمريكية الوحيدة التي تتراكب فيها الموروثات الفرنسية والإسبانية والإفريقية؛ هنا وُلد الجاز ولا يزال يُعزف في الشارع. وخطوط الترام تربط الأحياء القديمة ببعضها.",
        },
      },
      {
        name: {
          zh: "华盛顿的免费博物馆",
          hi: "वाशिंगटन के मुफ़्त संग्रहालय",
          es: "Los museos gratuitos de Washington",
          ar: "متاحف واشنطن المجّانية",
        },
        desc: {
          zh: "国家广场沿线的国立博物馆几乎都免费：自然史、航空航天、美国历史，都在同一片草坪边上。非裔美国人历史博物馆可能需要预约分时票。",
          hi: "नेशनल मॉल के किनारे खड़े लगभग सभी राष्ट्रीय संग्रहालय मुफ़्त हैं: प्राकृतिक इतिहास, वायु और अंतरिक्ष, अमेरिकी इतिहास — सब एक ही लॉन के किनारे। अफ़्रीक़ी-अमेरिकी इतिहास संग्रहालय के लिए समय-निर्धारित टिकट लग सकता है।",
          es: "Casi todos los museos nacionales del National Mall son gratuitos: historia natural, aire y espacio, historia americana, al borde del mismo césped. El museo de historia afroamericana puede requerir entrada con hora.",
          ar: "تكاد تكون كل المتاحف الوطنية على امتداد الناشيونال مول مجّانية: التاريخ الطبيعي، والطيران والفضاء، والتاريخ الأمريكي، كلها على حافة المرج نفسه. وقد يحتاج متحف تاريخ الأمريكيين الأفارقة تذكرة بموعد محدّد.",
        },
      },
      {
        name: {
          zh: "芝加哥建筑",
          hi: "शिकागो की वास्तुकला",
          es: "La arquitectura de Chicago",
          ar: "عمارة شيكاغو",
        },
        desc: {
          zh: "摩天大楼在这里诞生，一百三十年间的样本就立在同一条街上。河上的建筑游船从下往上讲这座城市；沿湖岸有一整条自行车道。",
          hi: "गगनचुंबी इमारत यहीं ईजाद हुई और उसके एक सौ तीस साल के नमूने एक ही सड़क पर खड़े हैं। नदी से चलने वाले वास्तु-नौका दौरे शहर को नीचे से समझाते हैं; झील किनारे पूरी लंबाई में साइकिल पथ है।",
          es: "El rascacielos se inventó aquí y ciento treinta años de ellos están en las mismas calles. Los paseos en barco por el río explican la ciudad desde abajo, y hay un carril bici a lo largo de todo el lago.",
          ar: "هنا اختُرعت ناطحة السحاب، وتقف نماذج مئة وثلاثين عامًا منها في الشوارع نفسها. وجولات القوارب المعمارية على النهر تشرح المدينة من الأسفل، ويمتدّ مسار للدرّاجات على طول ضفّة البحيرة.",
        },
      },
      {
        name: {
          zh: "南方的音乐之路",
          hi: "दक्षिण का संगीत-मार्ग",
          es: "La ruta musical del Sur",
          ar: "طريق الموسيقى في الجنوب",
        },
        desc: {
          zh: "孟菲斯、纳什维尔与密西西比三角洲之间的这条线，串起了蓝调、乡村与灵魂乐的发源地。小镇上的博物馆和唱片店，比大场馆讲得更多。",
          hi: "मेम्फ़िस, नैशविल और मिसिसिपी डेल्टा के बीच की यह रेखा ब्लूज़, कंट्री और सोल के जन्मस्थानों को जोड़ती है। छोटे क़स्बों के संग्रहालय और रिकॉर्ड की दुकानें बड़े हॉल से ज़्यादा बताती हैं।",
          es: "La línea entre Memphis, Nashville y el delta del Misisipi une los lugares donde nacieron el blues, el country y el soul. Los museos de pueblo y las tiendas de discos cuentan más que las grandes salas.",
          ar: "الخطّ بين ممفيس وناشفيل ودلتا المسيسيبي يربط مواضع ولادة البلوز والكنتري والسول. ومتاحف البلدات الصغيرة ومحال الأسطوانات تقول أكثر مما تقوله القاعات الكبرى.",
        },
      },
    ],
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "日常穿着非常随意，运动鞋几乎哪儿都能穿。两个例外：部分餐厅和剧院有明文着装要求，教堂里要得体。夏天室内空调冷得厉害，外面再热也要带一件薄外搭。",
          hi: "रोज़मर्रा का पहनावा बहुत सहज है; स्नीकर्स लगभग हर जगह चल जाते हैं। दो अपवाद हैं: कुछ रेस्तराँ और थिएटर में लिखित ड्रेस कोड, और गिरजाघर में शालीनता। गर्मियों में भीतर एसी से बर्फ़ जैसा ठंडा रहता है, इसलिए बाहर गर्मी हो तब भी एक हल्की परत साथ रखी जाती है।",
          es: "La ropa diaria es muy relajada y las zapatillas entran casi en todas partes. Hay dos excepciones: un código de vestimenta escrito en algunos restaurantes y teatros, y la discreción en una iglesia. En verano los interiores están helados por el aire acondicionado, así que se lleva una capa ligera aunque fuera haga calor.",
          ar: "اللباس اليومي مُرِن جدًا، والحذاء الرياضي يدخل كل مكان تقريبًا. وثمّة استثناءان: قواعد لباس مكتوبة في بعض المطاعم والمسارح، والاحتشام في الكنيسة. وفي الصيف تكون الدواخل شديدة البرودة بالتكييف، فتُحمل طبقة خفيفة ولو كان الخارج حارًّا.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "握手有力并对视；不兴亲吻，拥抱属于亲近的人。一见面就直呼其名。收银员或邻座说 “how are you” 是问候而不是要攀谈，简短回一句就行。",
          hi: "मज़बूत हाथ मिलाना और आँख मिलाना; चुंबन अपेक्षित नहीं, गले लगना क़रीबी दायरे के लिए है। मिलते ही नाम से संबोधन शुरू हो जाता है। कैशियर या बग़ल का यात्री “how are you” कहे तो वह अभिवादन है, बातचीत का न्योता नहीं; छोटा-सा जवाब काफ़ी है।",
          es: "Apretón firme con contacto visual; no se esperan besos y los abrazos son del círculo cercano. El nombre de pila se usa desde el primer momento. Que un cajero o el pasajero de al lado diga “how are you” es un saludo, no una invitación a conversar, y basta una respuesta breve.",
          ar: "مصافحة حازمة مع تواصل بالعينين؛ ولا تُتوقَّع القبلات، والعناق للدائرة القريبة. ويُستعمل الاسم الأول منذ أول لقاء. وقول الكاشير أو الراكب المجاور “how are you” تحية لا دعوة لحديث، ويكفي ردّ قصير.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "餐厅百分之十八到二十被视为义务，因为那是员工收入的一部分。酒吧、出租车、理发和酒店员工同理。",
          hi: "रेस्तराँ में अठारह से बीस प्रतिशत अनिवार्य माना जाता है, क्योंकि यह कर्मचारी की आय का हिस्सा है। बार, टैक्सी, नाई और होटल स्टाफ़ पर भी यही लागू है।",
          es: "En un restaurante, entre un dieciocho y un veinte por ciento se da por obligatorio, porque forma parte del ingreso del trabajador. Lo mismo en bares, taxis, peluquerías y personal de hotel.",
          ar: "في المطعم يُعدّ ما بين ثمانية عشر وعشرين بالمئة إلزاميًا، لأنه جزء من دخل العامل. والأمر نفسه في الحانات وسيارات الأجرة والحلاقين وعاملي الفنادق.",
        },
      },
      {
        name: {
          zh: "标签上的价格",
          hi: "लेबल पर लिखी क़ीमत",
          es: "El precio de la etiqueta",
          ar: "السعر على البطاقة",
        },
        desc: {
          zh: "货架上的价格不含销售税，结账时才加上，税率各州不同。再加上小费，总数可能让人意外。",
          hi: "रैक की क़ीमत में बिक्री कर शामिल नहीं होता; वह काउंटर पर जुड़ता है और दर राज्य-दर-राज्य बदलती है। ऊपर से बख़्शीश मिलाकर कुल रक़म चौंका सकती है।",
          es: "El impuesto no está en el precio de la estantería; se suma en la caja y el tipo cambia de un estado a otro. Con la propina encima, el total puede sorprender.",
          ar: "الضريبة ليست في سعر الرفّ؛ تُضاف عند الصندوق وتختلف نسبتها من ولاية إلى أخرى. ومع البقشيش قد يفاجئك المجموع.",
        },
      },
      {
        name: {
          zh: "规则因州而异",
          hi: "नियम राज्य के अनुसार",
          es: "Las normas cambian por estado",
          ar: "القواعد تختلف بالولاية",
        },
        desc: {
          zh: "卖酒的时间、吸烟和限速各州不同，这里允许的到下一州未必。过了州界就别想当然。",
          hi: "शराब बिक्री का समय, धूम्रपान और गति सीमा राज्य-दर-राज्य बदलते हैं, और एक जगह जो चलता है वह अगली जगह नहीं। सीमा पार करते ही अनुमान न लगाएँ।",
          es: "Los horarios del alcohol, el tabaco y los límites de velocidad cambian de un estado a otro, y lo permitido en uno no lo está en el siguiente. Al cruzar la línea, no des nada por hecho.",
          ar: "تختلف ساعات بيع الكحول والتدخين وحدود السرعة من ولاية إلى أخرى، وما يُسمح به هنا قد لا يُسمح به هناك. وعند عبور الحدّ لا تفترض شيئًا.",
        },
      },
    ],
  },
  canada: {
    whenNote: {
      zh: "六月到九月是这个国家敞开的时段；九月蚊子结束、秋色开始、人潮散去。从十月底到四月，许多山路与公园关闭。一月到三月适合冬季运动与极光，但得为零下二十度做准备。三四月与十一月是过渡期：既没有雪，也没有绿。",
      hi: "जून से सितंबर वह समय है जब देश खुला रहता है; सितंबर में मच्छर ख़त्म होते हैं, रंग शुरू होते हैं और भीड़ छँट जाती है। अक्टूबर के अंत से अप्रैल तक कई पहाड़ी सड़कें और उद्यान बंद रहते हैं। जनवरी से मार्च शीतकालीन खेलों और उत्तरी ज्योति के लिए ठीक है, पर शून्य से बीस नीचे की तैयारी ज़रूरी है। मार्च-अप्रैल और नवंबर बीच का समय है: न बर्फ़, न हरियाली।",
      es: "De junio a septiembre es cuando el país está abierto; en septiembre se acaban los mosquitos, empieza el color y se dispersa el gentío. De finales de octubre a abril hay muchas carreteras de montaña y parques cerrados. De enero a marzo va bien para el deporte de invierno y las auroras, pero hay que venir preparado para veinte bajo cero. Marzo-abril y noviembre son el intermedio: ni nieve ni verde.",
      ar: "من يونيو إلى سبتمبر تكون البلاد مفتوحة؛ وفي سبتمبر ينتهي البعوض ويبدأ اللون وتتفرّق الحشود. ومن أواخر أكتوبر إلى أبريل تُغلق طرق جبلية ومنتزهات كثيرة. ويناسب يناير-مارس الرياضات الشتوية والشفق القطبي، لكن يلزم الاستعداد لعشرين تحت الصفر. ومارس-أبريل ونوفمبر هي الفترة البينية: لا ثلج ولا خُضرة.",
    },
    food: [
      {
        name: {
          zh: "肉汁奶酪薯条",
          hi: "पुतीन",
          es: "Poutine",
          ar: "البوتين",
        },
        desc: {
          zh: "薯条上浇新鲜奶酪块和热肉汁。咬下去奶酪会吱吱响，这是新鲜的标准；它诞生在魁北克的乡村餐馆。",
          hi: "फ़्रेंच फ़्राइज़ पर ताज़े पनीर के टुकड़े और गरम ग्रेवी डाली जाती है। काटने पर पनीर का चरमराना ताज़गी की कसौटी है; इसका जन्म क्यूबेक के देहाती भोजनालयों में हुआ।",
          es: "Patatas fritas cubiertas de cuajada de queso fresca y salsa caliente. Que la cuajada chirríe al morderla es la medida de su frescura; nació en los comedores rurales de Quebec.",
          ar: "بطاطس مقلية تُغطّى بخثارة جبن طازجة ومرق ساخن. وصرير الخثارة تحت الأسنان مقياس طزاجتها؛ وُلد في مطاعم أرياف كيبك.",
        },
      },
      {
        name: {
          zh: "魁北克肉饼",
          hi: "तुर्तिएर",
          es: "Tourtière",
          ar: "التورتيير",
        },
        desc: {
          zh: "魁北克的香料肉馅派：猪肉或混合肉加肉桂和丁香，包在酥皮里烘烤。这是平安夜餐桌的固定菜。",
          hi: "क्यूबेक की मसालेदार क़ीमा पाई: सूअर या मिला-जुला माँस, दालचीनी और लौंग के साथ आटे में सेंका जाता है। क्रिसमस की रात की मेज़ का तय व्यंजन।",
          es: "El pastel de carne especiada de Quebec: cerdo o carne mezclada horneada en masa con canela y clavo. Es el plato fijo de la mesa de Nochebuena.",
          ar: "فطيرة اللحم المتبّلة في كيبك: لحم خنزير أو لحم مشكّل يُخبز في عجين مع القرفة والقرنفل. وهي الطبق الثابت على مائدة ليلة الميلاد.",
        },
      },
      {
        name: {
          zh: "枫糖浆",
          hi: "मेपल सिरप",
          es: "Jarabe de arce",
          ar: "شراب القيقب",
        },
        desc: {
          zh: "春天从树里流出的树液熬煮浓缩；四十升树液出一升糖浆。三四月糖屋对外开放，把糖浆浇在雪上凝住了吃。",
          hi: "वसंत में पेड़ से बहने वाला रस उबालकर गाढ़ा किया जाता है; चालीस लीटर रस से एक लीटर सिरप बनता है। मार्च-अप्रैल में उबालने की झोंपड़ियाँ लोगों के लिए खुलती हैं, और इसे बर्फ़ पर डालकर जमाकर खाया जाता है।",
          es: "La savia que mana del árbol en primavera se hierve hasta espesar; cuarenta litros de savia dan uno de jarabe. En marzo y abril las cabañas azucareras abren al público, y se vierte sobre la nieve para que cuaje y comerlo.",
          ar: "عُصارة تسيل من الشجر في الربيع تُغلى حتى تثخن؛ أربعون لترًا من العُصارة تعطي لترًا من الشراب. وفي مارس وأبريل تُفتح أكواخ الغليان للزوّار، ويُسكب على الثلج ليتماسك ويُؤكل.",
        },
      },
      {
        name: {
          zh: "黄油塔",
          hi: "बटर टार्ट",
          es: "Tarta de mantequilla",
          ar: "تارت الزبدة",
        },
        desc: {
          zh: "小酥皮壳里烤入黄油、糖和鸡蛋。馅该流心还是该凝固、要不要放葡萄干，是全国性的争论。",
          hi: "छोटे आटे के खोल में मक्खन, चीनी और अंडा भरकर सेंका जाता है। भरावन बहता हो या जमा हुआ, और किशमिश डालें या नहीं — यह देशव्यापी बहस है।",
          es: "Mantequilla, azúcar y huevo horneados dentro de una pequeña base de masa. Si el relleno debe quedar líquido o firme, y si llevan pasas, es una discusión nacional.",
          ar: "زبدة وسكر وبيض تُخبز داخل قشرة عجين صغيرة. وهل يكون الحشو سائلًا أم متماسكًا، وهل يُوضع فيه الزبيب؟ جدال على مستوى البلاد.",
        },
      },
      {
        name: {
          zh: "蒙特利尔式贝果",
          hi: "मॉन्ट्रियल शैली का बेगल",
          es: "El bagel al estilo de Montreal",
          ar: "خبز البيغل على طريقة مونتريال",
        },
        desc: {
          zh: "比纽约的小、更甜、中间的孔更大：在蜜水里煮过再进柴火炉烤。裹芝麻或罂粟籽，趁热买。",
          hi: "न्यूयॉर्क वाले से छोटा, ज़्यादा मीठा और बीच का छेद चौड़ा: शहद वाले पानी में उबालकर लकड़ी के भट्ठे में सेंका जाता है। तिल या ख़सख़स में लपेटा जाता है और गरम लिया जाता है।",
          es: "Más pequeño y más dulce que el de Nueva York, con el agujero ancho: hervido en agua con miel y horneado en horno de leña. Se reboza en sésamo o amapola y se compra caliente.",
          ar: "أصغر من نظيره النيويوركي وأحلى وثقبه أوسع: يُسلق في ماء بالعسل ويُخبز في فرن حطب. يُغطّى بالسمسم أو بذر الخشخاش ويُؤخذ ساخنًا.",
        },
      },
      {
        name: {
          zh: "纳奈莫方块",
          hi: "ननाइमो बार",
          es: "Barra de Nanaimo",
          ar: "لوح نانايمو",
        },
        desc: {
          zh: "三层免烤方块：底层可可饼干，中层香草奶油，上层巧克力。名字来自不列颠哥伦比亚的一座海滨小镇。",
          hi: "तीन परतों वाली बिना-सेंके बनी मिठाई: नीचे कोको बिस्किट की तह, बीच में वनीला क्रीम, ऊपर चॉकलेट। नाम ब्रिटिश कोलंबिया के एक तटीय क़स्बे से आया है।",
          es: "Un cuadrado de tres capas sin horno: base de galleta de cacao, crema de vainilla en medio y chocolate encima. Toma su nombre de un pueblo costero de Columbia Británica.",
          ar: "مربّع من ثلاث طبقات بلا خَبز: قاعدة بسكويت بالكاكاو، وكريمة فانيليا في الوسط، وشوكولاتة في الأعلى. اسمه من بلدة ساحلية في كولومبيا البريطانية.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "班夫与冰原大道",
          hi: "बैन्फ़ और आइसफ़ील्ड्स पार्कवे",
          es: "Banff y la Icefields Parkway",
          ar: "بانف وطريق حقول الجليد",
        },
        desc: {
          zh: "从班夫到贾斯珀的两百三十公里穿行在冰川、湖泊和瀑布之间。沿途加油站极少，出发前要把油加满。",
          hi: "बैन्फ़ से जैस्पर तक के दो सौ तीस किलोमीटर हिमनदों, झीलों और झरनों के बीच से गुज़रते हैं। रास्ते में ईंधन स्टेशन बहुत कम हैं; चलने से पहले टंकी भर लेनी चाहिए।",
          es: "Los doscientos treinta kilómetros de Banff a Jasper discurren entre glaciares, lagos y cascadas. Las gasolineras en el trayecto son contadas, así que conviene llenar el depósito antes de salir.",
          ar: "تمتدّ المئتان وثلاثون كيلومترًا من بانف إلى جاسبر بين الأنهار الجليدية والبحيرات والشلالات. ومحطات الوقود على الطريق قليلة جدًا، فاملأ الخزّان قبل الانطلاق.",
        },
      },
      {
        name: {
          zh: "魁北克老城",
          hi: "पुराना क्यूबेक",
          es: "El Viejo Quebec",
          ar: "كيبك القديمة",
        },
        desc: {
          zh: "北美唯一有城墙的城市，石砌窄巷和十七世纪的建筑仍在。冬天的雪与灯火，夏天的街头音乐，热闹程度不相上下。",
          hi: "उत्तर अमेरिका का इकलौता परकोटे वाला शहर; पत्थर की सँकरी गलियाँ और सत्रहवीं सदी की इमारतें आज भी खड़ी हैं। सर्दियों में बर्फ़ और रोशनियों के साथ, गर्मियों में सड़क-संगीत के साथ — दोनों में उतना ही जीवंत।",
          es: "La única ciudad amurallada de Norteamérica, con calles estrechas de piedra y edificios del siglo XVII en pie. Está tan viva bajo la nieve y las luces en invierno como con la música callejera en verano.",
          ar: "المدينة الوحيدة المسوّرة في أمريكا الشمالية، بشوارعها الحجرية الضيّقة ومبانيها من القرن السابع عشر. وهي حيّة تحت الثلج والأضواء شتاءً بقدر حيويّتها مع موسيقى الشارع صيفًا.",
        },
      },
      {
        name: {
          zh: "北极光",
          hi: "उत्तरी ध्रुवीय ज्योति",
          es: "La aurora boreal",
          ar: "الشفق القطبي",
        },
        desc: {
          zh: "黄刀镇和白马市一带全年大部分时间天空晴朗。九月到四月、月光微弱的夜晚最合适，而且必须远离城镇灯光。",
          hi: "यलोनाइफ़ और व्हाइटहॉर्स के आसपास आसमान साल के बड़े हिस्से में साफ़ रहता है। सितंबर से अप्रैल तक, और उन रातों में जब चाँदनी कमज़ोर हो, सबसे अच्छा रहता है; शहर की रोशनी से दूर जाना ज़रूरी है।",
          es: "Los cielos en torno a Yellowknife y Whitehorse se mantienen despejados buena parte del año. De septiembre a abril, en noches de luna floja, es lo mejor, y hay que alejarse de las luces del pueblo.",
          ar: "تبقى السماء حول يلونايف ووايتهورس صافية معظم العام. وأفضل الأوقات من سبتمبر إلى أبريل في ليالٍ يضعف فيها القمر، ولا بدّ من الابتعاد عن أضواء المدينة.",
        },
      },
      {
        name: {
          zh: "温哥华岛",
          hi: "वैंकूवर द्वीप",
          es: "La isla de Vancouver",
          ar: "جزيرة فانكوفر",
        },
        desc: {
          zh: "坐渡轮过去：西岸是雨林和长长的海滩，东岸是安静的小镇。观鲸从三月到十月；冬天看风暴本身就是去的理由。",
          hi: "फ़ेरी से पहुँचा जाता है: पश्चिमी तट पर वर्षावन और लंबे समुद्रतट, पूर्व में शांत क़स्बे। व्हेल देखना मार्च से अक्टूबर तक; सर्दियों में तूफ़ान देखना अपने आप में जाने की वजह मानी जाती है।",
          es: "Se llega en ferri: selva lluviosa y playas largas en la costa oeste, pueblos tranquilos en la este. El avistamiento de ballenas va de marzo a octubre, y en invierno ver las tormentas es motivo suficiente para ir.",
          ar: "يُوصل إليها بالعبّارة: غابة مطيرة وشواطئ طويلة على الساحل الغربي، وبلدات هادئة في الشرق. ومراقبة الحيتان من مارس إلى أكتوبر، وفي الشتاء تُعدّ مراقبة العواصف سببًا كافيًا للذهاب.",
        },
      },
      {
        name: {
          zh: "秋叶",
          hi: "पतझड़ के पत्ते",
          es: "Las hojas de otoño",
          ar: "أوراق الخريف",
        },
        desc: {
          zh: "枫叶从九月底红到十月中；魁北克的劳伦琴山和新斯科舍的卡伯特步道是最知名的路线。各地转色的那一周可能相差两周。",
          hi: "मेपल सितंबर के अंत से अक्टूबर के मध्य तक लाल होते हैं; क्यूबेक की लॉरेंशियन और नोवा स्कोशिया का कैबोट ट्रेल सबसे जाने-पहचाने रास्ते हैं। रंग बदलने का हफ़्ता इलाक़े के हिसाब से पंद्रह दिन आगे-पीछे खिसक सकता है।",
          es: "Los arces enrojecen de finales de septiembre a mediados de octubre; los Laurentinos en Quebec y el Cabot Trail en Nueva Escocia son las rutas más conocidas. La semana del color puede moverse quince días según la región.",
          ar: "يحمرّ القيقب من أواخر سبتمبر إلى منتصف أكتوبر؛ وجبال لورنسيد في كيبك ودرب كابوت في نوفا سكوشا أشهر المسارات. وقد يتزحزح أسبوع الألوان خمسة عشر يومًا بين إقليم وآخر.",
        },
      },
      {
        name: {
          zh: "湖泊与独木舟",
          hi: "झीलें और कनू",
          es: "Los lagos y la canoa",
          ar: "البحيرات والزورق",
        },
        desc: {
          zh: "在安大略和马尼托巴，独木舟路线把成千上万的湖连在一起，两湖之间要把船扛在背上走。像阿尔冈昆这样的公园，营地需提前预订。",
          hi: "ओंटारियो और मानिटोबा में कनू के रास्ते हज़ारों झीलों को जोड़ते हैं; दो झीलों के बीच नाव पीठ पर ढोई जाती है। एल्गॉन्क्विन जैसे पार्कों में डेरे की जगह पहले से बुक करनी पड़ती है।",
          es: "En Ontario y Manitoba las rutas de canoa enlazan miles de lagos, con la embarcación a la espalda entre uno y otro. En parques como Algonquin las zonas de acampada se reservan por adelantado.",
          ar: "في أونتاريو ومانيتوبا تربط مسارات الزوارق آلاف البحيرات، ويُحمل الزورق على الظهر بين بحيرة وأخرى. وفي متنزّهات مثل ألغونكوين تُحجز مواقع التخييم مسبقًا.",
        },
      },
      {
        name: {
          zh: "把冬天过在户外",
          hi: "सर्दी बाहर बिताना",
          es: "Vivir el invierno a la intemperie",
          ar: "قضاء الشتاء في الخارج",
        },
        desc: {
          zh: "在结冰的运河上滑冰、在城市公园穿雪鞋、冰上钓鱼，都是日常活动。要分层穿：零下二十度棉布没用，得靠羊毛和化纤。",
          hi: "जमी हुई नहर पर स्केटिंग, शहर के पार्क में स्नोशू और बर्फ़ पर मछली पकड़ना रोज़मर्रा की गतिविधियाँ हैं। कपड़े परतों में पहनें: शून्य से बीस नीचे सूती किसी काम का नहीं, ऊन या सिंथेटिक चाहिए।",
          es: "Patinar en un canal helado, caminar con raquetas por un parque urbano y pescar en el hielo son planes cotidianos. Hay que vestirse por capas: a veinte bajo cero el algodón no sirve y hacen falta lana o sintéticos.",
          ar: "التزلّج على قناة متجمّدة، والمشي بأحذية الثلج في حديقة المدينة، والصيد فوق الجليد، كلها أنشطة يومية. والبس طبقات: عند عشرين تحت الصفر لا ينفع القطن، بل الصوف أو الألياف الصناعية.",
        },
      },
    ],
    etiquette: [
      {
        name: {
          zh: "为寒冷穿衣",
          hi: "ठंड के लिए पहनावा",
          es: "Vestirse para el frío",
          ar: "اللباس للبرد",
        },
        desc: {
          zh: "零下二十度时，衣服是安全而不是喜好：多层、挡风外壳和包住脚的靴子。没当回事的话，当地人会提醒你。",
          hi: "शून्य से बीस नीचे कपड़े पसंद नहीं, सुरक्षा हैं: परतें, हवा रोकने वाला बाहरी कोट और बंद बूट। गंभीरता से न लें तो लोग टोक देंगे।",
          es: "A veinte bajo cero la ropa es seguridad y no preferencia: capas, una capa exterior cortaviento y botas cerradas. Si no te lo tomas en serio, te lo dirán.",
          ar: "عند عشرين تحت الصفر يكون اللباس أمانًا لا تفضيلًا: طبقات، وقشرة تصدّ الريح، وحذاء مغلق. وإن لم تأخذ الأمر بجدّية سينبّهك الناس.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "握手并对视；在魁北克，对熟人贴面两下也很常见。道歉很频繁，多半表示客气而非认错：连撞到你的人也可能先说抱歉。排队和个人空间都要遵守。",
          hi: "हाथ मिलाना और आँख मिलाना; क्यूबेक में परिचित से दो बार गाल मिलाना भी आम है। माफ़ी बार-बार माँगी जाती है और अक्सर यह ग़लती नहीं, शिष्टाचार दर्शाती है: जो आपसे टकराया हो वह भी कह सकता है। क़तार और निजी दूरी का ख़याल रखा जाता है।",
          es: "Apretón de manos con contacto visual, y en Quebec dos besos con alguien conocido también son normales. Pedir perdón es frecuente y suele señalar cortesía más que culpa: puedes oírlo incluso de quien te ha chocado. Se respetan las colas y el espacio personal.",
          ar: "مصافحة مع تواصل بالعينين، وفي كيبك تُعدّ قبلتان على الخدّين مع من تعرفه أمرًا عاديًا أيضًا. والاعتذار متكرّر ويدلّ غالبًا على اللباقة لا على الخطأ: قد تسمعه حتى ممن اصطدم بك. وتُحترم الطوابير والمساحة الشخصية.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "餐厅一成五到两成，付款屏幕会自己给出选项。税同样不含在货架价里。",
          hi: "रेस्तराँ में पंद्रह से बीस प्रतिशत, और भुगतान स्क्रीन ख़ुद विकल्प सुझा देती है। कर भी रैक की क़ीमत में शामिल नहीं होता।",
          es: "Entre un quince y un veinte por ciento en el restaurante, y la pantalla de pago ya propone las opciones. El impuesto tampoco está en el precio de la estantería.",
          ar: "من خمسة عشر إلى عشرين بالمئة في المطعم، وشاشة الدفع تقترح الخيارات. والضريبة كذلك ليست في سعر الرفّ.",
        },
      },
      {
        name: {
          zh: "魁北克的语言",
          hi: "क्यूबेक में भाषा",
          es: "El idioma en Quebec",
          ar: "اللغة في كيبيك",
        },
        desc: {
          zh: "在蒙特利尔一带，先说 bonjour 会改变整段对话，对方通常随后转成英语。默认用英语开口可能显得冷。",
          hi: "मॉन्ट्रियल और आसपास बातचीत bonjour से शुरू करना फ़र्क़ डालता है, और सामने वाला आम तौर पर अंग्रेज़ी पर आ जाता है। सीधे अंग्रेज़ी से शुरू करना रूखा लग सकता है।",
          es: "En Montreal y alrededores, abrir con bonjour cambia el intercambio, y el otro suele pasar al inglés. Empezar en inglés por defecto puede sonar frío.",
          ar: "في مونتريال وما حولها يغيّر افتتاح الحديث بـ bonjour مجراه، وغالبًا ينتقل محدّثك إلى الإنجليزية. والبدء بالإنجليزية تلقائيًا قد يبدو باردًا.",
        },
      },
      {
        name: {
          zh: "原住民",
          hi: "मूलवासी जन",
          es: "Los pueblos indígenas",
          ar: "الشعوب الأصلية",
        },
        desc: {
          zh: "用的说法是 First Nations、Inuit 与 Métis，旧的词不再使用。许多活动开场会说明这片土地属于谁。",
          hi: "प्रयुक्त शब्द हैं First Nations, Inuit और Métis; पुराने शब्द नहीं चलते। कई आयोजन यह बताकर शुरू होते हैं कि यह भूमि किसकी है।",
          es: "Los términos usados son First Nations, Inuit y Métis; las palabras antiguas no. Muchos actos empiezan nombrando de quién es la tierra.",
          ar: "المصطلحات المستعملة هي First Nations وInuit وMétis؛ أما الكلمات القديمة فلا. وتبدأ فعاليات كثيرة بذكر لمن تعود هذه الأرض.",
        },
      },
    ],
  },
  australia: {
    whenNote: {
      zh: "南半球。南部，也就是悉尼与墨尔本一带，九月到十一月的春天与三月到五月的秋天最稳。北部属热带：十一月到四月是雨季与湿气，五月到十月才干爽可行。也就是说南北几乎跑着相反的日历。十二月与一月是本地假期，内陆会超过四十度。",
      hi: "दक्षिणी गोलार्ध। दक्षिण में, यानी सिडनी और मेलबर्न के आसपास, सितंबर-नवंबर का वसंत और मार्च-मई का पतझड़ सबसे संतुलित हैं। उत्तर उष्णकटिबंधीय है: नवंबर से अप्रैल बारिश और उमस का मौसम, और मई से अक्टूबर सूखा तथा घूमने लायक़। यानी उत्तर और दक्षिण लगभग उलटे कैलेंडर पर चलते हैं। दिसंबर-जनवरी स्थानीय छुट्टियाँ हैं, और भीतरी इलाक़ा 40 डिग्री पार कर जाता है।",
      es: "Hemisferio sur. En el sur, alrededor de Sídney y Melbourne, la primavera de septiembre a noviembre y el otoño de marzo a mayo son lo más estable. El norte es tropical: de noviembre a abril es la estación húmeda, y de mayo a octubre está seco y se puede recorrer. Es decir, norte y sur van con calendarios casi opuestos. Diciembre y enero son las vacaciones locales, y el interior pasa de 40°C.",
      ar: "نصف الكرة الجنوبي. في الجنوب، حول سيدني وملبورن، الربيع من سبتمبر إلى نوفمبر والخريف من مارس إلى مايو أكثر الفترات اتزانًا. أما الشمال فمداري: من نوفمبر إلى أبريل موسم المطر والرطوبة، ومن مايو إلى أكتوبر جافّ وصالح للتنقّل. أي أن الشمال والجنوب يسيران على تقويمين متعاكسين تقريبًا. وديسمبر ويناير عطلات محلية، ويتجاوز الداخل 40 درجة.",
    },
    food: [
      {
        name: {
          zh: "肉派",
          hi: "मीट पाई",
          es: "El pastel de carne",
          ar: "فطيرة اللحم",
        },
        desc: {
          zh: "巴掌大的酥皮里裹着浓汁肉馅。站着、单手拿着吃，多半还要挤上番茄酱；是看比赛那天的经典。",
          hi: "हथेली भर की पेस्ट्री, भीतर गाढ़ी ग्रेवी वाला क़ीमा। खड़े-खड़े, एक हाथ में, आमतौर पर ऊपर टमाटर की चटनी निचोड़कर खाया जाता है; मैच वाले दिन का क्लासिक।",
          es: "Una empanada del tamaño de la palma rellena de carne picada en salsa oscura. Se come de pie, con una mano y casi siempre con salsa de tomate por encima; es el clásico de los días de partido.",
          ar: "فطيرة بحجم الكفّ محشوّة بلحم مفروم في مرق داكن. تُؤكل واقفًا بيد واحدة، وغالبًا مع صلصة طماطم فوقها؛ كلاسيكيّ يوم المباراة.",
        },
      },
      {
        name: {
          zh: "尖吻鲈",
          hi: "बर्रामुंडी",
          es: "Barramundi",
          ar: "البراموندي",
        },
        desc: {
          zh: "北部河流与河口的白肉鱼，烤到鱼皮酥脆。名字出自原住民语言，意为\"大鳞的鱼\"。",
          hi: "उत्तर की नदियों और ज्वारनदमुखों की सफ़ेद माँस वाली मछली, जिसे खाल कुरकुरी होने तक ग्रिल किया जाता है। नाम एक आदिवासी भाषा से आया है और इसका अर्थ है बड़े शल्कों वाली मछली।",
          es: "Un pescado de carne blanca de los ríos y estuarios del norte, hecho a la plancha hasta que la piel queda crujiente. Su nombre viene de una lengua aborigen y significa pez de escamas grandes.",
          ar: "سمك أبيض اللحم من أنهار الشمال ومصبّاته، يُشوى حتى يصير جلده مقرمشًا. واسمه من لغة من لغات السكّان الأصليين ويعني السمك كبير الحراشف.",
        },
      },
      {
        name: {
          zh: "椰蓉蛋糕块",
          hi: "लैमिंग्टन",
          es: "Lamington",
          ar: "اللامينغتون",
        },
        desc: {
          zh: "切成方块的海绵蛋糕蘸巧克力后裹椰丝，有时中间夹果酱。这是学校和社区义卖摊上筹款用的蛋糕。",
          hi: "चौकोर कटा स्पंज केक चॉकलेट में डुबोकर नारियल के बुरादे में लपेटा जाता है, कभी बीच में जैम भी। यह स्कूल और मोहल्ले के मेलों में चंदा जुटाने वाली मिठाई है।",
          es: "Cuadrados de bizcocho bañados en chocolate y rebozados en coco rallado, a veces con mermelada en medio. Es el pastel de las tómbolas escolares y vecinales.",
          ar: "مربّعات من كعكة إسفنجية تُغمس في الشوكولاتة وتُقلَّب في جوز الهند المبشور، وأحيانًا بمربّى في الوسط. وهي كعكة جمع التبرّعات في بسطات المدارس والأحياء.",
        },
      },
      {
        name: {
          zh: "帕芙洛娃",
          hi: "पावलोवा",
          es: "Pavlova",
          ar: "البافلوفا",
        },
        desc: {
          zh: "外脆内软如棉花糖的蛋白饼，上面放奶油和水果。它究竟由谁发明，与新西兰已争了一百年。",
          hi: "बाहर से कुरकुरा और भीतर मार्शमैलो-सा नरम मेरिंग, ऊपर क्रीम और फल। इसे किसने बनाया, इस पर न्यूज़ीलैंड के साथ सौ साल पुराना मतभेद है।",
          es: "Un merengue crujiente por fuera y tierno como nube por dentro, con nata y fruta encima. Quién lo inventó es una disputa centenaria con Nueva Zelanda.",
          ar: "مرنغ مقرمش من الخارج طريّ كالمارشميلو من الداخل، يُغطّى بالقشطة والفاكهة. ومن اخترعه خلاف عمره مئة عام مع نيوزيلندا.",
        },
      },
      {
        name: {
          zh: "馥芮白",
          hi: "फ़्लैट व्हाइट",
          es: "Flat white",
          ar: "الفلات وايت",
        },
        desc: {
          zh: "浓缩咖啡上覆一层细腻奶泡：泡沫比卡布奇诺少，杯量比拿铁小。这是墨尔本与悉尼咖啡文化输出到世界的饮品。",
          hi: "एस्प्रेसो पर पतली माइक्रोफ़ोम वाली भाप-दूध की परत: कैपुचीनो से कम झाग, लाते से छोटा। यही वह पेय है जिसे मेलबर्न और सिडनी की कॉफ़ी संस्कृति ने दुनिया को भेजा।",
          es: "Espresso bajo leche vaporizada con una capa fina de microespuma: menos espuma que un capuchino y más pequeño que un latte. Es la bebida que la cultura cafetera de Melbourne y Sídney exportó al mundo.",
          ar: "إسبريسو تحت حليب مبخَّر بطبقة رقيقة من الرغوة الناعمة: رغوته أقلّ من الكابتشينو وحجمه أصغر من اللاتيه. هذا هو المشروب الذي صدّرته ثقافة القهوة في ملبورن وسيدني إلى العالم.",
        },
      },
      {
        name: {
          zh: "本土食材",
          hi: "देशज सामग्री",
          es: "Los ingredientes nativos",
          ar: "المكوّنات المحلّية",
        },
        desc: {
          zh: "澳洲坚果、指橙、金合欢籽、卡卡杜李和柠檬香桃木来自一个四万年的饮食传统，近年重新回到餐盘上。其中许多由原住民社区种植和采收。",
          hi: "मैकाडामिया, फ़िंगर लाइम, वॉटलसीड, ककाडू प्लम और लेमन मर्टल चालीस हज़ार साल पुरानी रसोई से आते हैं और हाल के वर्षों में फिर थालियों में लौटे हैं। इनमें से बहुत कुछ आदिवासी समुदाय उगाते और जमा करते हैं।",
          es: "Macadamia, lima dedo, semilla de acacia, ciruela kakadu y mirto limón vienen de una cocina de cuarenta mil años y han vuelto a los platos en los últimos años. Buena parte la cultivan y recolectan comunidades aborígenes.",
          ar: "المكاداميا والليمون الإصبعي وبذور الأكاسيا وبرقوق الكاكادو وآس الليمون تأتي من مطبخ عمره أربعون ألف سنة، وقد عادت إلى الأطباق في السنوات الأخيرة. وكثير منها تزرعه وتجمعه مجتمعات السكّان الأصليين.",
        },
      },
    ],
    doThere: [
      {
        name: {
          zh: "大堡礁",
          hi: "ग्रेट बैरियर रीफ़",
          es: "La Gran Barrera de Coral",
          ar: "الحاجز المرجاني العظيم",
        },
        desc: {
          zh: "从凯恩斯和道格拉斯港有一日游船出发，浮潜或水肺都能看。十一月到五月是水母季，那几个月会发放防蜇衣。",
          hi: "केर्न्स और पोर्ट डगलस से एक-दिनी नावें चलती हैं; स्नॉर्कल से भी और स्कूबा से भी देखा जा सकता है। नवंबर से मई तक जेलीफ़िश का मौसम रहता है, उन महीनों में सुरक्षा-सूट दिया जाता है।",
          es: "De Cairns y Port Douglas salen barcos de un día, y el arrecife se ve tanto con tubo como con botellas. De noviembre a mayo es temporada de medusas y en esos meses facilitan un traje protector.",
          ar: "تنطلق قوارب يومية من كيرنز وبورت دوغلاس، ويمكن رؤية الشعاب بأنبوب التنفّس أو بالغوص. ومن نوفمبر إلى مايو موسم قناديل البحر، وتُوزَّع في تلك الأشهر بذلة واقية.",
        },
      },
      {
        name: {
          zh: "乌卢鲁与卡塔丘塔",
          hi: "उलुरु और काता जुता",
          es: "Uluru y Kata Tjuta",
          ar: "أولورو وكاتا تجوتا",
        },
        desc: {
          zh: "环绕岩体的十公里步道适合在日出时走。这是阿南古人的圣地：自2019年起禁止攀登，某些区段也不得拍照。",
          hi: "चट्टान के चारों ओर दस किलोमीटर की पगडंडी सूर्योदय के समय चली जाती है। यह अनांगु लोगों के लिए पवित्र स्थान है: 2019 से चढ़ाई बंद है और कुछ हिस्सों की तस्वीर नहीं ली जाती।",
          es: "Un sendero de diez kilómetros rodea la base y se recorre al amanecer. Es un lugar sagrado para los anangu: escalar está prohibido desde 2019 y ciertas zonas no se fotografían.",
          ar: "مسار بطول عشرة كيلومترات يدور حول قاعدة الصخرة ويُقطع عند الشروق. وهو مكان مقدّس لدى شعب الأنانغو: التسلّق ممنوع منذ 2019، وبعض المقاطع لا تُصوَّر.",
        },
      },
      {
        name: {
          zh: "大洋路",
          hi: "ग्रेट ओशन रोड",
          es: "La Great Ocean Road",
          ar: "طريق المحيط العظيم",
        },
        desc: {
          zh: "墨尔本以西的这条海岸公路经过石灰岩柱、雨林和冲浪小镇。要留出两天；挤进一天，就只剩开车本身。",
          hi: "मेलबर्न से पश्चिम जाती यह तटीय सड़क चूना-पत्थर के स्तंभों, वर्षावन और सर्फ़ क़स्बों से गुज़रती है। दो दिन रखें; एक दिन में ठूँसने पर गाड़ी चलाने के सिवा कुछ नहीं बचता।",
          es: "La carretera costera al oeste de Melbourne pasa entre farallones de caliza, selva y pueblos surferos. Dedícale dos días; metida en uno, no queda nada más que conducir.",
          ar: "يمرّ الطريق الساحلي غرب ملبورن بأعمدة كلسية وغابة مطيرة وبلدات ركوب الأمواج. خصّص له يومين؛ وإن حُشر في يوم واحد لم يبقَ منه سوى القيادة.",
        },
      },
      {
        name: {
          zh: "悉尼的海岸步道",
          hi: "सिडनी की तटीय पदयात्राएँ",
          es: "Los paseos costeros de Sídney",
          ar: "مسارات ساحل سيدني",
        },
        desc: {
          zh: "从邦迪到库吉的六公里步道把一个个海湾和海水泳池串在一起，走完约两小时。港口两岸之间的渡轮也属于公共交通。",
          hi: "बॉन्डाई से कूजी तक की छह किलोमीटर की पगडंडी खाड़ियों और समुद्री कुंडों को जोड़ती है; क़रीब दो घंटे लगते हैं। बंदरगाह के दोनों किनारों के बीच फ़ेरी भी सार्वजनिक परिवहन है।",
          es: "El sendero de seis kilómetros de Bondi a Coogee encadena calas y piscinas de mar y lleva unas dos horas. Los ferris del puerto entre ambas orillas cuentan como transporte público.",
          ar: "يربط المسار البالغ ستة كيلومترات من بوندي إلى كوجي بين الخلجان وبرك البحر، ويستغرق نحو ساعتين. وعبّارات الميناء بين الضفّتين تُعدّ نقلًا عامًا.",
        },
      },
      {
        name: {
          zh: "塔斯马尼亚",
          hi: "तस्मानिया",
          es: "Tasmania",
          ar: "تسمانيا",
        },
        desc: {
          zh: "全岛五分之一是国家公园，摇篮山和菲欣纳走的人最多。这里的天气比大陆凉得多，一天里能走完四季。",
          hi: "द्वीप का पाँचवाँ हिस्सा राष्ट्रीय उद्यान है; क्रेडल माउंटेन और फ़्राइसिने पर सबसे ज़्यादा चला जाता है। मौसम मुख्य भूमि से कहीं ठंडा है और एक ही दिन में चारों ऋतुएँ बदल सकता है।",
          es: "Una quinta parte de la isla es parque nacional, y Cradle Mountain y Freycinet son los más caminados. El clima es mucho más fresco que en el continente y puede recorrer cuatro estaciones en un día.",
          ar: "خُمس الجزيرة متنزّهات وطنية، وأكثرها ارتيادًا للمشي كريدل ماونتن وفريسينيه. والطقس أبرد بكثير من البرّ الرئيسي وقد يمرّ بفصول أربعة في يوم واحد.",
        },
      },
      {
        name: {
          zh: "丹特里雨林",
          hi: "डेंट्री वर्षावन",
          es: "La selva de Daintree",
          ar: "غابة داينتري المطيرة",
        },
        desc: {
          zh: "一片一亿八千万年的森林一直延伸到珊瑚礁，这是两者相接的唯一地方。河里有鳄鱼，警示牌要当真，不要下水。",
          hi: "अठारह करोड़ साल पुराना जंगल सीधे प्रवाल-भित्ति तक उतरता है; यह अकेली जगह है जहाँ दोनों मिलते हैं। नदियों में मगरमच्छ हैं, चेतावनी-पट्ट गंभीरता से लें और पानी में न उतरें।",
          es: "Una selva de ciento ochenta millones de años baja hasta el arrecife; es el único sitio donde ambos se tocan. Hay cocodrilos en los ríos, los carteles se toman en serio y no se entra al agua.",
          ar: "غابة عمرها مئة وثمانون مليون سنة تنحدر حتى الشعاب؛ وهذا المكان الوحيد الذي يلتقيان فيه. وفي الأنهار تماسيح، وتُؤخذ اللافتات على محمل الجدّ ولا يُنزل إلى الماء.",
        },
      },
      {
        name: {
          zh: "墨尔本的小巷",
          hi: "मेलबर्न की गलियाँ",
          es: "Los callejones de Melbourne",
          ar: "أزقّة ملبورن",
        },
        desc: {
          zh: "市中心内部有一张只容两人并行的小巷网络，咖啡文化、小画廊和独立小店都藏身其中。中心区的电车免费。",
          hi: "शहर के बीचोंबीच ऐसी गलियों का जाल है जिनमें दो लोग साथ-साथ ही समा सकते हैं; कॉफ़ी संस्कृति, छोटी दीर्घाएँ और स्वतंत्र दुकानें यहीं पनाह लिए हैं। केंद्रीय क्षेत्र में ट्राम मुफ़्त है।",
          es: "Dentro del centro corre una red de callejones del ancho justo para dos personas, donde se han refugiado la cultura del café, las galerías pequeñas y las tiendas independientes. El tranvía es gratuito en la zona central.",
          ar: "داخل وسط المدينة تمتدّ شبكة أزقّة بعرض شخصين جنبًا إلى جنب، لجأت إليها ثقافة القهوة والمعارض الصغيرة والمتاجر المستقلّة. والترام مجّاني داخل المنطقة المركزية.",
        },
      },
    ],
    etiquette: [
      {
        name: {
          zh: "穿着",
          hi: "पहनावा",
          es: "Cómo vestir",
          ar: "اللباس",
        },
        desc: {
          zh: "随意轻松；短裤和人字拖大多数地方都能穿，不过有些酒吧和餐厅晚上有规矩。泳装留在海滩。夏天紫外线强到危险：宽檐帽、遮住手臂的衣物，哪怕在阴影里也要涂防晒。",
          hi: "सहज और आरामदेह; शॉर्ट्स और चप्पल ज़्यादातर जगह चल जाते हैं, हालाँकि कुछ बार और रेस्तराँ में शाम का नियम होता है। तैराकी के कपड़े समुद्रतट पर रहते हैं। गर्मियों में पराबैंगनी किरणें ख़तरनाक स्तर पर होती हैं: चौड़े किनारे वाली टोपी, बाँह ढकने वाला कपड़ा और छाँव में भी सनस्क्रीन ज़रूरी।",
          es: "Informal y cómodo; los pantalones cortos y las chanclas entran casi en todas partes, aunque algunos bares y restaurantes tienen norma para la noche. El bañador se queda en la playa. En verano el ultravioleta es peligroso: sombrero de ala ancha, algo que cubra los brazos y crema incluso a la sombra.",
          ar: "عمليّ ومريح؛ الشورت والشبشب يدخلان معظم الأماكن، وإن كان لبعض الحانات والمطاعم قاعدة مسائية. وثياب السباحة تبقى على الشاطئ. والأشعة فوق البنفسجية خطرة صيفًا: قبّعة عريضة الحافة، وما يغطّي الذراعين، وواقٍ شمسي حتى في الظل.",
        },
      },
      {
        name: {
          zh: "打招呼",
          hi: "अभिवादन",
          es: "El saludo",
          ar: "التحية",
        },
        desc: {
          zh: "握手、直呼其名，不用头衔。坐出租车坐副驾很平常，坐后排反而显得见外。“How ya going” 是问候不是提问。摆架子和炫耀都不受欢迎。",
          hi: "हाथ मिलाना और नाम से संबोधन; उपाधियाँ इस्तेमाल नहीं होतीं। टैक्सी में आगे बैठना आम है, पीछे बैठना दूरी रखने जैसा लगता है। “How ya going” सवाल नहीं, अभिवादन है। औपचारिकता और दिखावा पसंद नहीं किए जाते।",
          es: "Apretón de manos y nombre de pila; no se usan títulos. Sentarse delante en un taxi es lo normal y ponerse atrás se lee como marcar distancia. “How ya going” es un saludo, no una pregunta. La formalidad y el alarde no caen bien.",
          ar: "مصافحة ومناداة بالاسم الأول؛ ولا تُستعمل الألقاب. والجلوس في المقعد الأمامي لسيارة الأجرة أمر عادي، والجلوس خلفًا يُقرأ تحفّظًا. و“How ya going” تحية لا سؤال. والرسميّة والتباهي لا يُستحسنان.",
        },
      },
      {
        name: {
          zh: "小费",
          hi: "बख़्शीश",
          es: "Propina",
          ar: "البقشيش",
        },
        desc: {
          zh: "不作预期，工资就是按这个定的。满意的话凑整或给一成就够。",
          hi: "अपेक्षित नहीं, क्योंकि वेतन उसी हिसाब से तय हैं। संतुष्ट हों तो रक़म पूरी कर देना या दस प्रतिशत काफ़ी है।",
          es: "No se espera, ya que los sueldos están fijados en consecuencia. Redondear o un diez por ciento basta si quedaste contento.",
          ar: "غير متوقَّع، فالأجور محدَّدة على هذا الأساس. ويكفي التقريب أو عشرة بالمئة إن أعجبك المكان.",
        },
      },
      {
        name: {
          zh: "原住民圣地",
          hi: "आदिवासी स्थल",
          es: "Lugares aborígenes",
          ar: "مواقع السكان الأصليين",
        },
        desc: {
          zh: "有些岩层和地区被视为圣地，可能禁止攀爬或拍照。牌子上写的就是规矩本身。",
          hi: "कुछ चट्टानें और इलाक़े पवित्र माने जाते हैं, और वहाँ चढ़ना या तस्वीर लेना मना हो सकता है। बोर्ड पर लिखा ही नियम है।",
          es: "Algunas formaciones rocosas y zonas se consideran sagradas, y escalar o fotografiar puede estar prohibido. Los carteles son la norma misma.",
          ar: "بعض التكوينات الصخرية والمناطق تُعدّ مقدّسة، وقد يُمنع التسلّق أو التصوير. واللافتات هي القاعدة نفسها.",
        },
      },
      {
        name: {
          zh: "太阳",
          hi: "धूप",
          es: "El sol",
          ar: "الشمس",
        },
        desc: {
          zh: "夏天的紫外线强到危险，防晒、帽子和阴凉都被当真。阴天一样会晒伤。",
          hi: "गर्मियों में पराबैंगनी स्तर ख़तरनाक होता है, इसलिए सनस्क्रीन, टोपी और छाया को गंभीरता से लिया जाता है। बादल वाले दिन भी त्वचा जलती है।",
          es: "El nivel ultravioleta es peligroso en verano, así que la crema, el sombrero y la sombra se toman en serio. También te quemas con nubes.",
          ar: "مستوى الأشعة فوق البنفسجية خطر في الصيف، لذا تُؤخذ الواقية والقبّعة والظلّ بجدّية. وتحترق البشرة في يوم غائم أيضًا.",
        },
      },
    ],
  },
};
