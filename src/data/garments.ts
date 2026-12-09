/**
 * Bavul maddelerinin giysi türüne göre sınıflandırılması.
 *
 * Bavul listeleri serbest metin olarak yazıldı — 324 ayrı ifade, 215'i tek
 * kullanımlık ("Sandals" ile "Sandals / sneakers" ayrı satırlar). Bu, okunacak
 * bir liste için sorun değil; ama **kombin kurmak için** koda "bu bir üst mü,
 * alt mı, ayakkabı mı" diye sormak gerekiyor ve metin bunu söylemiyor.
 *
 * Metinleri yeniden yazmak yerine sınıflandırılıyorlar: listeler olduğu gibi
 * kalıyor (ekranlar, altı dil ve editoryal ses değişmiyor), yanlarına bir
 * tür etiketi hesaplanıyor.
 *
 * **İngilizce etiket üzerinden çalışıyor.** Altı dilde ayrı kural yazmak,
 * aynı kuralın altı kopyasını bakımda tutmak demekti; İngilizce metin her
 * kayıtta var ve tutarlı yazılmış.
 *
 * Bir madde **birden fazla tür** döndürebilir: "Tees and shorts" hem üst hem
 * alt. Tek türe zorlamak ikinci yarıyı çöpe atardı.
 */

export type GarmentCategory =
  /** Üst beden: tişört, gömlek, kazak. */
  | "top"
  /** Alt beden: pantolon, etek, şort. */
  | "bottom"
  /** Tek parçada ikisini birden çözen: elbise, tulum. */
  | "dress"
  /** Dış katman: palto, ceket, hırka, yağmurluk. */
  | "outer"
  /** İçe giyilen termal katman. */
  | "base"
  | "shoes"
  /** Şapka, bere, kasket. */
  | "head"
  /** Atkı, eldiven, gözlük, çanta, çorap, şemsiye. */
  | "accessory"
  | "swim"
  /** Giysi değil: güneş kremi, böcek kovucu, matara. */
  | "care"
  /**
   * Giysi değil, tavsiye: "Light layers", "Smart basics", "Dark tones".
   * Bavul listesinde yeri var — okuyana bir şey söylüyor — ama bir kombin
   * yuvasına konamaz, çünkü hangi parça olduğunu söylemiyor.
   */
  | "advice";

/**
 * Sıra önemli: uzun ifade kısa olandan önce denenmeli, yoksa
 * "neck warmer" içindeki "warm" başka bir kurala takılır.
 *
 * `\b` sınırları da şart: "cap" olmadan "escape" eşleşirdi, "top" olmadan
 * "laptop". Metinler kısa olduğu için bu yeterli; sözlüğe yeni bir ifade
 * girerse testi düşürür ve buraya eklenir.
 */
const RULES: [RegExp, GarmentCategory][] = [
  // --- giysi olmayanlar: önce elensin ---
  [/\b(sunscreen|spf|repellent|water bottle)\b/i, "care"],

  // Tek kelimelik birleşikler: `\bcoat\b` "raincoat" içinde tutmuyor.
  [/\b(raincoats?|rain shell|rain jackets?)\b/i, "outer"],

  // --- ayakkabı ---
  [
    /\b(sneakers?|trainers?|boots?|sandals?|loafers?|espadrilles?|flip-flops?|shoes?|birkenstock|ballet flats?|flats?)\b/i,
    "shoes",
  ],

  // --- baş ---
  [/\b(hat|cap|beanie)\b/i, "head"],

  // --- aksesuar ---
  [
    /\b(sunglasses|shades|scarf|shawl|wrap|gloves?|umbrella|bag|watch|socks?|neck warmer|tights|backpack|folding fans?|fans?)\b/i,
    "accessory",
  ],

  // --- termal iç katman: "thermal top" ceket değil, içlik ---
  [/\b(thermal|base layers?|innerwear)\b/i, "base"],

  // --- dış katman ---
  [
    /\b(coat|jackets?|parka|puffer|trench|blazer|shell|poncho|windbreaker|fleece|cardigans?|overcoat|down|outer)\b/i,
    "outer",
  ],

  // --- alt beden ---
  [
    /\b(trousers|jeans|chinos?|shorts|skirt|denim|tights)\b/i,
    "bottom",
  ],

  // --- tek parça ---
  [/\b(dress|dresses|kurta)\b/i, "dress"],

  // --- üst beden ---
  [
    /\b(tees?|t-shirts?|shirts?|tops?|knits?|knitwear|sweaters?|jumper|polo|turtleneck|roll-necks?|guayabera|blouse|cottons?|linen|sleeves?|long-sleeve)\b/i,
    "top",
  ],

  [/\b(swimwear|swimsuit)\b/i, "swim"],

  /**
   * En sonda: somut bir giysi adı tutmadıysa elde kalan şey tavsiyedir.
   * Önce gelseydi "Thermal layers" yalnızca tavsiye sayılır, içlik
   * olduğu kaybolurdu.
   */
  [
    /\b(layers?|tones?|colours?|colors?|pieces?|basics|fabrics|season|days?|evenings?|mornings?|nights?)\b/i,
    "advice",
  ],
];

/**
 * Bir bavul maddesinin hangi giysi türlerine girdiği.
 *
 * Hiçbir kural tutmazsa boş dizi dönüyor — "bilinmiyor" ile "giysi değil"
 * ayrı şeyler, ve kombin kuran taraf bilmediği bir maddeyi kullanmamalı.
 */
export function categorise(englishLabel: string): GarmentCategory[] {
  const found: GarmentCategory[] = [];
  for (const [re, cat] of RULES) {
    if (re.test(englishLabel) && !found.includes(cat)) found.push(cat);
  }
  return found;
}

/**
 * Kombin kurulurken kullanılabilen türler.
 *
 * `care` (krem, matara), `swim` (mayo) ve `advice` (belirsiz tavsiye)
 * dışarıda: biri giysi değil, biri her kombine girmez, biri hangi parça
 * olduğunu söylemiyor.
 */
export const WEARABLE: GarmentCategory[] = [
  "top",
  "bottom",
  "dress",
  "outer",
  "base",
  "shoes",
  "head",
  "accessory",
];
