/**
 * Şifre sıfırlama e-postasının altı dildeki metni.
 *
 * Arayüz çevirileri `src/i18n.ts`'te ve o dosya istemciye ait; sunucu
 * onu içe aktarırsa tüm arayüz sözlüğü API paketine girer. Bu yüzden
 * burada ayrı duruyor — tek ekranlık bir metin için doğru takas.
 *
 * Dil istemciden geliyor: kullanıcı uygulamayı hangi dilde kullanıyorsa
 * e-posta da o dilde. Bilinmeyen bir değer gelirse İngilizce'ye düşüyor.
 */
export type MailLang = "tr" | "en" | "zh" | "hi" | "es" | "ar";

const COPY: Record<
  MailLang,
  { subject: string; intro: string; cta: string; expiry: string; ignore: string }
> = {
  tr: {
    subject: "Atlas of Style — şifre sıfırlama",
    intro: "Şifreni sıfırlamak için bir istek aldık.",
    cta: "Yeni şifre belirle",
    expiry: "Bu bağlantı 30 dakika geçerli ve bir kez kullanılabilir.",
    ignore:
      "Bu isteği sen yapmadıysan bir şey yapmana gerek yok; şifren olduğu gibi kalır.",
  },
  en: {
    subject: "Atlas of Style — password reset",
    intro: "We received a request to reset your password.",
    cta: "Set a new password",
    expiry: "This link is valid for 30 minutes and works once.",
    ignore:
      "If you did not ask for this, there is nothing to do; your password stays as it is.",
  },
  zh: {
    subject: "Atlas of Style — 重置密码",
    intro: "我们收到了重置你密码的请求。",
    cta: "设置新密码",
    expiry: "此链接 30 分钟内有效，且仅可使用一次。",
    ignore: "若这不是你发起的，无需任何操作，你的密码保持不变。",
  },
  hi: {
    subject: "Atlas of Style — पासवर्ड रीसेट",
    intro: "हमें आपका पासवर्ड रीसेट करने का अनुरोध मिला।",
    cta: "नया पासवर्ड तय करें",
    expiry: "यह लिंक 30 मिनट तक वैध है और एक ही बार काम करता है।",
    ignore:
      "यदि यह अनुरोध आपने नहीं किया, तो कुछ करने की ज़रूरत नहीं; आपका पासवर्ड वैसा ही रहेगा।",
  },
  es: {
    subject: "Atlas of Style — restablecer contraseña",
    intro: "Hemos recibido una solicitud para restablecer tu contraseña.",
    cta: "Elegir una nueva contraseña",
    expiry: "Este enlace vale 30 minutos y funciona una sola vez.",
    ignore:
      "Si no lo pediste, no tienes que hacer nada; tu contraseña sigue igual.",
  },
  ar: {
    subject: "Atlas of Style — إعادة تعيين كلمة المرور",
    intro: "وصلنا طلب لإعادة تعيين كلمة مرورك.",
    cta: "تعيين كلمة مرور جديدة",
    expiry: "هذا الرابط صالح 30 دقيقة ويعمل مرة واحدة فقط.",
    ignore: "إن لم تطلب ذلك فلا داعي لفعل شيء؛ تبقى كلمة مرورك كما هي.",
  },
};

export function resetMail(lang: MailLang, link: string) {
  const c = COPY[lang] ?? COPY.en;
  const rtl = lang === "ar";
  return {
    subject: c.subject,
    text: `${c.intro}\n\n${link}\n\n${c.expiry}\n${c.ignore}`,
    // Tek sütun, gömülü görsel yok, harici yazı tipi yok: e-posta
    // istemcilerinin çoğu zaten fazlasını kırpıyor ve görsel yüklemek
    // okundu bilgisi sızdırıyor.
    html: `<!doctype html><html lang="${lang}" dir="${rtl ? "rtl" : "ltr"}"><body style="margin:0;padding:24px;background:#faf7f2;font-family:-apple-system,Segoe UI,Roboto,sans-serif;color:#2b2724">
<div style="max-width:520px;margin:0 auto">
<p style="font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:#8a8178;margin:0 0 18px">Atlas of Style</p>
<p style="font-size:16px;line-height:1.6;margin:0 0 20px">${c.intro}</p>
<p style="margin:0 0 20px"><a href="${link}" style="display:inline-block;background:#b5542f;color:#fff;text-decoration:none;padding:13px 22px;border-radius:999px;font-size:15px;font-weight:600">${c.cta}</a></p>
<p style="font-size:13px;line-height:1.6;color:#6f675f;margin:0 0 6px">${c.expiry}</p>
<p style="font-size:13px;line-height:1.6;color:#6f675f;margin:0">${c.ignore}</p>
</div></body></html>`,
  };
}
