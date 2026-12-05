import { useState } from "react";
import { Link } from "react-router";
import { CalendarDays, ArrowRight } from "lucide-react";
import type { MonthRating, TravelEntry } from "@/data/country-travel";
import { FIXED_ETIQUETTE_ICONS } from "@/data/travel-icons";
import { monthNames } from "@/data/packing";
import { pick, type Lang } from "@/types/country";
import { t } from "@/i18n";
import SmartImage from "@/components/SmartImage";
import TravelIcon from "@/components/TravelIcon";
import { cn } from "@/lib/utils";

/**
 * Gezi rehberinin üç içerik türü, üç ayrı biçim.
 *
 * Hepsi aynı kartta dizilince sayfa metin yığınına dönüyordu; ayrım kart
 * olup olmamasından değil, türlerin birbirine benzemesinden geliyordu.
 * Görgü renkle, yemek fotoğrafla, duraklar sırayla ayrılıyor.
 *
 * Ülke sayfası da şehir sayfası da buradan besleniyor, böylece iki yerde
 * iki ayrı liste biçimi sürüklenmiyor.
 */

/** Görgü notunun rengi: sabit üçlü kendi rengini alıyor, gerisi nötr. */
const ETQ_TINT = [
  { tint: "text-atlas-clay", wash: "bg-atlas-clay/10" },
  { tint: "text-atlas-sage", wash: "bg-atlas-sage/10" },
  { tint: "text-atlas-sky", wash: "bg-atlas-sky/10" },
] as const;
const ETQ_REST = { tint: "text-atlas-muted", wash: "bg-atlas-soft" };

/** Görgü: renkli rozet + metin. Fotoğraf yok, simge ve renk ayırıyor. */
export function EtiquetteList({
  entries,
  lang,
}: {
  entries: TravelEntry[];
  lang: Lang;
}) {
  return (
    <ul className="space-y-2">
      {entries.map((e, i) => {
        const { tint, wash } = ETQ_TINT[i] ?? ETQ_REST;
        // İlk üç not her ülkede aynı soruyu cevaplıyor, simgesi sırasından
        // geliyor. Sonrası konusuna göre veride yazılı; yazılmamışsa nötr
        // bir nokta düşüyor — eskiden hepsine konan yıldız değil.
        const icon = FIXED_ETIQUETTE_ICONS[i] ?? e.icon;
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
              {icon ? (
                <TravelIcon name={icon} size={17} />
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
              )}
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
 * Yemek: iki sütunlu kare ızgara, dokununca açılan metin.
 *
 * Önce tek sütun geniş fotoğraftı; sayfa yine yukarıdan aşağı okunan bir
 * şeye dönüyordu. İki sütunda ise açıklama — iki üç cümle — dar sütunda
 * üçüncü satırda kesiliyordu. İkisinin ortası: ızgarada yalnızca fotoğraf
 * ve ad duruyor, dokunulan kare iki sütunu birden kaplayıp metnini tam
 * gösteriyor. Hiçbir metin kırpılmıyor, hiçbir şey de okunmayı beklemiyor.
 *
 * Kare biçim ayrıca üretimi dörtte bire indiriyor: tek çağrıda 3×3 ızgara
 * üretilip dokuz kareye bölünebiliyor, geniş kadraj buna uymuyordu.
 */
export function FoodList({
  entries,
  lang,
}: {
  entries: TravelEntry[];
  lang: Lang;
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className="grid grid-cols-2 gap-2.5">
      {entries.map((e, i) => {
        const on = open === i;
        return (
          <li
            key={i}
            className={cn("animate-fade-up", on && "col-span-2")}
            style={{ animationDelay: `${Math.min(i, 6) * 50}ms` }}
          >
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(on ? null : i)}
              className="tap w-full overflow-hidden rounded-2xl border border-atlas-line bg-atlas-surface text-start shadow-card"
            >
              {e.image ? (
                <SmartImage
                  src={`/images/food/${e.image}.jpg`}
                  alt={pick(e.name, "en")}
                  ratio={on ? "story" : "square"}
                />
              ) : null}
              <div className="p-3">
                <h3 className="font-serif text-lead font-semibold leading-snug text-atlas-ink">
                  {pick(e.name, lang)}
                </h3>
                {on ? (
                  <p className="mt-1.5 text-small leading-[1.6] text-atlas-body">
                    {pick(e.desc, lang)}
                  </p>
                ) : (
                  <p className="mt-1 text-micro font-semibold uppercase tracking-[0.14em] text-atlas-clay">
                    {t("readMore", lang)}
                  </p>
                )}
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** Duraklar: fotoğraflı yatay satır, yemeğin biçimiyle karışmasın diye. */
export function PlaceList({
  entries,
  lang,
}: {
  entries: TravelEntry[];
  lang: Lang;
}) {
  return (
    <ol className="space-y-2.5">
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
            {/* Görseli olmayan kayıtta sıra numarası zaten soldaki kutuda
                duruyor; ikinci kez yazmak satırı iki numaralı yapıyordu. */}
            {e.image && (
              <p className="font-serif text-small font-semibold tabular-nums text-atlas-clay/70">
                {String(i + 1).padStart(2, "0")}
              </p>
            )}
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

const monthStyle: Record<MonthRating, string> = {
  ideal: "border-atlas-clay/50 bg-atlas-clay/15 text-atlas-ink",
  ok: "border-atlas-line bg-atlas-surface text-atlas-body",
  avoid: "border-atlas-line/60 bg-transparent text-atlas-muted/70",
};

/** Ay şeridi: on iki ay, üç durum, altında gerekçe. */
export function MonthStrip({
  months,
  bestMonth,
  note,
  packTo,
  lang,
}: {
  months: MonthRating[];
  bestMonth: number;
  note: string;
  packTo: string;
  lang: Lang;
}) {
  const names = monthNames[lang];
  return (
    <div>
      <ol className="grid grid-cols-3 gap-1.5">
        {months.map((rating, i) => {
          const best = i === bestMonth;
          return (
            <li
              key={i}
              className={cn(
                "rounded-xl border px-2 py-2 text-center text-small font-semibold leading-tight",
                monthStyle[rating],
                best && "ring-1 ring-atlas-clay"
              )}
            >
              {names[i]}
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
      <p className="mt-4 text-body leading-[1.65] text-atlas-body">{note}</p>
      <Link
        to={packTo}
        className="tap mt-5 flex items-center gap-3 rounded-2xl border border-atlas-clay/35 bg-atlas-clay/[0.06] p-4"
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
  );
}
