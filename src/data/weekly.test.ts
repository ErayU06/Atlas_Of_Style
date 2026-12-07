import { describe, expect, it } from "vitest";
import { countries } from "./countries";
import { cities } from "./cities";
import { getCountryTravel } from "./country-travel";
import { cityOfTheWeek, countryOfTheWeek, weekIndex } from "./weekly";

describe("haftanın seçimi", () => {
  it("hafta pazartesi değişiyor, hafta içinde sabit kalıyor", () => {
    // 2026-12-07 pazartesi … 2026-12-13 pazar
    const monday = weekIndex(new Date(2026, 11, 7));
    for (let d = 7; d <= 13; d++) {
      expect(weekIndex(new Date(2026, 11, d))).toBe(monday);
    }
    expect(weekIndex(new Date(2026, 11, 14))).toBe(monday + 1);
    expect(weekIndex(new Date(2026, 11, 6))).toBe(monday - 1);
  });

  it("her hafta geçerli bir ülke ve şehir veriyor", () => {
    for (let w = 0; w < 60; w++) {
      const day = new Date(2026, 0, 5 + w * 7);
      expect(countries).toContain(countryOfTheWeek(day));
      expect(cities).toContain(cityOfTheWeek(day));
    }
  });

  it("seçilen ülke o ay için 'kaçın' değil", () => {
    // Asıl mesele bu: aralıkta Norveç, temmuzda Hindistan önerilmemeli.
    for (let m = 0; m < 12; m++) {
      for (let w = 0; w < 5; w++) {
        const day = new Date(2026, m, 5 + w * 7);
        const c = countryOfTheWeek(day);
        const rating = getCountryTravel(c.slug)?.months[day.getMonth()];
        expect(rating, `${c.slug} / ay ${day.getMonth()}`).not.toBe("avoid");
      }
    }
  });

  it("şehrin ülkesi de o ay için 'kaçın' değil", () => {
    for (let m = 0; m < 12; m++) {
      const day = new Date(2026, m, 5);
      const city = cityOfTheWeek(day);
      const rating = getCountryTravel(city.countrySlug)?.months[m];
      // Şehri olan ülkenin gezi kaydı yoksa süzgece takılmıyor; o durumda
      // rating undefined ve kural uygulanmıyor.
      if (rating) expect(rating, `${city.slug} / ay ${m}`).not.toBe("avoid");
    }
  });

  it("bir ay boyunca aynı ülkeyi üst üste vermiyor", () => {
    for (let m = 0; m < 12; m++) {
      const picks = [0, 1, 2, 3].map(
        (w) => countryOfTheWeek(new Date(2026, m, 5 + w * 7)).slug,
      );
      // Havuz en az MIN_POOL kadar olduğu için dört hafta tekrarsız olmalı.
      expect(new Set(picks).size, `ay ${m}: ${picks.join(", ")}`).toBe(4);
    }
  });
});
