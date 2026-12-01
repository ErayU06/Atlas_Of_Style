/**
 * Giriş duvarının dışında kalan örnekler.
 *
 * Uygulamayı yeni indiren biri hesap açmadan önce neye kaydolduğunu
 * görebilmeli. Şehir sayfasının ve şehir rehberinin birer örneği herkese
 * açık; gerisi `PremiumGate` arkasında kalıyor.
 *
 * Tek yerden yönetiliyor ki açılan örneği değiştirmek tek satır olsun.
 */
export const FREE_CITY_SLUG = "istanbul";
export const FREE_GUIDE_SLUG = "istanbul";

export const isFreeCity = (slug: string | undefined) => slug === FREE_CITY_SLUG;
export const isFreeGuide = (slug: string | undefined) =>
  slug === FREE_GUIDE_SLUG;
