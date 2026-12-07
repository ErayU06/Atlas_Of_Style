import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { ChevronLeft, Mail } from "lucide-react";
import { trpc } from "@/providers/trpc";
import { RESET_SENDER } from "@/config";
import { useApp } from "@/context/AppContext";
import { t } from "@/i18n";
import { Button } from "@/components/ui/button";
import PasswordField from "@/components/PasswordField";

/**
 * Şifre sıfırlamanın iki yüzü, tek sayfada.
 *
 * Adreste `?token=` varsa yeni şifre ekranı, yoksa bağlantı isteme
 * ekranı. Aynı rota olmasının sebebi: e-postadaki bağlantı doğrudan
 * buraya düşüyor, ve bağlantısı olmayan kişi de aynı yerden isteyebiliyor.
 *
 * Bu sayfa **tarayıcıda** açılıyor. Bağlantıyı uygulamaya düşürmek
 * universal link kurulumu ister; kullanıcı şifresini burada değiştirip
 * telefonda yeni şifresiyle giriyor. Bir adım fazla, kurulum yükü çok
 * daha az.
 */
const PASSWORD_INPUT =
  "w-full rounded-full border border-atlas-line bg-atlas-surface py-3 pl-11 pr-4 text-base md:text-sm text-atlas-ink shadow-card outline-none placeholder:text-atlas-muted/70 focus:border-atlas-clay/50";

export default function ResetPasswordPage() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const { lang } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [problem, setProblem] = useState<string | null>(null);

  const request = trpc.localAuth.requestReset.useMutation();
  const reset = trpc.localAuth.resetPassword.useMutation({
    onError: () => setProblem(t("resetInvalid", lang)),
  });

  const askLink = (e: React.FormEvent) => {
    e.preventDefault();
    setProblem(null);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setProblem(t("errEmailFormat", lang));
      return;
    }
    request.mutate({ email: email.trim().toLowerCase(), lang });
  };

  const setNew = (e: React.FormEvent) => {
    e.preventDefault();
    setProblem(null);
    if (password.length < 8) {
      setProblem(t("errPasswordShort", lang));
      return;
    }
    const kinds = [/[a-zA-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter(re =>
      re.test(password),
    ).length;
    if (kinds < 2) {
      setProblem(t("errPasswordSimple", lang));
      return;
    }
    if (password !== password2) {
      setProblem(t("errPasswordMismatch", lang));
      return;
    }
    reset.mutate({ token: token!, password });
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col px-5 pb-[calc(7rem+var(--safe-bottom))] pt-[calc(1.5rem+var(--safe-top))]">
      <Link
        to="/login"
        className="tap inline-flex w-fit items-center gap-1 rounded-full bg-atlas-surface px-3 py-1.5 text-xs font-medium text-atlas-body shadow-card"
      >
        <ChevronLeft size={16} className="rtl:rotate-180" />
        {t("back", lang)}
      </Link>

      <div className="flex flex-1 flex-col justify-center py-8">
        <p className="text-center text-micro font-semibold uppercase tracking-[0.3em] text-atlas-muted">
          Atlas of Style
        </p>
        <h1 className="mt-3 text-center font-serif text-3xl font-semibold text-atlas-ink">
          {token ? t("resetTitle", lang) : t("forgotTitle", lang)}
        </h1>

        {/* ---- Bağlantı istendi: cevap her durumda aynı --------------- */}
        {!token && request.isSuccess ? (
          <p className="mx-auto mt-4 max-w-xs text-center text-sm leading-relaxed text-atlas-body">
            {t("forgotSent", lang).replace("{from}", RESET_SENDER)}
          </p>
        ) : !token ? (
          <form onSubmit={askLink} className="mx-auto mt-5 w-full max-w-xs">
            <p className="mb-4 text-center text-sm leading-relaxed text-atlas-muted">
              {t("forgotDesc", lang)}
            </p>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-atlas-muted/70"
              />
              <input
                type="email"
                inputMode="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder={t("email", lang)}
                name="email"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect="off"
                required
                className={PASSWORD_INPUT}
              />
            </div>
            {problem && (
              <p role="alert" className="mt-2 text-center text-sm text-destructive">
                {problem}
              </p>
            )}
            <Button
              type="submit"
              variant="atlas"
              size="pill"
              className="mt-4 w-full"
              disabled={request.isPending}
            >
              {t("forgotSend", lang)}
            </Button>
          </form>
        ) : reset.isSuccess ? (
          <div className="mx-auto mt-4 w-full max-w-xs text-center">
            <p className="text-sm leading-relaxed text-atlas-body">
              {t("resetDone", lang)}
            </p>
            <Button asChild variant="atlas" size="pill" className="mt-5 w-full">
              <Link to="/login">{t("loginTab", lang)}</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={setNew} className="mx-auto mt-5 w-full max-w-xs">
            <PasswordField
              value={password}
              onChange={setPassword}
              placeholder={t("password", lang)}
              name="password"
              autoComplete="new-password"
              hint={t("passwordHint", lang)}
            />
            <div className="mt-3">
              <PasswordField
                value={password2}
                onChange={setPassword2}
                placeholder={t("passwordAgain", lang)}
                name="password-confirm"
                autoComplete="new-password"
              />
            </div>
            {problem && (
              <p role="alert" className="mt-2 text-center text-sm text-destructive">
                {problem}
              </p>
            )}
            <Button
              type="submit"
              variant="atlas"
              size="pill"
              className="mt-4 w-full"
              disabled={reset.isPending}
            >
              {t("resetSave", lang)}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
