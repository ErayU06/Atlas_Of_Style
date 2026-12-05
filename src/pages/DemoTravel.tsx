import { Link, useParams, Navigate } from "react-router";
import {
  ChevronLeft,
  ArrowRight,
  CalendarDays,
  Camera,
  Shirt,
  Handshake,
  Wallet,
  Sparkles,
} from "lucide-react";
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
 * Gezi rehberinin ikinci denemesi. `/demo-travel/:slug`.
 *
 * Birinci denemede her şeyi kâğıdın üstüne indirmiştim; kartlar gitti ama
 * sayfa bu sefer uzun bir metne döndü ve yemekle durak birbirinden
 * ayrılmıyordu. Sorun kart olup olmaması değilmiş: **üç farklı içerik aynı
 * biçimi paylaşıyor olması.**
 *
 * Burada üçü üç ayrı biçim alıyor:
 *
 * - **Görgü** — renkli rozet, fotoğraf yok. Üç sabit soru (giyim,
 *   selamlaşma, hesap) kendi renginden tanınıyor; göz aradığını okumadan
 *   buluyor.
 * - **Yemek** — iki sütunlu fotoğraf ızgarası. Yemek sayfadaki en görsel
 *   içerik, en görsel muameleyi o alıyor.
 * - **Duraklar** — fotoğraflı satır. Her birinin kendi resmi var ama
 *   yemeğin ızgarasıyla karışmıyor.
 *
 * Görseli olmayan kayıt metin olarak çıkıyor: yalnızca Japonya'nın tamamı
 * ve Türkiye'den iki yemek çekildi, gerisi onay beklerken boş kutu
 * göstermesin.
 *
 * Metinler onay gelene kadar burada; `i18n.ts` kabul edilmemiş bir deneme
 * taşımasın. Şimdilik yalnızca Türkçe ve İngilizce.
 */

const L = {
  chapterBefore: { tr: "Gitmeden", en: "Before you go" },
  chapterThere: { tr: "Gidince", en: "Once you are there" },
  knowFirst: { tr: "Bilmen gerekenler", en: "What to know" },
} satisfies Record<string, LocalizedText>;

const monthStyle: Record<MonthRating, string> = {
  ideal: "border-atlas-clay/50 bg-atlas-clay/15 text-atlas-ink",
  ok: "border-atlas-line bg-atlas-surface text-atlas-body",
  avoid: "border-atlas-line/60 bg-transparent text-atlas-muted/70",
};

/**
 * Görgü notlarının ilk üçü her ülkede aynı soruyu cevaplıyor, o yüzden
 * sırayla sabit bir simge ve renk alıyorlar. Dördüncüden sonrası yerel
 * âdet: nötr kalıyor ki sabit üçlü öne çıksın.
 */
const ETQ = [
  { icon: Shirt, tint: "text-atlas-clay", wash: "bg-atlas-clay/10" },
  { icon: Handshake, tint: "text-atlas-sage", wash: "bg-atlas-sage/10" },
  { icon: Wallet, tint: "text-atlas-sky", wash: "bg-atlas-sky/10" },
] as const;
const ETQ_REST = {
  icon: Sparkles,
  tint: "text-atlas-muted",
  wash: "bg-atlas-soft",
};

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

function RunIn({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-5 text-micro font-semibold uppercase tracking-[0.22em] text-atlas-clay">
      {children}
    </p>
  );
}

/** Görgü: renkli rozet + metin. Fotoğraf yok, renk ayırıyor. */
function EtiquetteList({
  entries,
  lang,
}: {
  entries: TravelEntry[];
  lang: Lang;
}) {
  return (
    <ul className="mt-3 space-y-2 px-5">
      {entries.map((e, i) => {
        const { icon: Icon, tint, wash } = ETQ[i] ?? ETQ_REST;
        return (
          <li
            key={i}
            className="animate-fade-up flex gap-3.5 rounded-2xl border border-atlas-line bg-atlas-surface p-3.5 shadow-card"
            style={{ animationDelay: `${Math.min(i, 6) * 50}ms` }}
          >
            <span
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                wash,
                tint
              )}
              aria-hidden
            >
              <Icon size={17} />
            </span>
            <div className="min-w-0">
              <h3 className="font-serif text-lead font-semibold leading-snug text-atlas-ink">
                {pick(e.name, lang)}
              </h3>
              <p className="mt-1 text-small leading-[1.6] text-atlas-body">
                {pick(e.desc, lang)}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Yemek: tek sütun, geniş fotoğraf, altında tam metin.
 *
 * Önce iki sütunlu ızgaraydı ve güzel duruyordu, ama açıklamalar iki üç
 * cümle; dar sütunda üçüncü satırda kesiliyor ve "Adı \"n…" gibi yarım
 * kalıyordu. Metin burada içeriğin kendisi, fragman değil, o yüzden
 * kırpılmıyor.
 */
function FoodList({ entries, lang }: { entries: TravelEntry[]; lang: Lang }) {
  return (
    <div className="mt-3 space-y-3.5 px-5">
      {entries.map((e, i) => (
        <article
          key={i}
          className="animate-fade-up overflow-hidden rounded-2xl border border-atlas-line bg-atlas-surface shadow-card"
          style={{ animationDelay: `${Math.min(i, 6) * 50}ms` }}
        >
          {e.image ? (
            <SmartImage
              src={`/images/food/${e.image}.jpg`}
              alt={pick(e.name, "en")}
              ratio="story"
            />
          ) : null}
          <div className="p-4">
            <div className="flex items-baseline gap-2.5">
              <span className="font-serif text-small font-semibold tabular-nums text-atlas-clay/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-title font-semibold leading-snug text-atlas-ink">
                {pick(e.name, lang)}
              </h3>
            </div>
            <p className="mt-1.5 text-small leading-[1.6] text-atlas-body">
              {pick(e.desc, lang)}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Duraklar: fotoğraflı satır. Yemeğin ızgarasıyla karışmasın diye yatay. */
function PlaceList({ entries, lang }: { entries: TravelEntry[]; lang: Lang }) {
  return (
    <ol className="mt-3 space-y-2.5 px-5">
      {entries.map((e, i) => (
        <li
          key={i}
          className="animate-fade-up flex gap-3.5 overflow-hidden rounded-2xl border border-atlas-line bg-atlas-surface p-2.5 shadow-card"
          style={{ animationDelay: `${Math.min(i, 6) * 50}ms` }}
        >
          {e.image ? (
            <SmartImage
              src={`/images/place/${e.image}.jpg`}
              alt={pick(e.name, "en")}
              ratio="square"
              className="w-[92px] shrink-0 rounded-xl"
            />
          ) : (
            <span className="flex h-[92px] w-[92px] shrink-0 items-center justify-center rounded-xl bg-atlas-soft font-serif text-title text-atlas-muted/40">
              {String(i + 1).padStart(2, "0")}
            </span>
          )}
          <div className="min-w-0 flex-1 py-1 pe-1">
            <p className="font-serif text-small font-semibold tabular-nums text-atlas-clay/70">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-0.5 font-serif text-lead font-semibold leading-snug text-atlas-ink">
              {pick(e.name, lang)}
            </h3>
            <p className="mt-1 text-small leading-[1.55] text-atlas-body">
              {pick(e.desc, lang)}
            </p>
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

  if (!country || !travel) return <Navigate to="/demo-travel/japan" replace />;

  const months = monthNames[lang];
  const cityCount = citiesByCountry(country.slug).length;
  const plate = hasCountryPhotos(country.slug)
    ? `/images/${country.slug}-2.jpg`
    : undefined;

  return (
    <div className="mx-auto max-w-md pb-16">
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

      <div className="mt-6 px-5">
        <Link
          to={`/packing/${country.slug}`}
          className="tap flex items-center gap-3 rounded-2xl border border-atlas-clay/35 bg-atlas-clay/[0.06] p-4"
        >
          <CalendarDays size={18} className="shrink-0 text-atlas-clay" />
          <span className="min-w-0 flex-1 text-body font-semibold text-atlas-clay">
            {t("packForMonth", lang)}
          </span>
          <ArrowRight
            size={16}
            className="shrink-0 text-atlas-clay rtl:rotate-180"
          />
        </Link>
      </div>

      {travel.etiquette && travel.etiquette.length > 0 && (
        <div className="mt-9">
          <RunIn>{pick(L.knowFirst, lang)}</RunIn>
          <EtiquetteList entries={travel.etiquette} lang={lang} />
        </div>
      )}

      {plate && (
        <figure className="mt-10">
          <SmartImage
            src={plate}
            alt={`${country.name.en} everyday street style`}
            ratio="editorial"
          />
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
              <FoodList entries={travel.food} lang={lang} />
            </div>
          )}

          {travel.doThere && travel.doThere.length > 0 && (
            <div className="mt-9">
              <RunIn>{t("doThereTitle", lang)}</RunIn>
              <PlaceList entries={travel.doThere} lang={lang} />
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
