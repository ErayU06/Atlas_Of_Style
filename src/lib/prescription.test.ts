import { describe, expect, it } from "vitest";
import { buildPrescription } from "./prescription";
import { colourSeasonOf } from "@/data/style-prescription";

/**
 * Motor kural tabanlı, yani sınanabilir: aynı cevaplar her zaman aynı
 * reçeteyi vermeli ve atlanan bir soru çıktıyı bozmamalı.
 */
describe("style prescription", () => {
  const base = {
    countrySlug: "japan",
    month: 9,
    settings: ["casual" as const],
  };

  it("aynı cevaplar aynı reçeteyi veriyor", () => {
    const a = buildPrescription(base, "tr");
    const b = buildPrescription(base, "tr");
    expect(a).toEqual(b);
  });

  it("bilinmeyen ülkede null dönüyor, patlamıyor", () => {
    expect(buildPrescription({ ...base, countrySlug: "atlantis" }, "en")).toBeNull();
  });

  it("alt ton atlanınca renk bölümü boş, reçete yine kuruluyor", () => {
    const rx = buildPrescription(base, "tr");
    expect(rx).not.toBeNull();
    expect(rx!.colours).toHaveLength(0);
    expect(rx!.colourSeason).toBeUndefined();
    // Giyilecekler ve yerel notlar renkten bağımsız: hâlâ dolu olmalı.
    expect(rx!.wear.length).toBeGreaterThan(0);
    expect(rx!.localNotes.length).toBeGreaterThan(0);
  });

  it("alt ton verilince renk sezonu ve palet geliyor", () => {
    const rx = buildPrescription(
      { ...base, undertone: "cool", contrast: "high" },
      "tr",
    );
    expect(rx!.colourSeason).toBe("winter-cool");
    expect(rx!.colours.length).toBeGreaterThan(0);
    expect(rx!.avoid.length).toBeGreaterThan(0);
  });

  it("güney yarımkürede mevsim ters çevriliyor", () => {
    // Ocak: kuzeyde kış, Avustralya'da yaz.
    const north = buildPrescription({ ...base, countrySlug: "france", month: 0 }, "en");
    const south = buildPrescription({ ...base, countrySlug: "australia", month: 0 }, "en");
    expect(north!.season).toBe("winter");
    expect(south!.season).toBe("summer");
  });

  it("renk sezonu alt ton ve kontrasttan türüyor", () => {
    expect(colourSeasonOf("warm", "high")).toBe("autumn-deep");
    expect(colourSeasonOf("warm", "low")).toBe("spring-warm");
    expect(colourSeasonOf("cool", "high")).toBe("winter-cool");
    expect(colourSeasonOf("neutral", "low")).toBe("summer-light");
  });

  it("altı dilin hepsinde metin üretiyor", () => {
    for (const lang of ["tr", "en", "zh", "hi", "es", "ar"] as const) {
      const rx = buildPrescription({ ...base, undertone: "warm", contrast: "low" }, lang);
      expect(rx!.summary.length).toBeGreaterThan(0);
      expect(rx!.colours.length).toBeGreaterThan(0);
      expect(rx!.wear.length).toBeGreaterThan(0);
    }
  });
});
