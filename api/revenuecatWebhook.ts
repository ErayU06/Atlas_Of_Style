import type { Context } from "hono";
import { env } from "./lib/env";
import {
  findUserByOriginalTxId,
  writePremium,
  type PremiumWrite,
} from "./queries/premium";

/**
 * RevenueCat → sunucu bildirimi.
 *
 * Cihaz yalnızca satın almayı biliyor. İptal, iade, ödeme sorunu ve ek
 * süre kullanıcının telefonu hiç açılmadan olabiliyor; o olayların tek
 * geldiği yer burası. Bu yüzden bu uç nokta `writePremium` kullanıyor —
 * tarihi öne de çekebiliyor, yoksa parası iade edilen biri erişimi
 * sürdürürdü.
 *
 * Kimlik doğrulaması: RevenueCat'in gönderdiği `Authorization` başlığı,
 * panelde yazdığımız ortak sır. Sır tanımlı değilse uç nokta kapalı;
 * açıkta duran bir yazma ucu bırakmamak için varsayılan "kapalı".
 */

type RcEvent = {
  type?: string;
  app_user_id?: string;
  original_app_user_id?: string;
  product_id?: string;
  expiration_at_ms?: number | null;
  /** Apple'ın sabit işlem kimliği; abonelik yenilense de değişmiyor. */
  original_transaction_id?: string;
  store?: string;
};

/** Erişimi hemen bitiren olaylar. Gerisi bitiş tarihini ileri taşıyor. */
const REVOKING = new Set(["REFUND", "SUBSCRIPTION_PAUSED", "TRANSFER"]);

/**
 * `app_user_id` bizim kullanıcı kimliğimiz — uygulama girişten sonra
 * RevenueCat'e onu veriyor. Giriş yapmadan satın alan kişide anonim bir
 * kimlik geliyor; o durumda hesaba yazacak bir şey yok, cihazdaki yetki
 * zaten çalışıyor ve kullanıcı giriş yapınca eşitleniyor.
 */
function userIdFrom(ev: RcEvent): number | null {
  for (const raw of [ev.app_user_id, ev.original_app_user_id]) {
    if (!raw) continue;
    if (!/^\d+$/.test(raw)) continue;
    const n = Number(raw);
    if (Number.isSafeInteger(n) && n > 0) return n;
  }
  return null;
}

export function createRevenueCatWebhookHandler() {
  return async (c: Context) => {
    const secret = env.revenuecatWebhookSecret;
    if (!secret) return c.json({ error: "not configured" }, 503);
    if (c.req.header("Authorization") !== secret) {
      return c.json({ error: "unauthorized" }, 401);
    }

    let body: { event?: RcEvent };
    try {
      body = await c.req.json();
    } catch {
      return c.json({ error: "bad json" }, 400);
    }
    const ev = body.event;
    if (!ev?.type) return c.json({ error: "no event" }, 400);

    // Olayın kullanıcısı: önce taşıdığı kimlik, olmazsa daha önce bu
    // aboneliği yazdığımız hesap.
    let userId = userIdFrom(ev);
    if (!userId && ev.original_transaction_id) {
      const found = await findUserByOriginalTxId(ev.original_transaction_id);
      userId = found?.id ?? null;
    }
    // 200 dönüyoruz: hesaba bağlanamayan olay bir hata değil, anonim bir
    // satın alma. 500 dönmek RevenueCat'e tekrar denetirdi, boşuna.
    if (!userId) return c.json({ ok: true, matched: false });

    const next: PremiumWrite = {
      until: REVOKING.has(ev.type)
        ? new Date(0)
        : ev.expiration_at_ms
          ? new Date(ev.expiration_at_ms)
          : null,
      source: "app_store",
      productId: ev.product_id ?? null,
      originalTxId: ev.original_transaction_id ?? null,
    };
    await writePremium(userId, next);
    return c.json({ ok: true, matched: true });
  };
}
