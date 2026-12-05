import { eq } from "drizzle-orm";
import * as schema from "@db/schema";
import { getDb } from "./connection";

/**
 * Premium üyeliğin sunucu tarafındaki aynası.
 *
 * Cihazdaki asıl kaynak App Store; burası onun hesaba bağlanmış kopyası.
 * İki işe yarıyor: kullanıcı telefon değiştirince üyeliğin gelmesi, ve
 * iptal/iade gibi cihazın haberi olmayan olayların yazılabilmesi.
 *
 * Yazma yalnızca iki yerden oluyor: doğrulanmış bir mağaza olayı
 * (webhook) ve kullanıcının kendi cihazından gelen eşitleme. İkincisi
 * tek başına yetkili değil — istemciye güvenilmiyor, bu yüzden yalnızca
 * sunucunun zaten bildiğinden **daha ileri bir tarihe** taşıyamıyor;
 * geriye alamıyor ve yoktan var edemiyor.
 */

export type PremiumState = {
  active: boolean;
  until: Date | null;
  source: string | null;
  productId: string | null;
};

function toState(row: {
  premiumUntil: Date | null;
  premiumSource: string | null;
  premiumProductId: string | null;
}): PremiumState {
  return {
    active: !!row.premiumUntil && row.premiumUntil.getTime() > Date.now(),
    until: row.premiumUntil,
    source: row.premiumSource,
    productId: row.premiumProductId,
  };
}

export async function findPremiumByUser(
  userId: number,
): Promise<PremiumState> {
  const rows = await getDb()
    .select({
      premiumUntil: schema.users.premiumUntil,
      premiumSource: schema.users.premiumSource,
      premiumProductId: schema.users.premiumProductId,
    })
    .from(schema.users)
    .where(eq(schema.users.id, userId))
    .limit(1);
  const row = rows.at(0);
  if (!row) return { active: false, until: null, source: null, productId: null };
  return toState(row);
}

export type PremiumWrite = {
  until: Date | null;
  source: string;
  productId: string | null;
  originalTxId: string | null;
};

/**
 * Üyeliği olduğu gibi yazar. Yalnızca doğrulanmış mağaza olayları için:
 * iptal ve iade bitiş tarihini **öne çekebilmeli**, yoksa parası iade
 * edilen kullanıcı erişimi sürdürür.
 */
export async function writePremium(
  userId: number,
  next: PremiumWrite,
): Promise<void> {
  await getDb()
    .update(schema.users)
    .set({
      premiumUntil: next.until,
      premiumSource: next.source,
      premiumProductId: next.productId,
      premiumOriginalTxId: next.originalTxId,
    })
    .where(eq(schema.users.id, userId));
}

/**
 * Cihazdan gelen eşitleme. Yalnızca ileri taşır.
 *
 * Elindeki tarih sunucudakinden geriyse hiçbir şey yapmıyor: eski bir
 * önbelleği olan ikinci bir cihaz, bu arada yenilenmiş bir aboneliği
 * geri saramaz. Erişimi uzatmak dışında bir etkisi yok, o yüzden
 * istemciden gelmesi güvenli.
 */
export async function extendPremium(
  userId: number,
  next: PremiumWrite,
): Promise<PremiumState> {
  const current = await findPremiumByUser(userId);
  const currentMs = current.until?.getTime() ?? 0;
  const nextMs = next.until?.getTime() ?? 0;
  if (nextMs <= currentMs) return current;
  await writePremium(userId, next);
  return findPremiumByUser(userId);
}

/** Webhook kullanıcıyı Apple'ın sabit işlem kimliğinden bulur. */
export async function findUserByOriginalTxId(originalTxId: string) {
  const rows = await getDb()
    .select({ id: schema.users.id })
    .from(schema.users)
    .where(eq(schema.users.premiumOriginalTxId, originalTxId))
    .limit(1);
  return rows.at(0);
}
