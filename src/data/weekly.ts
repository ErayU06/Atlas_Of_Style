import { countries } from "./countries";
import { cities } from "./cities";
import { getCountryTravel } from "./country-travel";

/**
 * Haftanın ülkesi ve haftanın şehri.
 *
 * Ana sayfa eskiden "bugünün hikâyesi" ve günlük dönen bir dönem kartı
 * gösteriyordu. Dönem günlük dönüyordu ve sekiz dönem var: bir haftada
 * döngü tamamlanıp tekrara düşüyordu.
 *
 * İkisi de haftalık oldu, ve seçim rastgele değil **mevsime bağlı**:
 * o ay gerçekten gidilecek yerler öne çıkıyor. Aralık'ta Norveç önermek,
 * Temmuz'da Hindistan önermek tavsiye değil, doldurma olurdu.
 *
 * Seçim hafta numarasından hesaplanıyor: sunucu gerekmiyor, herkes aynı
 * şeyi görüyor ve pazartesi sabahı gerçekten değişiyor.
 */

/**
 * Pazartesi'den sayan hafta numarası.
 *
 * `Date.now() / (7 gün)` ile bölmek daha kısa olurdu ama epoch bir
 * perşembeye denk geliyor: hafta perşembe sabahı dönerdi ve "bu haftanın"
 * demek anlamını kaybederdi.
 */
export function weekIndex(now: Date = new Date()): number {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // getDay(): 0 = Pazar. Pazartesi'yi 0 yapmak için kaydırılıyor.
  const sinceMonday = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - sinceMonday);
  return Math.floor(d.getTime() / 86_400_000 / 7);
}

/**
 * Altıdan az "ideal" ülke varsa liste "uygun"larla genişliyor.
 *
 * Aralık'ta yalnızca iki ülke ideal; o ay boyunca aynı iki kapak arasında
 * gidip gelmek, haftalık rotasyonun varlık sebebini ortadan kaldırırdı.
 * Eşik, bir ayın dört-beş haftasını tekrarsız doldurmaya yetecek kadar.
 */
const MIN_POOL = 6;

/** O ay gidilebilecek ülkeler; hiçbiri yoksa listenin tamamı. */
function seasonalCountries(month: number) {
  const rated = (want: "ideal" | "ok") =>
    countries.filter(
      (c) => getCountryTravel(c.slug)?.months[month] === want,
    );
  const ideal = rated("ideal");
  if (ideal.length >= MIN_POOL) return ideal;
  const widened = [...ideal, ...rated("ok")];
  return widened.length > 0 ? widened : countries;
}

export function countryOfTheWeek(now: Date = new Date()) {
  const pool = seasonalCountries(now.getMonth());
  return pool[weekIndex(now) % pool.length];
}

/**
 * Şehir de aynı mevsim süzgecinden geçiyor: ülkesi o ay gidilecek
 * durumdaysa şehir de listeye giriyor.
 *
 * Adım ülkeyle aynı değil. İkisi de `hafta % uzunluk` olsaydı aynı
 * çiftler tekrar tekrar birlikte çıkardı; 11'lik adım onları ayırıyor.
 */
export function cityOfTheWeek(now: Date = new Date()) {
  const open = new Set(seasonalCountries(now.getMonth()).map((c) => c.slug));
  const pool = cities.filter((c) => open.has(c.countrySlug));
  const list = pool.length > 0 ? pool : cities;
  return list[(weekIndex(now) * 11) % list.length];
}
