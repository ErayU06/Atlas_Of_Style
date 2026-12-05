/**
 * Görgü notlarının simge sözlüğü.
 *
 * Notların ilk üçü her ülkede aynı soruyu cevaplıyor (ne giyilir, nasıl
 * selamlaşılır, hesap) ve sabit simgelerini sıradan alıyor. Dördüncüden
 * sonrası yerel âdet ve eskiden hepsi aynı yıldızı taşıyordu: on beş ayrı
 * konu tek bir süs simgesinin arkasında toplanınca simge bilgi taşımayı
 * bırakıyor, yalnızca satır başı işareti oluyordu.
 *
 * Burada her notun kendi adı var. Ad veriyle birlikte yazılıyor, çizim
 * `TravelIcon` bileşeninde duruyor; böylece veri dosyası React'a bağlı
 * kalmıyor ve aynı ad altı dilde aynı simgeyi veriyor.
 *
 * Yeni ad eklenirse `src/components/TravelIcon.tsx` içindeki tabloya da
 * yazılmalı — tip orayı zorluyor, eksik bırakılırsa derleme patlar.
 */
export type TravelIconName =
  /** Giyim — her ülkenin birinci notu. */
  | "shirt"
  /** Selamlaşma — ikinci not. */
  | "greeting"
  /** Hesap ve bahşiş — üçüncü not. */
  | "bill"
  /** El: avuç içi, sağ el, el işareti, iki elle uzatma. */
  | "hand"
  /** Saat: dakiklik, yemek saati, siesta, esnek zaman. */
  | "clock"
  /** Sofra düzeni ve paylaşım. */
  | "table"
  /** Çubuklar. */
  | "chopsticks"
  /** Ayakkabı: evde, tapınakta çıkarma. */
  | "shoes"
  /** Ses düzeyi: sessizlik, pazar sessizliği, gürültü. */
  | "quiet"
  /** Müzik dinlenirken uyulan âdet. */
  | "music"
  /** Dil: hangi dil konuşulur, hangi dilde selam verilir. */
  | "language"
  /** Fotoğraf çekme kısıtı. */
  | "photo"
  /** İbadet yeri ve kutsal alan. */
  | "sacred"
  /** İnsan ilişkisi: yaşa saygı, mesafe, yerli halklar. */
  | "people"
  /** Tören ve anma günü. */
  | "festival"
  /** Sıcak içecek ikramı. */
  | "coffee"
  /** Paylaşılan içecek âdeti (mate). */
  | "drink"
  /** Sırayla ısmarlama. */
  | "rounds"
  /** Ad ve aidiyet hassasiyeti. */
  | "flag"
  /** Doğada yürüme hakkı. */
  | "outdoors"
  /** Ödeme biçimi. */
  | "pay"
  /** Pazarlık. */
  | "price"
  /** Güneş. */
  | "sun"
  /** Başın iki yana sallanması. */
  | "headshake"
  /** Yapılmaması istenen şey. */
  | "avoid"
  /** Dükkânın işleyişi. */
  | "shop";

/** Notun sırasına göre sabit üçlü; dördüncüden sonrası veriden geliyor. */
export const FIXED_ETIQUETTE_ICONS: TravelIconName[] = [
  "shirt",
  "greeting",
  "bill",
];
