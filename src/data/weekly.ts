import { countries } from "./countries";
import { cities } from "./cities";

/**
 * Haftanın ülkesi ve haftanın şehri.
 *
 * Ana sayfa eskiden "bugünün hikâyesi" ve "öne çıkan dönem" gösteriyordu.
 * Dönem günlük dönüyordu ve sekiz dönem var: bir hafta içinde döngü
 * tamamlanıp tekrara düşüyordu. Ülke hikâyesi zaten haftalıktı ama
 * başlığı "bugünün" diyordu.
 *
 * Şimdi ikisi de haftalık: 25 ülke ≈ altı ay, 23 şehir ≈ beş ay sürüyor.
 * Tekrar geldiğinde insan ilkini unutmuş oluyor — günlük rotasyonun
 * yapamadığı şey bu.
 *
 * Seçim **hafta numarasından hesaplanıyor**: sunucu gerekmiyor, herkes
 * aynı şeyi görüyor ve pazartesi sabahı gerçekten değişiyor.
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

export function countryOfTheWeek(now?: Date) {
  return countries[weekIndex(now) % countries.length];
}

/**
 * Şehir, ülkeyle aynı adımda ilerlemiyor.
 *
 * İkisi de `hafta % uzunluk` olsaydı 25 ve 23 neredeyse aynı hızda
 * döner, aynı çiftler tekrar tekrar birlikte çıkardı. 11 ile 23 aralarında
 * asal: şehirler 23 haftada hepsini dolaşıyor ve ülkeyle eşleşmesi her
 * turda değişiyor.
 */
export function cityOfTheWeek(now?: Date) {
  return cities[(weekIndex(now) * 11) % cities.length];
}
