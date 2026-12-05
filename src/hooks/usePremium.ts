import { useCallback, useEffect, useMemo, useState } from "react";
import { trpc } from "@/providers/trpc";
import { useAuth } from "@/hooks/useAuth";
import {
  billingAvailable,
  currentEntitlement,
  identify,
  restore as restorePurchases,
  NO_ENTITLEMENT,
  type Entitlement,
} from "@/lib/billing";

/**
 * Premium üyelik durumu.
 *
 * Hesap ile üyelik iki ayrı şey: kaydolmak favorileri, notları ve
 * pasaportu cihazlar arasında taşıyor, kilitli içeriği açmıyor.
 *
 * Üç kaynak var ve üçü de gerekiyor:
 *
 * 1. **Cihazdaki mağaza yetkisi** — asıl kaynak. Satın alma ve iptal
 *    burada görülüyor, giriş yapılmamış olsa bile çalışıyor.
 * 2. **Hesaptaki ayna** — telefon değişince üyeliğin gelmesi için.
 * 3. **Yerel önbellek** — ilk karede. İkisi de ağ istiyor; önbellek
 *    olmasaydı uygulama her açılışta bir an kilitli görünür, duvar
 *    yanıp sönerdi.
 *
 * Herhangi biri "açık" diyorsa açık. Bu kasıtlı: yanlışlıkla kilitlemek,
 * parasını ödemiş birine içeriği kapatmak demek; yanlışlıkla açık
 * bırakmanın bedeli ise bir sonraki eşitlemede kapanması.
 */
const CACHE_KEY = "aos-premium-until";

/** Düz dizge tutuluyor, JSON değil — uygulamadaki diğer anahtarlar gibi. */
function readCache(): number {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    const n = raw ? Number(raw) : 0;
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

function writeCache(ms: number) {
  try {
    if (ms > 0) localStorage.setItem(CACHE_KEY, String(ms));
    else localStorage.removeItem(CACHE_KEY);
  } catch {
    /* depolama kapalıysa durum yalnızca bu oturumda kalır */
  }
}

export function usePremium() {
  const { user, isAuthenticated } = useAuth();
  const [device, setDevice] = useState<Entitlement>(NO_ENTITLEMENT);
  /**
   * Yalnızca ilk karede işe yarıyor, sonra cihaz ve sunucu devralıyor.
   * Bu yüzden state'i hiç güncellenmiyor — güncellemek, her eşitlemede
   * bir tur daha render demek olurdu.
   */
  const [cached] = useState<number>(() => readCache());
  const [checking, setChecking] = useState(() => billingAvailable());
  /**
   * Saat render sırasında okunamıyor: `Date.now()` saf olmayan bir
   * çağrı, aynı render iki kez çalıştığında farklı sonuç veriyor.
   * Dakikada bir tazeleniyor; bu aynı zamanda uygulama açıkken biten
   * aboneliğin duvarı kendiliğinden geri getirmesini sağlıyor.
   */
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const server = trpc.premium.status.useQuery(undefined, {
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5,
  });
  const sync = trpc.premium.sync.useMutation();

  // Cihazdaki yetkiyi oku. Giriş varsa RevenueCat'teki kimlik bizim
  // kullanıcı kimliğimiz oluyor; abonelik olayları o zaman doğru hesaba
  // düşüyor ve üyelik ikinci cihazda da açılıyor.
  useEffect(() => {
    let alive = true;
    // Satın alma yoksa `checking` zaten baştan false; burada bir daha
    // yazmak boş bir render turu daha açıyordu.
    if (!billingAvailable()) return;
    void (async () => {
      const ent = isAuthenticated && user ? await identify(user.id) : await currentEntitlement();
      if (!alive) return;
      setDevice(ent);
      setChecking(false);
    })();
    return () => {
      alive = false;
    };
  }, [isAuthenticated, user]);

  const deviceMs = device.active ? (device.expiresAt?.getTime() ?? 0) : 0;
  const serverMs = server.data?.until
    ? new Date(server.data.until).getTime()
    : 0;
  const best = Math.max(deviceMs, serverMs, cached);
  const isPremium = best > now;

  // En ileri tarihi önbelleğe al, böylece uygulama çevrimdışı açıldığında
  // duvar yanlışlıkla çıkmıyor. Yazmak state'e dokunmuyor: `best` zaten
  // cihaz ve sunucudan hesaplanıyor, önbellek yalnızca sonraki açılış
  // için duruyor.
  useEffect(() => {
    if (best > cached) writeCache(best);
  }, [best, cached]);

  // Cihazda hesapta olmayan bir üyelik varsa hesaba yaz. `sync` yalnızca
  // ileri taşıyor, yani bu çağrı erişimi uzatmaktan başka bir şey yapamaz.
  useEffect(() => {
    if (!isAuthenticated || !device.active || !device.expiresAt) return;
    if (deviceMs <= serverMs) return;
    sync.mutate({
      until: device.expiresAt.toISOString(),
      productId: device.productId ?? "unknown",
    });
    // `sync` her renderda yeni bir nesne; bağımlılığa girerse döngü olur.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, device.active, deviceMs, serverMs]);

  const refresh = useCallback(async () => {
    const ent = await currentEntitlement();
    setDevice(ent);
    if (isAuthenticated) await server.refetch();
  }, [isAuthenticated, server]);

  const restore = useCallback(async () => {
    const ent = await restorePurchases();
    setDevice(ent);
    if (isAuthenticated) await server.refetch();
    return ent.active;
  }, [isAuthenticated, server]);

  return useMemo(
    () => ({
      isPremium,
      /** İlk kontrol sürerken duvar gösterilmiyor: yanıp sönmesin. */
      isChecking: checking,
      until: best > 0 ? new Date(best) : null,
      canBuy: billingAvailable(),
      refresh,
      restore,
    }),
    [isPremium, checking, best, refresh, restore],
  );
}
