import { useCallback, useSyncExternalStore } from "react";

/**
 * Premium üyelik durumu.
 *
 * Eskiden hesap açmak her şeyi açıyordu: `PremiumGate` yalnızca oturuma
 * bakıyordu. Artık hesap ve üyelik iki ayrı şey — kaydolmak favoriyi,
 * günlüğü ve pasaportu cihazlar arasında taşımaya yarıyor, kilitli
 * içeriği açmıyor.
 *
 * BU SÜRÜMDE DURUM YALNIZCA CİHAZDA. Sunucuda üyelik alanı yok; eklenmesi
 * `users` tablosuna iki alanlık **eklemeli** bir göç gerektiriyor
 * (`premiumUntil`, `premiumSource`) ve kullanıcı onayı beklediği için
 * yapılmadı. Yani bugün üyelik telefonu değiştirince taşınmıyor ve gerçek
 * bir satın almaya bağlı değil; akış uçtan uca denenebilsin diye var.
 * StoreKit makbuzu bağlanana kadar bu dosyanın dışına çıkmıyor.
 *
 * Anahtar düz dizge tutuyor, JSON değil: uygulamadaki diğer anahtarlar
 * (`aos-lang`, `aos-theme`, `aos-onboarded`) da öyle ve `JSON.stringify`
 * ile yazılan değer okunamıyor.
 */
const KEY = "aos-premium";
const EVENT = "aos-premium-change";

function read(): boolean {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    // Gizli sekmede ve depolama kapalıyken erişim hata atıyor; üyelik yok
    // sayılıyor, uygulama çalışmaya devam ediyor.
    return false;
  }
}

function write(on: boolean) {
  try {
    if (on) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
  } catch {
    /* depolama yoksa durum yalnızca bu oturumda kalır */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  // Başka bir sekmede değişirse oradan da haber geliyor.
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function usePremium() {
  const isPremium = useSyncExternalStore(subscribe, read, () => false);

  const setPremium = useCallback((on: boolean) => write(on), []);

  return { isPremium, setPremium };
}
