import { Link, useParams, Navigate } from "react-router";
import { ChevronLeft, ArrowRight, CalendarDays, Camera } from "lucide-react";
import { countries } from "@/data/countries";
import { citiesByCountry } from "@/data/cities";
import { hasCountryPhotos } from "@/data/country-photos";
import {
  getCountryTravel,
  type MonthRating,
  type TravelEntry,
} from "@/data/country-travel";
import { monthNames } from "@/data/packing";
import { pick, type Lang, type LocalizedText } from "@/types/country";
import { useApp } from "@/context/AppContext";
import { t } from "@/i18n";
import SmartImage from "@/components/SmartImage";
import { cn } from "@/lib/utils";

/**
 * Gezi rehberinin görsel denemesi. `/demo-travel/:slug`.
 *
 * Mevcut sayfanın sorunu içerik değil doku: dört bin piksel boyunca on yedi
 * özdeş beyaz kart alt alta diziliyor ve göz görgü notunu yemekten ancak
 * başlığı okuyarak ayırabiliyor. Burada denenen üç şey var.
 *
 * 1. **Kart bir kapıdır.** Tıklayınca başka bir yere götürmeyen hiçbir şey
 *    kart değil. Görgü notları ve yemekler doğrudan kâğıdın üstünde, aralarına
 *    saç teli çizgi giriyor. Geriye kalan iki kart — bavul ve şehirler —
 *    böylece gerçekten kapı gibi duruyor.
 * 2. **İki bölüm, beş değil.** Sayfa "Gitmeden" ve "Gidince" diye ikiye
 *    ayrılıyor; ay şeridi ve görgü birincinin, yemek ve duraklar ikincinin
 *    altında. Beş eşit başlık yerine iki bölüm başlığı ve içlerinde küçük
 *    etiketler.
 * 3. **Sütunu bir kez kır.** İki bölümün arasına tam genişlik bir levha
 *    giriyor; sayfanın tek nefes aldığı yer orası.
 *
 * Yeni metinler onay gelene kadar burada duruyor: paylaşılan `i18n.ts`
 * henüz kabul edilmemiş bir deneme için kirletilmesin.
 */

const L = {
  chapterBefore: {
    tr: "Gitmeden",
    en: "Before you go",
    zh: "出发之前",
    hi: "जाने से पहले",
    es: "Antes de ir",
    ar: "قبل أن تذهب",
  },
  chapterThere: {
    tr: "Gidince",
    en: "Once you are there",
    zh: "到了之后",
    hi: "वहाँ पहुँचकर",
    es: "Una vez allí",
    ar: "حين تصل",
  },
  knowFirst: {
    tr: "Bilmen gerekenler",
    en: "What to know",
    zh: "需要知道的",
    hi: "जो जानना चाहिए",
    es: "Lo que conviene saber",
    ar: "ما ينبغي معرفته",
  },
} satisfies Record<string, LocalizedText>;

const monthStyle: Record<MonthRating, string> = {
  ideal: "border-atlas-clay/50 bg-atlas-clay/15 text-atlas-ink",
  ok: "border-atlas-line bg-atlas-surface text-atlas-body",
  avoid: "border-atlas-line/60 bg-transparent text-atlas-muted/70",
};

/** Bölüm başlığı. Sayfada en fazla iki kez; üstündeki kil çizgi onu ayırıyor. */
function Chapter({ n, title }: { n: string; title: string }) {
  return (
    <div className="px-5">
      <span className="block h-[3px] w-10 rounded-full bg-atlas-clay" />
      <div className="mt-4 flex items-baseline gap-3">
        <span className="font-serif text-title font-semibold text-atlas-clay/50">
          {n}
        </span>
        <h2 className="font-serif text-section font-semibold leading-tight text-atlas-ink">
          {title}
        </h2>
      </div>
    </div>
  );
}

/** Bölüm içindeki küçük etiket. Çizgisi yok — çizgi bölüm başlığının işareti. */
function RunIn({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-5 text-micro font-semibold uppercase tracking-[0.22em] text-atlas-clay">
      {children}
    </p>
  );
}

/**
 * Kâğıt üstü liste: kart yok, çerçeve yok, gölge yok. Satırları ayıran tek
 * şey saç teli bir çizgi; sol oluktaki numara ya da terim gözü aşağı indiriyor.
 */
function PaperList({
  entries,
  lang,
  numbered,
}: {
  entries: TravelEntry[];
  lang: Lang;
  numbered?: boolean;
}) {
  return (
    <ol className="mt-1">
      {entries.map((e, i) => (
        <li
          key={i}
          className="animate-fade-up border-b border-atlas-line/70 px-5 py-4 last:border-b-0"
          style={{ animationDelay: `${Math.min(i, 6) * 50}ms` }}
        >
          <div className="flex gap-3.5">
            {numbered && (
              <span className="mt-[3px] w-5 shrink-0 font-serif text-small font-semibold tabular-nums text-atlas-clay/70">
                {String(i + 1).padStart(2, "0")}
              </span>
            )}
            <div className="min-w-0">
              <h3 className="font-serif text-lead font-semibold leading-snug text-atlas-ink">
                {pick(e.name, lang)}
              </h3>
              <p className="mt-1.5 text-small leading-[1.6] text-atlas-body">
                {pick(e.desc, lang)}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function DemoTravelPage() {
  const { slug } = useParams();
  const { lang } = useApp();
  const country = countries.find(c => c.slug === (slug ?? "japan"));
  const travel = country ? getCountryTravel(country.slug) : undefined;

  if (!country) return <Navigate to="/demo-travel/japan" replace />;
  if (!travel) return <Navigate to="/demo-travel/japan" replace />;

  const months = monthNames[lang];
  const cityCount = citiesByCountry(country.slug).length;
  const plate = hasCountryPhotos(country.slug)
    ? `/images/${country.slug}-2.jpg`
    : undefined;

  return (
    <div className="mx-auto max-w-md pb-16">
      {/* ---- Başlık ------------------------------------------------------ */}
      <header className="px-5 pb-6 pt-[calc(1.25rem+var(--safe-top))]">
        <Link
          to={`/country/${country.slug}`}
          className="tap inline-flex items-center gap-1 text-small font-semibold text-atlas-muted"
        >
          <ChevronLeft size={15} className="rtl:rotate-180" />
          {pick(country.name, lang)}
        </Link>
        <h1 className="mt-4 flex items-start gap-2.5 font-serif text-display font-semibold leading-[1.05] text-atlas-ink">
          <span className="mt-0.5 shrink-0 text-title leading-none">
            {country.flag}
          </span>
          <span className="min-w-0">{t("travelTab", lang)}</span>
        </h1>
      </header>

      {/* ================= 01 · GİTMEDEN ================================= */}
      <Chapter n="01" title={pick(L.chapterBefore, lang)} />

      <div className="mt-6">
        <RunIn>{t("whenToGoTitle", lang)}</RunIn>
        <div className="mt-3 px-5">
          <ol className="grid grid-cols-3 gap-1.5">
            {travel.months.map((rating, i) => {
              const best = i === travel.bestMonth;
              return (
                <li
                  key={i}
                  className={cn(
                    "rounded-xl border px-2 py-2 text-center text-small font-semibold leading-tight",
                    monthStyle[rating],
                    best && "ring-1 ring-atlas-clay"
                  )}
                >
                  {months[i]}
                  {best && (
                    <span className="mt-0.5 block text-micro font-semibold uppercase tracking-[0.14em] text-atlas-clay">
                      {t("bestMonthLabel", lang)}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
          <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-micro text-atlas-muted">
            {(
              [
                ["ideal", t("monthIdeal", lang)],
                ["ok", t("monthOk", lang)],
                ["avoid", t("monthAvoid", lang)],
              ] as const
            ).map(([rating, label]) => (
              <li key={rating} className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "inline-block h-2.5 w-2.5 rounded-full border",
                    monthStyle[rating]
                  )}
                  aria-hidden
                />
                {label}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-body leading-[1.65] text-atlas-body">
            {pick(travel.whenNote, lang)}
          </p>
        </div>
      </div>

      {/* Kart, çünkü bir kapı. */}
      <div className="mt-6 px-5">
        <Link
          to={`/packing/${country.slug}`}
          className="tap flex items-center gap-3 rounded-2xl border border-atlas-clay/35 bg-atlas-clay/[0.06] p-4"
        >
          <CalendarDays size={18} className="shrink-0 text-atlas-clay" />
          <span className="min-w-0 flex-1 text-body font-semibold text-atlas-clay">
            {t("packForMonth", lang)}
          </span>
          <ArrowRight size={16} className="shrink-0 text-atlas-clay rtl:rotate-180" />
        </Link>
      </div>

      {travel.etiquette && travel.etiquette.length > 0 && (
        <div className="mt-9">
          <RunIn>{pick(L.knowFirst, lang)}</RunIn>
          <PaperList entries={travel.etiquette} lang={lang} />
        </div>
      )}

      {/* ---- Tam genişlik levha: sütunun tek kırıldığı yer --------------- */}
      {plate && (
        <figure className="mt-10">
          {/* Kaynağın kendi oranı 4:5. 16:10'a kırpınca figürün başı
              kadrajdan çıkıyordu; levha tam o yüzden var, kırpılmış bir
              gövde sütunu kırmıyor. */}
          <SmartImage
            src={plate}
            alt={`${country.name.en} everyday street style`}
            ratio="editorial"
          />
          {/* Altyazı olmadan baş kırpması kaza gibi duruyor; bu tek satır
              onu kasıtlı bir doku kadrajı yapıyor. */}
          <figcaption className="flex items-center gap-1.5 px-5 pt-2.5 text-micro font-semibold uppercase tracking-[0.22em] text-atlas-muted">
            <Camera size={12} />
            {t("everydayStyle", lang)} · {pick(country.name, lang)}
          </figcaption>
        </figure>
      )}

      {/* ================= 02 · GİDİNCE ================================== */}
      {(travel.food?.length || travel.doThere?.length) && (
        <>
          <div className="mt-10">
            <Chapter n="02" title={pick(L.chapterThere, lang)} />
          </div>

          {travel.food && travel.food.length > 0 && (
            <div className="mt-6">
              <RunIn>{t("foodTitle", lang)}</RunIn>
              <PaperList entries={travel.food} lang={lang} numbered />
            </div>
          )}

          {travel.doThere && travel.doThere.length > 0 && (
            <div className="mt-9">
              <RunIn>{t("doThereTitle", lang)}</RunIn>
              <PaperList entries={travel.doThere} lang={lang} numbered />
            </div>
          )}
        </>
      )}

      {cityCount > 0 && (
        <div className="mt-10 px-5">
          <Link
            to={`/country/${country.slug}`}
            className="tap flex items-center gap-3 rounded-2xl border border-atlas-line bg-atlas-surface p-4 shadow-card"
          >
            <span className="min-w-0 flex-1 text-body leading-relaxed text-atlas-body">
              {t("cityRoutesNote", lang)}
            </span>
            <span className="flex shrink-0 items-center gap-1 text-small font-semibold text-atlas-clay">
              {t("seeCities", lang)}
              <ArrowRight size={15} className="rtl:rotate-180" />
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
