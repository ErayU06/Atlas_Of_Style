import { eq, sql } from "drizzle-orm";
import * as schema from "@db/schema";
import type { InsertUser } from "@db/schema";
import { getDb } from "./connection";
import { env } from "../lib/env";

/**
 * A user as the client is allowed to see one.
 *
 * `findUserByUnionId` selects every column, because signing in needs the
 * password hash; `auth.me` used to hand that same row straight back, so every
 * signed-in client was being sent its own scrypt hash over the wire. Nothing
 * in the app has ever read it. Stripping it here rather than narrowing the
 * select keeps one place to look, and keeps the hash available to the code
 * that genuinely needs it.
 */
export function toPublicUser<T extends { passwordHash?: string | null }>(
  user: T,
): Omit<T, "passwordHash"> {
  const rest = { ...user };
  delete (rest as { passwordHash?: unknown }).passwordHash;
  return rest;
}

export async function findUserByUnionId(unionId: string) {
  const rows = await getDb()
    .select()
    .from(schema.users)
    .where(eq(schema.users.unionId, unionId))
    .limit(1);
  return rows.at(0);
}

// No FK cascade is defined at the DB level (see db/schema.ts), so the
// account and everything tied to it are removed explicitly, in one
// transaction, so a mid-way failure can't leave orphaned rows.
/**
 * Moves the account past every token it has already issued.
 *
 * Signing out of a stateless JWT otherwise only drops the client's copy; the
 * token itself stays valid until it expires. This is the server's half, and
 * it necessarily ends the account's other sessions too — a single token
 * cannot be singled out without keeping a list of them.
 */
/**
 * E-postadan hesap bulur, büyük/küçük harf ayırmadan.
 *
 * Karşılaştırma `lower()` ile yapılıyor çünkü benzersizlik indeksi de
 * öyle kurulu (`0007_unique_email`): "Eray@..." ile "eray@..." aynı
 * hesap sayılıyor. İkisi farklı sayılsaydı kullanıcı hangi büyük harfle
 * kaydolduğunu hatırlamak zorunda kalırdı.
 */
export async function findUserByEmail(email: string) {
  const rows = await getDb()
    .select()
    .from(schema.users)
    .where(sql`lower(${schema.users.email}) = lower(${email})`)
    .limit(1);
  return rows.at(0);
}

/**
 * Hesaba sonradan e-posta ekler.
 *
 * Mevcut kullanıcıların çoğunda e-posta yok: kayıt ekranı bunu hiç
 * sormuyordu. Hesaplarını kaybetmesinler diye e-posta zorunlu
 * yapılmadı; bunun yerine profilden ekleyebiliyorlar. Şifre sıfırlama
 * ancak ekledikten sonra çalışıyor ve ekran bunu söylüyor.
 *
 * Benzersizliği veritabanı indeksi koruyor; çakışmada sürücü hatası
 * yukarıya çıkıyor ve çağıran taraf onu "email_taken"a çeviriyor.
 */
export async function setUserEmail(
  userId: number,
  email: string,
): Promise<void> {
  await getDb()
    .update(schema.users)
    .set({ email })
    .where(eq(schema.users.id, userId));
}

/** Şifre sıfırlamanın yazdığı yer: `salt:hash`, başka hiçbir sütuna dokunmaz. */
export async function setUserPassword(
  userId: number,
  passwordHash: string,
): Promise<void> {
  await getDb()
    .update(schema.users)
    .set({ passwordHash })
    .where(eq(schema.users.id, userId));
}

export async function bumpTokenVersion(userId: number): Promise<void> {
  await getDb()
    .update(schema.users)
    .set({ tokenVersion: sql`${schema.users.tokenVersion} + 1` })
    .where(eq(schema.users.id, userId));
}

export async function deleteUserCascade(userId: number): Promise<void> {
  const db = getDb();
  await db.transaction(async (tx) => {
    await tx.delete(schema.favorites).where(eq(schema.favorites.userId, userId));
    await tx.delete(schema.tripNotes).where(eq(schema.tripNotes.userId, userId));
    await tx
      .delete(schema.discoveries)
      .where(eq(schema.discoveries.userId, userId));
    await tx.delete(schema.users).where(eq(schema.users.id, userId));
  });
}

/**
 * Only `unionId` is required now that email is nullable. The rule that made
 * email mandatory here still holds in general though: Postgres validates a
 * proposed row's NOT NULL constraints *before* it resolves ON CONFLICT, so an
 * upsert that omits any NOT NULL column without a default fails with 23502
 * even when the row already exists and the statement would only have updated
 * it. To refresh an existing row, use touchLastSignIn below rather than this.
 */
type UpsertUserInput = Partial<InsertUser> & Pick<InsertUser, "unionId">;

/**
 * Records a sign-in against a row that is already known to exist. A plain
 * UPDATE, not an upsert: the caller has just loaded the user, so there is
 * nothing to insert and no NOT NULL column to satisfy.
 */
export async function touchLastSignIn(unionId: string): Promise<void> {
  await getDb()
    .update(schema.users)
    .set({ lastSignInAt: new Date() })
    .where(eq(schema.users.unionId, unionId));
}

/** Updates one column on a row the caller is already authenticated as. */
export async function setUserGender(
  userId: number,
  gender: "male" | "female" | null,
): Promise<void> {
  await getDb()
    .update(schema.users)
    .set({ gender })
    .where(eq(schema.users.id, userId));
}

export async function upsertUser(data: UpsertUserInput) {
  const values = { ...data };
  const updateSet: Partial<InsertUser> = {
    lastSignInAt: new Date(),
    ...data,
  };

  if (
    values.role === undefined &&
    values.unionId &&
    values.unionId === env.ownerUnionId
  ) {
    values.role = "admin";
    updateSet.role = "admin";
  }

  // The insert branch only actually fires for signup, which always passes
  // a full InsertUser; callers that omit `email` (e.g. login) only ever hit
  // onConflictDoUpdate against an existing row.
  await getDb()
    .insert(schema.users)
    .values(values as InsertUser)
    .onConflictDoUpdate({ target: schema.users.unionId, set: updateSet });
}
