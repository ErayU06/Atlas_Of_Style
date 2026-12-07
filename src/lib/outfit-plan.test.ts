import { describe, expect, it } from "vitest";
import { countries } from "@/data/countries";
import { packingData } from "@/data/packing";
import { buildOutfitPlan, hasOutfitPlan, MAX_DAYS } from "./outfit-plan";
import type { Answers } from "./prescription";

const base: Answers = {
  countrySlug: "japan",
  month: 9,
  settings: ["casual"],
};

describe("günlük kombin planı", () => {
  it("istenen gün sayısı kadar gün veriyor", () => {
    expect(buildOutfitPlan(base, 5, "tr")).toHaveLength(5);
    expect(buildOutfitPlan(base, 1, "tr")).toHaveLength(1);
  });

  it("gün sayısı sınırların dışına taşmıyor", () => {
    expect(buildOutfitPlan(base, 0, "tr")).toHaveLength(1);
    expect(buildOutfitPlan(base, 99, "tr")).toHaveLength(MAX_DAYS);
  });

  it("aynı cevaplar aynı planı veriyor", () => {
    expect(buildOutfitPlan(base, 7, "tr")).toEqual(buildOutfitPlan(base, 7, "tr"));
  });

  it("bavul listesi olan her ülkede, her günde en az bir parça var", () => {
    for (const c of countries) {
      if (!hasOutfitPlan(c.slug)) continue;
      for (const month of [0, 3, 6, 9]) {
        const plan = buildOutfitPlan({ ...base, countrySlug: c.slug, month }, 7, "tr");
        expect(plan.length, `${c.slug} / ay ${month}`).toBe(7);
        for (const day of plan) {
          expect(day.pieces.length, `${c.slug} / gün ${day.day}`).toBeGreaterThan(0);
        }
      }
    }
  });

  it("bavul listesi olmayan ülkede plan uydurmuyor", () => {
    // Yunanistan, Portekiz, Vietnam, Arjantin, İskoçya, İrlanda —
    // `packingData` onları henüz içermiyor. Arayüz bunu `hasOutfitPlan`
    // ile sorup kullanıcıya söylüyor; boş bir plan göstermiyor.
    const without = countries.filter((c) => !packingData[c.slug]).map((c) => c.slug);
    expect(without.length, "bu liste dolu olmamalı — bavul içeriği eksik").toBeGreaterThan(0);
    for (const slug of without) {
      expect(hasOutfitPlan(slug)).toBe(false);
      expect(buildOutfitPlan({ ...base, countrySlug: slug }, 5, "tr")).toEqual([]);
    }
  });

  it("hiçbir gün yarım kalmıyor", () => {
    // En az iki parça: elbise + ayakkabı meşru bir asgari. Üst/alt ayrı
    // olduğunda üç olur.
    for (const c of countries) {
      if (!hasOutfitPlan(c.slug)) continue;
      for (const month of [0, 3, 6, 9]) {
        const plan = buildOutfitPlan({ ...base, countrySlug: c.slug, month }, 4, "tr");
        for (const day of plan) {
          expect(
            day.pieces.length,
            `${c.slug} / ay ${month} / gün ${day.day}: ${day.pieces.join(" · ")}`,
          ).toBeGreaterThanOrEqual(2);
        }
      }
    }
  });

  it("listede üst yoksa mevsimin üstü ekleniyor", () => {
    // Japonya sonbaharı: hırka, palto, bot, pantolon — üst yok.
    // `seasonBasics` devreye girmeli, yoksa gün altsız/üstsüz görünür.
    const plan = buildOutfitPlan(base, 2, "tr");
    expect(plan[0].pieces.join(" · ")).toContain("triko");
  });

  it("bilinmeyen ülkede boş dönüyor, patlamıyor", () => {
    expect(buildOutfitPlan({ ...base, countrySlug: "atlantis" }, 5, "tr")).toEqual([]);
  });

  it("ortamlar günlere dağılıyor", () => {
    const plan = buildOutfitPlan(
      { ...base, settings: ["casual", "work", "evening"] },
      6,
      "tr",
    );
    const used = new Set(plan.map((d) => d.setting));
    expect(used.size).toBe(3);
  });

  it("kışta dış katman her gün var", () => {
    // Ocak + Fransa = kış.
    const plan = buildOutfitPlan(
      { ...base, countrySlug: "france", month: 0 },
      4,
      "en",
    );
    for (const day of plan) {
      expect(day.pieces.length, `gün ${day.day}`).toBeGreaterThanOrEqual(3);
    }
  });

  it("aynı kombin arka arkaya tekrar etmiyor", () => {
    const plan = buildOutfitPlan(base, 7, "tr");
    for (let i = 1; i < plan.length; i++) {
      expect(
        plan[i].pieces.join("|"),
        `gün ${i} ile ${i + 1} aynı`,
      ).not.toBe(plan[i - 1].pieces.join("|"));
    }
  });

  it("tavsiye ve bakım maddeleri kombine girmiyor", () => {
    // "Sunscreen", "Light layers" gibi girdiler bir kombin parçası değil.
    const plan = buildOutfitPlan({ ...base, countrySlug: "turkiye", month: 6 }, 10, "en");
    const all = plan.flatMap((d) => d.pieces);
    expect(all).not.toContain("Sunscreen");
    expect(all).not.toContain("Light layers");
    expect(all).not.toContain("Swimwear");
  });

  it("altı dilin hepsinde parça adı üretiyor", () => {
    for (const lang of ["tr", "en", "zh", "hi", "es", "ar"] as const) {
      const plan = buildOutfitPlan(base, 3, lang);
      expect(plan[0].pieces.length).toBeGreaterThan(0);
      expect(plan[0].pieces.every((p) => p.trim().length > 0)).toBe(true);
    }
  });
});
