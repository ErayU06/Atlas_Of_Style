/**
 * Ülke görselleri iki ayrı kümede tutuluyor, çünkü kapak ile metin arasındaki
 * levhalar aynı anda üretilmiyor.
 *
 * - `withCover`: `public/images/<slug>-1.jpg` var. Kahraman alan fotoğraflı
 *   düzene geçer.
 * - `withPlates`: ayrıca `-2.jpg` ve `-3.jpg` da var. Metnin arasına iki
 *   tam genişlik levha girer.
 *
 * Kapağı olmayan ülke boş gri kutu yerine tipografik bir başlık gösterir.
 * Bir ülkeye görsel eklendiğinde slug'ı ilgili kümeye yazmak yeterli.
 */
const withCover = new Set<string>([
  "turkiye",
  "france",
  "italy",
  "united-kingdom",
  "germany",
  "spain",
  "norway",
  "morocco",
  "nigeria",
  "south-africa",
  "united-states",
  "canada",
  "mexico",
  "brazil",
  "japan",
  "south-korea",
  "china",
  "india",
  "australia",
  "scotland",
  "ireland",
  "greece",
  "portugal",
  "vietnam",
  "argentina",
]);

/** Kapağı olup henüz ara levhası olmayan dört ülke bu kümenin dışında. */
const withPlates = new Set<string>(
  [...withCover].filter(
    slug => !["greece", "portugal", "vietnam", "argentina"].includes(slug)
  )
);

export function hasCountryPhotos(slug: string) {
  return withCover.has(slug);
}

export function hasCountryPlates(slug: string) {
  return withPlates.has(slug);
}
