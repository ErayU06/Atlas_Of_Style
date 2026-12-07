import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ChevronLeft, Ban, Palette, Shirt, MapPin, Crown } from "lucide-react";
import { countries } from "@/data/countries";
import { monthNames } from "@/data/packing";
import { cutAdvice, settingAdvice, type CutPreference, type Setting, type Undertone, type Contrast } from "@/data/style-prescription";
import { buildPrescription, type Answers, type Prescription } from "@/lib/prescription";
import { useApp } from "@/context/AppContext";
import { usePremium } from "@/hooks/usePremium";
import { pick } from "@/types/country";
import { t } from "@/i18n";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Style Prescription — "Stilini Bul" ile "Ne Giymeliyim"in yerini alan
 * tek özellik.
 *
 * Kural tabanlı: hiçbir ücretli servis çağrılmıyor, ağa çıkılmıyor,
 * çevrimdışı çalışıyor. Motor `src/lib/prescription.ts`'te; burası
 * yalnızca soruları soruyor ve sonucu diziyor.
 *
 * **Sonuç cihazda kalıyor**, sunucuya gönderilmiyor. Alt ton ve kesim
 * tercihi kişisel veri; uygulamanın "cihazdaki veri cihazdan çıkmaz"
 * duruşunu bir stil testi için bozmaya değmez.
 *
 * Kilit: Premium olmayan kişi testi hiç başlatmıyor — onun yerine sabit
 * bir **örnek reçete** görüyor. Testi çözdürüp sonunda duvar göstermek
 * emeği boşa harcatırdı; hiçbir şey göstermemek de neyin satın alındığını
 * gizlerdi.
 */
type Step = "country" | "month" | "setting" | "vein" | "contrast" | "cut" | "done";
const ORDER: Step[] = ["country", "month", "setting", "vein", "contrast", "cut", "done"];
/** Hassas olanlar atlanabilir; nereye ve ne zaman zorunlu. */
const SKIPPABLE: Step[] = ["vein", "contrast", "cut"];

function Chip({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "tap rounded-full border px-4 py-2.5 text-small font-semibold transition-colors",
        on
          ? "border-atlas-clay bg-atlas-clay text-white shadow-card"
          : "border-atlas-line bg-atlas-surface text-atlas-body",
      )}
    >
      {children}
    </button>
  );
}

function Result({ rx, slug }: { rx: Prescription; slug: string }) {
  const { lang } = useApp();
  const block = (
    icon: React.ReactNode,
    title: string,
    items: string[],
    tint: string,
  ) =>
    items.length > 0 && (
      <section className="mt-7">
        <div className={cn("flex items-center gap-2", tint)}>
          {icon}
          <h2 className="font-serif text-title font-semibold leading-tight text-atlas-ink">
            {title}
          </h2>
        </div>
        <ul className="mt-3 space-y-2">
          {items.map((line, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span
                className={cn("mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-current", tint)}
                aria-hidden
              />
              <span className="min-w-0 text-body leading-snug text-atlas-body">
                {line}
              </span>
            </li>
          ))}
        </ul>
      </section>
    );

  return (
    <div>
      <p className="text-body leading-relaxed text-atlas-body">{rx.summary}</p>
      {rx.colourSeasonName && (
        <p className="mt-1.5 text-micro font-semibold uppercase tracking-[0.16em] text-atlas-clay">
          {rx.colourSeasonName}
        </p>
      )}
      {block(<Shirt size={16} />, t("rxRWear", lang), rx.wear, "text-atlas-clay")}
      {block(<Palette size={16} />, t("rxRColours", lang), rx.colours, "text-atlas-sage")}
      {block(<Ban size={16} />, t("rxRAvoid", lang), rx.avoid, "text-atlas-muted")}
      {block(<MapPin size={16} />, t("rxRLocal", lang), rx.localNotes, "text-atlas-sky")}
      <Button asChild variant="atlasSoft" size="pill" className="mt-8 w-full">
        <Link to={`/packing/${slug}`}>🧳 {t("rxToPacking", lang)}</Link>
      </Button>
    </div>
  );
}

export default function StylePrescriptionPage() {
  const { lang, styleGender } = useApp();
  const { isPremium, isChecking } = usePremium();
  const [step, setStep] = useState<Step>("country");
  const [a, setA] = useState<Partial<Answers>>({ settings: [] });

  /** Kilitli ekrandaki sabit örnek: kimsenin cevabından üretilmiyor. */
  const example = useMemo(
    () =>
      buildPrescription(
        {
          countrySlug: "japan",
          month: 9,
          settings: ["casual"],
          undertone: "cool",
          contrast: "high",
          cut: "straight",
          gender: null,
        },
        lang,
      ),
    [lang],
  );

  const rx = useMemo(
    () =>
      step === "done" && a.countrySlug != null && a.month != null
        ? buildPrescription(
            {
              countrySlug: a.countrySlug,
              month: a.month,
              settings: a.settings ?? [],
              undertone: a.undertone,
              contrast: a.contrast,
              cut: a.cut,
              gender: styleGender,
            },
            lang,
          )
        : null,
    [step, a, lang, styleGender],
  );

  const next = () => setStep(ORDER[Math.min(ORDER.indexOf(step) + 1, ORDER.length - 1)]);

  const header = (
    <header className="pt-[calc(1.25rem+var(--safe-top))]">
      <Link
        to="/tools"
        className="tap inline-flex items-center gap-1 text-small font-semibold text-atlas-muted"
      >
        <ChevronLeft size={15} className="rtl:rotate-180" />
        {t("tools", lang)}
      </Link>
      <div className="mt-4 flex items-center gap-2">
        <Crown size={15} className="text-atlas-gold" />
        <p className="kicker">{t("rxTitle", lang)}</p>
      </div>
    </header>
  );

  // ---- Kilitli: örnek reçete --------------------------------------
  if (!isPremium && !isChecking) {
    return (
      <div className="mx-auto max-w-md px-5 pb-[calc(7rem+var(--safe-bottom))]">
        {header}
        <h1 className="mt-2.5 font-serif text-section font-semibold leading-[1.12] text-atlas-ink">
          {t("rxLockedTitle", lang)}
        </h1>
        <p className="mt-2.5 text-body leading-relaxed text-atlas-muted">
          {t("rxLockedDesc", lang)}
        </p>
        <Button asChild variant="atlasGold" size="pill" className="mt-5 w-full">
          <Link to="/premium">{t("goPremium", lang)}</Link>
        </Button>
        {example && (
          <div className="mt-9 rounded-3xl border border-atlas-line bg-atlas-surface p-5 shadow-card">
            <p className="kicker">{t("rxExampleTag", lang)}</p>
            <div className="mt-3">
              <Result rx={example} slug="japan" />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-5 pb-[calc(7rem+var(--safe-bottom))]">
      {header}

      {step !== "done" && (
        <>
          <h1 className="mt-2.5 font-serif text-section font-semibold leading-[1.12] text-atlas-ink">
            {step === "country"
              ? t("rxQCountry", lang)
              : step === "month"
                ? t("rxQMonth", lang)
                : step === "setting"
                  ? t("rxQSetting", lang)
                  : step === "vein"
                    ? t("rxQVein", lang)
                    : step === "contrast"
                      ? t("rxQContrast", lang)
                      : t("rxQCut", lang)}
          </h1>
          {/* İlerleme: kaç soru kaldığı görünsün, test bitmeyecekmiş gibi
              hissettirmesin. */}
          <div className="mt-4 flex gap-1.5" aria-hidden>
            {ORDER.slice(0, -1).map((s, i) => (
              <span
                key={s}
                className={cn(
                  "h-1 flex-1 rounded-full transition-colors",
                  i <= ORDER.indexOf(step) ? "bg-atlas-clay" : "bg-atlas-line",
                )}
              />
            ))}
          </div>
        </>
      )}

      <div className="mt-6">
        {step === "country" && (
          <div className="flex flex-wrap gap-2">
            {countries.map((c) => (
              <Chip
                key={c.slug}
                on={a.countrySlug === c.slug}
                onClick={() => {
                  setA((v) => ({ ...v, countrySlug: c.slug }));
                  next();
                }}
              >
                {c.flag} {pick(c.name, lang)}
              </Chip>
            ))}
          </div>
        )}

        {step === "month" && (
          <div className="grid grid-cols-3 gap-2">
            {monthNames[lang].map((m, i) => (
              <Chip
                key={m}
                on={a.month === i}
                onClick={() => {
                  setA((v) => ({ ...v, month: i }));
                  next();
                }}
              >
                {m}
              </Chip>
            ))}
          </div>
        )}

        {step === "setting" && (
          <>
            <div className="flex flex-wrap gap-2">
              {(["casual", "work", "evening"] as Setting[]).map((s) => {
                const on = (a.settings ?? []).includes(s);
                return (
                  <Chip
                    key={s}
                    on={on}
                    onClick={() =>
                      setA((v) => ({
                        ...v,
                        settings: on
                          ? (v.settings ?? []).filter((x) => x !== s)
                          : [...(v.settings ?? []), s],
                      }))
                    }
                  >
                    {pick(settingAdvice[s].name, lang)}
                  </Chip>
                );
              })}
            </div>
            <Button
              variant="atlas"
              size="pill"
              className="mt-6 w-full"
              disabled={(a.settings ?? []).length === 0}
              onClick={next}
            >
              {t("rxNext", lang)}
            </Button>
          </>
        )}

        {step === "vein" && (
          <div className="flex flex-col gap-2">
            {(
              [
                ["warm", t("rxVeinGreen", lang)],
                ["cool", t("rxVeinBlue", lang)],
                ["neutral", t("rxVeinBoth", lang)],
              ] as [Undertone, string][]
            ).map(([k, label]) => (
              <Chip
                key={k}
                on={a.undertone === k}
                onClick={() => {
                  setA((v) => ({ ...v, undertone: k }));
                  next();
                }}
              >
                {label}
              </Chip>
            ))}
          </div>
        )}

        {step === "contrast" && (
          <div className="flex flex-col gap-2">
            {(
              [
                ["high", t("rxContrastHigh", lang)],
                ["low", t("rxContrastLow", lang)],
              ] as [Contrast, string][]
            ).map(([k, label]) => (
              <Chip
                key={k}
                on={a.contrast === k}
                onClick={() => {
                  setA((v) => ({ ...v, contrast: k }));
                  next();
                }}
              >
                {label}
              </Chip>
            ))}
          </div>
        )}

        {step === "cut" && (
          <div className="flex flex-col gap-2">
            {(Object.keys(cutAdvice) as CutPreference[]).map((k) => (
              <Chip
                key={k}
                on={a.cut === k}
                onClick={() => {
                  setA((v) => ({ ...v, cut: k }));
                  next();
                }}
              >
                {pick(cutAdvice[k].name, lang)}
              </Chip>
            ))}
          </div>
        )}

        {/* Hassas sorular atlanabilir. Atlanan soru reçeteyi bozmuyor,
            yalnızca o bölümü daraltıyor. */}
        {SKIPPABLE.includes(step) && (
          <button
            type="button"
            onClick={next}
            className="tap mt-6 block w-full text-center text-small font-semibold text-atlas-muted"
          >
            {t("rxSkip", lang)}
          </button>
        )}

        {step === "done" && rx && a.countrySlug && (
          <>
            <h1 className="font-serif text-section font-semibold leading-[1.12] text-atlas-ink">
              {t("rxTitle", lang)}
            </h1>
            <div className="mt-4">
              <Result rx={rx} slug={a.countrySlug} />
            </div>
            <button
              type="button"
              onClick={() => {
                setA({ settings: [] });
                setStep("country");
              }}
              className="tap mt-6 block w-full text-center text-small font-semibold text-atlas-muted"
            >
              {t("rxAgain", lang)}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
