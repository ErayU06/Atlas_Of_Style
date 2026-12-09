import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ChevronLeft, Trash2, Plus } from "lucide-react";
import { countries } from "@/data/countries";
import { pick } from "@/types/country";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import { t } from "@/i18n";
import SectionHeading from "@/components/SectionHeading";
import PremiumGate from "@/components/PremiumGate";
import { usePremium } from "@/hooks/usePremium";
import EmptyState from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Seyahat günlüğü: ülke başına tarihli, birikerek giden kayıtlar.
 *
 * Araçlar > Notlar ile karışmasın: not ülke başına tek ve üzerine
 * yazılıyor ("Japonya'ya gidersem şunu al"), günlük ise aynı ülkeye
 * istediğin kadar kayıt alıyor ve hiçbiri ötekini silmiyor.
 *
 * Kayıtlar hesaba bağlı, çünkü telefon değişince kaybolmaları yazılan
 * şeyin değerine göre kötü bir takas olurdu. İki ayrı koşul var: günlük
 * Premium bölümü, ama yazılanın saklanabilmesi için ayrıca giriş gerek.
 * Üyeliği olup girişi olmayan kişi duvarı değil giriş çağrısını görüyor.
 */
export default function JournalPage() {
  const { lang } = useApp();
  const { isAuthenticated } = useAuth();
  const { isPremium } = usePremium();

  return (
    <div className="mx-auto max-w-md pb-[calc(7rem+var(--safe-bottom))]">
      <header className="px-5 pt-[calc(1.25rem+var(--safe-top))]">
        <Link
          to="/tools"
          className="tap inline-flex items-center gap-1 rounded-full border border-atlas-line bg-atlas-surface px-3 py-1.5 text-xs font-semibold text-atlas-body shadow-card"
        >
          <ChevronLeft size={16} className="rtl:rotate-180" />
          {t("tools", lang)}
        </Link>
        <p className="mt-5 flex items-center gap-2 text-micro font-semibold uppercase tracking-[0.28em] text-atlas-muted">
          <span className="inline-block h-[2px] w-5 shrink-0 rounded-full bg-atlas-clay" />
          {t("journalKicker", lang)}
        </p>
        <h1 className="mt-2 font-serif text-display font-semibold leading-[1.05] text-atlas-ink">
          {t("journalTitle", lang)}
        </h1>
        <p className="mt-2 text-body leading-relaxed text-atlas-body">
          {t("journalStandfirst", lang)}
        </p>
      </header>

      <div className="mt-7 px-5">
        {!isPremium ? (
          <PremiumGate>
            <Composer />
          </PremiumGate>
        ) : isAuthenticated ? (
          <JournalBody />
        ) : (
          <SignInPrompt />
        )}
      </div>
    </div>
  );
}

/** Giriş yapılmamışken kapının ardında gösterilen örnek. */
function Composer() {
  return <div className="h-48 rounded-2xl border border-atlas-line bg-atlas-surface" />;
}

function JournalBody() {
  const { lang } = useApp();
  const utils = trpc.useUtils();
  const entriesQuery = trpc.traveler.journal.useQuery();
  const [slug, setSlug] = useState(countries[0]?.slug ?? "");
  const [body, setBody] = useState("");

  const onDone = {
    onSuccess: (data: unknown) =>
      utils.traveler.journal.setData(undefined, data as never),
  };
  const add = trpc.traveler.addJournalEntry.useMutation(onDone);
  const remove = trpc.traveler.removeJournalEntry.useMutation(onDone);

  const entries = entriesQuery.data ?? [];
  const byCountry = useMemo(
    () => new Map(countries.map(c => [c.slug, c])),
    []
  );

  const submit = () => {
    const text = body.trim();
    if (!text || add.isPending) return;
    add.mutate({ slug, body: text });
    setBody("");
  };

  return (
    <>
      <div className="rounded-2xl border border-atlas-line bg-atlas-surface p-4 shadow-card">
        <label
          htmlFor="journal-country"
          className="text-micro font-semibold uppercase tracking-[0.18em] text-atlas-muted"
        >
          {t("journalCountry", lang)}
        </label>
        <select
          id="journal-country"
          value={slug}
          onChange={e => setSlug(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-atlas-line bg-atlas-soft px-3 py-2.5 text-body text-atlas-ink"
        >
          {countries.map(c => (
            <option key={c.slug} value={c.slug}>
              {pick(c.name, lang)}
            </option>
          ))}
        </select>

        <label
          htmlFor="journal-body"
          className="mt-4 block text-micro font-semibold uppercase tracking-[0.18em] text-atlas-muted"
        >
          {t("journalEntry", lang)}
        </label>
        <textarea
          id="journal-body"
          value={body}
          onChange={e => setBody(e.target.value)}
          rows={4}
          maxLength={4000}
          placeholder={t("journalPlaceholder", lang)}
          className="mt-1.5 w-full resize-y rounded-xl border border-atlas-line bg-atlas-soft px-3 py-2.5 text-body leading-relaxed text-atlas-ink placeholder:text-atlas-muted/70"
        />
        <Button
          onClick={submit}
          disabled={!body.trim() || add.isPending}
          className="mt-3 w-full gap-2"
        >
          <Plus size={16} />
          {t("journalAdd", lang)}
        </Button>
      </div>

      <section className="mt-9">
        {/* Kicker yok — Araçlar sayfasındaki ile aynı sebep: çıplak
            sayı başlığın üstünde anlamsız duruyor. */}
        <SectionHeading title={t("journalEntries", lang)} />
        {entries.length === 0 ? (
          <EmptyState
            illustration="passport"
            title={t("journalEmptyTitle", lang)}
            description={t("journalEmptyBody", lang)}
          />
        ) : (
          <ol className="space-y-2.5">
            {entries.map((e, i) => {
              const c = byCountry.get(e.countrySlug);
              return (
                <li
                  key={e.id}
                  className="animate-fade-up rounded-2xl border border-atlas-line bg-atlas-surface p-4 shadow-card"
                  style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="text-base leading-none">{c?.flag}</span>
                    <h3 className="min-w-0 flex-1 font-serif text-body font-semibold leading-snug text-atlas-ink">
                      {c ? pick(c.name, lang) : e.countrySlug}
                    </h3>
                    <time
                      dateTime={new Date(e.createdAt).toISOString()}
                      className="shrink-0 text-micro text-atlas-muted"
                    >
                      {new Date(e.createdAt).toLocaleDateString(lang)}
                    </time>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-body leading-relaxed text-atlas-body">
                    {e.body}
                  </p>
                  <button
                    type="button"
                    onClick={() => remove.mutate({ id: e.id })}
                    disabled={remove.isPending}
                    aria-label={t("journalDelete", lang)}
                    className={cn(
                      "tap mt-3 inline-flex items-center gap-1.5 text-small font-semibold text-atlas-muted",
                      "hover:text-atlas-clay"
                    )}
                  >
                    <Trash2 size={13} />
                    {t("journalDelete", lang)}
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </>
  );
}

/**
 * Üyeliği olup girişi olmayan kişi. Duvar göstermek yanlış olurdu —
 * satın alınacak bir şey kalmadı; eksik olan, yazdığının saklanacağı yer.
 */
function SignInPrompt() {
  const { lang } = useApp();
  return (
    <div className="rounded-3xl border border-atlas-line bg-atlas-surface p-6 text-center shadow-card">
      <h2 className="font-serif text-title font-semibold text-atlas-ink">
        {t("premiumLocked", lang)}
      </h2>
      <p className="mt-2 text-small leading-relaxed text-atlas-muted">
        {t("premiumLockedDesc", lang)}
      </p>
      <Button asChild variant="atlas" size="pill-sm" className="mt-5">
        <Link to="/login">{t("loginButton", lang)}</Link>
      </Button>
    </div>
  );
}
