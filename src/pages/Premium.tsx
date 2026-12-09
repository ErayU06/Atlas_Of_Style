import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Check, X, Loader2, Crown } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/hooks/useAuth";
import { usePremium } from "@/hooks/usePremium";
import { buy, loadOffer, type PremiumOffer } from "@/lib/billing";
import { t } from "@/i18n";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Abonelik sayfası.
 *
 * Biçim kullanıcının gösterdiği örneklerden: üstte kapatma, altında
 * seçilebilir plan kartları, sonra neyin açıldığı ve neyin ücretsiz
 * kaldığı **kısa madde listeleri** hâlinde, en altta tek büyük düğme.
 * Uzun açıklama paragrafları gitti — kimse satın alma kararını paragraf
 * okuyarak vermiyor.
 *
 * Apple 3.1.1 ve 3.1.2'nin satın alma düğmesiyle aynı ekranda şart
 * koştuğu her şey duruyor: aboneliğin adı, süresi, dönem başına fiyat,
 * neyin açıldığı, kendiliğinden yenileme açıklaması, Kullanım Koşulları,
 * Gizlilik Politikası ve zorunlu **"Satın alımları geri yükle"**.
 *
 * Plan listesi mağazadan geliyor, koda yazılmıyor. Bugün tek plan var
 * (aylık); RevenueCat'e yıllık ya da ömür boyu eklenirse bu sayfa onları
 * kod değişmeden gösterir — kartlar `availablePackages` üzerinden
 * kuruluyor.
 */
const PAID = [
  "premiumItemPacking",
  "premiumItemQuiz",
  "premiumItemCities",
  "premiumItemGuides",
  "premiumItemJournal",
] as const;

const FREE = [
  "premiumFree1",
  "premiumFree2",
  "premiumFree3",
  "premiumFree4",
  "premiumFree5",
  "premiumFree6",
] as const;

/** Apple'ın standart lisans sözleşmesi; özel EULA kullanılmıyor. */
const APPLE_EULA =
  "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
/** Aboneliğin yönetildiği tek yer; Apple burayı göstermeyi şart koşuyor. */
const MANAGE_URL = "https://apps.apple.com/account/subscriptions";

export default function PremiumPage() {
  const { lang } = useApp();
  const navigate = useNavigate();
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
    // Vazgeçmek hata değil; kullanıcıya hata metni gösterilmiyor.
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
      {/* ---- Başlık + kapatma ------------------------------------------ */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Crown size={15} className="text-atlas-gold" />
            <p className="kicker">{t("premiumHeroTitle", lang)}</p>
          </div>
          <h1 className="mt-2 font-serif text-section font-semibold leading-[1.12] text-atlas-ink">
            {t("premiumHeroSub", lang)}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label={t("close", lang)}
          className="tap -me-1 -mt-1 shrink-0 rounded-full p-2 text-atlas-muted"
        >
          <X size={20} />
        </button>
      </div>

      {/* ---- Üyelik açıksa: satın alma bloğu yerine durum --------------- */}
      {isPremium ? (
        <div className="mt-7 rounded-2xl border border-atlas-gold/30 bg-atlas-gold/[0.08] p-5">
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
      ) : (
        /* ---- Plan kartı ---------------------------------------------
           Tek plan varken de kart biçimi korunuyor: seçili olduğu
           görünüyor ve ikinci bir plan eklendiğinde düzen değişmiyor. */
        <div className="mt-7">
          <div
            className="flex items-center gap-3.5 rounded-2xl border-2 border-atlas-gold bg-atlas-gold/[0.08] p-4"
            aria-current="true"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-atlas-gold text-white">
              <Check size={14} strokeWidth={3} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-serif text-title font-semibold text-atlas-ink">
                {t("premiumPlanMonthly", lang)}
              </span>
              {/* Deneme süresi fiyatın yanında duruyor: Apple ücretsiz
                  denemenin satın alma ekranında açıkça görünmesini istiyor. */}
              <span className="mt-0.5 block text-small font-semibold text-atlas-gold">
                {t("premiumTrialBadge", lang)}
              </span>
            </span>
            <span className="shrink-0 text-end">
              {offer ? (
                <span className="font-serif text-title font-semibold text-atlas-ink">
                  {offer.priceString}
                  <span className="text-small font-semibold text-atlas-muted">
                    {t("premiumPerMonth", lang)}
                  </span>
                </span>
              ) : (
                <span className="text-small font-medium text-atlas-muted">
                  {t("premiumPriceLoading", lang)}
                </span>
              )}
            </span>
          </div>

          {/* Denemeden sonra ne olacağı, fiyatıyla birlikte. Fiyat
              RevenueCat'ten geliyor; gelmediyse satır hiç çıkmıyor ki
              yanlış bir tutar gösterilmesin. */}
          {offer && (
            <p className="mt-3 text-small leading-relaxed text-atlas-body">
              {t("premiumTrialAfter", lang).replace("{price}", offer.priceString)}
            </p>
          )}
        </div>
      )}

      {/* ---- Ne açılıyor / ne ücretsiz: kısa maddeler ------------------- */}
      <section className="mt-8">
        <p className="kicker">{t("premiumOpensTitle", lang)}</p>
        <ul className="mt-3 space-y-2">
          {PAID.map(key => (
            <li key={key} className="flex items-start gap-2.5">
              <Check
                size={16}
                strokeWidth={2.6}
                className="mt-0.5 shrink-0 text-atlas-gold"
              />
              <span className="min-w-0 text-body leading-snug text-atlas-ink">
                {t(key, lang)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-7 rounded-2xl border border-atlas-line bg-atlas-soft p-5">
        <p className="kicker">{t("premiumFreeTitle", lang)}</p>
        <ul className="mt-3 space-y-1.5">
          {FREE.map(key => (
            <li key={key} className="flex items-start gap-2.5">
              <span
                className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-atlas-muted/60"
                aria-hidden
              />
              <span className="min-w-0 text-small leading-snug text-atlas-body">
                {t(key, lang)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {!isPremium && (
        <section className="mt-8">
          <Button
            variant="atlasGold"
            size="pill"
            className={cn("w-full", !offer && "opacity-70")}
            disabled={!offer || busy !== null}
            onClick={onBuy}
          >
            {busy === "buy" && <Loader2 size={16} className="animate-spin" />}
            {t("premiumBuy", lang)}
          </Button>
          <p className="mt-2 text-center text-small text-atlas-muted">
            {t("premiumCancelAnytime", lang)}
          </p>

          {/* Zorunlu. Yeni telefon ya da yeniden kurulum sonrası tek yol. */}
          <button
            type="button"
            onClick={onRestore}
            disabled={busy !== null}
            className="tap mt-5 flex w-full items-center justify-center gap-2 text-small font-semibold text-atlas-muted"
          >
            {busy === "restore" && (
              <Loader2 size={14} className="animate-spin" />
            )}
            {t("premiumRestore", lang)}
          </button>

          {(notice || !canBuy) && (
            <p className="mt-4 text-center text-small leading-relaxed text-atlas-body">
              {notice ?? t("premiumOnlyOnPhone", lang)}
            </p>
          )}

          <p className="mt-6 text-micro leading-relaxed text-atlas-muted">
            {t("premiumRenewalNote", lang)}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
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
          taşınmasını sağlıyor. Satın almanın önüne konmuyor — Apple
          satın almayı hesap açmaya bağlamayı kabul etmiyor. */}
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
