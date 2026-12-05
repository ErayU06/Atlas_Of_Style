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
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/hooks/useAuth";
import { usePremium } from "@/hooks/usePremium";
import { t } from "@/i18n";
import { Button } from "@/components/ui/button";

/**
 * Premium sayfası.
 *
 * Eskiden burası bir şehir rehberi vitriniydi ve kilit "ücretsiz hesap
 * aç"a bağlıydı: kaydolan her şeyi açıyordu. Artık hesap ile üyelik ayrı.
 * Sayfa da buna göre bir satış sayfası: ne açılıyor, ne ücretsiz kalıyor,
 * tek düğme.
 *
 * Fiyat basamağı (yıllık / ömür boyu / aylık) henüz kararlaşmadı ve
 * StoreKit bağlanmadı, o yüzden düğme satın alma yapmıyor; üyeliği
 * yalnızca bu cihazda açıyor ve bunu açıkça yazıyor. Karar verilince
 * buranın yerine gerçek ürün kimlikleri geçecek.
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

export default function PremiumPage() {
  const { lang } = useApp();
  const { isAuthenticated } = useAuth();
  const { isPremium, setPremium } = usePremium();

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
        <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-atlas-gold/30 bg-atlas-gold/[0.08] p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-atlas-gold text-white">
            <Check size={18} />
          </span>
          <div className="min-w-0">
            <p className="font-serif text-lead font-semibold text-atlas-ink">
              {t("premiumActive", lang)}
            </p>
            <p className="mt-1 text-small leading-relaxed text-atlas-muted">
              {t("premiumActiveDesc", lang)}
            </p>
          </div>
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

      {/* ---- Satın alma yerine, şimdilik cihaz anahtarı ------------------ */}
      <section className="mt-9">
        {isPremium ? (
          <Button
            variant="atlasOutline"
            size="pill"
            className="w-full"
            onClick={() => setPremium(false)}
          >
            {t("premiumTurnOff", lang)}
          </Button>
        ) : (
          <Button
            variant="atlasGold"
            size="pill"
            className="w-full"
            onClick={() => setPremium(true)}
          >
            <Crown size={16} />
            {t("premiumTestOn", lang)}
          </Button>
        )}
        <p className="mt-3 text-micro leading-relaxed text-atlas-muted">
          {t("premiumTestNote", lang)}
        </p>
      </section>

      {/* Hesap ayrı bir şey: üyeliği değil, içeriğin cihazlar arasında
          taşınmasını sağlıyor. Girişi olmayan kişiye burada hatırlatılıyor
          ama üyeliğin önüne konmuyor. */}
      {!isAuthenticated && (
        <section className="mt-6 rounded-2xl border border-atlas-line bg-atlas-surface p-5 shadow-card">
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
