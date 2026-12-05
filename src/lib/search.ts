import { countries } from "@/data/countries";
import { cities } from "@/data/cities";
import { getCountrySignatures } from "@/data/country-signatures";
import { countryTravel } from "@/data/country-travel";
import { eras } from "@/data/eras";
import { pick, type Lang, type LocalizedText } from "@/types/country";

/**
 * Tek bir arama dizini.
 *
 * Ana sayfadaki arama yalnızca ülke ve şehir adına bakıyordu: "kaftan",
 * "ne yenir" ya da "tartan" yazan hiçbir şey bulamıyordu, oysa o metinlerin
 * tamamı uygulamanın içinde duruyor. Burası beş kaynağı birden tarıyor ve
 * sonucu nereye gideceğiyle birlikte döndürüyor.
 *
 * Veri 25 ülke, 23 şehir, 99 imza, 425 gezi kaydı ve 8 dönem — yaklaşık
 * altı yüz kayıt. Her tuş vuruşunda baştan taramak bu ölçekte serbest, o
 * yüzden önceden kurulmuş bir dizin yok.
 */

export type SearchKind = "country" | "city" | "signature" | "travel" | "era";

export interface SearchHit {
  kind: SearchKind;
  /** Eşsiz anahtar: aynı başlık iki kaynakta geçebiliyor. */
  id: string;
  to: string;
  title: string;
  /** Başlığın hangi ülkeye ya da döneme ait olduğu. */
  context: string;
  snippet: string;
  /** Ülke bazlı kayıtlarda bölge filtresi için. */
  region?: string;
  score: number;
}

/**
 * Aksanı ve büyük harfi düşürür, böylece "turkiye" → "Türkiye" ve
 * "sprezzatura" → "Sprezzatura" eşleşir. Türkçe'nin İ'si NFD'de ayrıştığı
 * için `i`'ye iniyor; ı, ş, ğ, ç, ö, ü de aynı yoldan sadeleşiyor. Çince,
 * Arapça ve Devanagari'de büyük-küçük harf olmadığı için bu adım onlara
 * dokunmuyor.
 */
function norm(s: string): string {
  return s
    .toLocaleLowerCase("en")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/**
 * Bir metnin kullanıcı diliyle birlikte Türkçe ve İngilizce karşılıklarını
 * da arar: uygulama Arapça'dayken "kaftan" yazan biri sonucu bulabilsin.
 */
function variants(text: LocalizedText, lang: Lang): string[] {
  const out = [text.tr, text.en, text[lang]];
  return out.filter((v): v is string => Boolean(v));
}

/** Başlıkta geçen eşleşme gövdede geçenden önce gelir. */
function scoreOf(q: string, titles: string[], bodies: string[]): number {
  for (const t of titles) {
    const n = norm(t);
    if (n === q) return 100;
    if (n.startsWith(q)) return 80;
    if (n.includes(q)) return 60;
  }
  for (const b of bodies) {
    if (norm(b).includes(q)) return 30;
  }
  return 0;
}

/** Eşleşen kelimenin çevresinden kısa bir parça keser. */
function snippetOf(q: string, body: string, max = 110): string {
  const n = norm(body);
  const at = n.indexOf(q);
  if (at < 0) return body.length > max ? body.slice(0, max).trimEnd() + "…" : body;
  const start = Math.max(0, at - 32);
  const cut = body.slice(start, start + max).trim();
  return (start > 0 ? "…" : "") + cut + (start + max < body.length ? "…" : "");
}

export interface SearchOptions {
  /** `all` dışında bir değer verilirse ülkeye bağlı kayıtlar o bölgeye iner. */
  region?: string;
  /** Her tür için en fazla kaç sonuç döneceği. */
  perKind?: number;
}

export function searchAll(
  query: string,
  lang: Lang,
  { region = "all", perKind = 6 }: SearchOptions = {}
): Record<SearchKind, SearchHit[]> {
  const empty: Record<SearchKind, SearchHit[]> = {
    country: [],
    city: [],
    signature: [],
    travel: [],
    era: [],
  };

  const q = norm(query.trim());
  if (q.length < 2) return empty;

  const hits: SearchHit[] = [];
  const inRegion = (r: string) => region === "all" || r === region;

  for (const c of countries) {
    if (!inRegion(c.region)) continue;
    const countryName = pick(c.name, lang);
    const bodies = [
      pick(c.tagline, lang),
      pick(c.intro, lang),
      ...c.sections.map(s => pick(s.text, lang)),
    ];
    const score = scoreOf(q, variants(c.name, lang), bodies);
    if (score) {
      hits.push({
        kind: "country",
        id: `country:${c.slug}`,
        to: `/country/${c.slug}`,
        title: countryName,
        context: pick(c.tagline, lang),
        snippet: snippetOf(q, bodies.find(b => norm(b).includes(q)) ?? bodies[0]),
        region: c.region,
        score,
      });
    }

    // İmzalar ülke sayfasına, gezi kayıtları gezi sayfasına gider.
    for (const sig of getCountrySignatures(c.slug) ?? []) {
      const body = pick(sig.desc, lang);
      const s = scoreOf(q, variants(sig.name, lang), [body, pick(sig.era, lang)]);
      if (!s) continue;
      hits.push({
        kind: "signature",
        id: `sig:${c.slug}:${sig.image ?? pick(sig.name, "en")}`,
        to: `/country/${c.slug}`,
        title: pick(sig.name, lang),
        context: `${countryName} · ${pick(sig.era, lang)}`,
        snippet: snippetOf(q, body),
        region: c.region,
        score: s,
      });
    }

    const travel = countryTravel[c.slug];
    if (travel) {
      const groups = [travel.food, travel.doThere, travel.etiquette];
      for (const group of groups) {
        for (const entry of group ?? []) {
          const body = pick(entry.desc, lang);
          const s = scoreOf(q, variants(entry.name, lang), [body]);
          if (!s) continue;
          hits.push({
            kind: "travel",
            id: `travel:${c.slug}:${pick(entry.name, "en")}`,
            to: `/country/${c.slug}?b=when`,
            title: pick(entry.name, lang),
            context: countryName,
            snippet: snippetOf(q, body),
            region: c.region,
            score: s,
          });
        }
      }
    }
  }

  for (const city of cities) {
    const country = countries.find(c => c.slug === city.countrySlug);
    if (country && !inRegion(country.region)) continue;
    const bodies = [pick(city.tagline, lang), pick(city.description, lang)];
    const score = scoreOf(q, variants(city.name, lang), bodies);
    if (!score) continue;
    hits.push({
      kind: "city",
      id: `city:${city.slug}`,
      to: `/city/${city.slug}`,
      title: pick(city.name, lang),
      context: country ? pick(country.name, lang) : "",
      snippet: snippetOf(q, bodies.find(b => norm(b).includes(q)) ?? bodies[0]),
      region: country?.region,
      score,
    });
  }

  // Dönemler bir ülkeye bağlı değil: bölge filtresi seçiliyken atlanıyorlar,
  // yoksa "Avrupa" seçiliyken 1920'ler çıkıp filtreyi yalanlardı.
  if (region === "all") {
    for (const era of eras) {
      const bodies = [pick(era.tagline, lang), pick(era.description, lang)];
      const score = scoreOf(q, [era.label, ...variants(era.title, lang)], bodies);
      if (!score) continue;
      hits.push({
        kind: "era",
        id: `era:${era.id}`,
        to: `/time-travel/${era.id}`,
        title: pick(era.title, lang),
        context: era.span,
        snippet: snippetOf(q, bodies.find(b => norm(b).includes(q)) ?? bodies[0]),
        score,
      });
    }
  }

  const out = { ...empty };
  for (const kind of Object.keys(out) as SearchKind[]) {
    out[kind] = hits
      .filter(h => h.kind === kind)
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
      .slice(0, perKind);
  }
  return out;
}

export function countHits(groups: Record<SearchKind, SearchHit[]>): number {
  return Object.values(groups).reduce((n, g) => n + g.length, 0);
}
