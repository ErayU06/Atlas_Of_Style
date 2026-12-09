import { useState } from 'react'
import { Link } from 'react-router'
import {
  Heart,
  StickyNote,
  LogOut,
  UserRound,
  ShieldCheck,
  Trash2,
  Hourglass,
  Crown,
  Monitor,
  Moon,
  Sun, LifeBuoy} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { useAuth } from '@/hooks/useAuth'
import { trpc } from '@/providers/trpc'
import { usePremium } from '@/hooks/usePremium'
import { useTheme } from '@/hooks/useThemeMode'
import { t } from '@/i18n'
import SectionHeading from '@/components/SectionHeading'
import FashionPassport from '@/components/FashionPassport'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

/** Small stat plate used in the identity row. */
function Stat({
  icon,
  value,
  label,
  to,
}: {
  icon: React.ReactNode
  value: number
  label: string
  to?: string
}) {
  const body = (
    <>
      <span className="text-atlas-clay">{icon}</span>
      <p className="mt-2 font-serif text-section font-semibold leading-none text-atlas-ink">
        {value}
      </p>
      <p className="mt-1.5 text-micro leading-tight text-atlas-muted">{label}</p>
    </>
  )
  const className =
    'flex flex-1 flex-col items-center rounded-2xl border border-atlas-line bg-atlas-surface p-4 text-center shadow-card'

  return to ? (
    <Link to={to} className={cn(className, 'tap')}>
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  )
}

/**
 * E-postası olmayan hesaba e-posta ekleten kart.
 *
 * Kayıt ekranı e-postayı sormadan açılmış hesaplar var; zorunlu tutup
 * onları dışarıda bırakmak yerine burada isteniyor. "Sonra" denince bir
 * hafta görünmüyor — her açılışta çıkan bir kart ricadan çok dayatmadır.
 */
const LATER_KEY = 'aos-email-later'
const LATER_MS = 7 * 24 * 60 * 60 * 1000

function AddEmailCard() {
  const { lang } = useApp()
  const [value, setValue] = useState('')
  const [done, setDone] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const [hidden, setHidden] = useState(() => {
    try {
      const until = Number(localStorage.getItem(LATER_KEY) ?? 0)
      return Number.isFinite(until) && until > Date.now()
    } catch {
      return false
    }
  })

  const utils = trpc.useUtils()
  const save = trpc.auth.setEmail.useMutation({
    onSuccess: () => {
      setDone(true)
      void utils.auth.me.invalidate()
    },
    onError: (err) =>
      setProblem(
        err.message === 'email_taken'
          ? t('errEmailTaken', lang)
          : t('errEmailFormat', lang),
      ),
  })

  if (hidden) return null

  if (done) {
    return (
      <div className="mt-4 rounded-3xl border border-atlas-sage/30 bg-atlas-sage/[0.08] p-5">
        <p className="text-small font-semibold text-atlas-ink">
          {t('addEmailDone', lang)}
        </p>
      </div>
    )
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setProblem(null)
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value.trim())) {
      setProblem(t('errEmailFormat', lang))
      return
    }
    save.mutate({ email: value.trim().toLowerCase() })
  }

  return (
    <form
      onSubmit={submit}
      className="mt-4 rounded-3xl border border-atlas-line bg-atlas-surface p-5 shadow-card"
    >
      <p className="font-serif text-lead font-semibold text-atlas-ink">
        {t('addEmailTitle', lang)}
      </p>
      <p className="mt-1.5 text-small leading-relaxed text-atlas-muted">
        {t('addEmailDesc', lang)}
      </p>
      <input
        type="email"
        inputMode="email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={t('email', lang)}
        autoCapitalize="none"
        autoCorrect="off"
        className="mt-3.5 w-full rounded-full border border-atlas-line bg-atlas-paper py-3 px-4 text-base md:text-sm text-atlas-ink outline-none placeholder:text-atlas-muted/70 focus:border-atlas-clay/50"
      />
      {problem && (
        <p role="alert" className="mt-2 text-small text-destructive">
          {problem}
        </p>
      )}
      <div className="mt-3.5 flex gap-2.5">
        <Button type="submit" variant="atlas" size="pill-sm" disabled={save.isPending}>
          {t('addEmailSave', lang)}
        </Button>
        <Button
          type="button"
          variant="atlasOutline"
          size="pill-sm"
          onClick={() => {
            try {
              localStorage.setItem(LATER_KEY, String(Date.now() + LATER_MS))
            } catch {
              /* depolama kapalıysa yalnızca bu oturumda gizlenir */
            }
            setHidden(true)
          }}
        >
          {t('addEmailLater', lang)}
        </Button>
      </div>
    </form>
  )
}

function ThemePicker() {
  const { lang } = useApp()
  const { theme, setTheme } = useTheme()

  const options = [
    { key: 'light', icon: Sun, label: t('themeLight', lang) },
    { key: 'dark', icon: Moon, label: t('themeDark', lang) },
    { key: 'system', icon: Monitor, label: t('themeSystem', lang) },
  ] as const

  return (
    <div className="rounded-2xl border border-atlas-line bg-atlas-surface p-4 shadow-card">
      <p className="kicker">{t('appearance', lang)}</p>
      <div className="mt-3 flex gap-2">
        {options.map(({ key, icon: Icon, label }) => {
          const active = (theme ?? 'system') === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => setTheme(key)}
              aria-pressed={active}
              className={cn(
                'tap flex flex-1 flex-col items-center gap-1.5 rounded-xl border py-3 text-micro font-semibold transition-colors',
                active
                  ? 'border-atlas-clay/40 bg-atlas-clay/[0.08] text-atlas-clay'
                  : 'border-atlas-line bg-atlas-soft/40 text-atlas-muted',
              )}
            >
              <Icon size={16} />
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function ProfilePage() {
  const { lang, favorites, notes, discovery, styleGender, setStyleGender } = useApp()
  const { user, isAuthenticated, isLoading, logout, deleteAccount, isDeletingAccount } = useAuth()
  const { isPremium } = usePremium()
  const noteCount = Object.values(notes).filter((n) => n.trim()).length
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const confirmDelete = async () => {
    setDeleteError(null)
    try {
      await deleteAccount()
    } catch {
      setDeleteError(t('errGeneric', lang))
    }
  }

  return (
    <div className="mx-auto max-w-md px-5 pb-[calc(7rem+var(--safe-bottom))] pt-[calc(2.5rem+var(--safe-top))]">
      <header>
        <div className="flex items-start justify-between gap-3">
          <p className="kicker mt-1">{t('profile', lang)}</p>
          <LanguageSwitcher />
        </div>
        <h1 className="mt-2.5 font-serif text-display font-semibold leading-[1.08] text-atlas-ink">
          {t('fashionIdentity', lang)}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-atlas-muted">
          {t('profileSubtitle', lang)}
        </p>
      </header>

      {/* ---- Style advice preference ------------------------------------
          Lives here, not only on the signup form: it drives the packing
          advice, so it has to be answerable late and changeable later — and
          a guest who never signed up needs it too. */}
      <section className="mt-6 rounded-3xl border border-atlas-line bg-atlas-surface p-5 shadow-card">
        <p className="text-small font-semibold text-atlas-ink">{t('stylePreference', lang)}</p>
        <p className="mt-1 text-micro leading-relaxed text-atlas-muted">{t('genderWhy', lang)}</p>
        <div className="mt-3.5 flex w-full rounded-full border border-atlas-line bg-atlas-soft p-1">
          {([
            ['male', t('genderMale', lang)],
            ['female', t('genderFemale', lang)],
            [null, t('styleNeutral', lang)],
          ] as const).map(([value, label]) => (
            <button
              key={label}
              type="button"
              aria-pressed={styleGender === value}
              onClick={() => setStyleGender(value)}
              className={`flex-1 rounded-full py-2 text-small font-medium transition-colors ${
                styleGender === value
                  ? 'bg-atlas-clay text-white shadow-card'
                  : 'text-atlas-muted'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* ---- Who you are ------------------------------------------------ */}
      {isAuthenticated && user ? (
        <div className="mt-6 flex items-center gap-4 rounded-3xl border border-atlas-line bg-atlas-surface p-5 shadow-card">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt=""
              className="h-14 w-14 rounded-full object-cover ring-2 ring-atlas-clay/20"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-atlas-clay/[0.09] text-atlas-clay">
              <UserRound size={24} />
            </div>
          )}
          <div className="min-w-0">
            <h2 className="truncate font-serif text-title font-semibold text-atlas-ink">
              {user.name || '—'}
            </h2>
            {user.email && (
              <p className="truncate text-sm text-atlas-muted">{user.email}</p>
            )}
          </div>
        </div>
      ) : (
        !isLoading && (
          <div className="mt-6 rounded-3xl border border-atlas-line bg-atlas-surface p-6 text-center shadow-card">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-atlas-soft text-atlas-muted">
              <UserRound size={24} />
            </div>
            <h2 className="mt-3.5 font-serif text-title font-semibold text-atlas-ink">
              {t('guest', lang)}
            </h2>
            <p className="mx-auto mt-2 max-w-xs text-small leading-relaxed text-atlas-muted">
              {t('guestDesc', lang)}
            </p>
            <Button asChild variant="atlas" size="pill" className="mt-5">
              <Link to="/login">{t('loginButton', lang)}</Link>
            </Button>
          </div>
        )
      )}

      {/* E-postası olmayan hesaplar için; varsa hiç çıkmıyor. */}
      {isAuthenticated && user && !user.email && <AddEmailCard />}

      {/* ---- Üyelik ------------------------------------------------------
          Hesap ile üyelik ayrı şeyler oldu; profilin kullanıcıya hangisinin
          açık olduğunu söylemesi gerekiyor. */}
      <Link
        to="/premium"
        className="tap mt-4 flex items-center gap-3.5 rounded-3xl border border-atlas-gold/30 bg-atlas-gold/[0.07] p-5 shadow-card"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-atlas-gold text-white">
          <Crown size={18} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-serif text-lead font-semibold leading-tight text-atlas-ink">
            {isPremium ? t('premiumActive', lang) : t('premiumHeroTitle', lang)}
          </span>
          <span className="mt-0.5 block text-small leading-snug text-atlas-muted">
            {isPremium ? t('premiumActiveDesc', lang) : t('premiumFeatureDesc', lang)}
          </span>
        </span>
      </Link>

      {/* ---- What you have gathered ------------------------------------- */}
      <div className="mt-4 flex gap-2.5">
        <Stat
          icon={<Heart size={19} />}
          value={favorites.length}
          label={t('favoriteCount', lang)}
          to="/favorites"
        />
        <Stat
          icon={<Hourglass size={19} />}
          value={discovery.eras.length}
          label={t('erasCount', lang)}
          to="/time-travel"
        />
        <Stat icon={<StickyNote size={19} />} value={noteCount} label={t('noteCount', lang)} />
      </div>

      {/* ---- Fashion Passport ------------------------------------------- */}
      <section className="mt-10">
        <SectionHeading
          kicker={t('collection', lang)}
          title={t('passport', lang)}
          standfirst={t('passportSubtitle', lang)}
        />
        <FashionPassport variant="full" />
      </section>

      {/* ---- Settings --------------------------------------------------- */}
      <section className="mt-10">
        <SectionHeading kicker={t('appName', lang)} title={t('settingsLabel', lang)} />
        <ThemePicker />

        <Button asChild variant="atlasOutline" size="pill" className="mt-3 w-full">
          <Link to="/privacy">
            <ShieldCheck size={16} />
            {t('privacyPolicy', lang)}
          </Link>
        </Button>

        <Button asChild variant="atlasOutline" size="pill" className="mt-3 w-full">
          <Link to="/support">
            <LifeBuoy size={16} />
            {t('supportTitle', lang)}
          </Link>
        </Button>

        {isAuthenticated && user && (
          <>
            <Button
              variant="atlasOutline"
              size="pill"
              onClick={logout}
              className="mt-3 w-full hover:border-destructive/40 hover:text-destructive"
            >
              <LogOut size={16} />
              {t('logout', lang)}
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button className="tap mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-destructive/25 bg-destructive/[0.07] py-3 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/[0.12]">
                  <Trash2 size={16} />
                  {t('deleteAccount', lang)}
                </button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>{t('deleteAccountTitle', lang)}</AlertDialogTitle>
                  <AlertDialogDescription>
                    {t('deleteAccountDesc', lang)}
                  </AlertDialogDescription>
                  {/* Abonelik Apple'da; hesabı silmek onu durdurmuyor.
                      Söylenmezse kullanıcı hesabını siler ve ödeme
                      çekilmeye devam eder. */}
                  <AlertDialogDescription className="mt-2">
                    {t('deleteAccountSubNote', lang)}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                {deleteError && <p className="text-sm text-destructive">{deleteError}</p>}
                <AlertDialogFooter>
                  <AlertDialogCancel>{t('cancel', lang)}</AlertDialogCancel>
                  <AlertDialogAction
                    disabled={isDeletingAccount}
                    onClick={(e) => {
                      e.preventDefault()
                      void confirmDelete()
                    }}
                    className="bg-destructive text-white hover:bg-destructive/90"
                  >
                    {t('deleteAccountConfirm', lang)}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </>
        )}
      </section>

      <footer className="mt-10 text-center text-micro text-atlas-muted">
        {t('footer', lang)}
      </footer>
    </div>
  )
}
