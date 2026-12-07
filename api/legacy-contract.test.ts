import { describe, expect, it } from "vitest";
import { loginInput, signupInput } from "./localAuthRouter";

/**
 * App Store'daki sürümün sözleşmesi.
 *
 * Yeni sunucu, yayındaki eski uygulamayla konuşmaya devam etmek zorunda:
 * yeni sürüm onaylanana kadar herkes eskisini kullanıyor ve o sürüm
 * güncellenemiyor. Bu dosya, eski istemcinin **tam olarak gönderdiği**
 * gövdelerin hâlâ kabul edildiğini doğruluyor.
 *
 * Bir test düşerse yayındaki uygulama bozulmuş demektir — gerçek
 * kullanıcılar için, bugünden itibaren.
 */
describe("yayındaki sürümle uyumluluk", () => {
  describe("localAuth.signup", () => {
    // Eski istemci: { username, password, gender? } — e-posta göndermiyor.
    it("e-postasız kayıt kabul ediliyor", () => {
      expect(
        signupInput.safeParse({ username: "eray06", password: "abc123" })
          .success,
      ).toBe(true);
    });

    it("altı karakterlik şifre hâlâ geçerli", () => {
      // Yayındaki ekran kullanıcıya "en az 6 karakter" diyor ve girdiyi
      // kısıtlamıyor. Sunucu sekiz isteseydi o sürümde kayıt olmak
      // bugünden itibaren çalışmazdı.
      expect(
        signupInput.safeParse({ username: "eray06", password: "abcdef" })
          .success,
      ).toBe(true);
      expect(
        signupInput.safeParse({ username: "eray06", password: "123456" })
          .success,
      ).toBe(true);
    });

    it("cinsiyet alanı hâlâ kabul ediliyor", () => {
      expect(
        signupInput.safeParse({
          username: "eray06",
          password: "abc123",
          gender: "male",
        }).success,
      ).toBe(true);
    });

    it("beş karakter hâlâ reddediliyor", () => {
      expect(
        signupInput.safeParse({ username: "eray06", password: "abcde" })
          .success,
      ).toBe(false);
    });
  });

  describe("localAuth.login", () => {
    // Eski istemci `identifier` diye bir alan bilmiyor.
    it("eski `username` alanıyla giriş kabul ediliyor", () => {
      expect(
        loginInput.safeParse({ username: "eray06", password: "abc123" })
          .success,
      ).toBe(true);
    });

    it("yeni `identifier` alanı da kabul ediliyor", () => {
      expect(
        loginInput.safeParse({
          identifier: "eray@example.com",
          password: "abc123",
        }).success,
      ).toBe(true);
    });

    it("ikisi de yoksa reddediliyor", () => {
      expect(loginInput.safeParse({ password: "abc123" }).success).toBe(false);
    });

    it("eski kısa şifre girişte hâlâ geçiyor", () => {
      // Giriş alt sınırı 1: altı haneli şifreyle kaydolmuş mevcut
      // kullanıcı kendi hesabına girebilmeli.
      expect(
        loginInput.safeParse({ username: "eray06", password: "abc" }).success,
      ).toBe(true);
    });
  });
});
