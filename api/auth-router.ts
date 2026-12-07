import { z } from "zod";
import { TRPCError } from "@trpc/server";
import * as cookie from "cookie";
import { Session } from "@contracts/constants";
import { getSessionCookieOptions } from "./lib/cookies";
import { createRouter, authedQuery, publicQuery } from "./middleware";
import {
  bumpTokenVersion,
  deleteUserCascade,
  findUserByEmail,
  setUserEmail,
  toPublicUser,
} from "./queries/users";
import type { TrpcContext } from "./context";

function clearSessionCookie(ctx: Pick<TrpcContext, "req" | "resHeaders">) {
  const opts = getSessionCookieOptions(ctx.req.headers);
  ctx.resHeaders.append(
    "set-cookie",
    cookie.serialize(Session.cookieName, "", {
      httpOnly: opts.httpOnly,
      path: opts.path,
      sameSite: opts.sameSite?.toLowerCase() as "lax" | "none",
      secure: opts.secure,
      maxAge: 0,
    }),
  );
}

export const authRouter = createRouter({
  // Public, and null rather than a throw when nobody is signed in. Asking
  // "who am I?" as a guest is the app's normal first call on every launch —
  // it is not an error, and answering it with a 401 put a red UNAUTHORIZED in
  // the console of every healthy anonymous session, which is a costly thing
  // to have to rule out while debugging something else. Everything that acts
  // on an account below stays behind authedQuery.
  me: publicQuery.query(({ ctx }) =>
    ctx.user ? toPublicUser(ctx.user) : null,
  ),
  /**
   * Hesaba sonradan e-posta ekler.
   *
   * Kayıt ekranı e-postayı hiç sormuyordu, bu yüzden mevcut
   * kullanıcıların çoğunda yok. Zorunlu yapıp onları dışarıda bırakmak
   * yerine, profilden ekleyebiliyorlar; şifre sıfırlamanın çalışması
   * buna bağlı ve ekran bunu söylüyor.
   *
   * Yeni bir uç nokta — mevcut hiçbirine dokunmuyor, App Store'daki
   * sürüm bunu hiç çağırmıyor.
   */
  setEmail: authedQuery
    .input(
      z.object({
        email: z.string().trim().toLowerCase().min(3).max(320).email(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const owner = await findUserByEmail(input.email);
      if (owner && owner.id !== ctx.user.id) {
        throw new TRPCError({ code: "CONFLICT", message: "email_taken" });
      }
      await setUserEmail(ctx.user.id, input.email);
      return { email: input.email };
    }),

  logout: authedQuery.mutation(async ({ ctx }) => {
    // Clearing the cookie only takes the token away from this client. The
    // bump is what stops it being replayed by anyone who kept a copy.
    await bumpTokenVersion(ctx.user.id);
    clearSessionCookie(ctx);
    return { success: true };
  }),
  // Google Play's User Data policy requires an in-app way to delete both
  // the account and the data tied to it — see deleteUserCascade.
  deleteAccount: authedQuery.mutation(async ({ ctx }) => {
    await deleteUserCascade(ctx.user.id);
    clearSessionCookie(ctx);
    return { success: true };
  }),
});
