import { z } from "zod";
import * as cookie from "cookie";
import crypto from "node:crypto";
import { TRPCError } from "@trpc/server";
import { Session } from "@contracts/constants";
import { getSessionCookieOptions } from "./lib/cookies";
import { createRouter, publicQuery } from "./middleware";
import { signSessionToken } from "./kimi/session";
import { env } from "./lib/env";
import {
  findUserByEmail,
  findUserByUnionId,
  touchLastSignIn,
  upsertUser,
} from "./queries/users";
import { findPostgresError } from "./lib/pg-error";
import { check, clientAddress, forget, record } from "./lib/rate-limit";
import {
  consumeReset,
  createReset,
  findLiveReset,
  pruneResets,
} from "./queries/password-reset";
import { sendMail } from "./lib/mail";
import { resetMail, type MailLang } from "./lib/reset-mail";
import { bumpTokenVersion, setUserPassword } from "./queries/users";
import type { TrpcContext } from "./context";

const usernameSchema = z
  .string()
  .min(3)
  .max(24)
  .regex(/^[a-z0-9_]+$/)
  .transform((s) => s.toLowerCase());

const localId = (username: string) => `local:${username}`;

/**
 * Five wrong passwords a minute for one address against one username, and a
 * wider cap so the same address cannot simply walk through usernames. Both
 * count failures only: a correct password clears the record, so nobody
 * signing in normally ever meets either number.
 */
/** Bağlantının ömrü. Uzun olursa posta kutusu bir açık kapıya dönüşür. */
const RESET_TTL_MS = 30 * 60_000;

const ATTEMPT_WINDOW_MS = 60_000;
const ATTEMPTS_PER_USER = 5;
const ATTEMPTS_PER_ADDRESS = 20;

function tooManyAttempts(retryAfterMs: number) {
  const seconds = Math.ceil(retryAfterMs / 1000);
  return new TRPCError({
    code: "TOO_MANY_REQUESTS",
    message: `too_many_attempts:${seconds}`,
  });
}

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3)
  .max(320)
  .email();
const genderSchema = z.enum(["male", "female"]);

/**
 * Şifre sıfırlamadaki kural: en az sekiz karakter ve en az iki tür
 * (harf, rakam, simge).
 *
 * **Girişte uygulanmıyor** — orada alt sınır hâlâ 1. Kural girişe de
 * konsaydı altı haneli şifreyle kaydolmuş mevcut kullanıcılar kendi
 * hesaplarına giremez olurdu; kuralı sıkmak onları dışarıda bırakmak
 * anlamına gelemez.
 *
 * **Kayıtta da uygulanmıyor.** App Store'daki sürüm kullanıcıya "en az 6
 * karakter" diyor ve girdiyi hiç kısıtlamadan yolluyor; sunucu sekiz
 * isteseydi o sürümde kayıt olmak bugünden itibaren çalışmazdı. Sıkı
 * kural yeni istemcinin kayıt ekranında duruyor (`Login.tsx`), sunucuda
 * yalnızca eski sözleşme korunuyor. Eski sürüm App Store'dan kalktıktan
 * sonra `signup` de buna çevrilebilir.
 */
const newPasswordSchema = z
  .string()
  .min(8)
  .max(72)
  .refine(
    (p) =>
      [/[a-zA-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter((re) => re.test(p))
        .length >= 2,
    { message: "password_too_simple" },
  );

/**
 * Girişte tek alan var: e-posta ya da kullanıcı adı.
 *
 * Kullanıcı hangisiyle kaydolduğunu hatırlamak zorunda kalmasın diye iki
 * ayrı sekme yok. İçinde "@" geçen her şey e-posta denemesi sayılıyor —
 * kullanıcı adı alfabesinde "@" yok, o yüzden ayrım kesin.
 */
function looksLikeEmail(value: string) {
  return value.includes("@");
}

function hashPassword(password: string, salt: string) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

async function issueSession(
  ctx: TrpcContext,
  unionId: string,
  tokenVersion: number,
): Promise<string> {
  const token = await signSessionToken({
    unionId,
    clientId: env.appId,
    tv: tokenVersion,
  });
  const opts = getSessionCookieOptions(ctx.req.headers);
  ctx.resHeaders.append(
    "set-cookie",
    cookie.serialize(Session.cookieName, token, {
      httpOnly: opts.httpOnly,
      path: opts.path,
      sameSite: opts.sameSite?.toLowerCase() as "lax" | "none",
      secure: opts.secure,
      maxAge: Session.maxAgeMs / 1000,
    }),
  );
  // Web ignores this — it relies on the cookie above. The Capacitor native
  // app has no reliable cross-origin cookie jar, so it captures this token
  // and sends it back as a Bearer header (see api/kimi/auth.ts).
  return token;
}

/**
 * Girdi şemaları dışa açık: `api/legacy-contract.test.ts` bunları
 * App Store'daki sürümün gönderdiği gövdelerle doğruluyor.
 */
export const signupInput = z.object({
        username: usernameSchema,
        // Yayındaki sürümün sözleşmesi. Değiştirme — gerekçe
        // `newPasswordSchema`'nın başında.
        password: z.string().min(6).max(72),
        name: z.string().min(1).max(60).optional(),
        /**
         * Şemada **isteğe bağlı kalıyor, yeni uygulamada zorunlu.**
         *
         * App Store'daki sürüm bu uca e-posta göndermiyor; zorunlu
         * yapmak o sürümde kaydı tamamen bozardı. Zorunluluk yeni
         * istemcinin kayıt ekranında; sunucu yalnızca gelen adresin
         * benzersiz olmasını güvence altına alıyor.
         */
        email: emailSchema.optional(),
        // Optional: App Store Review Guideline 5.1.1(ii) bars requiring
        // personal data the core experience doesn't need, and a style atlas
        // works the same whether or not this is answered. Left unset the
        // column stays NULL — it is already nullable in db/schema.ts, so
        // making it optional needs no migration.
        gender: genderSchema.optional(),
});

export const loginInput = z
  .object({
    /** Yeni istemci bunu gönderiyor: e-posta ya da kullanıcı adı. */
    identifier: z.string().trim().min(1).max(320).optional(),
    /**
     * App Store'daki sürüm hâlâ bunu gönderiyor, o yüzden kabul
     * edilmeye devam ediyor. İkisinden biri yeterli.
     */
    username: z.string().trim().min(1).max(320).optional(),
    password: z.string().min(1).max(72),
  })
  .refine((v) => !!(v.identifier ?? v.username), {
    message: "identifier_required",
  });

export const localAuthRouter = createRouter({
  signup: publicQuery
    .input(signupInput)
    .mutation(async ({ ctx, input }) => {
      const unionId = localId(input.username);
      const existing = await findUserByUnionId(unionId);
      if (existing) {
        throw new TRPCError({ code: "CONFLICT", message: "username_taken" });
      }
      // Benzersizliği asıl koruyan veritabanı indeksi; bu kontrol yalnızca
      // kullanıcıya sürücü hatası yerine anlaşılır bir cevap vermek için.
      if (input.email && (await findUserByEmail(input.email))) {
        throw new TRPCError({ code: "CONFLICT", message: "email_taken" });
      }
      const salt = crypto.randomBytes(16).toString("hex");
      await upsertUser({
        unionId,
        name: input.name || input.username,
        email: input.email,
        gender: input.gender,
        passwordHash: `${salt}:${hashPassword(input.password, salt)}`,
        lastSignInAt: new Date(),
      });
      // A row that did not exist a moment ago starts at the column default.
      const token = await issueSession(ctx, unionId, 0);
      return { success: true, token };
    }),

  login: publicQuery
    .input(loginInput)
    .mutation(async ({ ctx, input }) => {
      const raw = (input.identifier ?? input.username ?? "").trim();
      const address = clientAddress(ctx.req.headers);

      /**
       * E-postayla girişte hesabı önce bulmak gerekiyor, çünkü kaba
       * kuvvet sayacı `unionId` üzerinden işliyor. Aynı hesap iki ayrı
       * adla sayılmasın diye sayaç her iki yolda da aynı anahtara
       * düşüyor. Hesap yoksa yazılan metin anahtar oluyor: var olmayan
       * bir adrese sınırsız deneme yapılmasın.
       */
      const byEmail = looksLikeEmail(raw)
        ? await findUserByEmail(raw)
        : undefined;
      const unionId =
        byEmail?.unionId ?? (looksLikeEmail(raw) ? `email:${raw}` : localId(raw.toLowerCase()));
      const perUser = `login:${address}:${unionId}`;
      const perAddress = `login:${address}`;

      // Checked before the database is touched, so a blocked caller costs
      // one map lookup rather than a query and a scrypt round.
      for (const [key, limit] of [
        [perUser, ATTEMPTS_PER_USER],
        [perAddress, ATTEMPTS_PER_ADDRESS],
      ] as const) {
        const verdict = check(key, limit);
        if (!verdict.allowed) throw tooManyAttempts(verdict.retryAfterMs);
      }

      const user = byEmail ?? (await findUserByUnionId(unionId));
      const invalid = () => {
        record(perUser, ATTEMPT_WINDOW_MS);
        record(perAddress, ATTEMPT_WINDOW_MS);
        return new TRPCError({
          code: "UNAUTHORIZED",
          message: "invalid_credentials",
        });
      };
      if (!user || !user.passwordHash) throw invalid();
      const [salt, stored] = user.passwordHash.split(":");
      // A passwordHash that didn't come from signup — a value typed straight
      // into the column by hand, say — has no ":" separator, so `stored` is
      // undefined and the Buffer.from() below throws. That surfaced as a 500
      // and a generic "something went wrong" in the app instead of a clean
      // rejection, which is a confusing way to discover the column holds
      // plaintext. Treat a malformed hash as what it is: not a credential.
      if (!salt || !stored) throw invalid();
      const candidate = hashPassword(input.password, salt);
      const a = Buffer.from(stored, "hex");
      const b = Buffer.from(candidate, "hex");
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) throw invalid();
      // Everything above rejects a bad credential with a clean 401. Past this
      // line the password was correct, so any throw is infrastructure, not the
      // user — and it reaches the app as the same opaque "something went
      // wrong" that a wrong password would have shown. Label it on the way
      // out so the server log says which half failed.
      // The password was right, so this address is not guessing. Clearing
      // both records keeps a shared address — an office, a campus, mobile
      // carrier NAT — from locking out the people behind it.
      forget(perUser);
      forget(perAddress);

      try {
        // The row was loaded above, so this only refreshes it. Going through
        // upsertUser here used to send an INSERT ... ON CONFLICT carrying no
        // email, which Postgres rejects on the NOT NULL check before it ever
        // looks at the conflict — a 500 on every successful password check.
        await touchLastSignIn(user.unionId);
        const token = await issueSession(ctx, user.unionId, user.tokenVersion);
        return { success: true, token };
      } catch (cause) {
        console.error("[auth] login failed after the password verified", {
          // Not the unionId: it embeds the username, and this line fires on
          // infrastructure faults that say nothing about who was signing in.
          userId: user.id,
          step: "touchLastSignIn / issueSession",
          // Unwrapped: Drizzle hides the driver's SQLSTATE behind its own
          // error, so reading `cause.code` directly yields undefined.
          pg: findPostgresError(cause) ?? "<not a database error>",
          cause,
        });
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "login_session_failed",
          cause,
        });
      }
    }),

  /**
   * Sıfırlama bağlantısı ister.
   *
   * **Her durumda aynı cevabı veriyor.** Adres kayıtlı olsa da olmasa
   * da, e-posta gidebilse de gidemese de `{ ok: true }`. Aksi hâlde bu
   * uç nokta "bu adresin hesabı var mı" sorusunu cevaplayan bir araca
   * dönerdi.
   */
  requestReset: publicQuery
    .input(
      z.object({
        email: emailSchema,
        lang: z
          .enum(["tr", "en", "zh", "hi", "es", "ar"])
          .optional()
          .default("en"),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const address = clientAddress(ctx.req.headers);
      const key = `reset:${address}`;
      const verdict = check(key, 5);
      if (!verdict.allowed) throw tooManyAttempts(verdict.retryAfterMs);
      record(key, 15 * 60_000);

      const user = await findUserByEmail(input.email);
      // Hesap yoksa sessizce bitiyor; cevap yine aynı.
      if (!user) return { ok: true };

      void pruneResets().catch(() => {});

      const token = crypto.randomBytes(32).toString("base64url");
      const tokenHash = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
      await createReset(
        user.id,
        tokenHash,
        new Date(Date.now() + RESET_TTL_MS),
      );

      const base = env.publicAppUrl.replace(/\/$/, "");
      if (base) {
        const mail = resetMail(
          input.lang as MailLang,
          `${base}/reset?token=${token}`,
        );
        await sendMail({ to: input.email, ...mail });
      }
      return { ok: true };
    }),

  /**
   * Bileti harcar ve şifreyi değiştirir.
   *
   * Sonunda `tokenVersion` artıyor: şifre değiştiyse o hesabın bütün
   * açık oturumları kapanmalı. Şifreyi ele geçiren biri hâlâ girişli
   * kalsaydı sıfırlama işe yaramazdı.
   */
  resetPassword: publicQuery
    .input(
      z.object({
        token: z.string().min(16).max(256),
        password: newPasswordSchema,
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const address = clientAddress(ctx.req.headers);
      const key = `reset-use:${address}`;
      const verdict = check(key, 10);
      if (!verdict.allowed) throw tooManyAttempts(verdict.retryAfterMs);

      const tokenHash = crypto
        .createHash("sha256")
        .update(input.token)
        .digest("hex");
      const ticket = await findLiveReset(tokenHash);
      if (!ticket) {
        record(key, 15 * 60_000);
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "reset_link_invalid",
        });
      }

      const salt = crypto.randomBytes(16).toString("hex");
      await setUserPassword(
        ticket.userId,
        `${salt}:${hashPassword(input.password, salt)}`,
      );
      await consumeReset(ticket.id);
      await bumpTokenVersion(ticket.userId);
      return { ok: true };
    }),
});