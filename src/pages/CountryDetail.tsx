import { useEffect, useMemo } from "react";
import { Link, useParams, useSearchParams, Navigate } from "react-router";
import { ChevronLeft, Camera, ArrowRight } from "lucide-react";
import { countries } from "@/data/countries";
import { getCountrySignatures } from "@/data/country-signatures";
import { hasCountryPhotos } from "@/data/country-photos";
import { getCountryTravel } from "@/data/country-travel";
import { citiesByCountry } from "@/data/cities";
import { eras } from "@/data/eras";
import { pick } from "@/types/country";
import { useApp } from "@/context/AppContext";
import { t, regionLabel, sectionMeta } from "@/i18n";
import PremiumGate from "@/components/PremiumGate";
import SmartImage from "@/components/SmartImage";
import SectionSwitcher, { type SectionTab } from "@/components/SectionSwitcher";
import {
  EtiquetteList,
  FoodList,
  PlaceList,
  MonthStrip,
} from "@/components/TravelSections";
import FashionCard from "@/components/FashionCard";
import FavoriteButton from "@/components/FavoriteButton";
import { Button } from "@/components/ui/button";

/**
 * Ülke sayfası.
 *
 * Eskiden her şey tek sütunda alt alta diziliyordu — tanıtım, dönemler,
 * şehirler, imzalar, beş bölüm duvar metni, sonra ayrı bir sayfada yemek,
 * görgü ve duraklar. Açan kişi istediği bilgiye değil, uzun bir metnin
 * başına varıyordu.
 *
 * Şimdi sayfa tek: kapak sabit duruyor, altındaki şeritten bölüm
 * seçiliyor ve aynı anda yalnızca o bölüm açık. Sayfa bölünmedi, okuma
 * sırası bölündü.
 */
export default function CountryDetailPage() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const { lang, discover } = useApp();
  const country = countries.find(c => c.slug === slug);

  // Opening a country stamps the passport. Guarded on the slug so a re-render
  // never re-fires it.
  useEffect(() => {
    if (country) discover("country", country.slug);
  }, [country, discover]);

  const linkedEras = useMemo(
    () => (country ? eras.filter(e => e.countries.includes(country.slug)) : []),
    [country]
  );

  const travel = country ? getCountryTravel(country.slug) : undefined;
  const countryCities = country ? citiesByCountry(country.slug) : [];
  const signatures = country ? getCountrySignatures(country.slug) : undefined;

  /** Yalnızca içeriği olan bölüm şeride giriyor. */
  const tabs = useMemo<SectionTab[]>(() => {
    const list: SectionTab[] = [{ key: "story", label: t("tabStory", lang) }];
    if (signatures?.length)
      list.push({ key: "signatures", label: t("tabSignatures", lang) });
    if (travel) list.push({ key: "when", label: t("tabWhen", lang) });
    if (travel?.etiquette?.length)
      list.push({ key: "etiquette", label: t("tabEtiquette", lang) });
    if (travel?.food?.length)
      list.push({ key: "food", label: t("tabFood", lang) });
    if (travel?.doThere?.length)
      list.push({ key: "places", label: t("tabPlaces", lang) });
    if (countryCities.length)
      list.push({ key: "cities", label: t("tabCities", lang) });
    return list;
  }, [signatures, travel, countryCities.length, lang]);

  if (!country) return <Navigate to="/" replace />;

  const requested = params.get("b");
  const active = tabs.some(x => x.key === requested) ? requested! : "story";

  /**
   * Bölüm adres satırında tutuluyor ama ilk bölüm parametresiz kalıyor:
   * `/country/japan` ile `/country/japan?b=story` aynı yer, ikisi iki ayrı
   * adres gibi görünmesin.
   */
  const select = (key: string) => {
    setParams(key === "story" ? {} : { b: key });
    // Şerit yapışkan olduğu için sayfa ortasında bölüm değiştirmek
    // mümkün; yeni bölüm ortasından değil başından açılmalı.
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const others = countries.filter(c => c.slug !== country.slug).slice(0, 6);
  const img = (n: 1 | 2) => `/images/${country.slug}-${n}.jpg`;
  const imgAlt = `${country.name.en} everyday street style`;
  /**
   * Henüz fotoğraflanmamış ülkeler boş gri kutu göstermez: kahraman alan
   * tipografik bir panele düşer ve metnin ortasındaki levha atlanır.
   */
  const photographed = hasCountryPhotos(country.slug);

  return (
    <div className="mx-auto max-w-md pb-[calc(7rem+var(--safe-bottom))]">
      {/* ---- Hero plate -------------------------------------------------- */}
      <div className="relative">
        {photographed ? (
          <SmartImage src={img(1)} alt={imgAlt} ratio="portrait" priority>
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25"
              aria-hidden
            />
          </SmartImage>
        ) : (
          <div
            className="aspect-[5/4] bg-atlas-soft bg-gradient-to-br from-atlas-clay/25 via-atlas-soft to-atlas-surface"
            aria-hidden
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
          </div>
        )}

        <div className="absolute inset-x-5 top-[calc(1.25rem+var(--safe-top))] flex items-center justify-between">
          <Link
            to="/"
            className="tap flex items-center gap-1 rounded-full bg-atlas-surface/85 px-3 py-1.5 text-xs font-semibold text-atlas-body shadow-card backdrop-blur-md"
          >
            <ChevronLeft size={16} className="rtl:rotate-180" />
            {t("back", lang)}
          </Link>
          <FavoriteButton slug={country.slug} variant="glass" size={18} />
        </div>

        {/* Başlık bloğu: kil çizgi + bölge üstte, isim altta. Düz metin gibi
            durmasın diye iki katmanlı gölge ile fotoğraftan ayrılıyor. */}
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="flex items-center gap-2 text-micro font-semibold uppercase tracking-[0.28em] text-white/75">
            <span className="inline-block h-[2px] w-5 shrink-0 rounded-full bg-atlas-clay" />
            {regionLabel(country.region, lang)}
          </p>
          <h1
            className="mt-2 flex items-start gap-2.5 font-serif text-display font-semibold leading-[1.02]"
            style={{
              textShadow: "0 2px 18px rgba(0,0,0,.6), 0 0 48px rgba(0,0,0,.45)",
            }}
          >
            <span className="mt-1 shrink-0 text-2xl leading-none">
              {country.flag}
            </span>
            <span className="min-w-0">{pick(country.name, lang)}</span>
          </h1>
        </div>
      </div>

      {/* Uygulamanın asıl vaadi her bölümde elin altında kalıyor, bir
          sekmenin arkasına girmiyor. */}
      <div className="px-5 pt-5">
        <Button asChild variant="atlas" size="pill" className="w-full">
          <Link to={`/packing/${country.slug}`}>
            🧳 {t("whatToWear", lang)}
          </Link>
        </Button>
      </div>

      <div className="mt-4">
        <SectionSwitcher
          tabs={tabs}
          active={active}
          onSelect={select}
          label={t("sectionsLabel", lang)}
        />
      </div>

      <div className="animate-fade-in px-5 pt-6" key={active}>
        {active === "story" && (
          <>
            <h2 className="font-serif text-section font-semibold leading-snug text-atlas-ink">
              {pick(country.tagline, lang)}
            </h2>
            <p className="mt-3 text-body leading-[1.65] text-atlas-body">
              {pick(country.intro, lang)}
            </p>

            {country.sections.map((s, i) => {
              const meta = sectionMeta[s.key];
              return (
                <section key={s.key} className="mt-7">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-sm font-semibold text-atlas-clay">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif text-title font-semibold leading-tight text-atlas-ink">
                        {pick(meta.title, lang)}
                      </h3>
                      <p className="mt-0.5 text-micro font-semibold uppercase tracking-[0.2em] text-atlas-muted">
                        {pick(meta.subtitle, lang)}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3.5 text-body leading-[1.65] text-atlas-body">
                    {pick(s.text, lang)}
                  </p>
                </section>
              );
            })}

            {photographed && (
              <figure className="-mx-5 mt-8">
                <SmartImage src={img(2)} alt={imgAlt} ratio="editorial" />
                <figcaption className="flex items-center gap-1.5 px-5 pt-2.5 text-micro font-semibold uppercase tracking-[0.22em] text-atlas-muted">
                  <Camera size={12} />
                  {t("everydayStyle", lang)} · {pick(country.name, lang)}
                </figcaption>
              </figure>
            )}

            {linkedEras.length > 0 && (
              <section className="mt-9">
                <p className="kicker">{t("timeTravel", lang)}</p>
                <div className="no-scrollbar -mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-2">
                  {linkedEras.map((e, i) => (
                    <FashionCard
                      key={e.id}
                      to={`/time-travel/${e.id}`}
                      image={e.image}
                      imageAlt={`${e.label} fashion silhouette`}
                      size="sm"
                      ratio="portrait"
                      kicker={e.label}
                      title={pick(e.title, lang)}
                      index={i}
                      className="w-[140px] shrink-0"
                    />
                  ))}
                </div>
              </section>
            )}

            <section className="mt-9">
              <p className="kicker">{t("exploreByCountry", lang)}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {others.map(c => (
                  <Link
                    key={c.slug}
                    to={`/country/${c.slug}`}
                    className="tap flex items-center gap-2 rounded-full border border-atlas-line bg-atlas-surface px-4 py-2 text-sm text-atlas-body shadow-card transition-colors hover:border-atlas-clay/40"
                  >
                    <span>{c.flag}</span>
                    {pick(c.name, lang)}
                  </Link>
                ))}
              </div>
              <Link
                to="/time-travel"
                className="tap mt-5 flex items-center justify-center gap-1.5 text-xs font-semibold text-atlas-clay"
              >
                {t("timeTravelTitle", lang)}
                <ArrowRight size={14} className="rtl:rotate-180" />
              </Link>
            </section>
          </>
        )}

        {active === "signatures" && signatures && (
          <>
            <p className="text-body leading-relaxed text-atlas-body">
              {t("signaturesSub", lang)}
            </p>
            <ol className="mt-5 space-y-2.5">
              {signatures.map((sig, i) => (
                <li
                  key={i}
                  className="animate-fade-up flex gap-3.5 rounded-2xl border border-atlas-line bg-atlas-surface p-3.5 shadow-card"
                  style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
                >
                  {sig.image && (
                    <SmartImage
                      src={`/images/sig/${sig.image}.jpg`}
                      alt={pick(sig.name, lang)}
                      ratio="square"
                      className="w-[78px] shrink-0 rounded-xl"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lead font-semibold leading-snug text-atlas-ink">
                      {pick(sig.name, lang)}
                    </h3>
                    <p className="mt-0.5 text-micro font-semibold uppercase tracking-[0.14em] text-atlas-clay">
                      {pick(sig.era, lang)}
                    </p>
                    <p className="mt-1.5 text-small leading-relaxed text-atlas-body">
                      {pick(sig.desc, lang)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}

        {active === "when" && travel && (
          <MonthStrip
            months={travel.months}
            bestMonth={travel.bestMonth}
            note={pick(travel.whenNote, lang)}
            packTo={`/packing/${country.slug}`}
            lang={lang}
          />
        )}

        {active === "etiquette" && travel?.etiquette && (
          <EtiquetteList entries={travel.etiquette} lang={lang} />
        )}

        {active === "food" && travel?.food && (
          <FoodList entries={travel.food} lang={lang} />
        )}

        {active === "places" && travel?.doThere && (
          <PlaceList entries={travel.doThere} lang={lang} />
        )}

        {active === "cities" && countryCities.length > 0 && (
          <PremiumGate>
            <div className="flex flex-col gap-2.5">
              {countryCities.map((city, i) => (
                <FashionCard
                  key={city.slug}
                  variant="row"
                  to={`/city/${city.slug}`}
                  image={`/images/city-${city.slug}.jpg`}
                  imageAlt={`${city.name.en} ambiance`}
                  title={pick(city.name, lang)}
                  description={pick(city.tagline, lang)}
                  index={i}
                />
              ))}
            </div>
          </PremiumGate>
        )}
      </div>
    </div>
  );
}
