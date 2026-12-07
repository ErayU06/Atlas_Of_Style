import { and, eq, isNull, gt, lt, or } from "drizzle-orm";
import * as schema from "@db/schema";
import { getDb } from "./connection";

/**
 * Şifre sıfırlama biletleri.
 *
 * Jetonun kendisi hiçbir zaman saklanmıyor — yalnızca SHA-256 özeti.
 * Veritabanını okuyan biri eldeki özetten bağlantıdaki jetonu üretemez,
 * dolayısıyla kimsenin şifresini sıfırlayamaz.
 */

export async function createReset(
  userId: number,
  tokenHash: string,
  expiresAt: Date,
): Promise<void> {
  // Aynı hesaba ait kullanılmamış biletleri ölü sayıyoruz: yeni bilet
  // isteyen kişi eskisini kaybetmiş demektir ve iki geçerli bilet, iki
  // açık kapı olurdu.
  await getDb()
    .update(schema.passwordResets)
    .set({ usedAt: new Date() })
    .where(
      and(
        eq(schema.passwordResets.userId, userId),
        isNull(schema.passwordResets.usedAt),
      ),
    );
  await getDb()
    .insert(schema.passwordResets)
    .values({ userId, tokenHash, expiresAt });
}

/** Kullanılmamış ve süresi geçmemiş bileti döndürür. */
export async function findLiveReset(tokenHash: string) {
  const rows = await getDb()
    .select()
    .from(schema.passwordResets)
    .where(
      and(
        eq(schema.passwordResets.tokenHash, tokenHash),
        isNull(schema.passwordResets.usedAt),
        gt(schema.passwordResets.expiresAt, new Date()),
      ),
    )
    .limit(1);
  return rows.at(0);
}

export async function consumeReset(id: number): Promise<void> {
  await getDb()
    .update(schema.passwordResets)
    .set({ usedAt: new Date() })
    .where(eq(schema.passwordResets.id, id));
}

/**
 * Ölmüş biletleri siler. Sıfırlama isteği geldikçe çağrılıyor; ayrı bir
 * zamanlanmış iş kurmaya değmeyecek kadar küçük bir tablo.
 */
export async function pruneResets(): Promise<void> {
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
  await getDb()
    .delete(schema.passwordResets)
    .where(
      or(
        lt(schema.passwordResets.expiresAt, cutoff),
        lt(schema.passwordResets.usedAt, cutoff),
      ),
    );
}
