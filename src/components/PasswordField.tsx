import { useId, useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { t } from "@/i18n";

/**
 * Göz ikonlu şifre alanı.
 *
 * Üç ekranda (giriş, kayıt, sıfırlama) aynı alan var; biçimi ve
 * erişilebilirlik ayrıntıları tek yerde dursun diye bileşen oldu.
 *
 * **iOS otomatik doldurma kırılmasın diye üç kural:**
 *
 * 1. `autoComplete` **sabit** kalıyor; göz ikonuna basınca yalnızca
 *    `type` değişiyor. Parola yöneticisi alanı `autocomplete` ve `name`
 *    üzerinden tanıyor, `type` üzerinden değil.
 * 2. `name` veriliyor. İsimsiz alanı Safari'nin anahtar zinciri
 *    eşleştiremiyor ve kaydetme teklifi hiç çıkmıyor.
 * 3. Göz düğmesi `tabIndex={-1}`: klavyedeki "ileri" tuşu şifreden
 *    sonra göze değil, bir sonraki alana gitmeli.
 *
 * Kayıt ve sıfırlamada `autoComplete="new-password"` veriliyor — iOS'un
 * güçlü şifre önerisini çıkaran şey bu. Girişte `current-password`.
 */
export default function PasswordField({
  value,
  onChange,
  placeholder,
  autoComplete,
  name,
  hint,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  autoComplete: "current-password" | "new-password";
  name: string;
  hint?: string;
}) {
  const { lang } = useApp();
  const [shown, setShown] = useState(false);
  const id = useId();

  return (
    <div>
      <div className="relative">
        <Lock
          size={16}
          className="absolute start-4 top-1/2 -translate-y-1/2 text-atlas-muted/70"
          aria-hidden
        />
        <input
          id={id}
          name={name}
          type={shown ? "text" : "password"}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          className="w-full rounded-full border border-atlas-line bg-atlas-surface py-3 pe-12 ps-11 text-base md:text-sm text-atlas-ink shadow-card outline-none placeholder:text-atlas-muted/70 focus:border-atlas-clay/50"
        />
        <button
          type="button"
          onClick={() => setShown(v => !v)}
          aria-label={t(shown ? "passwordHide" : "passwordShow", lang)}
          aria-pressed={shown}
          aria-controls={id}
          tabIndex={-1}
          className="tap absolute end-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-atlas-muted"
        >
          {shown ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
      {hint && <p className="mt-1 ps-4 text-micro text-atlas-muted/70">{hint}</p>}
    </div>
  );
}
