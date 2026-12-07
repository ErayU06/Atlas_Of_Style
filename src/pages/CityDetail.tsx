import { Fragment } from "react";
import { Link, useParams, useSearchParams, Navigate } from "react-router";
import { ChevronLeft, MapPin, Thermometer, Route } from "lucide-react";
import { getCity, cityImage } from "@/data/cities";
import { getGuide } from "@/data/guides";
import { isFreeCity } from "@/data/free-preview";
import { getCityProgramme, type CityEntry } from "@/data/city-programme";
import { countries } from "@/data/countries";
import { pick, type Lang } from "@/types/country";
import { useApp } from "@/context/AppContext";
import { t } from "@/i18n";
import PremiumGate from "@/components/PremiumGate";
import SmartImage from "@/components/SmartImage";
import SectionSwitcher, { type SectionTab } from "@/components/SectionSwitcher";
import { Button } from "@/components/ui/button";

/**
 * Şehir sayfası.
 *
 * Ülke sayfasıyla aynı dert vardı: iklim, rota, ne yapılır, ne yenir ve
 * nereye gidilir alt alta diziliyor, sayfa baştan sona okunacak bir metne
 * dönüyordu. Aynı çözüm: sayfa tek kalıyor, bölümler yapışkan şeritle
 * değişiyor ve seçim adres satırında tutuluyor.
 */
export default function CityDetailPage() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const { lang } = useApp();
  const city = getCity(slug ?? "");
  // Bu şehrin gün gün rotası var mı? Varsa sayfadan doğrudan linkleniyor;
  // daha önce rehberlere yalnızca Premium sayfasından girilebiliyordu.
  const guide = city ? getGuide(city.slug) : undefined;
  // Örnek şehir giriş duvarının dışında: kullanıcı neye kaydolduğunu görsün.
  const free = isFreeCity(slug);
  const programme = city ? getCityProgramme(city.slug) : undefined;
  const Gate = free ? Fragment : PremiumGate;
  const country = city
    ? countries.find(c => c.slug === city.countrySlug)
    : undefined;

  // Liste dört elemanlı ve her kare yeniden kurulması serbest; `useMemo`
  // ile sarmak derleyiciyi `programme` nesnesi üzerinde uyarıyor ve
  // bileşenin tamamının en iyilemeden düşmesine yol açıyordu.
  const tabs: SectionTab[] = [{ key: "story", label: t("tabStory", lang) }];
  if (programme?.doThere?.length)
    tabs.push({ key: "do", label: t("tabDo", lang) });
  if (programme?.food?.length)
    tabs.push({ key: "food", label: t("tabFood", lang) });
  if (programme?.places?.length)
    tabs.push({ key: "places", label: t("tabPlaces", lang) });

  if (!city || !country) return <Navigate to="/" replace />;

  const requested = params.get("b");
  const active = tabs.some(x => x.key === requested) ? requested! : "story";
  const select = (key: string) => {
    setParams(key === "story" ? {} : { b: key });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="mx-auto max-w-md pb-[calc(7rem+var(--safe-bottom))]">
      {/* ---- Hero plate -------------------------------------------------- */}
      <div className="relative">
        <SmartImage
          src={cityImage(city)}
          alt={`${city.name.en} everyday street style`}
          ratio="portrait"
          priority
        >
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25"
            aria-hidden
          />
        </SmartImage>

        <div className="absolute inset-x-5 top-[calc(1.25rem+var(--safe-top))] flex items-center justify-between">
          <Link
            to={`/country/${country.slug}`}
            className="tap flex items-center gap-1 rounded-full bg-atlas-surface/85 px-3 py-1.5 text-xs font-semibold text-atlas-body shadow-card backdrop-blur-md"
          >
            <ChevronLeft size={16} className="rtl:rotate-180" />
            {t("backToCountry", lang)}
          </Link>
        </div>

        {/* Ülke detayıyla aynı başlık dili: kil çizgi + ülke adı üstte,
            şehir adı altta, fotoğraftan gölgeyle ayrılmış. */}
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="flex items-center gap-2 text-micro font-semibold uppercase tracking-[0.28em] text-white/75">
            <span className="inline-block h-[2px] w-5 shrink-0 rounded-full bg-atlas-clay" />
            {pick(country.name, lang)}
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
            <span className="min-w-0">{pick(city.name, lang)}</span>
          </h1>
        </div>
      </div>

      <Gate>
        {tabs.length > 1 && (
          <div className="pt-3">
            <SectionSwitcher
              tabs={tabs}
              active={active}
              onSelect={select}
              label={t("sectionsLabel", lang)}
            />
          </div>
        )}

        <div className="animate-fade-in px-5 pt-6" key={active}>
          {active === "story" && (
            <>
              <h2 className="font-serif text-title font-semibold leading-snug text-atlas-ink">
                {pick(city.tagline, lang)}
              </h2>
              <p className="mt-3 text-body leading-[1.65] text-atlas-body">
                {pick(city.description, lang)}
              </p>

              {/* ---- Climate wall label --------------------------------- */}
              <div className="mt-7 flex items-start gap-3.5 rounded-2xl border border-atlas-line bg-atlas-surface p-5 shadow-card">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-atlas-clay/[0.09] text-atlas-clay">
                  <Thermometer size={18} />
                </span>
                <div>
                  <p className="kicker">{t("climateLabel", lang)}</p>
                  <p className="mt-1.5 text-body leading-relaxed text-atlas-body">
                    {pick(city.climate, lang)}
                  </p>
                </div>
              </div>

              {/* ---- Gün gün rota --------------------------------------
                  Rehberlere daha önce yalnızca Premium sayfasından
                  girilebiliyordu, yani İstanbul sayfasındaki kullanıcı
                  İstanbul rotasının varlığını göremiyordu. */}
              {guide && (
                <Link
                  to={`/guides/${guide.slug}`}
                  className="tap group mt-5 flex items-center gap-3.5 rounded-2xl border border-atlas-clay/25 bg-atlas-clay/[0.07] p-5 shadow-card transition-colors hover:bg-atlas-clay/[0.12]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-atlas-clay text-white">
                    <Route size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-lead font-semibold leading-tight text-atlas-ink">
                      {t("cityGuideCta", lang)}
                    </span>
                    <span className="mt-0.5 block text-small text-atlas-muted">
                      {t("cityGuideDesc", lang)}
                    </span>
                  </span>
                  <ChevronLeft
                    size={18}
                    className="shrink-0 rotate-180 text-atlas-clay transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-0 rtl:group-hover:-translate-x-0.5"
                  />
                </Link>
              )}

              {/* ---- Next steps ----------------------------------------- */}
              <div className="mt-7 space-y-3">
                <Button asChild variant="atlasSoft" size="pill" className="w-full">
                  <Link to={`/packing/${country.slug}`}>
                    🧳 {t("whatToWear", lang)}
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="atlasOutline"
                  size="pill"
                  className="w-full"
                >
                  <Link to={`/country/${country.slug}`}>
                    <MapPin size={15} />
                    {country.flag} {pick(country.name, lang)}
                  </Link>
                </Button>
              </div>
            </>
          )}

          {active === "do" && programme && (
            <CityList entries={programme.doThere} lang={lang} />
          )}
          {active === "food" && programme && (
            <CityList entries={programme.food} lang={lang} />
          )}
          {active === "places" && programme && (
            <CityList entries={programme.places} lang={lang} />
          )}

          {active !== "story" && (
            <p className="mt-6 px-0.5 text-micro leading-relaxed text-atlas-muted">
              {t("infoMayChange", lang)}
            </p>
          )}
        </div>
      </Gate>
    </div>
  );
}

/** Numaralı bir liste bölümü: ne yapılır, ne yenir, nereye gidilir. */
function CityList({ entries, lang }: { entries: CityEntry[]; lang: Lang }) {
  return (
    <ol className="space-y-2.5">
      {entries.map((e, i) => (
        <li
          key={i}
          className="animate-fade-up flex gap-3.5 overflow-hidden rounded-2xl border border-atlas-line bg-atlas-surface p-4 shadow-card"
          style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
        >
          {/* Görseli olan kayıtta fotoğraf, olmayanda sıra numarası.
              Bugün hiçbirinde yok; alan üretim başlayınca dolacak. */}
          {e.image ? (
            <SmartImage
              src={`/images/city/${e.image}.jpg`}
              alt={pick(e.name, "en")}
              ratio="square"
              className="-my-1 w-[72px] shrink-0 rounded-xl"
            />
          ) : (
            <span className="mt-0.5 shrink-0 font-serif text-sm font-semibold text-atlas-clay">
              {String(i + 1).padStart(2, "0")}
            </span>
          )}
          <div className="min-w-0">
            <h3 className="font-serif text-body font-semibold leading-snug text-atlas-ink">
              {pick(e.name, lang)}
            </h3>
            <p className="mt-1 text-small leading-relaxed text-atlas-body">
              {pick(e.desc, lang)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
