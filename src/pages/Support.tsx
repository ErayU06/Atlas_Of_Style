import { Link } from 'react-router'
import { ChevronLeft } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { t, type UiKey } from '@/i18n'
import { RESET_SENDER } from '@/config'

/**
 * Apple'ın gönderim formunda zorunlu tuttuğu **Support URL** bu sayfaya
 * bakıyor: `/support`.
 *
 * Üç şart var ve üçü de kasıtlı:
 * - **Hesapsız açılır.** İncelemeci de, aboneliği olmayan bir kullanıcı da
 *   buraya ulaşabilmeli; bu yüzden `PremiumGate` yok, oturum kontrolü yok.
 * - **Altı dilde.** Uygulamanın geri kalanı gibi sözlükten besleniyor;
 *   Arapça seçen biri Türkçe destek sayfasıyla karşılaşmıyor.
 * - **Adres gerçek bir posta kutusu.** Çalışmayan bir iletişim adresi,
 *   adres olmamasıyla aynı şey — Apple da GDPR da buna bakıyor.
 *
 * Gizlilik politikasıyla **aynı** adres: kullanıcıya iki farklı kapı
 * göstermenin anlamı yok, ve veri silme talebi hangisine giderse gitsin
 * aynı kutuya düşmeli. `hesap@erayulusoy.com` yalnızca şifre sıfırlama
 * e-postalarının **göndereni**; oraya yazılan cevaplar okunmuyor.
 */
const SUPPORT_EMAIL = 'wiplear.ulusoy@gmail.com'

const faq: { title: UiKey; body: UiKey[] }[] = [
  { title: 'supportCancelT', body: ['supportCancel1', 'supportCancel2'] },
  { title: 'supportRestoreT', body: ['supportRestore1', 'supportRestore2'] },
  { title: 'supportDeleteT', body: ['supportDelete1', 'supportDelete2'] },
  { title: 'supportPasswordT', body: ['supportPassword1', 'supportPassword2'] },
]

export default function SupportPage() {
  const { lang } = useApp()

  return (
    <div className="mx-auto max-w-md px-5 pb-[calc(7rem+var(--safe-bottom))] pt-[calc(1.5rem+var(--safe-top))]">
      <Link
        to="/profile"
        className="tap inline-flex items-center gap-1.5 text-sm font-medium text-atlas-muted"
      >
        <ChevronLeft size={16} className="rtl:rotate-180" />
        {t('back', lang)}
      </Link>

      <h1 className="mt-6 font-serif text-display font-semibold leading-tight text-atlas-ink">
        {t('supportTitle', lang)}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-atlas-body">
        {t('supportIntro', lang)}
      </p>

      <div className="mt-6 space-y-6">
        {faq.map((s) => (
          <section key={s.title}>
            <h2 className="font-serif text-lead font-semibold text-atlas-ink">
              {t(s.title, lang)}
            </h2>
            <div className="mt-2 space-y-2">
              {s.body.map((key) => (
                <p key={key} className="text-sm leading-relaxed text-atlas-body">
                  {/* Gönderen adresi tek yerden geliyor — gizlilik
                      politikasındaki ile aynı kalıp. */}
                  {t(key, lang).replace('{from}', RESET_SENDER)}
                </p>
              ))}
            </div>
          </section>
        ))}

        <section>
          <h2 className="font-serif text-lead font-semibold text-atlas-ink">
            {t('supportWriteT', lang)}
          </h2>
          <div className="mt-2 space-y-2">
            <p className="text-sm leading-relaxed text-atlas-body">
              {t('supportWrite1', lang)}
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              dir="ltr"
              className="tap inline-flex w-fit items-center rounded-full border border-atlas-line bg-atlas-surface px-3 py-1.5 text-sm font-semibold text-atlas-clay shadow-card"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>
        </section>

        <section>
          <Link
            to="/privacy"
            className="tap text-sm font-semibold text-atlas-clay underline"
          >
            {t('privacyPolicy', lang)}
          </Link>
        </section>
      </div>
    </div>
  )
}
