import { Link, useLocation } from 'react-router'
import { Home, Heart, Compass, UserRound, Hourglass } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n'
import { cn } from '@/lib/utils'

/**
 * Yüzen hap biçiminde alt menü.
 *
 * Önceki sürüm ekranın tabanına yapışık, tam genişlikte, üstünde çizgi olan
 * bir şeritti ve her sekmenin altında etiketi vardı. Kullanıcının istediği
 * biçim bu değil: çubuk kenarlardan ayrılıyor, iki ucu yuvarlanıyor, buzlu
 * cam oluyor ve etiketler kalkıyor.
 *
 * Etiket gidince sekmenin ne olduğunu yalnızca simge söylüyor, o yüzden
 * beşi de tek anlamlı: ev, kum saati (dönem), pusula (araçlar), kalp
 * (koleksiyon), kişi (profil). Ad `aria-label` olarak duruyor; ekran
 * okuyucu ve erişilebilirlik denetimi hâlâ adı okuyor.
 *
 * Aktif sekme, arkasına kayarak gelen dolu bir hap ile işaretleniyor —
 * eskiden ikonun üstünde duran tek noktanın yerine.
 */
export default function BottomNav() {
  const { lang } = useApp()
  const { pathname } = useLocation()

  const items = [
    { to: '/', icon: Home, label: t('home', lang), active: pathname === '/' },
    {
      to: '/time-travel',
      icon: Hourglass,
      label: t('eras', lang),
      active: pathname.startsWith('/time-travel'),
    },
    {
      to: '/tools',
      icon: Compass,
      label: t('tools', lang),
      active:
        pathname.startsWith('/tools') ||
        pathname.startsWith('/packing') ||
        pathname.startsWith('/style') ||
        pathname.startsWith('/premium') ||
        pathname.startsWith('/guides'),
    },
    {
      to: '/favorites',
      icon: Heart,
      label: t('collection', lang),
      active: pathname === '/favorites',
    },
    { to: '/profile', icon: UserRound, label: t('profile', lang), active: pathname === '/profile' },
  ]

  return (
    <div
      // Dış katman tıklamayı yutmuyor: hapın solunda ve sağında kalan boşluk
      // altındaki sayfaya ait kalsın diye `pointer-events-none`.
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-5"
      style={{
        // Hap ev göstergesinin üstünde duruyor; güvenli alan payının üstüne
        // bir de kendi boşluğu biniyor ki tabana yapışmasın.
        paddingBottom: 'calc(var(--safe-bottom) + 0.625rem)',
        paddingLeft: 'var(--safe-left)',
        paddingRight: 'var(--safe-right)',
      }}
    >
      <nav
        aria-label={t('tools', lang)}
        className="pointer-events-auto mx-auto flex max-w-[21rem] items-center gap-1 rounded-full border border-white/40 bg-atlas-surface/75 p-1.5 shadow-lift backdrop-blur-2xl dark:border-white/10"
      >
        {items.map(({ to, icon: Icon, label, active }) => (
          <Link
            key={to}
            to={to}
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            className="tap relative flex h-12 flex-1 items-center justify-center rounded-full"
          >
            {/* Dolu hap: aktif sekmenin arkasında büyüyerek beliriyor. */}
            <span
              className={cn(
                'absolute inset-0 rounded-full bg-atlas-ink/[0.07] transition-all duration-300 ease-out dark:bg-white/10',
                active ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
              )}
              aria-hidden
            />
            <Icon
              size={23}
              strokeWidth={active ? 2.1 : 1.7}
              className={cn(
                'relative transition-colors duration-300',
                active ? 'text-atlas-ink' : 'text-atlas-muted',
              )}
            />
          </Link>
        ))}
      </nav>
    </div>
  )
}
