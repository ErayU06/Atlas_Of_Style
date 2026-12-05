import { Link, useParams, Navigate } from "react-router";
import {
  ChevronLeft,
  UtensilsCrossed,
  Compass,
  CalendarDays,
  ArrowRight,
  Handshake,
} from "lucide-react";
import { countries } from "@/data/countries";
import { citiesByCountry } from "@/data/cities";
import {
  getCountryTravel,
  type MonthRating,
  type TravelEntry,
} from "@/data/country-travel";
import { monthNames } from "@/data/packing";
import { pick, type Lang } from "@/types/country";
import { useApp } from "@/context/AppContext";
import { t } from "@/i18n";
import CountryTabs from "@/components/CountryTabs";
import SectionHeading from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

/** Ay kutusunun durumuna göre yüzeyi. Palet kil/mürekkep ekseninde kalıyor. */
const monthStyle: Record<MonthRating, string> = {
  ideal: "border-atlas-clay/50 bg-atlas-clay/15 text-atlas-ink",
  ok: "border-atlas-line bg-atlas-surface text-atlas-body",
  avoid: "border-atlas-line/60 bg-transparent text-atlas-muted/70",
};

export default function CountryTravelPage() {
  const { slug } = useParams();
  const { lang } = useApp();
  const country = countries.find(c => c.slug === slug);
  const travel = country ? getCountryTravel(country.slug) : undefined;

  // Gezi içeriği yazılmamışsa ülkenin stil sayfasına düşülür.
  if (!country) return <Navigate to="/" replace />;
  if (!travel) return <Navigate to={`/country/${country.slug}`} replace />;

  const months = monthNames[lang];
  /**
   * Şehri olan ülkelerde yemek ve duraklar burada değil, şehir
   * programında. Sayfa bu yüzden kısa kalıyor; başlık ve alttaki not
   * bunun eksiklik değil tercih olduğunu söylüyor.
   */
  const detailed = Boolean(travel.food?.length || travel.doThere?.length);
  const cityCount = citiesByCountry(country.slug).length;

  return (
    <div className="mx-auto max-w-md pb-[calc(7rem+var(--safe-bottom))]">
      {/* ---- Başlık: stil sayfasının aksine fotoğrafsız, dar bir şerit ---- */}
      <header className="bg-gradient-to-b from-atlas-clay/15 to-transparent px-5 pb-5 pt-[calc(1.25rem+var(--safe-top))]">
        <Link
          to={`/country/${country.slug}`}
          className="tap inline-flex items-center gap-1 rounded-full bg-atlas-surface/85 px-3 py-1.5 text-xs font-semibold text-atlas-body shadow-card backdrop-blur-md"
        >
          <ChevronLeft size={16} className="rtl:rotate-180" />
          {pick(country.name, lang)}
        </Link>

        <p className="mt-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-atlas-muted">
          <span className="inline-block h-[2px] w-5 shrink-0 rounded-full bg-atlas-clay" />
          {detailed ? t("travelKicker", lang) : t("travelKickerSeason", lang)}
        </p>
        <h1 className="mt-2 flex items-start gap-2.5 font-serif text-[34px] font-semibold leading-[1.05] text-atlas-ink">
          <span className="mt-0.5 shrink-0 text-xl leading-none">
            {country.flag}
          </span>
          <span className="min-w-0">{t("travelTab", lang)}</span>
        </h1>
      </header>

      <CountryTabs slug={country.slug} active="travel" lang={lang} />

      {/* ---- Ne zaman gidilir ------------------------------------------- */}
      <section className="mt-8 px-5">
        <SectionHeading
          kicker={t("whenToGoKicker", lang)}
          title={t("whenToGoTitle", lang)}
        />

        <ol className="grid grid-cols-3 gap-1.5" aria-label={t("whenToGoTitle", lang)}>
          {travel.months.map((rating, i) => {
            const best = i === travel.bestMonth;
            return (
              <li
                key={i}
                className={cn(
                  "rounded-xl border px-2 py-2 text-center text-[12px] font-semibold leading-tight",
                  monthStyle[rating],
                  best && "ring-1 ring-atlas-clay"
                )}
              >
                {months[i]}
                {best && (
                  <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.14em] text-atlas-clay">
                    {t("bestMonthLabel", lang)}
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-atlas-muted">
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

        <p className="mt-4 text-[15px] leading-[1.65] text-atlas-body">
          {pick(travel.whenNote, lang)}
        </p>

        <Link
          to={`/packing/${country.slug}`}
          className="tap mt-4 flex items-center justify-center gap-2 rounded-full border border-atlas-clay/45 px-5 py-3 text-[13px] font-semibold text-atlas-clay"
        >
          <CalendarDays size={15} />
          {t("packForMonth", lang)}
        </Link>
      </section>

      {/* ---- Kültür ve görgü ---------------------------------------------
          Ay şeridinden hemen sonra, çünkü ikisi de gitmeden önce bilinmesi
          gereken şeyler. Yemek ve duraklar ondan sonra geliyor. */}
      {travel.etiquette && travel.etiquette.length > 0 && (
        <div className="mt-10 px-5">
          <TravelSection
            icon={<Handshake size={17} />}
            title={t("etiquetteTitle", lang)}
            entries={travel.etiquette}
            lang={lang}
          />
        </div>
      )}

      {/* ---- Ne yenir ----------------------------------------------------
          Şehri olan ülkelerde bu iki bölüm yok: orada yemek ve duraklar
          şehir programında, şehir şehir anlatılıyor. */}
      {travel.food && travel.food.length > 0 && (
        <div className="mt-10 px-5">
          <TravelSection
            icon={<UtensilsCrossed size={17} />}
            title={t("foodTitle", lang)}
            entries={travel.food}
            lang={lang}
          />
        </div>
      )}

      {/* ---- Ne yapılır -------------------------------------------------- */}
      {travel.doThere && travel.doThere.length > 0 && (
        <div className="mt-10 px-5">
          <TravelSection
            icon={<Compass size={17} />}
            title={t("doThereTitle", lang)}
            entries={travel.doThere}
            lang={lang}
          />
        </div>
      )}

      {/* ---- Şehre yönlendirme ------------------------------------------
          Şehir listesini burada tekrarlamaz, ülke sayfasındaki bölüme
          gönderir. Metin iki hâle göre değişiyor: ülkenin kendi yemek ve
          durak listesi yoksa sayfanın neden burada bittiğini söyler, varsa
          şehirlerde ayrıca rota olduğunu haber verir. */}
      {cityCount > 0 && (
        <section className="mt-8 px-5">
          <Link
            to={`/country/${country.slug}`}
            className="tap flex items-center gap-3 rounded-2xl border border-atlas-line bg-atlas-surface p-4 shadow-card"
          >
            <span className="min-w-0 flex-1 text-[14px] leading-relaxed text-atlas-body">
              {t(detailed ? "cityRoutesNote" : "cityProgrammeNote", lang)}
            </span>
            <span className="flex shrink-0 items-center gap-1 text-[13px] font-semibold text-atlas-clay">
              {t("seeCities", lang)}
              <ArrowRight size={15} className="rtl:rotate-180" />
            </span>
          </Link>
        </section>
      )}
    </div>
  );
}

/** Numaralı liste bölümü — şehir programındaki düzenin ülke karşılığı. */
function TravelSection({
  icon,
  title,
  entries,
  lang,
}: {
  icon: React.ReactNode;
  title: string;
  entries: TravelEntry[];
  lang: Lang;
}) {
  return (
    <section>
      <div className="flex items-center gap-2 text-atlas-clay">
        {icon}
        <h2 className="font-serif text-[20px] font-semibold leading-tight text-atlas-ink">
          {title}
        </h2>
      </div>
      <div className="mt-3 h-px w-full bg-atlas-line" />
      <ol className="mt-3.5 space-y-2.5">
        {entries.map((e, i) => (
          <li
            key={i}
            className="animate-fade-up flex gap-3.5 rounded-2xl border border-atlas-line bg-atlas-surface p-4 shadow-card"
            style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
          >
            <span className="mt-0.5 shrink-0 font-serif text-sm font-semibold text-atlas-clay">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <h3 className="font-serif text-[16px] font-semibold leading-snug text-atlas-ink">
                {pick(e.name, lang)}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-atlas-body">
                {pick(e.desc, lang)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
