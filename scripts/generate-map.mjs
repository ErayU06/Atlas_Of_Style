/**
 * src/data/map-data.ts dosyasını üretir.
 *
 * Çalıştırmak için (proje dışı, tek seferlik bağımlılıklarla):
 *   npm pack world-atlas@2.0.2 && tar xzf world-atlas-2.0.2.tgz -C wa
 *   npm install --no-save topojson-client d3-geo
 *   node scripts/generate-map.mjs
 *
 * Kaynak veri Natural Earth 1:110m (kamu malı); world-atlas paketi (ISC)
 * üzerinden alınıyor. Üretilen dosya depoda duruyor, bu yüzden normal
 * derlemede ne bu betik ne de bu paketler gerekiyor.
 */
import { readFileSync, writeFileSync } from 'fs';
import * as topojson from 'topojson-client';
import { geoNaturalEarth1, geoPath } from 'd3-geo';

const W = 800, H = 420;
// Ülke sınırlarından yola çıkıp Antarktika'yı atıyoruz: haritada
// kullanılmıyor ve bırakıldığında dikeyin dörtte birini yiyerek geri
// kalan her yeri küçültüyor. Kalanlar tek bir kara parçasına birleşiyor.
const topo = JSON.parse(readFileSync('./wa/package/countries-110m.json', 'utf8'));
const all = topo.objects.countries.geometries;
const kept = all.filter(g => g.properties?.name !== 'Antarctica');
const land = topojson.merge(topo, kept);

const proj = geoNaturalEarth1().fitExtent([[4, 4], [W - 4, H - 4]], land);
const path = geoPath(proj);
// Koordinatları üçgenleştirmeden kısalt: üç ondalık, ~100 m hassasiyet.
// 800x420 kutu telefonda ~390 px'e çiziliyor: bir birim yarım pikselden
// küçük, o yüzden tam sayıya yuvarlamak gözle görülmüyor ama dosyayı
// yarıya indiriyor. Yuvarlama sonrası üst üste düşen noktalar atılıyor.
const round = d =>
  d
    .replace(/-?\d+(\.\d+)?/g, n => String(Math.round(+n)))
    .replace(/L(-?\d+),(-?\d+)(?=L\1,\2(?![\d]))/g, '')
    .replace(/M(-?\d+),(-?\d+)Z/g, '');
const landPath = round(path(land));

const PTS = {
  turkiye: [35.2, 39.0], france: [2.5, 46.6], italy: [12.6, 42.8],
  'united-kingdom': [-1.5, 52.6], scotland: [-4.2, 56.8], ireland: [-8.0, 53.2],
  germany: [10.4, 51.1], spain: [-3.6, 40.2], portugal: [-8.0, 39.6],
  greece: [22.0, 39.0], norway: [9.0, 61.5], morocco: [-7.0, 31.8],
  nigeria: [8.7, 9.1], 'south-africa': [24.7, -29.0],
  'united-states': [-98.5, 39.5], canada: [-106.0, 56.0], mexico: [-102.5, 23.6],
  brazil: [-52.9, -10.8], argentina: [-65.0, -35.5],
  japan: [138.3, 36.2], 'south-korea': [127.9, 36.5], china: [104.0, 35.0],
  india: [79.0, 22.0], vietnam: [107.0, 16.0], australia: [134.0, -25.3],
};

const pts = {};
for (const [slug, lonlat] of Object.entries(PTS)) {
  const [x, y] = proj(lonlat);
  pts[slug] = [+x.toFixed(1), +y.toFixed(1)];
}

const out = `/**
 * Dünya haritasının çizim verisi — derleme zamanında üretildi, elle
 * düzenlenmez. Üreten betik: scripts/generate-map.mjs
 *
 * Kaynak: Natural Earth 1:110m kara sınırları (kamu malı), world-atlas
 * paketi (ISC) üzerinden. Döşeme sunucusu kullanılmıyor: harita tamamen
 * uygulamanın içinde, çevrimdışı çalışıyor, API anahtarı ve kullanım
 * sözleşmesi gerektirmiyor.
 *
 * Projeksiyon: Natural Earth I, ${W}x${H} kutuya oturtulmuş.
 *
 * Ülkeler şekil değil işaret olarak gösteriliyor. İki sebebi var: bu
 * ölçekte ülke şekilleri telefonda dokunulamayacak kadar küçük, ve
 * İskoçya Natural Earth'te ayrı bir ülke değil — Birleşik Krallık'ın
 * içinde. İşaretle ikisi de ayrı ayrı seçilebiliyor.
 */

export const MAP_WIDTH = ${W};
export const MAP_HEIGHT = ${H};

/** Karaların tek parça SVG yolu. */
export const landPath =
  "${landPath}";

/** Atlastaki ülkelerin harita üzerindeki yeri. */
export const countryPoints: Record<string, readonly [number, number]> = {
${Object.entries(pts).map(([s, [x, y]]) => `  ${/-/.test(s) ? `"${s}"` : s}: [${x}, ${y}],`).join('\n')}
};
`;
writeFileSync('src/data/map-data.ts', out);
console.log('landPath uzunluğu:', landPath.length, 'karakter');
console.log('nokta sayısı:', Object.keys(pts).length);

// --- country-shapes.ts --------------------------------------------------
// Aynı kaynaktan ikinci bir çıktı: konumun hangi ülkeye düştüğünü cihazda
// bulmak için kullanılan kaba dış halkalar. Üretimi scripts/ içindeki
// generate-shapes.mjs ile aynı; ayrıntı için o dosyanın başlığına bakın.
