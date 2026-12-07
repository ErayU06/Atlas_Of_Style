import { env } from "./env";

/**
 * Tek bir e-posta gönderir.
 *
 * Sağlayıcı Resend; arayüz tek fonksiyon olduğu için başkasına geçmek
 * bu dosyayı değiştirmek demek, uygulamanın başka hiçbir yerini değil.
 *
 * Anahtar tanımlı değilse gönderim **sessizce atlanıyor ve `false`
 * dönüyor.** Çağıran taraf bunu kullanıcıya yansıtmıyor: şifre sıfırlama
 * cevabı her durumda aynı olmak zorunda, yoksa "bu adres kayıtlı mı"
 * sorusu cevaplanmış olur.
 */
export async function sendMail(opts: {
  to: string;
  subject: string;
  text: string;
  html: string;
}): Promise<boolean> {
  if (!env.resendApiKey || !env.resetFromEmail) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.resetFromEmail,
        to: [opts.to],
        subject: opts.subject,
        text: opts.text,
        html: opts.html,
      }),
    });
    if (!res.ok) {
      // Adresi loglamıyoruz: bu satır bir arıza kaydı, kimin şifre
      // sıfırladığının kaydı değil.
      console.error("[mail] send failed", {
        status: res.status,
        body: (await res.text()).slice(0, 300),
      });
      return false;
    }
    return true;
  } catch (cause) {
    console.error("[mail] send threw", { cause });
    return false;
  }
}
