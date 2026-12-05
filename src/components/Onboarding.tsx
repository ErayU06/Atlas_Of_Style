import { useState } from "react";
import { monthNames } from "@/data/packing";
import { pick, type Lang } from "@/types/country";
import { t, regions } from "@/i18n";
import { Button } from "@/components/ui/button";

const SEEN_KEY = "aos-onboarded";

/** localStorage gizli pencerede ya da site verisi kapalıyken fırlatabiliyor. */
export function hasOnboarded(): boolean {
  try {
    return localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    // Okunamıyorsa görülmüş say: ekranı her açılışta göstermek, hiç
    // göstermemekten daha rahatsız edici.
    return true;
  }
}

function markOnboarded() {
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* Yazılamadıysa bu oturum için zaten kapanıyor. */
  }
}

interface OnboardingProps {
  lang: Lang;
  /**
   * Seçimler ana sayfaya veriliyor: bölge filtreyi kuruyor, ay seçilirse
   * "bu ay gidilecek yerler" bölümü o aya dönüyor. İkisi de atlanabilir.
   */
  onDone: (choice: { region: string; month: number | null }) => void;
}

/**
 * İlk açılışta bir kez görünen iki soruluk ekran.
 *
 * Yeni kullanıcı şimdiye kadar yirmi beş ülkelik bir ızgaraya düşüyordu ve
 * nereden tutacağına dair bir işaret yoktu. Burası onu somut bir yere
 * indiriyor: bir kıta ve bir ay. İkisi de zorunlu değil, çünkü uygulamayı
 * görmeden karar vermesi istenen bir soru cevapsız bırakılabilmeli.
 */
export default function Onboarding({ lang, onDone }: OnboardingProps) {
  const [region, setRegion] = useState("all");
  const [month, setMonth] = useState<number | null>(null);
  const months = monthNames[lang];

  const finish = (choice: { region: string; month: number | null }) => {
    markOnboarded();
    onDone(choice);
  };

  const chip = (active: boolean) =>
    `tap shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
      active
        ? "bg-atlas-clay text-white shadow-card"
        : "border border-atlas-line bg-atlas-surface text-atlas-muted hover:border-atlas-clay/30"
    }`;

  /**
   * Üst üste binen bir katman değil, kendi başına bir ekran: ana sayfa
   * onboarding açıkken başka hiçbir şey döndürmüyor. `position: fixed`
   * kullanmak yanlış olurdu — sayfa geçiş animasyonundaki transform fixed
   * için yeni bir kapsayıcı yaratıyor ve kutunun yüksekliği sıfıra iniyor.
   */
  return (
    <section
      aria-labelledby="ob-title"
      className="mx-auto flex min-h-screen max-w-md flex-col px-6 pb-[calc(7rem+var(--safe-bottom))] pt-[calc(3.5rem+var(--safe-top))]"
    >
      <div className="contents">
        <p className="kicker text-atlas-clay">{t("homeKicker", lang)}</p>
        <h1
          id="ob-title"
          className="mt-2 font-serif text-[32px] font-semibold leading-tight text-atlas-ink"
        >
          {t("obTitle", lang)}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-atlas-body">
          {t("obStandfirst", lang)}
        </p>

        <h2 className="mt-9 text-[13px] font-semibold uppercase tracking-[0.14em] text-atlas-muted">
          {t("obRegionQ", lang)}
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {regions.map(r => (
            <button
              key={r.key}
              onClick={() => setRegion(r.key)}
              aria-pressed={region === r.key}
              className={chip(region === r.key)}
            >
              {pick(r.label, lang)}
            </button>
          ))}
        </div>

        <h2 className="mt-8 text-[13px] font-semibold uppercase tracking-[0.14em] text-atlas-muted">
          {t("obMonthQ", lang)}
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={() => setMonth(null)}
            aria-pressed={month === null}
            className={chip(month === null)}
          >
            {t("obAnyMonth", lang)}
          </button>
          {months.map((name, i) => (
            <button
              key={name}
              onClick={() => setMonth(i)}
              aria-pressed={month === i}
              className={chip(month === i)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="mt-auto pt-10">
          <Button
            variant="atlas"
            size="pill"
            className="w-full"
            onClick={() => finish({ region, month })}
          >
            {t("obGo", lang)}
          </Button>
          <button
            onClick={() => finish({ region: "all", month: null })}
            className="tap mt-3 w-full py-2 text-center text-[13px] font-semibold text-atlas-muted"
          >
            {t("obSkip", lang)}
          </button>
        </div>
      </div>
    </section>
  );
}
