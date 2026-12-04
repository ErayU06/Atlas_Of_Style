import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ChevronLeft, MapPin } from "lucide-react";
import { countries } from "@/data/countries";
import {
  MAP_WIDTH,
  MAP_HEIGHT,
  landPath,
  countryPoints,
} from "@/data/map-data";
import { pick } from "@/types/country";
import { useApp } from "@/context/AppContext";
import { t, regionLabel } from "@/i18n";
import SectionHeading from "@/components/SectionHeading";
import GeoStampButton from "@/components/GeoStampButton";
import { cn } from "@/lib/utils";

/**
 * Atlasın haritası: dünya silüeti ve üstünde ülke işaretleri.
 *
 * Döşeme sunucusuna bağlanmıyor. Çizim verisi `map-data.ts` içinde gömülü
 * geldiği için harita çevrimdışı da açılıyor, API anahtarı istemiyor ve
 * üçüncü tarafın kullanım sözleşmesine tabi değil.
 *
 * Damgalanmış ülke dolu, damgalanmamış boş işaretle gösteriliyor; böylece
 * harita pasaportun görsel karşılığı oluyor.
 */
export default function WorldMapPage() {
  const { lang, isDiscovered } = useApp();
  const [active, setActive] = useState<string | null>(null);

  const placed = useMemo(
    () => countries.filter(c => countryPoints[c.slug]),
    []
  );
  const visited = placed.filter(c => isDiscovered("country", c.slug)).length;
  const current = active ? placed.find(c => c.slug === active) : undefined;

  return (
    <div className="mx-auto max-w-md pb-[calc(7rem+var(--safe-bottom))]">
      <header className="px-5 pt-[calc(1.25rem+var(--safe-top))]">
        <Link
          to="/tools"
          className="tap inline-flex items-center gap-1 rounded-full border border-atlas-line bg-atlas-surface px-3 py-1.5 text-xs font-semibold text-atlas-body shadow-card"
        >
          <ChevronLeft size={16} className="rtl:rotate-180" />
          {t("tools", lang)}
        </Link>
        <p className="mt-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-atlas-muted">
          <span className="inline-block h-[2px] w-5 shrink-0 rounded-full bg-atlas-clay" />
          {t("mapKicker", lang)}
        </p>
        <h1 className="mt-2 font-serif text-[34px] font-semibold leading-[1.05] text-atlas-ink">
          {t("mapTitle", lang)}
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-atlas-body">
          {t("mapStandfirst", lang)}
        </p>
      </header>

      {/* ---- Harita ------------------------------------------------------ */}
      <div className="mt-6 px-3">
        <div className="overflow-hidden rounded-3xl border border-atlas-line bg-atlas-surface p-1 shadow-card">
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className="h-auto w-full"
            role="img"
            aria-label={t("mapTitle", lang)}
          >
            <path d={landPath} className="fill-atlas-soft" />
            {placed.map(c => {
              const [x, y] = countryPoints[c.slug];
              const on = isDiscovered("country", c.slug);
              const sel = active === c.slug;
              return (
                <g
                  key={c.slug}
                  onClick={() => setActive(sel ? null : c.slug)}
                  className="cursor-pointer"
                >
                  {/* Görünür nokta telefonda dokunmak için küçük; altındaki
                      saydam daire dokunma alanını büyütüyor. */}
                  <circle cx={x} cy={y} r={14} fill="transparent" />
                  <circle
                    cx={x}
                    cy={y}
                    r={sel ? 7 : 5}
                    className={cn(
                      "transition-all",
                      on
                        ? "fill-atlas-clay stroke-atlas-clay"
                        : "fill-atlas-surface stroke-atlas-muted"
                    )}
                    strokeWidth={2}
                  />
                  {sel && (
                    <circle
                      cx={x}
                      cy={y}
                      r={13}
                      className="fill-none stroke-atlas-clay"
                      strokeWidth={1.5}
                      opacity={0.6}
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Seçilen ülkenin kartı. Haritanın altında sabit duruyor ki
            işaretin üstünde balon açılıp parmağın altında kalmasın. */}
        <div className="mt-3 min-h-[76px]">
          {current ? (
            <Link
              to={`/country/${current.slug}`}
              className="animate-fade-up tap flex items-center gap-3 rounded-2xl border border-atlas-line bg-atlas-surface p-4 shadow-card"
            >
              <span className="text-2xl leading-none">{current.flag}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-serif text-[17px] font-semibold leading-snug text-atlas-ink">
                  {pick(current.name, lang)}
                </span>
                <span className="block text-[12px] text-atlas-muted">
                  {regionLabel(current.region, lang)}
                  {isDiscovered("country", current.slug)
                    ? ` · ${t("mapVisited", lang)}`
                    : ""}
                </span>
              </span>
              <MapPin size={16} className="shrink-0 text-atlas-clay" />
            </Link>
          ) : (
            <p className="px-1 pt-2 text-[13px] leading-relaxed text-atlas-muted">
              {t("mapHint", lang)}
            </p>
          )}
        </div>
      </div>

      {/* ---- Buradayım --------------------------------------------------- */}
      <div className="mt-6 px-5">
        <GeoStampButton />
      </div>

      {/* ---- Sayaç ve liste ---------------------------------------------- */}
      <section className="mt-8 px-5">
        <SectionHeading
          // Arapçada "8 / 25" çift yönlü metin kuralları yüzünden
          // "25 / 8" diye okunuyordu. İzole işaretleri (U+2066/U+2069)
          // bu parçayı soldan sağa bir bütün olarak sabitliyor.
          kicker={`\u2066${visited} / ${placed.length}\u2069`}
          title={t("mapProgress", lang)}
        />
        <div className="flex flex-wrap gap-1.5">
          {placed.map(c => {
            const on = isDiscovered("country", c.slug);
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => setActive(c.slug)}
                aria-pressed={active === c.slug}
                className={cn(
                  "tap rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors",
                  active === c.slug && "ring-1 ring-atlas-clay",
                  on
                    ? "border-atlas-clay/50 bg-atlas-clay/15 text-atlas-ink"
                    : "border-atlas-line bg-atlas-surface text-atlas-muted"
                )}
              >
                {c.flag} {pick(c.name, lang)}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
