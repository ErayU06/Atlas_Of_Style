import { describe, expect, it } from "vitest";
import { countries } from "./countries";
import { cities } from "./cities";
import { cityOfTheWeek, countryOfTheWeek, weekIndex } from "./weekly";

describe("haftanın seçimi", () => {
  it("hafta pazartesi değişiyor, hafta içinde sabit kalıyor", () => {
    // 2026-12-07 pazartesi … 2026-12-13 pazar
    const monday = weekIndex(new Date(2026, 11, 7));
    for (let d = 7; d <= 13; d++) {
      expect(weekIndex(new Date(2026, 11, d))).toBe(monday);
    }
    expect(weekIndex(new Date(2026, 11, 14))).toBe(monday + 1);
    // Önceki pazar hâlâ bir önceki haftaya ait.
    expect(weekIndex(new Date(2026, 11, 6))).toBe(monday - 1);
  });

  it("her hafta geçerli bir ülke ve şehir veriyor", () => {
    for (let w = 0; w < 60; w++) {
      const day = new Date(2026, 0, 5 + w * 7);
      expect(countries).toContain(countryOfTheWeek(day));
      expect(cities).toContain(cityOfTheWeek(day));
    }
  });

  it("şehirler 23 haftada hepsini dolaşıyor", () => {
    const seen = new Set<string>();
    for (let w = 0; w < cities.length; w++) {
      seen.add(cityOfTheWeek(new Date(2026, 0, 5 + w * 7)).slug);
    }
    expect(seen.size).toBe(cities.length);
  });

  it("ülkeler 25 haftada hepsini dolaşıyor", () => {
    const seen = new Set<string>();
    for (let w = 0; w < countries.length; w++) {
      seen.add(countryOfTheWeek(new Date(2026, 0, 5 + w * 7)).slug);
    }
    expect(seen.size).toBe(countries.length);
  });
});
