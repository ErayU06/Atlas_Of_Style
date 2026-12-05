import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  Crown,
  Check,
  Luggage,
  Sparkles,
  Building2,
  Route,
  NotebookPen,
  ChevronLeft,
  Loader2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/hooks/useAuth";
import { usePremium } from "@/hooks/usePremium";
import { buy, loadOffer, type PremiumOffer } from "@/lib/billing";
import { t } from "@/i18n";
import { Button } from "@/components/ui/button";

/**
 * Abonelik sayfası.
 *
 * Apple 3.1.1 ve 3.1.2'nin satın alma düğmesiyle **aynı ekranda** şart
 * koştuğu her şey burada: aboneliğin adı, süresi (aylık), dönem başına
 * fiyat, neyin açıldığı, kendiliğinden yenileme açıklaması, Kullanım
 * Koşulları ve Gizlilik Politikası bağlantıları, ve zorunlu olan
 * **"Satın alımları geri yükle"** düğmesi. Bunlardan biri eksikse
 * uygulama doğrudan reddediliyor.
 *
 * Fiyat koda yazılmıyor, mağazadan okunuyor: kullanıcının ülkesine, para
 * birimine ve vergisine göre tek doğru kaynak o. Fiyat gelmeden satın
 * alma düğmesi etkin olmuyor — yanlış rakam göstermektense beklemek
 * doğru.
 */
const ITEMS = [
  { icon: Luggage, title: "premiumItemPacking", desc: "premiumItemPackingDesc" },
  { icon: Sparkles, title: "premiumItemQuiz", desc: "premiumItemQuizDesc" },
  { icon: Building2, title: "premiumItemCities", desc: "premiumItemCitiesDesc" },
  { icon: Route, title: "premiumItemGuides", desc: "premiumItemGuidesDesc" },
  {
    icon: NotebookPen,
    title: "premiumItemJournal",
    desc: "premiumItemJournalDesc",
  },
] as const;

/** Apple'ın standart lisans sözleşmesi; özel EULA kullanılmıyor. */
const APPLE_EULA =
  "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
/** Aboneliğin yönetildiği tek yer; Apple burayı göstermeyi şart koşuyor. */
const MANAGE_URL = "https://apps.apple.com/account/subscriptions";

export default function PremiumPage() {
  const { lang } = useApp();
  const { isAuthenticated } = useAuth();
  const { isPremium, until, canBuy, restore, refresh } = usePremium();

  const [offer, setOffer] = useState<PremiumOffer | null>(null);
  const [busy, setBusy] = useState<"buy" | "restore" | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    void loadOffer().then(o => {
      if (alive) setOffer(o);
    });
    return () => {
      alive = false;
    };
  }, []);

  const onBuy = async () => {
    if (!offer) return;
    setNotice(null);
    setBusy("buy");
    const res = await buy(offer);
    setBusy(null);
    // Vazgeçmek bir hata değil: kullanıcıya hata metni gösterilmiyor.
    if (res.status === "cancelled") return;
    if (res.status === "bought") {
      await refresh();
      return;
    }
    setNotice(
      res.status === "unavailable"
        ? t("premiumOnlyOnPhone", lang)
        : t("premiumFailed", lang),
    );
  };

  const onRestore = async () => {
    setNotice(null);
    setBusy("restore");
    const found = await restore();
    setBusy(null);
    setNotice(
      found ? t("premiumRestored", lang) : t("premiumRestoreNone", lang),
    );
  };

  return (
    <div className="mx-auto max-w-md px-5 pb-[calc(7rem+var(--safe-bottom))] pt-[calc(1.25rem+var(--safe-top))]">
      <Link
        to="/tools"
        className="tap inline-flex items-center gap-1 text-small font-semibold text-atlas-muted"
      >
        <ChevronLeft size={15} className="rtl:rotate-180" />
        {t("back", lang)}
      </Link>

      <header className="mt-5">
        <div className="flex items-center gap-2">
          <Crown size={16} className="text-atlas-gold" />
          <p className="kicker">{t("premiumHeroTitle", lang)}</p>
        </div>
        <h1 className="mt-2.5 font-serif text-display font-semibold leading-[1.08] text-atlas-ink">
          {t("premiumHeroSub", lang)}
        </h1>
      </header>

      {isPremium && (
        <div className="mt-6 rounded-2xl border border-atlas-gold/30 bg-atlas-gold/[0.08] p-5">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-atlas-gold text-white">
              <Check size={18} />
            </span>
            <div className="min-w-0">
              <p className="font-serif text-lead font-semibold text-atlas-ink">
                {t("premiumActive", lang)}
              </p>
              <p className="mt-1 text-small leading-relaxed text-atlas-muted">
                {until
                  ? `${t("premiumRenewsOn", lang)}: ${until.toLocaleDateString(lang)}`
                  : t("premiumActiveDesc", lang)}
              </p>
            </div>
          </div>
          <Button asChild variant="atlasOutline" size="pill-sm" className="mt-4">
            <a href={MANAGE_URL} target="_blank" rel="noreferrer">
              {t("premiumManage", lang)}
            </a>
          </Button>
        </div>
      )}

      <section className="mt-9">
        <p className="kicker">{t("premiumOpensTitle", lang)}</p>
        <ul className="mt-3.5 space-y-2.5">
          {ITEMS.map(({ icon: Icon, title, desc }, i) => (
            <li
              key={title}
              className="animate-fade-up flex gap-3.5 rounded-2xl border border-atlas-line bg-atlas-surface p-4 shadow-card"
              style={{ animationDelay: `${Math.min(i, 6) * 55}ms` }}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-atlas-gold/10 text-atlas-gold">
                <Icon size={18} />
              </span>
              <div className="min-w-0">
                <h2 className="font-serif text-lead font-semibold leading-snug text-atlas-ink">
                  {t(title, lang)}
                </h2>
                <p className="mt-1 text-small leading-[1.6] text-atlas-body">
                  {t(desc, lang)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-9 rounded-2xl border border-atlas-line bg-atlas-soft p-5">
        <p className="kicker">{t("premiumFreeTitle", lang)}</p>
        <p className="mt-2 text-small leading-[1.65] text-atlas-body">
          {t("premiumFreeBody", lang)}
        </p>
      </section>

      {/* ---- Satın alma bloğu ------------------------------------------
          Fiyat, süre, yenileme açıklaması ve iki yasal bağlantı düğmeyle
          aynı ekranda, aynı blokta. Apple bunu ayrı bir sayfaya taşımayı
          kabul etmiyor. */}
      {!isPremium && (
        <section className="mt-9">
          {/* Aboneliğin adı ve dönem başına fiyatı, mağazadan okunmuş. */}
          <div className="flex items-baseline justify-between gap-3 rounded-2xl border border-atlas-gold/30 bg-atlas-gold/[0.06] px-5 py-4">
            <span className="font-serif text-lead font-semibold text-atlas-ink">
              {t("premiumHeroTitle", lang)}
            </span>
            <span className="shrink-0 font-serif text-title font-semibold text-atlas-ink">
              {offer ? (
                <>
                  {offer.priceString}
                  <span className="text-small font-semibold text-atlas-muted">
                    {t("premiumPerMonth", lang)}
                  </span>
                </>
              ) : (
                // Fiyat yoksa satıra yalnızca kısa bir bekleme metni
                // giriyor; "yalnızca iPhone'da" açıklaması düğmelerin
                // altına, kendi satırına düşüyor — başlığın yanında
                // kutuyu taşırıyordu.
                <span className="text-small font-medium text-atlas-muted">
                  {t("premiumPriceLoading", lang)}
                </span>
              )}
            </span>
          </div>

          <Button
            variant="atlasGold"
            size="pill"
            className="mt-4 w-full"
            disabled={!offer || busy !== null}
            onClick={onBuy}
          >
            {busy === "buy" ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Crown size={16} />
            )}
            {t("premiumBuy", lang)}
          </Button>

          {/* Zorunlu. Yeni telefon ya da yeniden kurulum sonrası tek yol. */}
          <Button
            variant="atlasOutline"
            size="pill"
            className="mt-3 w-full"
            disabled={busy !== null}
            onClick={onRestore}
          >
            {busy === "restore" && (
              <Loader2 size={16} className="animate-spin" />
            )}
            {t("premiumRestore", lang)}
          </Button>

          {(notice || !canBuy) && (
            <p className="mt-3 text-small leading-relaxed text-atlas-body">
              {notice ?? t("premiumOnlyOnPhone", lang)}
            </p>
          )}

          <p className="mt-5 text-micro leading-relaxed text-atlas-muted">
            {t("premiumRenewalNote", lang)}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <a
              href={APPLE_EULA}
              target="_blank"
              rel="noreferrer"
              className="tap text-micro font-semibold text-atlas-clay underline"
            >
              {t("premiumTerms", lang)}
            </a>
            <Link
              to="/privacy"
              className="tap text-micro font-semibold text-atlas-clay underline"
            >
              {t("privacyPolicy", lang)}
            </Link>
          </div>
        </section>
      )}

      {/* Hesap ayrı bir şey: üyeliği değil, üyeliğin cihazlar arasında
          taşınmasını sağlıyor. Girişi olmayana hatırlatılıyor ama satın
          almanın önüne konmuyor — Apple satın almayı hesap açmaya
          bağlamayı da kabul etmiyor. */}
      {!isAuthenticated && (
        <section className="mt-8 rounded-2xl border border-atlas-line bg-atlas-surface p-5 shadow-card">
          <p className="text-small leading-relaxed text-atlas-body">
            {t("premiumLockedDesc", lang)}
          </p>
          <Button asChild variant="atlasSoft" size="pill-sm" className="mt-4">
            <Link to="/login">{t("loginButton", lang)}</Link>
          </Button>
        </section>
      )}
    </div>
  );
}
