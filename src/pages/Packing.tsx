import { useMemo, useState } from 'react'
import { Fragment } from 'react'
import { Link, useParams } from 'react-router'
import { ChevronLeft, Check, Luggage, MapPin, ArrowRight, Sparkles } from 'lucide-react'
import { countries } from '@/data/countries'
import { citiesByCountry, getCity } from '@/data/cities'
import { getPackingList, seasonForMonth, seasonNames, monthNames } from '@/data/packing'
import { genderedExtrasFor } from '@/data/style-gender'
import { getCityPackingList } from '@/data/packing-cities'
import { pick } from '@/types/country'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n'
import PremiumGate from '@/components/PremiumGate'
import { isFreePacking } from '@/data/free-preview'
import { cn } from '@/lib/utils'

/** One shared style for every horizontally-scrolling choice chip. */
function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'tap flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm transition-colors duration-200',
        active
          ? 'bg-atlas-clay font-semibold text-white shadow-card'
          : 'border border-atlas-line bg-atlas-surface text-atlas-body hover:border-atlas-clay/30',
      )}
    >
      {children}
    </button>
  )
}

export default function PackingPage() {
  const { slug } = useParams()
  const { lang, styleGender } = useApp()
  const [countrySlug, setCountrySlug] = useState(slug ?? 'turkiye')
  const [citySlug, setCitySlug] = useState<string | null>(null)
  const [month, setMonth] = useState(new Date().getMonth())

  const country = useMemo(
    () => countries.find((c) => c.slug === countrySlug) ?? countries[0],
    [countrySlug],
  )
  const countryCities = useMemo(() => citiesByCountry(country.slug), [country.slug])
  const city = citySlug ? getCity(citySlug) : undefined
  const needsCity = countryCities.length > 0

  const season = seasonForMonth(month, country.slug)
  const list = city
    ? getCityPackingList(city.slug, season, lang)
    : getPackingList(country.slug, season, lang)
  // A separate group rather than merged into the list above: the shared advice
  // is what the destination asks of anyone, and stays intact for a traveller
  // who did not answer the question.
  const extras = genderedExtrasFor(styleGender, season, lang)

  /**
   * Örnek ülkede duvar yok: `Fragment` de `PremiumGate` gibi yalnızca
   * children alıyor, o yüzden sarmalayıcıyı seçmek tek satır.
   */
  const Gate = isFreePacking(country.slug) ? Fragment : PremiumGate

  return (
    <div className="mx-auto max-w-md px-5 pb-[calc(7rem+var(--safe-bottom))] pt-[calc(1.5rem+var(--safe-top))]">
      <Link
        to="/tools"
        className="tap inline-flex items-center gap-1 rounded-full border border-atlas-line bg-atlas-surface px-3 py-1.5 text-xs font-semibold text-atlas-body shadow-card"
      >
        <ChevronLeft size={16} className="rtl:rotate-180" />
        {t('back', lang)}
      </Link>

      <header className="mt-5">
        <p className="kicker">{t('tools', lang)}</p>
        <h1 className="mt-2.5 font-serif text-display font-semibold leading-[1.08] text-atlas-ink">
          {t('packingTitle', lang)}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-atlas-muted">
          {t('packingSubtitle', lang)}
        </p>
      </header>

      {/* ---- Country ---------------------------------------------------- */}
      <p className="kicker mb-2.5 mt-7">{t('selectCountry', lang)}</p>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2">
        {countries.map((c) => (
          <Chip
            key={c.slug}
            active={countrySlug === c.slug}
            onClick={() => {
              setCountrySlug(c.slug)
              setCitySlug(null)
            }}
          >
            <span>{c.flag}</span>
            {pick(c.name, lang)}
          </Chip>
        ))}
      </div>

      {/* ---- City (when the country has any) ---------------------------- */}
      {needsCity && (
        <>
          <p className="kicker mb-2.5 mt-5">{t('selectCity', lang)}</p>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2">
            {countryCities.map((c) => (
              <Chip
                key={c.slug}
                active={citySlug === c.slug}
                onClick={() => setCitySlug(c.slug)}
              >
                <MapPin size={13} />
                {pick(c.name, lang)}
              </Chip>
            ))}
          </div>
        </>
      )}

      {/* ---- Month + result — Premium ----------------------------------- */}
      {/* Şehir seçimi zorunlu değil: seçilmediği sürece ülke listesi
          gösteriliyor. Eskiden şehri olan ülkelerde (Türkiye dahil) şehre
          dokunulana kadar hiçbir şey çıkmıyordu — sayfanın varsayılan hâli
          boştu. Liste zaten hazırdı, yalnızca gösterilmiyordu. */}
      <Gate>
          <>
            <div className="mb-2.5 mt-5 flex items-center gap-2">
              <p className="kicker">{t('selectMonth', lang)}</p>
            </div>
            <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2">
              {monthNames[lang].map((m, i) => (
                <Chip key={m} active={month === i} onClick={() => setMonth(i)}>
                  {m}
                </Chip>
              ))}
            </div>

            {/* Keyed so a new selection re-enters instead of swapping in place. */}
            <div
              key={`${country.slug}-${citySlug ?? ''}-${month}`}
              className="animate-fade-up mt-7 overflow-hidden rounded-3xl border border-atlas-line bg-atlas-surface shadow-card"
            >
              <div className="flex items-center gap-3.5 border-b border-atlas-line p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-atlas-clay/[0.09] text-atlas-clay">
                  <Luggage size={20} />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-serif text-title font-semibold leading-tight text-atlas-ink">
                    {country.flag} {city ? pick(city.name, lang) : pick(country.name, lang)}
                  </h2>
                  <p className="mt-0.5 text-micro font-medium text-atlas-muted">
                    {monthNames[lang][month]} · {seasonNames[season][lang]}
                  </p>
                </div>
              </div>
              <ul className="divide-y divide-atlas-line">
                {list.map((item, i) => (
                  <li
                    key={item}
                    style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                    className="animate-fade-in flex items-start gap-3 px-5 py-3.5 text-body leading-relaxed text-atlas-body"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-atlas-clay/[0.09] text-atlas-clay">
                      <Check size={12} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              {extras.length > 0 && (
                <div className="border-t border-atlas-line bg-atlas-clay/[0.04]">
                  <div className="flex items-baseline justify-between gap-3 px-5 pt-4">
                    <p className="kicker text-atlas-clay">{t('styleForYou', lang)}</p>
                  </div>
                  <ul className="mt-1 divide-y divide-atlas-line/60">
                    {extras.map((item, i) => (
                      <li
                        key={item}
                        style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                        className="animate-fade-in flex items-start gap-3 px-5 py-3.5 text-body leading-relaxed text-atlas-body"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-atlas-clay text-white">
                          <Sparkles size={11} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="px-5 pb-4 pt-2.5 text-micro leading-relaxed text-atlas-muted">
                    {t('styleForYouHint', lang)}
                  </p>
                </div>
              )}
            </div>
          </>
      </Gate>

      <Link
        to={city ? `/city/${city.slug}` : `/country/${country.slug}`}
        className="tap mt-5 flex items-center justify-center gap-2 rounded-full border border-dashed border-atlas-line bg-atlas-surface/60 py-3.5 text-sm font-medium text-atlas-muted transition-colors hover:border-atlas-clay/40 hover:text-atlas-body"
      >
        {city ? pick(city.name, lang) : pick(country.name, lang)}
        <ArrowRight size={15} className="rtl:rotate-180" />
      </Link>
    </div>
  )
}
