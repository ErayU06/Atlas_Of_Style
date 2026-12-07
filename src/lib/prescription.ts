import { countries } from "@/data/countries";
import { packingData, seasonForMonth, type Season } from "@/data/packing";
import { genderedSeasonalExtras, type StyleGender } from "@/data/style-gender";
import { getCountrySignatures } from "@/data/country-signatures";
import { getCountryTravel } from "@/data/country-travel";
import {
  colourSeasonOf,
  countryPalette,
  cutAdvice,
  paletteFamilyNames,
  seasonPalettes,
  settingAdvice,
  type ColourSeason,
  type Contrast,
  type CutPreference,
  type Setting,
  type Undertone,
} from "@/data/style-prescription";
import { pick, type Lang } from "@/types/country";

/**
 * Style Prescription'ın kural motoru.
 *
 * Hiçbir ücretli servis çağrılmıyor ve ağa çıkılmıyor: reçete, elimizde
 * zaten yazılı olan ülke verisiyle kullanıcının cevaplarının kesişimi.
 * Aynı cevaplar her zaman aynı reçeteyi veriyor ve çevrimdışı çalışıyor.
 *
 * Bir cevabın atlanması reçeteyi bozmuyor, **daraltıyor**: alt ton
 * verilmezse renk bölümü kişinin sezonu yerine ülkenin paletini anlatıyor,
 * kesim verilmezse siluet notu düşüyor. Zorunlu olan yalnızca nereye ve
 * ne zaman.
 */

export interface Answers {
  countrySlug: string;
  /** 0 = Ocak */
  month: number;
  settings: Setting[];
  undertone?: Undertone;
  contrast?: Contrast;
  cut?: CutPreference;
  gender?: StyleGender | null;
}

export interface Prescription {
  countryName: string;
  season: Season;
  /** Cevaplardan hesaplanan renk sezonu; alt ton atlandıysa yok. */
  colourSeason?: ColourSeason;
  colourSeasonName?: string;
  summary: string;
  wear: string[];
  colours: string[];
  avoid: string[];
  localNotes: string[];
}

/** Ay şeridi o ayı "kaçın" diyorsa özete bir cümle ekleniyor. */
const MONTH_WARN: Record<Lang, string> = {
  tr: "Bu ay o ülkede zorlu geçiyor; esnek katman her zamankinden önemli.",
  en: "That month is a hard one there, so flexible layers matter more than usual.",
  zh: "该国这个月不太好过，灵活的叠穿比平时更重要。",
  hi: "वहाँ यह महीना कठिन रहता है; इसलिए लचीली परतें सामान्य से ज़्यादा मायने रखती हैं।",
  es: "Ese mes es duro allí, así que las capas flexibles importan más que de costumbre.",
  ar: "ذلك الشهر قاسٍ هناك، لذا تزداد أهمية الطبقات المرنة.",
};

const SUMMARY: Record<Lang, (c: string, s: string) => string> = {
  tr: (c, s) => `${c} · ${s} için hazırlanmış bir reçete.`,
  en: (c, s) => `A prescription written for ${c} in ${s}.`,
  zh: (c, s) => `为${c}的${s}写的一份处方。`,
  hi: (c, s) => `${c} · ${s} के लिए लिखा गया एक नुस्ख़ा।`,
  es: (c, s) => `Una receta escrita para ${c} en ${s}.`,
  ar: (c, s) => `وصفة كُتبت لـ${c} في ${s}.`,
};

const SEASON_WORD: Record<Season, Record<Lang, string>> = {
  spring: { tr: "ilkbahar", en: "spring", zh: "春季", hi: "वसंत", es: "primavera", ar: "الربيع" },
  summer: { tr: "yaz", en: "summer", zh: "夏季", hi: "गर्मी", es: "verano", ar: "الصيف" },
  autumn: { tr: "sonbahar", en: "autumn", zh: "秋季", hi: "शरद", es: "otoño", ar: "الخريف" },
  winter: { tr: "kış", en: "winter", zh: "冬季", hi: "सर्दी", es: "invierno", ar: "الشتاء" },
};

const COUNTRY_PALETTE_LINE: Record<Lang, (f: string) => string> = {
  tr: (f) => `Bu ülkenin sokak paleti ${f} üzerine kurulu.`,
  en: (f) => `This country's street palette is built on ${f}.`,
  zh: (f) => `这个国家的街头色调以${f}为基础。`,
  hi: (f) => `इस देश की सड़क पैलेट ${f} पर टिकी है।`,
  es: (f) => `La paleta de calle de este país se basa en ${f}.`,
  ar: (f) => `لوحة الشارع في هذه البلاد قائمة على ${f}.`,
};

/** Listeyi kısaltır: bir reçete okunacak kadar kısa olmalı. */
function take<T>(list: T[] | undefined, n: number): T[] {
  return (list ?? []).slice(0, n);
}

export function buildPrescription(a: Answers, lang: Lang): Prescription | null {
  const country = countries.find((c) => c.slug === a.countrySlug);
  if (!country) return null;

  const season = seasonForMonth(a.month, country.slug);
  const travel = getCountryTravel(country.slug);
  const countryName = pick(country.name, lang);

  // ---- Giyilecek parçalar -------------------------------------------
  // Üç kaynak, üç farklı iş: ülkenin o mevsimdeki temeli, cinsiyete göre
  // siluet, ve oraya ait görünmeyi sağlayan yerel parça.
  const base = packingData[country.slug]?.[season];
  const baseList = (base?.[lang] ?? base?.en ?? []) as string[];
  const gendered = a.gender
    ? genderedSeasonalExtras[a.gender][season]
    : undefined;
  const genderedList = (gendered?.[lang] ?? gendered?.en ?? []) as string[];
  const signature = take(getCountrySignatures(country.slug), 2).map((s) =>
    pick(s.name, lang),
  );

  const wear = [...take(baseList, 4), ...take(genderedList, 2), ...signature];

  // ---- Renkler --------------------------------------------------------
  const colourSeason =
    a.undertone && a.contrast
      ? colourSeasonOf(a.undertone, a.contrast)
      : undefined;
  const palette = colourSeason ? seasonPalettes[colourSeason] : undefined;
  const family = countryPalette[country.slug];
  const familyLine = family
    ? COUNTRY_PALETTE_LINE[lang](pick(paletteFamilyNames[family], lang))
    : null;

  const colours = palette
    ? [...palette.wear[lang], `${palette.metal[lang]}`]
    : [];

  // ---- Kaçınılacaklar -------------------------------------------------
  const avoid = palette ? [...palette.avoid[lang]] : [];

  // ---- O ülkede dikkat -------------------------------------------------
  // İlk görgü notu her ülkede giyimle ilgili; sabit birinci slot.
  const localNotes: string[] = [];
  if (familyLine) localNotes.push(familyLine);
  const dressRule = travel?.etiquette?.[0];
  if (dressRule) {
    localNotes.push(`${pick(dressRule.name, lang)}: ${pick(dressRule.desc, lang)}`);
  }
  if (a.cut) localNotes.push(pick(cutAdvice[a.cut].note, lang));
  for (const s of a.settings) localNotes.push(pick(settingAdvice[s].note, lang));
  if (travel?.months[a.month] === "avoid") localNotes.push(MONTH_WARN[lang]);

  return {
    countryName,
    season,
    colourSeason,
    colourSeasonName: palette ? pick(palette.name, lang) : undefined,
    summary: SUMMARY[lang](countryName, pick(SEASON_WORD[season], lang)),
    wear,
    colours,
    avoid,
    localNotes,
  };
}
