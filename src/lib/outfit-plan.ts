import { packingData, seasonForMonth } from "@/data/packing";
import { packingExtended } from "@/data/packing-extended";
import { genderedSeasonalExtras } from "@/data/style-gender";
import { categorise, type GarmentCategory } from "@/data/garments";
import { getCountryTravel } from "@/data/country-travel";
import {
  colourSeasonOf,
  seasonBasics,
  seasonPalettes,
  settingAdvice,
  type CutPreference,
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

/** Renk atanan türler: yüze ve silüete yakın olanlar. */
const COLOURED: GarmentCategory[] = ["top", "dress", "bottom", "outer"];

/**
 * `toLocaleLowerCase` için dil etiketi. Türkçe'de şart: `I` harfi
 * aksi hâlde `i` oluyor ve "İnce" → "ince" yerine "i̇nce" çıkıyor.
 */
const LOCALE: Partial<Record<Lang, string>> = { tr: "tr-TR" };

type Piece = {
  label: string;
  cats: GarmentCategory[];
  /** Hangi ortamlara uygun; boş = hepsi. */
  settings: Setting[];
  /** Hangi kesim tercihine yakın; boş = hepsi. */
  cuts: CutPreference[];
};

/** Parça bu ortama uygun mu? Etiketi yoksa her ortama uygun sayılıyor. */
function suits(p: Piece, setting: Setting) {
  return !p.settings.length || p.settings.includes(setting);
}

/**
 * Yuvanın o gün için sıraya dizilmiş seçenekleri.
 *
 * **Ortam sert, kesim yumuşak.** Akşam yemeğine spor ayakkabı uygun
 * değildir; bu bir uygunluk meselesi, o yüzden ortama uymayan parça
 * havuzdan düşüyor. Kesim ise tercih: sevdiğin kesim öne alınıyor ama
 * sevmediğin tamamen elenmiyor.
 *
 * Bu ayrım şart. İkisi de eleyici olduğunda, akşama özgü parçalar
 * kullanıcının kesim tercihine uymadığı an havuzdan çıkıyordu ve geriye
 * yalnızca etiketsiz temel parçalar kalıyordu — yani "gündelik" ile
 * "akşam" birebir aynı kombini veriyordu.
 */
function preferring(list: Piece[], setting: Setting, cut?: CutPreference) {
  const pool = list.filter((p) => suits(p, setting));
  const usable = pool.length ? pool : list;
  if (!cut) return usable;
  const liked = usable.filter((p) => !p.cuts.length || p.cuts.includes(cut));
  const rest = usable.filter((p) => p.cuts.length && !p.cuts.includes(cut));
  return [...liked, ...rest];
}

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
      pieces.push({ label: labels?.[i] ?? en, cats: wearable, settings: [], cuts: [] });
    });
  };

  const own = packingData[countrySlug]?.[season];
  add(own);
  if (a.gender) add(genderedSeasonalExtras[a.gender][season]);

  /**
   * Genişletme katmanı: altı dili birlikte taşıyor ve her parçada ortam /
   * kesim etiketi var. Temel listeye ek geliyor, onun yerine geçmiyor.
   */
  for (const extra of packingExtended[countrySlug]?.[season] ?? []) {
    const cats = categorise(extra.label.en).filter(
      (c) => c !== "advice" && c !== "care" && c !== "swim",
    );
    if (!cats.length) continue;
    pieces.push({
      label: extra.label[lang] ?? extra.label.en,
      cats,
      settings: extra.settings,
      cuts: extra.cuts,
    });
  }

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
    pieces.push({ label: pick(basics.top, lang), cats: ["top"], settings: [], cuts: [] });
  }
  if (!has("bottom") && !has("dress")) {
    pieces.push({ label: pick(basics.bottom, lang), cats: ["bottom"], settings: [], cuts: [] });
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
     * Parçaya kişinin paletinden bir renk iliştiriyor.
     *
     * Renk gün ve yuva numarasına göre kayıyor, böylece aynı gömlek iki
     * ayrı günde iki ayrı renkte çıkıyor ve aynı gün içinde iki parça
     * aynı rengi almıyor. Palet yoksa (alt ton ya da kontrast atlandıysa)
     * etiket olduğu gibi kalıyor — uydurma renk yazılmıyor.
     *
     * Ayakkabı ve içlik renklendirilmiyor: paletin işi yüze yakın
     * parçalar, ve her ayakkabıyı boyamak listeyi gürültüye çeviriyor.
     */
    const colourOf = (p: Piece, slotIndex: number) => {
      const tones = palette?.wear[lang];
      if (!tones || !tones.length) return p.label;
      if (!p.cats.some((c) => COLOURED.includes(c))) return p.label;
      return `${tones[(i + slotIndex * 2) % tones.length]} ${p.label.toLocaleLowerCase(LOCALE[lang] ?? lang)}`;
    };

    /**
     * Her yuva farklı adımla ilerliyor. Hepsi `i % n` olsaydı listeler
     * birlikte dönerdi ve ikinci turda aynı kombin aynen tekrar ederdi;
     * farklı adımlar aynı parçaları başka başka eşleştiriyor.
     */
    const at = <T,>(list: T[], stride: number, offset = 0) =>
      list.length ? list[(i * stride + offset) % list.length] : undefined;

    /**
     * Yuva doldurma: önce o günün ortamına ve kişinin kesim tercihine
     * uyanlar süzülüyor, sonra o alt kümede gün numarasına göre
     * ilerleniyor. Yuvaların adımları asal seçildi (1, 2, 3, 5) — hepsi
     * aynı adımla dönseydi listeler birlikte döner ve ikinci turda aynı
     * kombin aynen tekrarlardı.
     */
    const slot = (
      list: Piece[],
      stride: number,
      offset = 0,
    ): Piece | undefined => at(preferring(list, setting, a.cut), stride, offset);

    // Elbise varsa gün aşırı elbiseye düşüyor: tek parça, üst+alt yerine.
    const useDress = dresses.length > 0 && i % 3 === 1;
    if (useDress) {
      pick_.push(colourOf(slot(dresses, 1)!, 0));
    } else {
      const top = slot(tops, 1);
      const bottom = slot(bottoms, 2, 1);
      if (top) pick_.push(colourOf(top, 0));
      if (bottom) pick_.push(colourOf(bottom, 1));
    }

    if (season === "winter") {
      const base = slot(bases, 1);
      if (base) pick_.push(base.label);
    }
    if (needsOuter(season, setting)) {
      const outer = slot(outers, 3);
      if (outer) pick_.push(colourOf(outer, 2));
    }
    const shoe = slot(shoes, 5, 1);
    if (shoe) pick_.push(shoe.label);
    const extra = slot(extras, 3, 2);
    if (extra) pick_.push(colourOf(extra, 3));

    /**
     * Aynı kombin iki kez çıkmasın. Kapsül küçükse (üç parça, on gün)
     * kaçınılmaz bir noktada tekrar olur; o zaman tekrar etmek, uydurma
     * bir parça eklemekten dürüst.
     */
    /**
     * Aynı kombin iki kez çıkmasın.
     *
     * Tekrar görülürse sırayla üst, alt ve dış katman yuvaları bir sonraki
     * seçeneğe kaydırılıyor; her kaydırmadan sonra imza yeniden
     * bakılıyor. Kapsül gerçekten tükendiyse (üç parça, on dört gün)
     * tekrar kaçınılmaz — o noktada tekrar etmek, uydurma bir parça
     * eklemekten dürüst.
     */
    let signature = pick_.join("|");
    if (seen.has(signature)) {
      const rotate: [Piece[], number][] = [
        [tops, 0],
        [bottoms, 1],
        [outers, 2],
      ];
      const previous = plan[plan.length - 1]?.pieces.join("|");
      for (const [list, slotIndex] of rotate) {
        if (!seen.has(signature)) break;
        const options = preferring(list, setting, a.cut);
        if (options.length < 2) continue;
        const idx = pick_.findIndex((label) =>
          options.some((o) => colourOf(o, slotIndex) === label),
        );
        if (idx < 0) continue;
        const original = pick_[idx];
        /**
         * Aday ancak **hiç görülmemiş** bir kombin veriyorsa kabul
         * ediliyor. Eskiden yalnızca "bir öncekinden farklı" aranıyordu;
         * iki seçenek arasında gidip gelen plan, bir önceki değil ama
         * iki önceki günün aynısı çıkıyordu.
         */
        let settled = false;
        for (let k = 1; k < options.length; k++) {
          const next = colourOf(options[(i + k) % options.length], slotIndex);
          if (next === original) continue;
          pick_[idx] = next;
          const candidate = pick_.join("|");
          if (!seen.has(candidate)) {
            signature = candidate;
            settled = true;
            break;
          }
        }
        if (settled) break;
        /**
         * Kapsül gerçekten tükendi: her kombin daha önce çıkmış. O zaman
         * en azından **bir önceki günün** aynısı olmasın — arka arkaya
         * tekrar, araya gün girmiş tekrardan çok daha göze batıyor.
         */
        pick_[idx] = original;
        for (let k = 1; k < options.length; k++) {
          const next = colourOf(options[(i + k) % options.length], slotIndex);
          if (next === original) continue;
          pick_[idx] = next;
          const candidate = pick_.join("|");
          if (candidate !== previous) {
            signature = candidate;
            break;
          }
          pick_[idx] = original;
        }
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
