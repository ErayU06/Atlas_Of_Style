import { describe, expect, it } from "vitest";
import { packingData, seasonForMonth } from "./packing";
import { countries } from "./countries";
import { categorise } from "./garments";

const SEASONS = ["spring", "summer", "autumn", "winter"] as const;
const LANGS = ["tr", "en", "zh", "hi", "es", "ar"] as const;

describe("bavul listeleri", () => {
  it("her ülkenin listesi var", () => {
    // Altı ülke (Yunanistan, Portekiz, Vietnam, Arjantin, İskoçya,
    // İrlanda) uzun süre eksikti: "Ne giymeliyim?" onları seçtiriyor ama
    // altını boş bırakıyordu. Bu test o boşluğun geri gelmesini engelliyor.
    const missing = countries.filter((c) => !packingData[c.slug]).map((c) => c.slug);
    expect(missing).toEqual([]);
  });

  it("altı dilin hepsi aynı sayıda madde taşıyor", () => {
    // Diller konumsal eşleşiyor: zh[i], en[i] ile aynı parçayı anlatmalı.
    const gaps: string[] = [];
    for (const [slug, seasons] of Object.entries(packingData)) {
      for (const se of SEASONS) {
        const list = seasons[se] as unknown as Record<string, string[]>;
        for (const lg of LANGS) {
          if (!list[lg]) {
            gaps.push(`${slug}/${se}: ${lg} yok`);
          } else if (list[lg].length !== list.en.length) {
            gaps.push(`${slug}/${se}/${lg}: ${list[lg].length} ≠ ${list.en.length}`);
          }
        }
      }
    }
    expect(gaps).toEqual([]);
  });

  it("Arjantin güney yarımkürede sayılıyor", () => {
    // Ocak: kuzeyde kış, Arjantin'de yaz. Eksikken ocak için kış bavulu
    // öneriliyordu.
    expect(seasonForMonth(0, "argentina")).toBe("summer");
    expect(seasonForMonth(6, "argentina")).toBe("winter");
  });

  it("yeni altı ülkede her mevsim üst, alt ve ayakkabı içeriyor", () => {
    const six = ["greece", "portugal", "vietnam", "argentina", "scotland", "ireland"];
    const gaps: string[] = [];
    for (const slug of six) {
      for (const se of SEASONS) {
        const cats = new Set(packingData[slug][se].en.flatMap(categorise));
        const missing = (["top", "bottom", "shoes"] as const).filter(
          (c) => !cats.has(c),
        );
        if (missing.length) gaps.push(`${slug}/${se}: ${missing.join(", ")}`);
      }
    }
    expect(gaps).toEqual([]);
  });
});
