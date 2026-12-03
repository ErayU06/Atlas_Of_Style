import { countryRings } from "@/data/country-shapes";

/**
 * Bir konumun hangi ülkeye düştüğünü bulur.
 *
 * Tamamen cihazda çalışıyor: koordinat hiçbir yere gönderilmiyor, ağ
 * isteği yapılmıyor, çevrimdışı da çalışıyor. Coğrafi damganın
 * "koordinat cihazdan çıkmaz" sözü bu dosyada tutuluyor.
 */

/** Sınırın bu kadar yakını da o ülke sayılır. */
const COAST_SLACK_KM = 75;

/** [boylam, enlem] noktası halkanın içinde mi — ışın atma yöntemi. */
function inRing(lon: number, lat: number, ring: number[][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    const straddles = yi > lat !== yj > lat;
    if (straddles && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

/**
 * Noktanın bir kenar parçasına uzaklığı, kilometre.
 *
 * Küçük mesafelerde küre düzlem sayılabilir; boylam enleme göre
 * daraldığı için cos(enlem) ile ölçekleniyor.
 */
function segmentKm(
  lat: number,
  lon: number,
  a: number[],
  b: number[],
): number {
  const k = Math.cos((lat * Math.PI) / 180);
  const px = (lon - a[0]) * k;
  const py = lat - a[1];
  const vx = (b[0] - a[0]) * k;
  const vy = b[1] - a[1];
  const len2 = vx * vx + vy * vy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, (px * vx + py * vy) / len2));
  const dx = px - t * vx;
  const dy = py - t * vy;
  return Math.hypot(dx, dy) * 111.32;
}

/**
 * İskoçya, Birleşik Krallık halkasının içinde kalıyor. Daha dar olan önce
 * denenmezse Edinburgh "Birleşik Krallık" çıkar; bu yüzden sıra sabit.
 */
const ORDER = [
  "scotland",
  ...Object.keys(countryRings).filter(s => s !== "scotland"),
];

/**
 * Konuma karşılık gelen ülkenin slug'ı; atlasta yoksa null.
 *
 * Önce çokgenin içinde mi diye bakıyor. Bakmakla yetinmiyor çünkü kaba
 * kıyı çizgisi boğaz kenarındaki şehirleri dışarıda bırakabiliyor:
 * İstanbul'un merkezi 110m sınırda da 50m sınırda da suyun içine
 * düşüyor. Bu yüzden eşleşme çıkmazsa en yakın sınıra olan uzaklık
 * ölçülüyor ve {@link COAST_SLACK_KM} içindeyse o ülke kabul ediliyor.
 * Aynı yedek feribottaki, sahildeki ve dolgu alandaki konumu da kurtarıyor;
 * açık okyanustaki nokta yine de null dönüyor.
 */
export function countryAt(lat: number, lon: number): string | null {
  for (const slug of ORDER) {
    for (const ring of countryRings[slug] ?? []) {
      if (inRing(lon, lat, ring)) return slug;
    }
  }

  let best: string | null = null;
  let bestKm = COAST_SLACK_KM;
  for (const slug of ORDER) {
    for (const ring of countryRings[slug] ?? []) {
      for (let i = 1; i < ring.length; i++) {
        const km = segmentKm(lat, lon, ring[i - 1], ring[i]);
        if (km < bestKm) {
          bestKm = km;
          best = slug;
        }
      }
    }
  }
  return best;
}
