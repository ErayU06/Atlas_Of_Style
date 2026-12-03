import { readFileSync, writeFileSync } from 'fs';
import * as topojson from 'topojson-client';

const NE = {
  turkiye: 'Turkey', france: 'France', italy: 'Italy',
  'united-kingdom': 'United Kingdom', ireland: 'Ireland', germany: 'Germany',
  spain: 'Spain', portugal: 'Portugal', greece: 'Greece', norway: 'Norway',
  morocco: 'Morocco', nigeria: 'Nigeria', 'south-africa': 'South Africa',
  'united-states': 'United States of America', canada: 'Canada', mexico: 'Mexico',
  brazil: 'Brazil', argentina: 'Argentina', japan: 'Japan',
  'south-korea': 'South Korea', china: 'China', india: 'India',
  vietnam: 'Vietnam', australia: 'Australia',
};

const topo = JSON.parse(readFileSync('./wa/package/countries-110m.json', 'utf8'));
const fc = topojson.feature(topo, topo.objects.countries);
const byName = new Map(fc.features.map(f => [f.properties.name, f]));

const r = n => Math.round(n * 100) / 100;   // ~1 km
const rings = {};
let total = 0;
for (const [slug, name] of Object.entries(NE)) {
  const f = byName.get(name);
  if (!f) throw new Error('bulunamadı: ' + name);
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  // Yalnızca dış halka: delikler (iç sınırlar) bu amaç için gereksiz.
  const out = polys.map(p => p[0].map(([x, y]) => [r(x), r(y)]));
  rings[slug] = out;
  total += out.reduce((n, p) => n + p.length, 0);
}

// İskoçya Natural Earth'te ayrı ülke değil. Kabaca ama güvenli bir çokgen:
// Birleşik Krallık'ın kuzeyi, İngiltere sınırının üstü.
rings.scotland = [[
  [-5.2, 54.6], [-2.0, 54.9], [-1.5, 55.8], [-2.1, 56.6], [-2.6, 57.5],
  [-1.8, 57.7], [-3.0, 58.6], [-4.8, 58.7], [-6.3, 58.5], [-7.7, 57.5],
  [-6.8, 56.5], [-5.8, 55.3], [-5.2, 54.6],
]];
total += rings.scotland[0].length;

const body = Object.entries(rings)
  .map(([s, polys]) => `  ${/-/.test(s) ? `"${s}"` : s}: ${JSON.stringify(polys)},`)
  .join('\n');

writeFileSync('src/data/country-shapes.ts', `/**
 * Ülke sınırlarının kaba halkaları — derleme zamanında üretildi, elle
 * düzenlenmez. Üreten betik: scripts/generate-map.mjs
 *
 * Tek işi var: cihazdaki konumun hangi ülkeye düştüğünü bulmak. Koordinat
 * bu yüzden hiçbir yere gönderilmiyor; eşleştirme telefonun içinde,
 * çevrimdışı yapılıyor.
 *
 * Natural Earth 1:110m (kamu malı), yalnızca dış halkalar, yüzde biri
 * ondalıkta (~1 km) yuvarlanmış. Sınır çizgisinde birkaç kilometre
 * şaşabilir; damga için yeterli, navigasyon için değil.
 *
 * İskoçya Natural Earth'te ayrı bir ülke olmadığından elle çizilmiş kaba
 * bir çokgenle temsil ediliyor.
 *
 * Halka noktası: ${total}
 */

/** [boylam, enlem] çiftlerinden oluşan dış halkalar. */
export const countryRings: Record<string, number[][][]> = {
${body}
};
`);
console.log('nokta:', total);
