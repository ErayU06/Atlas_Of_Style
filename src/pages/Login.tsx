import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ChevronLeft, UserRound, Mail } from "lucide-react";
import { Capacitor } from "@capacitor/core";
import { trpc, API_BASE_URL, TRPC_URL } from "@/providers/trpc";
import { useApp } from "@/context/AppContext";
import { setNativeToken } from "@/lib/nativeAuth";
import { t } from "@/i18n";
import PasswordField from "@/components/PasswordField";

export default function Login() {
  const { lang, styleGender, setStyleGender } = useApp();
  const navigate = useNavigate();
  const utils = trpc.useUtils();

  const [tab, setTab] = useState<"login" | "signup">("signup");
  const [username, setUsername] = useState("");
  /** Kayıtta zorunlu; girişte kullanılmıyor (orada tek alan var). */
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  /** Yalnızca kayıtta: giriş yaparken şifreyi iki kez yazdırmak anlamsız. */
  const [password2, setPassword2] = useState("");
  const [error, setError] = useState<{ message: string; detail: string } | null>(null);

  const onSuccess = async (data: { success: boolean; token: string }) => {
    if (Capacitor.isNativePlatform()) {
      await setNativeToken(data.token);
    }
    await utils.invalidate();
    navigate("/profile");
  };
  const onError = (err: unknown) => {
    const data = (err as { data?: Record<string, unknown> | null } | null)?.data;
    const code = data?.code as string | undefined;
    const httpStatus = data?.httpStatus as number | undefined;
    const rawMessage = (err as { message?: string })?.message;

    console.error("[auth] login/signup failed", {
      tab,
      requestUrl: TRPC_URL,
      apiBaseUrl: API_BASE_URL,
      code: code ?? "<none \u2014 the request never reached the server>",
      httpStatus: httpStatus ?? "<none \u2014 no HTTP response>",
      message: rawMessage,
      zodError: data?.zodError,
      stack: data?.stack,
      error: err,
    });

    // A tRPC error carrying no `data` never got an HTTP response at all: DNS,
    // TLS, App Transport Security, or a CORS preflight the browser refused.
    // Calling that "wrong password" would be a lie, and it is the case that
    // has cost the most time to identify, so it is named explicitly.
    if (!code) {
      setError({
        message: t("errNetwork", lang),
        detail: `NETWORK \u00b7 ${TRPC_URL} \u00b7 ${rawMessage ?? "no response"}`,
      });
      return;
    }

    // The server puts the seconds left in the message as
    // `too_many_attempts:<seconds>` — the only way the client learns how long
    // to wait, since the rule lives entirely on the server.
    const waitSeconds =
      code === "TOO_MANY_REQUESTS"
        ? (rawMessage?.split(":")[1] ?? "60")
        : null;

    const message =
      code === "CONFLICT"
        ? rawMessage === "email_taken"
          ? t("errEmailTaken", lang)
          : rawMessage === "username_taken"
            ? t("errUsernameTaken", lang)
            : t("errTaken", lang)
        : code === "UNAUTHORIZED"
          ? t("errWrong", lang)
          : code === "BAD_REQUEST"
            ? t("errInvalid", lang)
            : waitSeconds
              ? t("errTooMany", lang).replace("{s}", waitSeconds)
              : t("errGeneric", lang);

    setError({
      message,
      // Small and muted under the message: enough for whoever is holding the
      // phone to report what actually broke, without opening a console.
      detail: `${code}${httpStatus ? ` \u00b7 HTTP ${httpStatus}` : ""} \u00b7 localAuth.${tab}`,
    });
  };

  const loginMutation = trpc.localAuth.login.useMutation({ onSuccess, onError });
  const signupMutation = trpc.localAuth.signup.useMutation({ onSuccess, onError });
  const pending = loginMutation.isPending || signupMutation.isPending;

  /**
   * Sunucu aynı kuralları yeniden uyguluyor; buradaki kontrol yalnızca
   * kullanıcıyı bir gidiş-dönüş beklemekten kurtarmak için. Girişte
   * uygulanmıyor: eski ve kısa şifreyle kaydolmuş biri kendi hesabına
   * girebilmeli.
   */
  const localProblem = (): string | null => {
    if (tab === "login") return null;
    if (!/^[a-z0-9_]{3,24}$/.test(username.trim().toLowerCase()))
      return t("errUsernameRules", lang);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim()))
      return t("errEmailFormat", lang);
    if (password.length < 8) return t("errPasswordShort", lang);
    const kinds = [/[a-zA-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter((re) =>
      re.test(password),
    ).length;
    if (kinds < 2) return t("errPasswordSimple", lang);
    if (password !== password2) return t("errPasswordMismatch", lang);
    return null;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const problem = localProblem();
    if (problem) {
      setError({ message: problem, detail: "" });
      return;
    }
    if (tab === "login") {
      // Tek alan: e-posta da olabilir kullanıcı adı da. Hangisi olduğunu
      // sunucu ayırıyor.
      loginMutation.mutate({ identifier: username.trim(), password });
    } else {
      signupMutation.mutate({
        username: username.trim().toLowerCase(),
        email: email.trim().toLowerCase(),
        password,
        gender: styleGender ?? undefined,
      });
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col px-5 pb-[calc(7rem+var(--safe-bottom))] pt-[calc(1.5rem+var(--safe-top))]">
      <Link
        to="/"
        className="inline-flex w-fit items-center gap-1 rounded-full bg-atlas-surface px-3 py-1.5 text-xs font-medium text-atlas-body shadow-card"
      >
        <ChevronLeft size={16} />
        {t("back", lang)}
      </Link>

      <div className="flex flex-1 flex-col justify-center py-8">
        <p className="text-center text-micro font-semibold uppercase tracking-[0.3em] text-atlas-muted">
          Atlas of Style
        </p>
        <h1 className="mt-3 text-center font-serif text-3xl font-semibold text-atlas-ink">
          {tab === "login" ? t("welcomeBack", lang) : t("createAccount", lang)}
        </h1>
        <p className="mx-auto mt-2 max-w-xs text-center text-sm leading-relaxed text-atlas-muted">
          {t("authDesc", lang)}
        </p>

        {/* Tabs */}
        <div className="mx-auto mt-6 flex w-full max-w-xs rounded-full border border-atlas-line bg-atlas-surface p-1 shadow-card">
          {(["signup", "login"] as const).map((k) => (
            <button
              key={k}
              onClick={() => {
                setTab(k);
                setError(null);
              }}
              className={`flex-1 rounded-full py-2 text-sm font-medium transition-colors ${
                tab === k ? "bg-atlas-clay text-white shadow-card" : "text-atlas-muted"
              }`}
            >
              {k === "signup" ? t("signupTab", lang) : t("loginTab", lang)}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={submit} className="mx-auto mt-6 w-full max-w-xs space-y-3">
          {tab === "signup" && (
            <div>
              <p className="mb-1.5 pl-4 text-micro text-atlas-muted/70">
                {t("genderOptional", lang)}
              </p>
              <div className="flex w-full rounded-full border border-atlas-line bg-atlas-surface p-1 shadow-card">
                {(["male", "female"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={styleGender === g}
                    /* Nothing is selected by default, and tapping the active
                       choice clears it again — so leaving this blank is a
                       reachable state, not just an undocumented default. */
                    onClick={() => setStyleGender(styleGender === g ? null : g)}
                    className={`flex-1 rounded-full py-2 text-sm font-medium transition-colors ${
                      styleGender === g ? "bg-atlas-clay text-white shadow-card" : "text-atlas-muted"
                    }`}
                  >
                    {g === "male" ? t("genderMale", lang) : t("genderFemale", lang)}
                  </button>
                ))}
              </div>
              <p className="mt-1 pl-4 text-micro leading-relaxed text-atlas-muted/70">
                {t("genderWhy", lang)}
              </p>
            </div>
          )}
          <div>
            <div className="relative">
              <UserRound size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-atlas-muted/70" />
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={
                  tab === "login"
                    ? t("identifierLabel", lang)
                    : t("username", lang)
                }
                name="username"
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                required
                className="w-full rounded-full border border-atlas-line bg-atlas-surface py-3 pl-11 pr-4 text-base md:text-sm text-atlas-ink shadow-card outline-none placeholder:text-atlas-muted/70 focus:border-atlas-clay/50"
              />
            </div>
            {tab === "signup" && (
              <p className="mt-1 pl-4 text-micro text-atlas-muted/70">{t("usernameHint", lang)}</p>
            )}
          </div>
          {/* Kayıtta zorunlu, girişte yok: girişte zaten tek alan var ve
              e-posta da oraya yazılabiliyor. */}
          {tab === "signup" && (
            <div>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-atlas-muted/70" />
                <input
                  type="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("email", lang)}
                  name="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  required
                  className="w-full rounded-full border border-atlas-line bg-atlas-surface py-3 pl-11 pr-4 text-base md:text-sm text-atlas-ink shadow-card outline-none placeholder:text-atlas-muted/70 focus:border-atlas-clay/50"
                />
              </div>
              <p className="mt-1 pl-4 text-micro leading-relaxed text-atlas-muted/70">
                {t("emailHint", lang)}
              </p>
            </div>
          )}
          <PasswordField
            value={password}
            onChange={setPassword}
            placeholder={t("password", lang)}
            name="password"
            // Kayıtta `new-password`: iOS'un güçlü şifre önerisini
            // çıkaran ve iki alanı birden dolduran şey bu.
            autoComplete={tab === "signup" ? "new-password" : "current-password"}
            hint={tab === "signup" ? t("passwordHint", lang) : undefined}
          />
          {tab === "signup" && (
            <PasswordField
              value={password2}
              onChange={setPassword2}
              placeholder={t("passwordAgain", lang)}
              name="password-confirm"
              autoComplete="new-password"
            />
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 px-4 py-2.5 text-center text-red-600"
            >
              <p className="text-sm">{error.message}</p>
              {error.detail && (
                <p className="mt-1 break-all font-mono text-micro leading-snug text-red-500/80">
                  {error.detail}
                </p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-atlas-clay py-3.5 text-sm font-medium text-white shadow-card transition-colors hover:bg-atlas-deep disabled:opacity-60"
          >
            {tab === "login" ? t("loginTab", lang) : t("signupButton", lang)}
          </button>

          {/* Yalnızca girişte: kayıt olurken şifresini unutmuş olamaz. */}
          {tab === "login" && (
            <Link
              to="/reset"
              className="tap block text-center text-small font-semibold text-atlas-muted"
            >
              {t("forgotLink", lang)}
            </Link>
          )}

          {/* At the point of collection, not buried in a settings screen the
              visitor can only reach once they have already handed the data
              over — which is the only place it used to be linked from. */}
          {tab === "signup" && (
            <p className="px-2 text-center text-micro leading-relaxed text-atlas-muted/80">
              {t("signupPrivacy", lang)}{" "}
              <Link to="/privacy" className="underline underline-offset-2">
                {t("signupPrivacyLink", lang)}
              </Link>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
