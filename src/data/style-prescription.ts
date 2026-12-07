import type { Lang } from "@/types/country";

/**
 * Style Prescription'ın sabit bilgi tabanı.
 *
 * Buradaki hiçbir şey ülkeye bağlı değil — ülkenin payı zaten
 * `packing.ts`, `style-gender.ts`, `country-signatures.ts` ve
 * `country-travel.ts`'te yazılı. Bu dosya kişinin kendisiyle ilgili
 * olan yarıyı taşıyor: renk sezonu, sevdiği kesim, gideceği ortam.
 *
 * Ücretli hiçbir servis çağrılmıyor. Reçete bu tablolarla ülke
 * verisinin kesişiminden kural kural kuruluyor; aynı cevaplar her zaman
 * aynı sonucu veriyor ve çevrimdışı çalışıyor.
 */

export type Undertone = "warm" | "cool" | "neutral";
export type Contrast = "high" | "low";
/** Dört mevsimin sıcak/soğuk ve kontrast ekseninde sekiz hâli. */
export type ColourSeason =
  | "spring-warm"
  | "spring-light"
  | "summer-cool"
  | "summer-light"
  | "autumn-warm"
  | "autumn-deep"
  | "winter-cool"
  | "winter-deep";

/** Vücut ölçüsü sorulmuyor; kişinin üstünde rahat ettiği kesim soruluyor. */
export type CutPreference = "relaxed" | "straight" | "defined" | "fitted";
export type Setting = "casual" | "work" | "evening";

type L = Record<Lang, string>;
type LL = Record<Lang, string[]>;

/**
 * Renk sezonu, alt ton ve kontrasttan hesaplanıyor — kullanıcıya
 * "sen hangi mevsimsin" diye sorulmuyor, çünkü bilmiyor. İki basit
 * soru (damar rengi, saç-ten kontrastı) bu tabloya düşüyor.
 */
export function colourSeasonOf(
  undertone: Undertone,
  contrast: Contrast,
): ColourSeason {
  if (undertone === "warm") return contrast === "high" ? "autumn-deep" : "spring-warm";
  if (undertone === "cool") return contrast === "high" ? "winter-cool" : "summer-cool";
  return contrast === "high" ? "winter-deep" : "summer-light";
}

export interface SeasonPalette {
  name: L;
  /** Yüze yakın giyilince teni açan renkler. */
  wear: LL;
  /** Yüzü soluk gösteren ya da tonu bozan renkler. */
  avoid: LL;
  /** Takı ve toka metali. */
  metal: L;
}

export const seasonPalettes: Record<ColourSeason, SeasonPalette> = {
  "spring-warm": {
    name: { tr: "Sıcak İlkbahar", en: "Warm Spring", zh: "暖春", hi: "गर्म वसंत", es: "Primavera cálida", ar: "ربيع دافئ" },
    wear: {
      tr: ["Mercan", "Şeftali", "Sıcak bej", "Yosun yeşili", "Krem"],
      en: ["Coral", "Peach", "Warm beige", "Moss green", "Cream"],
      zh: ["珊瑚色", "蜜桃色", "暖米色", "苔绿色", "奶油色"],
      hi: ["मूंगा", "आड़ू", "गर्म बेज", "काई हरा", "क्रीम"],
      es: ["Coral", "Melocotón", "Beige cálido", "Verde musgo", "Crema"],
      ar: ["مرجاني", "خوخي", "بيج دافئ", "أخضر طحلبي", "كريمي"],
    },
    avoid: {
      tr: ["Buz mavisi", "Saf siyah", "Soğuk gri"],
      en: ["Ice blue", "Pure black", "Cool grey"],
      zh: ["冰蓝", "纯黑", "冷灰"],
      hi: ["बर्फ़ीला नीला", "शुद्ध काला", "ठंडा स्लेटी"],
      es: ["Azul hielo", "Negro puro", "Gris frío"],
      ar: ["أزرق جليدي", "أسود صاف", "رمادي بارد"],
    },
    metal: { tr: "Altın", en: "Gold", zh: "金色", hi: "सुनहरा", es: "Dorado", ar: "ذهبي" },
  },
  "spring-light": {
    name: { tr: "Açık İlkbahar", en: "Light Spring", zh: "浅春", hi: "हल्का वसंत", es: "Primavera clara", ar: "ربيع فاتح" },
    wear: {
      tr: ["Açık mercan", "Limon sarısı", "Açık turkuaz", "Fildişi", "Taş"],
      en: ["Light coral", "Lemon", "Soft turquoise", "Ivory", "Stone"],
      zh: ["浅珊瑚", "柠檬黄", "柔绿松石", "象牙白", "石色"],
      hi: ["हल्का मूंगा", "नींबू पीला", "हल्का फ़िरोज़ा", "हाथीदांत", "पत्थर"],
      es: ["Coral claro", "Limón", "Turquesa suave", "Marfil", "Piedra"],
      ar: ["مرجاني فاتح", "ليموني", "فيروزي ناعم", "عاجي", "حجري"],
    },
    avoid: {
      tr: ["Bordo", "Koyu lacivert", "Siyah"],
      en: ["Burgundy", "Deep navy", "Black"],
      zh: ["酒红", "深藏青", "黑色"],
      hi: ["बरगंडी", "गहरा नेवी", "काला"],
      es: ["Burdeos", "Azul marino intenso", "Negro"],
      ar: ["عنابي", "كحلي غامق", "أسود"],
    },
    metal: { tr: "Açık altın", en: "Light gold", zh: "浅金色", hi: "हल्का सुनहरा", es: "Oro claro", ar: "ذهبي فاتح" },
  },
  "summer-cool": {
    name: { tr: "Soğuk Yaz", en: "Cool Summer", zh: "冷夏", hi: "ठंडी गर्मी", es: "Verano frío", ar: "صيف بارد" },
    wear: {
      tr: ["Tozlu mavi", "Lavanta", "Gül kurusu", "Serin gri", "Beyaz"],
      en: ["Dusty blue", "Lavender", "Rosewood", "Cool grey", "White"],
      zh: ["雾霾蓝", "薰衣草紫", "玫瑰木色", "冷灰", "白色"],
      hi: ["धूसर नीला", "लैवेंडर", "गुलाबी भूरा", "ठंडा स्लेटी", "सफ़ेद"],
      es: ["Azul empolvado", "Lavanda", "Palo de rosa", "Gris frío", "Blanco"],
      ar: ["أزرق مغبر", "خزامي", "وردي خشبي", "رمادي بارد", "أبيض"],
    },
    avoid: {
      tr: ["Turuncu", "Hardal", "Sıcak kahve"],
      en: ["Orange", "Mustard", "Warm brown"],
      zh: ["橙色", "芥末黄", "暖棕"],
      hi: ["नारंगी", "सरसों", "गर्म भूरा"],
      es: ["Naranja", "Mostaza", "Marrón cálido"],
      ar: ["برتقالي", "خردلي", "بني دافئ"],
    },
    metal: { tr: "Gümüş", en: "Silver", zh: "银色", hi: "चांदी", es: "Plata", ar: "فضي" },
  },
  "summer-light": {
    name: { tr: "Açık Yaz", en: "Light Summer", zh: "浅夏", hi: "हल्की गर्मी", es: "Verano claro", ar: "صيف فاتح" },
    wear: {
      tr: ["Pudra pembe", "Açık mavi", "Adaçayı", "Açık gri", "Kırık beyaz"],
      en: ["Powder pink", "Soft blue", "Sage", "Light grey", "Off-white"],
      zh: ["粉扑色", "浅蓝", "鼠尾草绿", "浅灰", "米白"],
      hi: ["पाउडर गुलाबी", "हल्का नीला", "सेज", "हल्का स्लेटी", "ऑफ़-व्हाइट"],
      es: ["Rosa empolvado", "Azul suave", "Salvia", "Gris claro", "Blanco roto"],
      ar: ["وردي بودري", "أزرق فاتح", "مريمية", "رمادي فاتح", "أبيض مكسور"],
    },
    avoid: {
      tr: ["Neon tonlar", "Saf siyah", "Parlak kırmızı"],
      en: ["Neon shades", "Pure black", "Bright red"],
      zh: ["荧光色", "纯黑", "亮红"],
      hi: ["नियॉन रंग", "शुद्ध काला", "चटक लाल"],
      es: ["Tonos neón", "Negro puro", "Rojo brillante"],
      ar: ["ألوان نيون", "أسود صاف", "أحمر ساطع"],
    },
    metal: { tr: "Mat gümüş", en: "Brushed silver", zh: "哑光银", hi: "मैट चांदी", es: "Plata mate", ar: "فضي مطفأ" },
  },
  "autumn-warm": {
    name: { tr: "Sıcak Sonbahar", en: "Warm Autumn", zh: "暖秋", hi: "गर्म शरद", es: "Otoño cálido", ar: "خريف دافئ" },
    wear: {
      tr: ["Kiremit", "Hardal", "Zeytin", "Taba", "Krem"],
      en: ["Terracotta", "Mustard", "Olive", "Tan", "Cream"],
      zh: ["赤陶色", "芥末黄", "橄榄绿", "棕褐色", "奶油色"],
      hi: ["टेराकोटा", "सरसों", "जैतूनी", "टैन", "क्रीम"],
      es: ["Terracota", "Mostaza", "Oliva", "Camel", "Crema"],
      ar: ["طيني", "خردلي", "زيتوني", "بني فاتح", "كريمي"],
    },
    avoid: {
      tr: ["Fuşya", "Buz mavisi", "Saf beyaz"],
      en: ["Fuchsia", "Ice blue", "Pure white"],
      zh: ["品红", "冰蓝", "纯白"],
      hi: ["फ़्यूशिया", "बर्फ़ीला नीला", "शुद्ध सफ़ेद"],
      es: ["Fucsia", "Azul hielo", "Blanco puro"],
      ar: ["فوشيا", "أزرق جليدي", "أبيض ناصع"],
    },
    metal: { tr: "Bronz", en: "Bronze", zh: "青铜色", hi: "कांस्य", es: "Bronce", ar: "برونزي" },
  },
  "autumn-deep": {
    name: { tr: "Koyu Sonbahar", en: "Deep Autumn", zh: "深秋", hi: "गहरा शरद", es: "Otoño profundo", ar: "خريف عميق" },
    wear: {
      tr: ["Koyu zeytin", "Kestane", "Bordo", "Hardal", "Antrasit"],
      en: ["Dark olive", "Chestnut", "Burgundy", "Mustard", "Charcoal"],
      zh: ["深橄榄", "栗色", "酒红", "芥末黄", "炭灰"],
      hi: ["गहरा जैतूनी", "शाहबलूत", "बरगंडी", "सरसों", "चारकोल"],
      es: ["Oliva oscuro", "Castaño", "Burdeos", "Mostaza", "Antracita"],
      ar: ["زيتوني غامق", "كستنائي", "عنابي", "خردلي", "فحمي"],
    },
    avoid: {
      tr: ["Pastel tonlar", "Açık pembe", "Açık gri"],
      en: ["Pastels", "Baby pink", "Light grey"],
      zh: ["粉彩色", "浅粉", "浅灰"],
      hi: ["पेस्टल रंग", "बेबी पिंक", "हल्का स्लेटी"],
      es: ["Pasteles", "Rosa bebé", "Gris claro"],
      ar: ["ألوان باستيل", "وردي فاتح", "رمادي فاتح"],
    },
    metal: { tr: "Antik altın", en: "Antique gold", zh: "古金色", hi: "प्राचीन सुनहरा", es: "Oro viejo", ar: "ذهبي عتيق" },
  },
  "winter-cool": {
    name: { tr: "Soğuk Kış", en: "Cool Winter", zh: "冷冬", hi: "ठंडी सर्दी", es: "Invierno frío", ar: "شتاء بارد" },
    wear: {
      tr: ["Saf beyaz", "Lacivert", "Zümrüt", "Buz mavisi", "Siyah"],
      en: ["Pure white", "Navy", "Emerald", "Ice blue", "Black"],
      zh: ["纯白", "藏青", "祖母绿", "冰蓝", "黑色"],
      hi: ["शुद्ध सफ़ेद", "नेवी", "पन्ना हरा", "बर्फ़ीला नीला", "काला"],
      es: ["Blanco puro", "Azul marino", "Esmeralda", "Azul hielo", "Negro"],
      ar: ["أبيض ناصع", "كحلي", "زمردي", "أزرق جليدي", "أسود"],
    },
    avoid: {
      tr: ["Hardal", "Taba", "Kiremit"],
      en: ["Mustard", "Tan", "Terracotta"],
      zh: ["芥末黄", "棕褐色", "赤陶色"],
      hi: ["सरसों", "टैन", "टेराकोटा"],
      es: ["Mostaza", "Camel", "Terracota"],
      ar: ["خردلي", "بني فاتح", "طيني"],
    },
    metal: { tr: "Parlak gümüş", en: "Bright silver", zh: "亮银色", hi: "चमकदार चांदी", es: "Plata brillante", ar: "فضي لامع" },
  },
  "winter-deep": {
    name: { tr: "Koyu Kış", en: "Deep Winter", zh: "深冬", hi: "गहरी सर्दी", es: "Invierno profundo", ar: "شتاء عميق" },
    wear: {
      tr: ["Siyah", "Koyu lacivert", "Şarap", "Zümrüt", "Saf beyaz"],
      en: ["Black", "Deep navy", "Wine", "Emerald", "Pure white"],
      zh: ["黑色", "深藏青", "酒红", "祖母绿", "纯白"],
      hi: ["काला", "गहरा नेवी", "वाइन", "पन्ना हरा", "शुद्ध सफ़ेद"],
      es: ["Negro", "Azul marino intenso", "Vino", "Esmeralda", "Blanco puro"],
      ar: ["أسود", "كحلي غامق", "نبيذي", "زمردي", "أبيض ناصع"],
    },
    avoid: {
      tr: ["Soluk pastel", "Bej", "Kum"],
      en: ["Washed pastels", "Beige", "Sand"],
      zh: ["淡粉彩", "米色", "沙色"],
      hi: ["फीके पेस्टल", "बेज", "रेत"],
      es: ["Pasteles lavados", "Beige", "Arena"],
      ar: ["باستيل باهت", "بيج", "رملي"],
    },
    metal: { tr: "Gümüş", en: "Silver", zh: "银色", hi: "चांदी", es: "Plata", ar: "فضي" },
  },
};

/** Sevdiği kesim: ölçü değil tercih. */
export const cutAdvice: Record<CutPreference, { name: L; note: L }> = {
  relaxed: {
    name: { tr: "Bol", en: "Relaxed", zh: "宽松", hi: "ढीला", es: "Holgado", ar: "فضفاض" },
    note: {
      tr: "Bol üstü dar altla, bol altı oturan üstle dengele; ikisi birden bol olunca siluet kayboluyor.",
      en: "Pair a loose top with a narrow bottom, and a loose bottom with a fitted top; both at once and the silhouette disappears.",
      zh: "宽松上衣配修身下装，宽松下装配合身上衣；上下皆宽，轮廓就消失了。",
      hi: "ढीले ऊपरी हिस्से के साथ संकरा निचला, और ढीले निचले के साथ फ़िट ऊपरी पहनें; दोनों ढीले हों तो सिल्हूट खो जाता है।",
      es: "Combina una prenda superior holgada con una inferior estrecha, y viceversa; las dos holgadas borran la silueta.",
      ar: "اجمع قطعة علوية واسعة مع سفلية ضيقة، والعكس؛ فالاتساع في الاثنين معاً يُذيب القوام.",
    },
  },
  straight: {
    name: { tr: "Düz", en: "Straight", zh: "直筒", hi: "सीधा", es: "Recto", ar: "مستقيم" },
    note: {
      tr: "Düz kesim her yere gider ve kırışmayan kumaşla yolculukta en az bakım isteyen seçimdir.",
      en: "A straight cut goes anywhere, and in a crease-resistant fabric it is the lowest-maintenance choice on a trip.",
      zh: "直筒剪裁百搭，选用抗皱面料时也是旅途中最省心的选择。",
      hi: "सीधा कट हर जगह चलता है, और सिलवट-रोधी कपड़े में यात्रा के लिए सबसे कम देखभाल मांगता है।",
      es: "El corte recto sirve para todo y, en tejido antiarrugas, es lo que menos cuidado pide de viaje.",
      ar: "القصّة المستقيمة تصلح لكل مكان، وبقماش مقاوم للتجعّد هي الأقل حاجة للعناية في السفر.",
    },
  },
  defined: {
    name: { tr: "Belden vurgulu", en: "Waist-defined", zh: "收腰", hi: "कमर पर उभार", es: "Marcado en cintura", ar: "محدد عند الخصر" },
    note: {
      tr: "Bel hattı bir kemerle ya da kuşakla verildiğinde bol bir parça bile toparlanıyor; ayrı bir kalıp gerekmiyor.",
      en: "A belt or a sash gives the waist, and even a loose piece pulls together; no separate cut is needed.",
      zh: "用腰带或系带勾勒腰线，即使宽松单品也会利落起来，无需另选版型。",
      hi: "बेल्ट या पट्टी से कमर बन जाती है और ढीली चीज़ भी सँवर जाती है; अलग कट की ज़रूरत नहीं।",
      es: "Un cinturón o un fajín marca la cintura y hasta una prenda holgada se recoge; no hace falta otro patrón.",
      ar: "حزام أو وشاح يرسم الخصر فتنضبط حتى القطعة الواسعة؛ دون حاجة إلى قصّة أخرى.",
    },
  },
  fitted: {
    name: { tr: "Dar", en: "Fitted", zh: "修身", hi: "फ़िटेड", es: "Ajustado", ar: "ضيق" },
    note: {
      tr: "Dar kesimde kumaşın esnekliği önemli: uzun yürüyüş ve uçuş günlerinde az da olsa esneyen kumaş seç.",
      en: "With a fitted cut the fabric's give matters: on long walks and flight days pick something with a little stretch.",
      zh: "修身剪裁要看面料弹性：长时间步行和飞行日，选略带弹力的布料。",
      hi: "फ़िटेड कट में कपड़े का खिंचाव मायने रखता है: लंबी पैदल यात्रा और उड़ान वाले दिनों में थोड़ी इलास्टिसिटी वाला चुनें।",
      es: "En un corte ajustado importa la elasticidad: para caminatas largas y días de vuelo, elige algo con algo de elastano.",
      ar: "في القصّة الضيقة تهمّ مرونة القماش: في أيام المشي الطويل والطيران اختر ما فيه قليل من المطاط.",
    },
  },
};

/** Gidilecek ortam: parçaların resmiyet seviyesini belirliyor. */
export const settingAdvice: Record<Setting, { name: L; note: L }> = {
  casual: {
    name: { tr: "Gündelik", en: "Everyday", zh: "日常", hi: "रोज़मर्रा", es: "Diario", ar: "يومي" },
    note: {
      tr: "Gün boyu yürünüyor: kırışmayan kumaş ve gerçekten yürünebilen bir ayakkabı, geri kalan her şeyden önemli.",
      en: "You will be walking all day: a crease-resistant fabric and shoes you can genuinely walk in matter more than anything else.",
      zh: "整天都在走路：抗皱面料和真正能走路的鞋，比其他一切都重要。",
      hi: "दिनभर चलना होगा: सिलवट-रोधी कपड़ा और सचमुच चलने लायक जूते बाकी सबसे ज़्यादा मायने रखते हैं।",
      es: "Vas a caminar todo el día: un tejido antiarrugas y unos zapatos con los que de verdad se pueda andar importan más que nada.",
      ar: "ستمشي طوال اليوم: قماش لا يتجعّد وحذاء يمكنك المشي به فعلاً أهم من كل ما عداه.",
    },
  },
  work: {
    name: { tr: "İş", en: "Work", zh: "商务", hi: "काम", es: "Trabajo", ar: "عمل" },
    note: {
      tr: "Bir ceket bavulun en çok iş gören parçası: gündelik bir kombini toplantıya taşıyor, akşam da sırtında kalıyor.",
      en: "A jacket is the hardest-working piece in the case: it carries an everyday outfit into a meeting and stays on into the evening.",
      zh: "外套是行李里最能干的一件：让日常搭配能进会议室，晚上也照样穿。",
      hi: "जैकेट बैग की सबसे काम की चीज़ है: रोज़मर्रा के पहनावे को मीटिंग तक ले जाती है और शाम तक साथ रहती है।",
      es: "La chaqueta es la prenda que más trabaja: lleva un conjunto diario a una reunión y sigue puesta por la noche.",
      ar: "السترة أكثر قطعة نافعة في الحقيبة: ترفع الإطلالة اليومية إلى اجتماع وتبقى معك حتى المساء.",
    },
  },
  evening: {
    name: { tr: "Akşam", en: "Evening", zh: "晚间", hi: "शाम", es: "Noche", ar: "مساء" },
    note: {
      tr: "Akşam için ayrı bir kıyafet yerine tek bir parça yeter: koyu bir üst ya da bir aksesuar, gündüzkü kombini akşama taşıyor.",
      en: "Rather than a separate outfit, one piece will do: a dark top or a single accessory carries the daytime look into the evening.",
      zh: "不必另备一套：一件深色上衣或一个配饰，就能把白天的搭配带到晚上。",
      hi: "शाम के लिए अलग पोशाक नहीं, एक चीज़ काफ़ी है: गहरे रंग का ऊपरी वस्त्र या एक एक्सेसरी दिन के पहनावे को शाम तक ले जाती है।",
      es: "En vez de otro conjunto basta una prenda: una parte de arriba oscura o un accesorio lleva el look de día a la noche.",
      ar: "بدل إطلالة منفصلة تكفي قطعة واحدة: قطعة علوية داكنة أو إكسسوار ينقل إطلالة النهار إلى المساء.",
    },
  },
};

/** Ülkenin gündelik giyiminde baskın renk ailesi. */
export type PaletteFamily = "earth" | "jewel" | "pastel" | "monochrome";

export const paletteFamilyNames: Record<PaletteFamily, L> = {
  earth: { tr: "toprak tonları", en: "earth tones", zh: "大地色系", hi: "मिट्टी के रंग", es: "tonos tierra", ar: "ألوان ترابية" },
  jewel: { tr: "mücevher tonları", en: "jewel tones", zh: "宝石色系", hi: "रत्न रंग", es: "tonos joya", ar: "ألوان جوهرية" },
  pastel: { tr: "pastel tonlar", en: "pastel tones", zh: "粉彩色系", hi: "पेस्टल रंग", es: "tonos pastel", ar: "ألوان باستيل" },
  monochrome: { tr: "siyah-beyaz-gri", en: "black, white and grey", zh: "黑白灰", hi: "काला-सफ़ेद-स्लेटी", es: "negro, blanco y gris", ar: "أسود وأبيض ورمادي" },
};

/**
 * Ülkenin sokak paletinin hangi aileye düştüğü. Renk adı değil aile
 * tutuluyor: tek tek renk iddiası editoryal bir savdır ve 25 ülke için
 * doğrulanması gerekir; aile ise `countries.ts`'teki stil bölümlerinin
 * zaten söylediği şeyin bir etiketi.
 */
export const countryPalette: Record<string, PaletteFamily> = {
  turkiye: "earth", france: "monochrome", italy: "earth", spain: "earth",
  greece: "pastel", portugal: "pastel", germany: "monochrome",
  scotland: "earth", ireland: "earth", norway: "monochrome",
  "united-kingdom": "monochrome", morocco: "jewel", nigeria: "jewel",
  "south-africa": "earth", mexico: "jewel", brazil: "jewel",
  argentina: "earth", canada: "monochrome", "united-states": "monochrome",
  japan: "monochrome", china: "jewel", "south-korea": "monochrome",
  india: "jewel", vietnam: "pastel", australia: "earth",
};

/**
 * Mevsimin apaçık yarısı.
 *
 * Bavul listeleri "unutma" notu olarak yazıldı: trençi, botu, atkıyı
 * hatırlatıyorlar, ama altına giyilecek tişörtü yazmıyorlar — çünkü o
 * zaten belli. 76 mevsim listesinin 46'sında üst ya da alt bu yüzden yok.
 *
 * Okunacak bir liste için doğru bir tercih; **bir kombin kurmak için**
 * eksik. Burası o eksiği kapatıyor ve yalnızca ülkenin kendi listesinde o
 * yuva boşken devreye giriyor.
 *
 * Ülkeye dair bir iddia değil — "Japonya'da uzun kollu giyilir" demiyor,
 * "sonbaharda üste bir şey giyilir" diyor. Ülkeye özgü olan her şey
 * `packingData` ve `country-signatures`'ta kalıyor.
 */
export const seasonBasics: Record<
  "spring" | "summer" | "autumn" | "winter",
  { top: L; bottom: L }
> = {
  spring: {
    top: { tr: "Uzun kollu ince üst", en: "A light long-sleeve top", zh: "轻薄长袖上衣", hi: "हल्का फुल-स्लीव टॉप", es: "Una prenda ligera de manga larga", ar: "قطعة علوية خفيفة بأكمام طويلة" },
    bottom: { tr: "Düz kesim pantolon", en: "Straight trousers", zh: "直筒长裤", hi: "सीधी पतलून", es: "Pantalón recto", ar: "بنطال مستقيم" },
  },
  summer: {
    top: { tr: "Pamuklu tişört", en: "A cotton tee", zh: "纯棉 T 恤", hi: "सूती टी-शर्ट", es: "Una camiseta de algodón", ar: "تي شيرت قطني" },
    bottom: { tr: "Hafif pantolon ya da şort", en: "Light trousers or shorts", zh: "轻薄长裤或短裤", hi: "हल्की पतलून या शॉर्ट्स", es: "Pantalón ligero o short", ar: "بنطال خفيف أو شورت" },
  },
  autumn: {
    top: { tr: "İnce triko", en: "A fine knit", zh: "薄针织衫", hi: "पतला निटवियर", es: "Un punto fino", ar: "تريكو رفيع" },
    bottom: { tr: "Koyu tonlu pantolon", en: "Dark-toned trousers", zh: "深色长裤", hi: "गहरे रंग की पतलून", es: "Pantalón de tono oscuro", ar: "بنطال بلون داكن" },
  },
  winter: {
    top: { tr: "Yün kazak", en: "A wool sweater", zh: "羊毛衫", hi: "ऊनी स्वेटर", es: "Un jersey de lana", ar: "كنزة صوفية" },
    bottom: { tr: "Kalın pantolon", en: "Heavy trousers", zh: "厚长裤", hi: "मोटी पतलून", es: "Pantalón grueso", ar: "بنطال سميك" },
  },
};
