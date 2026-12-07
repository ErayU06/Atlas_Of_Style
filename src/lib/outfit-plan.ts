import { packingData, seasonForMonth } from "@/data/packing";
import { genderedSeasonalExtras } from "@/data/style-gender";
import { categorise, type GarmentCategory } from "@/data/garments";
import { getCountryTravel } from "@/data/country-travel";
import {
  colourSeasonOf,
  seasonBasics,
  seasonPalettes,
  settingAdvice,
  type Setting,
} from "@/data/style-prescription";
import { pick, type Lang } from "@/types/country";
import type { Answers } from "./prescription";

/**
 * Günlük kombin planı — Stil Reçetesi'nin devamı.
 *
 * Bir seyahatte sınırlı bir bavulla gidilir; işin özü aynı parçaların
 * farklı birleşimlerle dönmesidir. Bu yüzden her güne yeni kıyafet
 * uydurulmuyor: ülkenin ve mevsimin bavul listesinden bir **kapsül**
 * kuruluyor, günler o kapsülden dağıtılıyor. Parça tekrar ediyor, kombin
 * etmiyor.
 *
 * Kural tabanlı ve belirlenimci: aynı cevaplar + aynı gün sayısı her
 * zaman aynı planı veriyor. Ağ yok, ücretli servis yok.
 */

export interface DayOutfit {
  /** 1'den başlıyor. */
  day: number;
  setting: Setting;
  /** Giyilecek parçalar, kullanıcının dilinde. */
  pieces: string[];
  /** O güne düşen tek satırlık not; her günde olmayabilir. */
  note?: string;
}

/**
 * Bu ülke için plan kurulabilir mi?
 *
 * Altı ülkenin (Yunanistan, Portekiz, Vietnam, Arjantin, İskoçya,
 * İrlanda) henüz bavul listesi yok — `packingData` onları hiç
 * içermiyor. Plan uydurulmuyor: çağıran taraf bunu sorup kullanıcıya
 * dürüst bir cevap veriyor.
 */
export function hasOutfitPlan(countrySlug: string): boolean {
  return !!packingData[countrySlug];
}

/** En az bir gün, en çok iki hafta: ötesi liste olmaktan çıkıyor. */
export const MIN_DAYS = 1;
export const MAX_DAYS = 14;

type Piece = { label: string; cats: GarmentCategory[] };

/**
 * Kapsül: o ülke ve mevsim için yazılmış her parça, kullanıcının dilinde
 * etiketi ve giysi türüyle.
 *
 * Tür İngilizce etiketten hesaplanıyor (`categorise`), gösterilen etiket
 * ise seçili dilden. İki dizi konumsal eşleşiyor — bavul dosyalarının
 * kuralı bu, ve `countries.ts` ile aynı düzen.
 */
function capsule(countrySlug: string, month: number, a: Answers, lang: Lang) {
  const season = seasonForMonth(month, countrySlug);
  const pieces: Piece[] = [];

  const add = (list?: { en: string[] } & Partial<Record<Lang, string[]>>) => {
    if (!list) return;
    const labels = (list[lang] ?? list.en) as string[];
    list.en.forEach((en, i) => {
      const cats = categorise(en);
      // Tavsiye, bakım ve mayo kombin yuvasına girmiyor.
      const wearable = cats.filter(
        (c) => c !== "advice" && c !== "care" && c !== "swim",
      );
      if (wearable.length === 0) return;
      pieces.push({ label: labels?.[i] ?? en, cats: wearable });
    });
  };

  const own = packingData[countrySlug]?.[season];
  add(own);
  if (a.gender) add(genderedSeasonalExtras[a.gender][season]);

  // Ülkenin kendi listesi hiç yoksa plan kurulmuyor: eksiği kapatmak,
  // olmayan bir listeyi var göstermek anlamına gelemez.
  if (!own) return { season, pieces: [] };

  /**
   * Listede üst ya da alt yoksa mevsimin apaçık yarısı ekleniyor.
   * Sadece boş yuvaya: ülkenin kendi parçası varsa ona dokunulmuyor.
   */
  const has = (c: GarmentCategory) => pieces.some((p) => p.cats.includes(c));
  const basics = seasonBasics[season];
  if (!has("top") && !has("dress")) {
    pieces.push({ label: pick(basics.top, lang), cats: ["top"] });
  }
  if (!has("bottom") && !has("dress")) {
    pieces.push({ label: pick(basics.bottom, lang), cats: ["bottom"] });
  }

  return { season, pieces };
}

const of = (pieces: Piece[], cat: GarmentCategory) =>
  pieces.filter((p) => p.cats.includes(cat));

/**
 * Günün kombinine dış katman giriyor mu?
 *
 * Sonbahar ve kışta her gün; ilkbaharda akşam çıkışlarında. Yazın yalnızca
 * akşam, ve o da "serin olursa" diye değil — akşam kıyafeti bir katman
 * istiyor.
 */
function needsOuter(season: string, setting: Setting) {
  if (season === "winter" || season === "autumn") return true;
  if (season === "spring") return setting !== "casual";
  return setting === "evening";
}

export function buildOutfitPlan(
  a: Answers,
  days: number,
  lang: Lang,
): DayOutfit[] {
  const count = Math.max(MIN_DAYS, Math.min(MAX_DAYS, Math.floor(days)));
  const { season, pieces } = capsule(a.countrySlug, a.month, a, lang);
  if (pieces.length === 0) return [];

  const tops = of(pieces, "top");
  const dresses = of(pieces, "dress");
  const bottoms = of(pieces, "bottom");
  const outers = of(pieces, "outer");
  const shoes = of(pieces, "shoes");
  const bases = of(pieces, "base");
  const extras = [...of(pieces, "accessory"), ...of(pieces, "head")];

  const settings: Setting[] = a.settings.length > 0 ? a.settings : ["casual"];

  // Renk ve yerel kural notları: her güne değil, ilk günlere.
  const palette =
    a.undertone && a.contrast
      ? seasonPalettes[colourSeasonOf(a.undertone, a.contrast)]
      : undefined;
  const dressRule = getCountryTravel(a.countrySlug)?.etiquette?.[0];

  const plan: DayOutfit[] = [];
  const seen = new Set<string>();

  for (let i = 0; i < count; i++) {
    const setting = settings[i % settings.length];
    const pick_: string[] = [];

    /**
     * Her yuva farklı adımla ilerliyor. Hepsi `i % n` olsaydı listeler
     * birlikte dönerdi ve ikinci turda aynı kombin aynen tekrar ederdi;
     * farklı adımlar aynı parçaları başka başka eşleştiriyor.
     */
    const at = <T,>(list: T[], stride: number, offset = 0) =>
      list.length ? list[(i * stride + offset) % list.length] : undefined;

    // Elbise varsa gün aşırı elbiseye düşüyor: tek parça, üst+alt yerine.
    const useDress = dresses.length > 0 && i % 3 === 1;
    if (useDress) {
      pick_.push(at(dresses, 1)!.label);
    } else {
      const top = at(tops, 1);
      const bottom = at(bottoms, 2, 1);
      if (top) pick_.push(top.label);
      if (bottom) pick_.push(bottom.label);
    }

    if (season === "winter") {
      const base = at(bases, 1);
      if (base) pick_.push(base.label);
    }
    if (needsOuter(season, setting)) {
      const outer = at(outers, 1);
      if (outer) pick_.push(outer.label);
    }
    const shoe = at(shoes, 1);
    if (shoe) pick_.push(shoe.label);
    const extra = at(extras, 3, 2);
    if (extra) pick_.push(extra.label);

    /**
     * Aynı kombin iki kez çıkmasın. Kapsül küçükse (üç parça, on gün)
     * kaçınılmaz bir noktada tekrar olur; o zaman tekrar etmek, uydurma
     * bir parça eklemekten dürüst.
     */
    let signature = pick_.join("|");
    if (seen.has(signature) && bottoms.length > 1) {
      const alt = bottoms[(i * 2 + 2) % bottoms.length];
      const idx = pick_.findIndex((p) =>
        bottoms.some((b) => b.label === p),
      );
      if (idx >= 0 && alt.label !== pick_[idx]) {
        pick_[idx] = alt.label;
        signature = pick_.join("|");
      }
    }
    seen.add(signature);

    // Notlar: birinci gün renk, ikinci gün yerel giyim kuralı, sonra
    // ortam notu. Her güne not koymak notu gürültüye çeviriyor.
    let note: string | undefined;
    if (i === 0 && palette) {
      note = `${pick(palette.name, lang)} · ${palette.wear[lang].slice(0, 3).join(", ")}`;
    } else if (i === 1 && dressRule) {
      note = pick(dressRule.desc, lang);
    } else if (i === 2 || (i === 1 && !dressRule)) {
      note = pick(settingAdvice[setting].note, lang);
    }

    plan.push({ day: i + 1, setting, pieces: pick_, note });
  }

  return plan;
}
