/**
 * Kendi fotoğrafı olan ülkeler: `public/images/<slug>-1.jpg` kapak,
 * `-2.jpg` ise metnin ortasına giren tam genişlik levha.
 *
 * Listede olmayan ülke boş gri kutu yerine tipografik bir başlık gösterir ve
 * levha atlanır. Bir ülkeye iki görsel eklendiğinde slug'ı buraya yazmak
 * yeterli.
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

export function hasCountryPhotos(slug: string) {
  return withCover.has(slug);
}
