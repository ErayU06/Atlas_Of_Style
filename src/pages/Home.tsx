import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Search, Sparkles, CalendarCheck } from "lucide-react";
import { countries } from "@/data/countries";
import { hasCountryPhotos } from "@/data/country-photos";
import { cities, cityImage } from "@/data/cities";
import { countryOfTheWeek, cityOfTheWeek } from "@/data/weekly";
import { countryTravel } from "@/data/country-travel";
import { monthNames } from "@/data/packing";
import { pick, type Country } from "@/types/country";
import { useApp } from "@/context/AppContext";
import { t, regions, regionLabel } from "@/i18n";
import { searchAll, countHits, type SearchHit } from "@/lib/search";
import Onboarding, { hasOnboarded } from "@/components/Onboarding";
import FashionCard from "@/components/FashionCard";
import FavoriteButton from "@/components/FavoriteButton";
import FashionPassport from "@/components/FashionPassport";
import SectionHeading from "@/components/SectionHeading";
import SmartImage from "@/components/SmartImage";
import EmptyState from "@/components/EmptyState";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { Button } from "@/components/ui/button";

/**
 * Both rotations are resolved once, when the module loads. Reading the clock
 * during render is impure — and a session lasts minutes, so there is nothing
 * to gain from re-deriving them on every re-render.
 */
const STORY_OF_THE_WEEK = countryOfTheWeek();
const CITY_OF_THE_WEEK = cityOfTheWeek();
/** Saat de haftalık ve günlük dönüşümler gibi bir kez, modül yüklenirken. */
const THIS_MONTH = new Date().getMonth();

/**
 * Henüz fotoğraflanmamış ülkenin kartı boş kalmasın: "AS" monogramı yerine
 * bayrağın durduğu kil tonlu bir panel. Fotoğrafı olan ülkede undefined
 * döner, yani kart hiç değişmez.
 */
function flagPlate(c: Country) {
  if (hasCountryPhotos(c.slug)) return undefined;
  return (
    <div
      className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-atlas-clay/25 via-atlas-soft to-atlas-surface"
      aria-hidden
    >
      <span className="text-display leading-none opacity-85">{c.flag}</span>
    </div>
  );
}

/**
 * Görseli olmayan sonuçlar — imza, gezi kaydı, dönem — kart yerine satır
 * olarak çıkıyor. İmzanın 420px'lik küçük resmi var ama kart ölçeğinde
 * durmuyor; gezi kaydının ve dönemin hiç yok.
 */
function HitGroup({ label, hits }: { label: string; hits: SearchHit[] }) {
  if (hits.length === 0) return null;
  return (
    <div>
      <p className="kicker">{label}</p>
      <ul className="mt-2.5 space-y-2">
        {hits.map((h, i) => (
          <li
            key={h.id}
            className="animate-fade-up"
            style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
          >
            <Link
              to={h.to}
              className="tap group flex items-start gap-3 rounded-2xl border border-atlas-line bg-atlas-surface p-3.5 shadow-card transition-shadow hover:shadow-lift"
            >
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-body font-semibold leading-snug text-atlas-ink">
                  {h.title}
                </h3>
                <p className="mt-0.5 text-micro font-semibold uppercase tracking-[0.14em] text-atlas-clay">
                  {h.context}
                </p>
                <p className="mt-1.5 line-clamp-2 text-small leading-relaxed text-atlas-body">
                  {h.snippet}
                </p>
              </div>
              <ArrowRight
                size={15}
                className="mt-1 shrink-0 text-atlas-muted/50 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomePage() {
  const { lang, favorites, discovery } = useApp();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");
  /**
   * İlk açılış ekranı yalnızca hiç görülmediyse çıkar. Okuma bir kez, ilk
   * render'da yapılıyor; sonraki render'larda localStorage'a dönülmüyor.
   */
  const [showOnboarding, setShowOnboarding] = useState(() => !hasOnboarded());
  /**
   * "Bu ay gidilecek yerler" varsayılan olarak içinde bulunulan ayı gösterir;
   * ilk açılışta başka bir ay seçildiyse o aya kilitlenir.
   */
  const [month, setMonth] = useState(THIS_MONTH);

  /** Sorgu yokken ızgara: bölge filtresi uygulanmış ülke listesi. */
  const browseList = useMemo(
    () => countries.filter(c => region === "all" || c.region === region),
    [region]
  );

  /**
   * Sorgu varken arama ülke adıyla sınırlı değil: imzalar, gezi rehberi ve
   * dönemler de taranıyor. `searchAll` iki harften kısa sorguda boş döner,
   * böylece tek harfte bütün atlas listelenmez.
   */
  const results = useMemo(
    () => searchAll(query, lang, { region }),
    [query, lang, region]
  );
  const searching = query.trim().length >= 2;
  const total = countHits(results);

  /**
   * Seçili ayda gidilmesi ideal görünen ülkeler. Ay şeridi zaten yazılı
   * olduğu için bu bölüm yeni veri istemiyor; yalnızca mevcut veriyi
   * takvime bağlıyor. Bölge filtresine de uyuyor: ilk açılışta "Asya"
   * diyen birine Avrupa göstermek söylediğini yok saymak olurdu.
   */
  const inSeason = useMemo(
    () =>
      browseList.filter(c => countryTravel[c.slug]?.months[month] === "ideal"),
    [browseList, month]
  );

  // Same weekly / daily rotation the app already used, resolved at module load.
  const story = STORY_OF_THE_WEEK;
  const weekCity = CITY_OF_THE_WEEK;

  // Recently opened countries, newest first, minus the one already featured.
  const continueList = useMemo(
    () =>
      [...discovery.countries]
        .reverse()
        .filter(slug => slug !== story.slug)
        .map(slug => countries.find(c => c.slug === slug))
        .filter((c): c is (typeof countries)[number] => Boolean(c))
        .slice(0, 6),
    [discovery.countries, story.slug]
  );

  const favCountries = countries.filter(c => favorites.includes(c.slug));

  if (showOnboarding) {
    return (
      <Onboarding
        lang={lang}
        onDone={choice => {
          setRegion(choice.region);
          if (choice.month !== null) setMonth(choice.month);
          setShowOnboarding(false);
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-md pb-[calc(7rem+var(--safe-bottom))]">
      {/* ---- Hero: the first three seconds ------------------------------ */}
      <header className="relative">
        <SmartImage
          src="/images/eras/atlas-hero.jpg"
          alt="Three people in a gallery, each dressed in the clothes of a different decade"
          ratio="portrait"
          priority
        >
          {/* The plate dissolves into the page rather than ending on a hard
              edge, and the headline rides the blank wall at the top. */}
          <div
            className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-atlas-paper/80 via-atlas-paper/25 to-transparent"
            aria-hidden
          />
          <div
            className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-atlas-paper to-transparent"
            aria-hidden
          />
        </SmartImage>

        <div className="absolute inset-x-0 top-0 px-6 pt-[calc(1.75rem+var(--safe-top))]">
          <div className="flex items-start justify-between gap-3">
            <p className="kicker mt-1 text-atlas-clay">
              {t("homeKicker", lang)}
            </p>
            <LanguageSwitcher />
          </div>
          <h1 className="mt-3 max-w-[13ch] font-serif text-display font-semibold leading-[1.05] text-atlas-ink">
            {t("heroPromise", lang)}
          </h1>
        </div>

        <div className="relative -mt-3 px-6">
          <p className="max-w-[34ch] text-small leading-relaxed text-atlas-body">
            {t("heroSubtitle", lang)}
          </p>
          {/* Kapaktaki asıl düğme uygulamanın tek kendine özgü işine
              gidiyor: ülke ve ay seçip ne giyileceğini söyleyen sayfa.
              Dönemler alt menüde zaten var, ikincil bağlantı yeter. */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button asChild variant="atlas" size="pill">
              <Link to="/packing">
                🧳 {t("whatToWear", lang)}
                <ArrowRight size={16} className="rtl:rotate-180" />
              </Link>
            </Button>
            <Link
              to="/time-travel"
              className="tap text-small font-semibold text-atlas-clay"
            >
              {t("startTravelling", lang)}
            </Link>
          </div>
        </div>
      </header>

      {/* ---- Today's fashion story -------------------------------------- */}
      <section className="mt-9 px-5">
        <SectionHeading
          kicker={t("weekFashionKicker", lang)}
          title={t("todaysStory", lang)}
        />
        <FashionCard
          to={`/country/${story.slug}`}
          overhang
          image={`/images/${story.slug}-1.jpg`}
          imageAlt={`${story.name.en} everyday street style`}
          ratio="story"
          kicker={regionLabel(story.region, lang)}
          emblem={story.flag}
          title={pick(story.name, lang)}
          description={pick(story.tagline, lang)}
          cta={t("readStory", lang)}
          badge={
            <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-micro font-bold uppercase tracking-[0.16em] text-atlas-clay backdrop-blur">
              <Sparkles size={11} />
              {t("weekBadge", lang)}
            </span>
          }
          action={
            <FavoriteButton slug={story.slug} variant="glass" size={17} />
          }
        />
      </section>

      {/* ---- Bu ay gidilecek yerler --------------------------------------
          Ay şeridi 25 ülke için zaten yazılı; burası onu takvime bağlıyor.
          Yeni veri yok, yalnızca o verinin bugüne bakan yüzü. */}
      <section className="mt-10">
        <div className="px-5">
          <SectionHeading
            kicker={t("thisMonthKicker", lang)}
            title={monthNames[lang][month]}
          />
        </div>
        {inSeason.length > 0 ? (
          <div className="no-scrollbar -mt-1 flex gap-3 overflow-x-auto px-5 pb-2">
            {inSeason.map((c, i) => (
              <FashionCard
                key={c.slug}
                to={`/country/${c.slug}?b=when`}
                image={`/images/${c.slug}-1.jpg`}
                imageFallback={flagPlate(c)}
                imageAlt={`${c.name.en} everyday street style`}
                size="sm"
                ratio="portrait"
                kicker={regionLabel(c.region, lang)}
                title={pick(c.name, lang)}
                index={i}
                className="w-[138px] shrink-0"
              />
            ))}
          </div>
        ) : (
          <p className="px-5 text-body leading-relaxed text-atlas-body">
            {t("thisMonthEmpty", lang)}
          </p>
        )}
        {month !== THIS_MONTH && (
          <button
            onClick={() => setMonth(THIS_MONTH)}
            className="tap mt-2 flex items-center gap-1.5 px-5 text-small font-semibold text-atlas-clay"
          >
            <CalendarCheck size={14} />
            {monthNames[lang][THIS_MONTH]}
          </button>
        )}
      </section>

      {/* ---- Bu haftanın şehri -------------------------------------------
          Eskiden burada günlük dönen bir dönem kartı vardı; sekiz dönem
          bir haftada tükeniyor ve ikinci haftada tekrara düşüyordu.
          Şehir haftalık dönüyor ve 23 şehir beş ay sürüyor. */}
      <section className="mt-10 px-5">
        <SectionHeading
          kicker={t("weekCityKicker", lang)}
          title={t("weekCityTitle", lang)}
          action={{ to: "/map", label: t("mapCard", lang) }}
        />
        <FashionCard
          to={`/city/${weekCity.slug}`}
          image={cityImage(weekCity)}
          imageAlt={`${weekCity.name.en} everyday street style`}
          ratio="story"
          kicker={pick(
            countries.find(c => c.slug === weekCity.countrySlug)?.name ??
              weekCity.name,
            lang,
          )}
          title={pick(weekCity.name, lang)}
          description={pick(weekCity.tagline, lang)}
          cta={t("seeCity", lang)}
          badge={
            <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-micro font-bold uppercase tracking-[0.16em] text-atlas-clay backdrop-blur">
              <CalendarCheck size={11} />
              {t("weekBadge", lang)}
            </span>
          }
        />
      </section>

      {/* ---- Continue exploring ----------------------------------------- */}
      {continueList.length > 0 && (
        <section className="mt-10">
          <div className="px-5">
            <SectionHeading
              kicker={t("passport", lang)}
              title={t("continueExploring", lang)}
            />
          </div>
          <div className="no-scrollbar flex gap-3 overflow-x-auto px-5 pb-2">
            {continueList.map((c, i) => (
              <FashionCard
                key={c.slug}
                to={`/country/${c.slug}`}
                overhang
                image={`/images/${c.slug}-1.jpg`}
                imageFallback={flagPlate(c)}
                imageAlt={`${c.name.en} everyday street style`}
                size="sm"
                ratio="portrait"
                title={pick(c.name, lang)}
                index={i}
                className="w-[132px] shrink-0"
              />
            ))}
          </div>
        </section>
      )}

      {/* ---- Explore by country ----------------------------------------- */}
      <section className="mt-10 px-5">
        {/* Başlık arama sırasında yalan söylemesin: ızgara 25 ülkeyi
            listelerken "25 ülke", sonuç listelerken bulunan sayıyı der. */}
        <SectionHeading
          kicker={
            searching
              ? `${total} ${t("resultsCount", lang)}`
              : `${browseList.length} ${t("countriesCount", lang)}`
          }
          title={t("exploreByCountry", lang)}
        />

        <div className="relative">
          <Search
            size={17}
            className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-atlas-muted/60"
          />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder", lang)}
            aria-label={t("searchPlaceholder", lang)}
            className="w-full rounded-full border border-atlas-line bg-atlas-surface py-3 pe-4 ps-11 text-base md:text-sm text-atlas-ink shadow-card outline-none transition-colors placeholder:text-atlas-muted/70 focus:border-atlas-clay/50"
          />
        </div>

        <div className="no-scrollbar -mx-5 mt-3.5 flex gap-2 overflow-x-auto px-5 pb-1">
          {regions.map(r => (
            <button
              key={r.key}
              onClick={() => setRegion(r.key)}
              aria-pressed={region === r.key}
              className={`tap shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                region === r.key
                  ? "bg-atlas-clay text-white shadow-card"
                  : "border border-atlas-line bg-atlas-surface text-atlas-muted hover:border-atlas-clay/30"
              }`}
            >
              {pick(r.label, lang)}
            </button>
          ))}
        </div>

        {/* ---- Sonuçlar ------------------------------------------------
            Sorgu yokken bölge ızgarası, sorgu varken beş grupta sonuç.
            Ülke ve şehir kart olarak, imza / gezi / dönem satır olarak
            çıkıyor: ikincilerin kendi görseli kart ölçeğinde yok. */}
        {searching ? (
          total > 0 ? (
            <div className="mt-5 space-y-6">
              {results.country.length > 0 && (
                <div>
                  <p className="kicker">{t("countriesLabel", lang)}</p>
                  <div className="mt-2.5 grid grid-cols-2 gap-3">
                    {results.country.map((h, i) => {
                      const c = countries.find(x => `/country/${x.slug}` === h.to);
                      if (!c) return null;
                      return (
                        <FashionCard
                          key={h.id}
                          to={h.to}
                          overhang
                          image={`/images/${c.slug}-1.jpg`}
                          imageFallback={flagPlate(c)}
                          imageAlt={`${c.name.en} everyday street style`}
                          size="sm"
                          ratio="editorial"
                          kicker={regionLabel(c.region, lang)}
                          title={h.title}
                          index={i}
                          action={
                            <FavoriteButton
                              slug={c.slug}
                              variant="glass"
                              size={15}
                            />
                          }
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {results.city.length > 0 && (
                <div>
                  <p className="kicker">{t("citiesLabel", lang)}</p>
                  <div className="mt-2.5 space-y-2.5">
                    {results.city.map((h, i) => {
                      const city = cities.find(x => `/city/${x.slug}` === h.to);
                      return (
                        <FashionCard
                          key={h.id}
                          variant="row"
                          to={h.to}
                          image={city ? cityImage(city) : ""}
                          imageAlt={city ? `${city.name.en} ambiance` : h.title}
                          kicker={h.context}
                          title={h.title}
                          description={h.snippet}
                          index={i}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              <HitGroup
                label={t("signaturesLabel", lang)}
                hits={results.signature}
              />
              <HitGroup label={t("travelLabel", lang)} hits={results.travel} />
              <HitGroup label={t("erasLabel", lang)} hits={results.era} />
            </div>
          ) : (
            <EmptyState
              className="mt-5"
              illustration="search"
              title={t("noResultsTitle", lang)}
              description={t("noResults", lang)}
              action={
                <Button
                  variant="atlasSoft"
                  size="pill-sm"
                  onClick={() => {
                    setQuery("");
                    setRegion("all");
                  }}
                >
                  {t("browseCountries", lang)}
                </Button>
              }
            />
          )
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3">
            {browseList.map((c, i) => (
              <FashionCard
                key={c.slug}
                to={`/country/${c.slug}`}
                overhang
                image={`/images/${c.slug}-1.jpg`}
                imageFallback={flagPlate(c)}
                imageAlt={`${c.name.en} everyday street style`}
                size="sm"
                ratio="editorial"
                kicker={regionLabel(c.region, lang)}
                title={pick(c.name, lang)}
                index={i}
                action={
                  <FavoriteButton slug={c.slug} variant="glass" size={15} />
                }
              />
            ))}
          </div>
        )}
      </section>

      {/* ---- Your collection -------------------------------------------- */}
      <section className="mt-11 px-5">
        <SectionHeading
          kicker={t("collection", lang)}
          title={t("yourCollection", lang)}
          action={
            favCountries.length > 0
              ? { to: "/favorites", label: t("viewAll", lang) }
              : undefined
          }
        />
        {favCountries.length > 0 && (
          <div className="no-scrollbar -mx-5 mb-4 flex gap-3 overflow-x-auto px-5 pb-2">
            {favCountries.slice(0, 6).map((c, i) => (
              <FashionCard
                key={c.slug}
                to={`/country/${c.slug}`}
                overhang
                image={`/images/${c.slug}-1.jpg`}
                imageFallback={flagPlate(c)}
                imageAlt={`${c.name.en} everyday street style`}
                size="sm"
                ratio="portrait"
                title={pick(c.name, lang)}
                index={i}
                className="w-[132px] shrink-0"
              />
            ))}
          </div>
        )}
        <FashionPassport variant="preview" />
      </section>

      <footer className="mt-10 px-5 text-center text-micro text-atlas-muted">
        {t("footer", lang)}
      </footer>
    </div>
  );
}
