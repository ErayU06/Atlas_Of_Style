import { Capacitor } from "@capacitor/core";

/**
 * App Store aboneliğinin uygulama tarafı, RevenueCat üzerinden.
 *
 * Neden ince bir sarmalayıcı: satın alma yalnızca gerçek cihazda var.
 * Tarayıcıda (geliştirme sunucusu, Playwright, web derlemesi) eklenti
 * yok; her çağrı burada "satın alma yok" diye dönüyor ve sayfa çalışmaya
 * devam ediyor. Eklenti ancak gerçekten gerektiğinde, dinamik olarak
 * yükleniyor; web paketi onu hiç indirmiyor.
 *
 * ANAHTAR: `VITE_REVENUECAT_IOS_KEY`. RevenueCat'in **genel** SDK
 * anahtarı — istemciye gömülmek üzere tasarlanmış, gizli bilgi değil;
 * yine de kaynağa yazılmıyor, ortamdan geliyor. Yoksa uygulama normal
 * çalışıyor, yalnızca satın alma kapalı kalıyor.
 *
 * Fiyat **asla koda yazılmıyor**: mağazadan okunuyor. Kullanıcının
 * ülkesine, para birimine ve vergisine göre değişen tek doğru kaynak o,
 * ve Apple 3.1.1 satın alma düğmesinin yanında doğru fiyatı şart koşuyor.
 */

/** RevenueCat panelinde tanımlanan yetki adı. */
const ENTITLEMENT = "premium";

export type Entitlement = {
  active: boolean;
  /** Yetkinin bittiği an. Üyelik yoksa null. */
  expiresAt: Date | null;
  productId: string | null;
};

export type PremiumOffer = {
  /** "6,00 $" — mağazanın biçimlendirdiği hâli, olduğu gibi gösteriliyor. */
  priceString: string;
  productId: string;
  /** Satın alma çağrısına geri verilecek paket. */
  pkg: unknown;
};

export const NO_ENTITLEMENT: Entitlement = {
  active: false,
  expiresAt: null,
  productId: null,
};

const apiKey = import.meta.env.VITE_REVENUECAT_IOS_KEY as string | undefined;

/** Satın alma bu cihazda mümkün mü? */
export function billingAvailable(): boolean {
  return Capacitor.isNativePlatform() && !!apiKey;
}

let ready: Promise<typeof import("@revenuecat/purchases-capacitor")> | null =
  null;

async function sdk() {
  if (!billingAvailable()) return null;
  if (!ready) {
    ready = (async () => {
      const mod = await import("@revenuecat/purchases-capacitor");
      await mod.Purchases.configure({ apiKey: apiKey! });
      return mod;
    })();
  }
  try {
    return await ready;
  } catch {
    // Yapılandırma başarısızsa satın alma kapalı kalıyor, uygulama açık.
    ready = null;
    return null;
  }
}

type RcCustomerInfo = {
  entitlements: {
    active: Record<
      string,
      {
        isActive: boolean;
        expirationDate: string | null;
        productIdentifier: string;
      }
    >;
  };
};

function read(info: unknown): Entitlement {
  const ent = (info as RcCustomerInfo)?.entitlements?.active?.[ENTITLEMENT];
  if (!ent?.isActive) return NO_ENTITLEMENT;
  return {
    active: true,
    expiresAt: ent.expirationDate ? new Date(ent.expirationDate) : null,
    productId: ent.productIdentifier ?? null,
  };
}

/** Cihazın bildiği güncel yetki. Satın alma yoksa "yok" dönüyor. */
export async function currentEntitlement(): Promise<Entitlement> {
  const mod = await sdk();
  if (!mod) return NO_ENTITLEMENT;
  try {
    const { customerInfo } = await mod.Purchases.getCustomerInfo();
    return read(customerInfo);
  } catch {
    return NO_ENTITLEMENT;
  }
}

/** Mağazadaki aylık ürün ve fiyatı. */
export async function loadOffer(): Promise<PremiumOffer | null> {
  const mod = await sdk();
  if (!mod) return null;
  try {
    const { current } = await mod.Purchases.getOfferings();
    const pkg = current?.availablePackages?.[0];
    if (!pkg) return null;
    return {
      priceString: pkg.product.priceString,
      productId: pkg.product.identifier,
      pkg,
    };
  } catch {
    return null;
  }
}

export type PurchaseResult =
  | { status: "bought"; entitlement: Entitlement }
  | { status: "cancelled" }
  | { status: "unavailable" }
  | { status: "failed"; message: string };

export async function buy(offer: PremiumOffer): Promise<PurchaseResult> {
  const mod = await sdk();
  if (!mod) return { status: "unavailable" };
  try {
    const res = await mod.Purchases.purchasePackage({
      // Tip eklentinin kendi paket tipini istiyor; `loadOffer` onu
      // olduğu gibi taşıyor, araya hiçbir dönüşüm girmiyor.
      aPackage: offer.pkg as Parameters<
        typeof mod.Purchases.purchasePackage
      >[0]["aPackage"],
    });
    return { status: "bought", entitlement: read(res.customerInfo) };
  } catch (err) {
    // Kullanıcının vazgeçmesi hata değil: eklenti bunu da fırlatıyor ama
    // ayrı bir bayrakla işaretliyor.
    if ((err as { userCancelled?: boolean })?.userCancelled) {
      return { status: "cancelled" };
    }
    return {
      status: "failed",
      message: (err as { message?: string })?.message ?? "",
    };
  }
}

/** Apple 3.1.1'in zorunlu tuttuğu geri yükleme. */
export async function restore(): Promise<Entitlement> {
  const mod = await sdk();
  if (!mod) return NO_ENTITLEMENT;
  try {
    const { customerInfo } = await mod.Purchases.restorePurchases();
    return read(customerInfo);
  } catch {
    return NO_ENTITLEMENT;
  }
}

/**
 * Satın almayı hesaba bağlar.
 *
 * Giriş yapıldığında çağrılıyor: RevenueCat'teki kimlik bizim kullanıcı
 * kimliğimiz oluyor, böylece abonelik olayları (webhook) doğru hesaba
 * düşüyor ve üyelik ikinci cihazda da açılıyor.
 */
export async function identify(userId: number): Promise<Entitlement> {
  const mod = await sdk();
  if (!mod) return NO_ENTITLEMENT;
  try {
    const { customerInfo } = await mod.Purchases.logIn({
      appUserID: String(userId),
    });
    return read(customerInfo);
  } catch {
    return NO_ENTITLEMENT;
  }
}

export async function forgetIdentity(): Promise<void> {
  const mod = await sdk();
  if (!mod) return;
  try {
    await mod.Purchases.logOut();
  } catch {
    /* zaten anonimse eklenti hata atıyor; önemsiz */
  }
}
