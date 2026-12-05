import { z } from "zod";
import { createRouter, authedQuery } from "./middleware";
import { findPremiumByUser, extendPremium } from "./queries/premium";

/**
 * Üyeliğin hesap tarafı.
 *
 * Satın almanın kendisi cihazda, App Store ile oluyor; burada yalnızca
 * sonucunun hesaba yazılması ve başka bir cihazdan okunması var.
 *
 * `sync` istemciden geliyor ve istemciye güvenilmiyor: `extendPremium`
 * yalnızca ileri taşıyor, yani bu uç nokta erişimi uzatmaktan başka bir
 * şey yapamıyor. Gerçek yetki RevenueCat webhook'unda — iptal, iade ve
 * ödeme sorunlarını yalnızca o yazabiliyor.
 *
 * App Store'daki eski sürüm bu router'ı hiç çağırmıyor; tamamen yeni bir
 * yüzey, mevcut hiçbir uç nokta değişmedi.
 */
export const premiumRouter = createRouter({
  status: authedQuery.query(({ ctx }) => findPremiumByUser(ctx.user.id)),

  sync: authedQuery
    .input(
      z.object({
        /** Yetkinin bittiği an, ISO. Süresiz (ömür boyu) için uzak tarih. */
        until: z.string().datetime(),
        productId: z.string().min(1).max(64),
        /**
         * İsteğe bağlı: cihazdaki yetki kaydı Apple'ın sabit işlem
         * kimliğini taşımıyor, onu webhook getiriyor. Eşitleme bu yüzden
         * onsuz da kabul ediliyor.
         */
        originalTxId: z.string().min(1).max(64).optional(),
      }),
    )
    .mutation(({ ctx, input }) =>
      extendPremium(ctx.user.id, {
        until: new Date(input.until),
        source: "app_store",
        productId: input.productId,
        originalTxId: input.originalTxId ?? null,
      }),
    ),
});
