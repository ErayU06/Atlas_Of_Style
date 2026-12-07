import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value && process.env.NODE_ENV === "production") {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value ?? "";
}

// Not enforced: only the (currently unused, no UI entry point) Kimi OAuth
// flow reads these. The app must still boot without them.
function optional(name: string): string {
  return process.env[name] ?? "";
}

export const env = {
  appId: required("APP_ID"),
  appSecret: required("APP_SECRET"),
  isProduction: process.env.NODE_ENV === "production",
  databaseUrl: required("DATABASE_URL"),
  kimiAuthUrl: optional("KIMI_AUTH_URL"),
  kimiOpenUrl: optional("KIMI_OPEN_URL"),
  ownerUnionId: process.env.OWNER_UNION_ID ?? "",
  /**
   * RevenueCat webhook'unun `Authorization` başlığına koyduğu ortak sır.
   * Boşsa webhook uç noktası her isteği reddediyor — abonelik sunucusu
   * kurulmadan önce açıkta duran bir yazma ucu bırakmamak için.
   */
  revenuecatWebhookSecret: optional("REVENUECAT_WEBHOOK_SECRET"),
  /**
   * Şifre sıfırlama e-postası için. Üçü de tanımlı değilse sıfırlama
   * kapalı: uç nokta isteği sessizce yutuyor, kullanıcıya yine aynı
   * nötr cevap dönüyor ve uygulama normal çalışıyor. Gönderilemeyecek
   * bir bağlantıyı "gönderdik" diye kaydetmekten iyisi bu.
   */
  resendApiKey: optional("RESEND_API_KEY"),
  /** Doğrulanmış alan adından bir adres: "Atlas of Style <hesap@...>" */
  resetFromEmail: optional("RESET_FROM_EMAIL"),
  /** Sıfırlama bağlantısının tabanı, örn. https://atlasofstyle.com */
  publicAppUrl: optional("PUBLIC_APP_URL"),
};
