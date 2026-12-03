import { Link } from "react-router";
import { cn } from "@/lib/utils";
import { t } from "@/i18n";
import type { Lang } from "@/types/country";

/**
 * Bir ülkenin iki sayfası arasındaki geçiş kolu: stil kimliği ve gezi
 * rehberi. Sekme değil, iki ayrı rota — bu yüzden her biri doğrudan
 * paylaşılabiliyor.
 *
 * Yalnızca gezi içeriği yazılmış ülkelerde gösterilir; çağıran taraf
 * `hasCountryTravel` ile koşullar, böylece içeriği olmayan ülkenin sayfası
 * hiç değişmez.
 */
export default function CountryTabs({
  slug,
  active,
  lang,
}: {
  slug: string;
  active: "style" | "travel";
  lang: Lang;
}) {
  const tab = (key: "style" | "travel", to: string, label: string) => (
    <Link
      to={to}
      aria-current={active === key ? "page" : undefined}
      className={cn(
        "tap flex-1 rounded-full px-4 py-2 text-center text-[13px] font-semibold transition-colors",
        active === key
          ? "bg-atlas-clay text-white shadow-card"
          : "text-atlas-muted hover:text-atlas-body"
      )}
    >
      {label}
    </Link>
  );

  return (
    <nav className="mx-5 mt-4 flex gap-1 rounded-full border border-atlas-line bg-atlas-surface p-1">
      {tab("style", `/country/${slug}`, t("styleTab", lang))}
      {tab("travel", `/country/${slug}/travel`, t("travelTab", lang))}
    </nav>
  );
}
