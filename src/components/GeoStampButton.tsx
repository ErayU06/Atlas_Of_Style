import { useState } from "react";
import { Crosshair, Loader2 } from "lucide-react";
import { countries } from "@/data/countries";
import { pick } from "@/types/country";
import { useApp } from "@/context/AppContext";
import { t } from "@/i18n";
import { cn } from "@/lib/utils";

type State =
  | { kind: "idle" }
  | { kind: "busy" }
  | { kind: "hit"; slug: string }
  | { kind: "miss" }
  | { kind: "denied" }
  | { kind: "failed" };

/**
 * "Buradayım" damgası.
 *
 * KONUM CİHAZDAN ÇIKMAZ. Koordinat yalnızca bu düğmeye basıldığında
 * isteniyor, hangi ülkeye düştüğü `src/lib/geo.ts` içinde telefonun
 * kendisinde hesaplanıyor, ve saklanan tek şey sonucu: pasaporta düşen
 * ülke. Enlem ve boylam hiçbir isteğe konmuyor, hiçbir yere yazılmıyor,
 * bu bileşenden dışarı bile çıkmıyor.
 *
 * Eşleştirme verisi (ülke sınırları) yarım megabayt; o yüzden statik değil
 * gecikmeli içe aktarılıyor. Uygulama açılırken yüklenmiyor, ancak bu
 * düğmeye basılırsa geliyor.
 */
export default function GeoStampButton({ className }: { className?: string }) {
  const { lang, discover, isDiscovered } = useApp();
  const [state, setState] = useState<State>({ kind: "idle" });

  const run = () => {
    if (state.kind === "busy") return;
    if (!("geolocation" in navigator)) {
      setState({ kind: "failed" });
      return;
    }
    setState({ kind: "busy" });
    navigator.geolocation.getCurrentPosition(
      async pos => {
        const { countryAt } = await import("@/lib/geo");
        const slug = countryAt(pos.coords.latitude, pos.coords.longitude);
        if (!slug) {
          setState({ kind: "miss" });
          return;
        }
        if (!isDiscovered("country", slug)) discover("country", slug);
        setState({ kind: "hit", slug });
      },
      err => {
        setState({
          kind: err.code === err.PERMISSION_DENIED ? "denied" : "failed",
        });
      },
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 },
    );
  };

  const hit =
    state.kind === "hit"
      ? countries.find(c => c.slug === state.slug)
      : undefined;

  const message =
    state.kind === "hit" && hit
      ? `${hit.flag} ${pick(hit.name, lang)} · ${t("geoStamped", lang)}`
      : state.kind === "miss"
        ? t("geoMiss", lang)
        : state.kind === "denied"
          ? t("geoDenied", lang)
          : state.kind === "failed"
            ? t("geoFailed", lang)
            : null;

  return (
    <div className={className}>
      <button
        type="button"
        onClick={run}
        disabled={state.kind === "busy"}
        className="tap flex w-full items-center justify-center gap-2 rounded-full border border-atlas-clay/45 px-5 py-3 text-[13px] font-semibold text-atlas-clay disabled:opacity-60"
      >
        {state.kind === "busy" ? (
          <Loader2 size={15} className="animate-spin" />
        ) : (
          <Crosshair size={15} />
        )}
        {t("geoStampCta", lang)}
      </button>

      {/* Hangi ülkede olduğun ekranda yazıyor ama hiçbir yere gönderilmiyor. */}
      <p
        aria-live="polite"
        className={cn(
          "mt-2 min-h-[18px] px-1 text-center text-[12px] leading-relaxed",
          state.kind === "hit" ? "text-atlas-clay" : "text-atlas-muted",
        )}
      >
        {message ?? t("geoHint", lang)}
      </p>
    </div>
  );
}
