/**
 * Kendi fotoğraf serisi olan ülkeler: `public/images/<slug>-1.jpg`, `-2`, `-3`.
 *
 * Listede olmayan ülke fotoğrafsız düzende gösterilir — boş gri kutu yerine
 * tipografik bir başlık, ve metin arasındaki iki levha atlanır. Bir ülkeye
 * üç görsel eklendiğinde slug'ı buraya yazmak yeterli.
 */
const withPhotos = new Set<string>([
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
]);

export function hasCountryPhotos(slug: string) {
  return withPhotos.has(slug);
}
