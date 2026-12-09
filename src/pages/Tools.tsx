import { Link } from 'react-router'
import {
  Luggage,
  Sparkles,
  Crown,
  ChevronRight,
  Hourglass,
  Map as MapIcon,
  NotebookPen,
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n'
import SectionHeading from '@/components/SectionHeading'

export default function ToolsPage() {
  const { lang } = useApp()

  const items = [
    {
      to: '/map',
      icon: MapIcon,
      title: t('mapCard', lang),
      desc: t('mapStandfirst', lang),
    },
    {
      to: '/journal',
      icon: NotebookPen,
      title: t('journalCard', lang),
      desc: t('journalStandfirst', lang),
    },
    // "Stilini Bul" ile "Ne Giymeliyim" tek özellikte birleşti; iki
    // kart yerine bir kart. Bavul listesi hâlâ var ama artık reçetenin
    // çıktısı olarak, kendi başına bir araç olarak değil.
    {
      to: '/style',
      icon: Sparkles,
      title: t('rxTitle', lang),
      desc: t('rxSub', lang),
    },
    {
      to: '/packing',
      icon: Luggage,
      title: t('packingCard', lang),
      desc: t('packingCardDesc', lang),
    },
    {
      to: '/premium',
      icon: Crown,
      // Kart eskiden "Şehir Rehberleri" diyordu, çünkü /premium bir rehber
      // vitriniydi. Artık üyelik sayfası; kartın da onu söylemesi gerekiyor.
      title: t('premiumHeroTitle', lang),
      desc: t('premiumFeatureDesc', lang),
    },
    // Free, and the reason the app exists — so it sits with the rest.
    {
      to: '/time-travel',
      icon: Hourglass,
      title: t('timeTravel', lang),
      desc: t('timeTravelSubtitle', lang),
    },
  ]

  return (
    <div className="mx-auto max-w-md px-5 pb-[calc(7rem+var(--safe-bottom))] pt-[calc(2.5rem+var(--safe-top))]">
      <header>
        <p className="kicker">{t('appName', lang)}</p>
        <h1 className="mt-2.5 font-serif text-display font-semibold leading-[1.08] text-atlas-ink">
          {t('tools', lang)}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-atlas-muted">
          {t('toolsSubtitle', lang)}
        </p>
      </header>

      <div className="mt-9">
        {/* Kicker yok: başlığın üstünde tek başına duran sayı, bölümün
            adı sanılıyordu. */}
        <SectionHeading title={t('explore', lang)} />
        <div className="space-y-3">
          {items.map(({ to, icon: Icon, title, desc }, i) => (
            <Link
              key={to}
              to={to}
              style={{ animationDelay: `${i * 70}ms` }}
              className="tap animate-fade-up group flex items-start gap-4 rounded-2xl border border-atlas-line bg-atlas-surface p-5 shadow-card transition-shadow duration-300 hover:shadow-lift"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-atlas-clay/[0.09] text-atlas-clay">
                <Icon size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-title font-semibold leading-tight text-atlas-ink">
                    {title}
                  </h3>
                </div>
                <p className="mt-1 line-clamp-2 text-small leading-relaxed text-atlas-muted">
                  {desc}
                </p>
              </div>
              <ChevronRight
                size={18}
                className="mt-3 shrink-0 text-atlas-muted/50 transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
