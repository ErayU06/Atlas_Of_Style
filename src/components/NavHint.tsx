import { useEffect, useState } from "react";
import { Home, Heart, Compass, UserRound, Hourglass, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { t } from "@/i18n";

const SEEN_KEY = "aos-nav-hint";
/** Uygulama ilk açıldığında ipucu kapağın önüne düşmesin diye kısa bekleme. */
const DELAY_MS = 1400;

/**
 * Alt menünün bir kerelik tanıtımı.
 *
 * Çubuk kullanıcının istediği biçimde: yüzen hap, etiketsiz. Etiket
 * olmayınca kum saatinin "dönemler", pusulanın "araçlar" demek olduğu
 * ilk bakışta anlaşılmıyor. Bu şerit bir kez çıkıyor, beş simgenin adını
 * bir arada gösteriyor ve kapanınca bir daha gelmiyor.
 *
 * Anahtar düz dizge: `aos-lang`, `aos-theme`, `aos-onboarded` ile aynı
 * düzen; `JSON.stringify` ile yazılan değer okunamıyor.
 */
export default function NavHint() {
  const { lang } = useApp();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = true;
    try {
      seen = localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // Depolama kapalıysa ipucu hiç gösterilmiyor: her açılışta tekrar
      // çıkan bir ipucu, hiç çıkmayandan kötü.
    }
    if (seen) return;
    const timer = setTimeout(() => setShow(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setShow(false);
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* yazılamazsa bu oturumda kapalı kalır */
    }
  };

  if (!show) return null;

  const items = [
    { icon: Home, label: t("home", lang) },
    { icon: Hourglass, label: t("eras", lang) },
    { icon: Compass, label: t("tools", lang) },
    { icon: Heart, label: t("collection", lang) },
    { icon: UserRound, label: t("profile", lang) },
  ];

  return (
    <div
      className="pointer-events-none fixed inset-x-0 z-40 px-5"
      // Hapın tam üstünde duruyor: hap yüksekliği (3.75rem) + kendi payı.
      style={{ bottom: "calc(var(--safe-bottom) + 5.25rem)" }}
    >
      <div className="animate-fade-up pointer-events-auto mx-auto max-w-[21rem] rounded-2xl border border-atlas-line bg-atlas-surface/95 p-3 shadow-lift backdrop-blur-xl">
        <div className="flex items-start gap-2">
          <p className="min-w-0 flex-1 text-small leading-snug text-atlas-body">
            {t("navHint", lang)}
          </p>
          <button
            type="button"
            onClick={dismiss}
            aria-label={t("close", lang)}
            className="tap -m-1 shrink-0 rounded-full p-1 text-atlas-muted"
          >
            <X size={16} />
          </button>
        </div>
        <ul className="mt-2.5 flex items-start justify-between gap-1">
          {items.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex min-w-0 flex-1 flex-col items-center gap-1 text-center"
            >
              <Icon size={17} className="shrink-0 text-atlas-clay" />
              <span className="text-micro leading-tight text-atlas-muted">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
