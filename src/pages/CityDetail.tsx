import { Fragment } from "react";
import { Link, useParams, Navigate } from "react-router";
import {
  ChevronLeft,
  MapPin,
  Thermometer,
  Route,
  Compass,
  UtensilsCrossed,
} from "lucide-react";
import { getCity, cityImage } from "@/data/cities";
import { getGuide } from "@/data/guides";
import { isFreeCity } from "@/data/free-preview";
import { getCityProgramme, type CityEntry } from "@/data/city-programme";
import { countries } from "@/data/countries";
import { pick } from "@/types/country";
import { useApp } from "@/context/AppContext";
import { t } from "@/i18n";
import PremiumGate from "@/components/PremiumGate";
import SmartImage from "@/components/SmartImage";
import { Button } from "@/components/ui/button";

export default function CityDetailPage() {
  const { slug } = useParams();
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

  if (!city || !country) return <Navigate to="/" replace />;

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
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/75">
            <span className="inline-block h-[2px] w-5 shrink-0 rounded-full bg-atlas-clay" />
            {pick(country.name, lang)}
          </p>
          <h1
            className="mt-2 flex items-start gap-2.5 font-serif text-[38px] font-semibold leading-[1.02]"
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
        {/* ---- Standfirst ---------------------------------------------- */}
        <div className="px-6 pt-7">
          <h2 className="font-serif text-[23px] font-semibold leading-snug text-atlas-ink">
            {pick(city.tagline, lang)}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-atlas-body">
            {pick(city.description, lang)}
          </p>
        </div>

        {/* ---- Climate wall label -------------------------------------- */}
        <div className="mt-7 px-5">
          <div className="flex items-start gap-3.5 rounded-2xl border border-atlas-line bg-atlas-surface p-5 shadow-card">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-atlas-clay/[0.09] text-atlas-clay">
              <Thermometer size={18} />
            </span>
            <div>
              <p className="kicker">{t("climateLabel", lang)}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-atlas-body">
                {pick(city.climate, lang)}
              </p>
            </div>
          </div>
        </div>

        {/* ---- Gün gün rota -------------------------------------------
            Rehberlere daha önce yalnızca Premium sayfasından girilebiliyordu,
            yani İstanbul sayfasındaki kullanıcı İstanbul rotasının varlığını
            göremiyordu. Rotası olan şehirde kart burada duruyor. */}
        {guide && (
          <div className="mt-7 px-5">
            <Link
              to={`/guides/${guide.slug}`}
              className="tap group flex items-center gap-3.5 rounded-2xl border border-atlas-clay/25 bg-atlas-clay/[0.07] p-5 shadow-card transition-colors hover:bg-atlas-clay/[0.12]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-atlas-clay text-white">
                <Route size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-serif text-[17px] font-semibold leading-tight text-atlas-ink">
                  {t("cityGuideCta", lang)}
                </span>
                <span className="mt-0.5 block text-[13px] text-atlas-muted">
                  {t("cityGuideDesc", lang)}
                </span>
              </span>
              <ChevronLeft
                size={18}
                className="shrink-0 rotate-180 text-atlas-clay transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-0 rtl:group-hover:-translate-x-0.5"
              />
            </Link>
          </div>
        )}

        {/* ---- Orada ne yapılır / ne yenir / nereye gidilir -------------
            Pivotun ana vaadi. Veri `city-programme.ts`'te ve orada yazılı
            yasal sınıra tabi: özel işletme adı yok, yalnızca kamuya açık
            yerler ve yemeğin kendisi. */}
        {programme && (
          <div className="mt-9 space-y-8 px-5">
            <ProgrammeSection
              icon={<Compass size={16} />}
              title={t("doThereTitle", lang)}
              entries={programme.doThere}
              lang={lang}
            />
            <ProgrammeSection
              icon={<UtensilsCrossed size={16} />}
              title={t("foodTitle", lang)}
              entries={programme.food}
              lang={lang}
            />
            <ProgrammeSection
              icon={<MapPin size={16} />}
              title={t("placesTitle", lang)}
              entries={programme.places}
              lang={lang}
            />
            <p className="px-0.5 text-[11px] leading-relaxed text-atlas-muted">
              {t("infoMayChange", lang)}
            </p>
          </div>
        )}

        {/* ---- Next steps ---------------------------------------------- */}
        <div className="mt-5 space-y-3 px-5">
          <Button asChild variant="atlasSoft" size="pill" className="w-full">
            <Link to={`/packing/${country.slug}`}>
              🧳 {t("whatToWear", lang)}
            </Link>
          </Button>
          <Button asChild variant="atlasOutline" size="pill" className="w-full">
            <Link to={`/country/${country.slug}`}>
              <MapPin size={15} />
              {country.flag} {pick(country.name, lang)}
            </Link>
          </Button>
        </div>
      </Gate>
    </div>
  );
}

/** Numaralı bir liste bölümü: ne yapılır, ne yenir, nereye gidilir. */
function ProgrammeSection({
  icon,
  title,
  entries,
  lang,
}: {
  icon: React.ReactNode;
  title: string;
  entries: CityEntry[];
  lang: Parameters<typeof pick>[1];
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
