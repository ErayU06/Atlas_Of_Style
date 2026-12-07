import { describe, expect, it } from "vitest";
import { categorise } from "./garments";
import { packingData } from "./packing";
import { cityPackingData } from "./packing-cities";
import { genderedSeasonalExtras } from "./style-gender";

/** Gerçek veri: üç dosyadaki bütün İngilizce bavul maddeleri. */
function everyItem(): string[] {
  const out: string[] = [];
  for (const seasons of Object.values(packingData))
    for (const list of Object.values(seasons)) out.push(...(list.en ?? []));
  for (const seasons of Object.values(cityPackingData))
    for (const list of Object.values(seasons)) out.push(...(list.en ?? []));
  for (const seasons of Object.values(genderedSeasonalExtras))
    for (const list of Object.values(seasons)) out.push(...(list.en ?? []));
  return out;
}

describe("giysi sınıflandırması", () => {
  it("her bavul maddesi en az bir türe düşüyor", () => {
    const unmatched = [...new Set(everyItem())].filter(
      (s) => categorise(s).length === 0,
    );
    // Sözlüğe yeni bir ifade girerse bu test düşer ve kural eklenir.
    expect(unmatched, `sınıflandırılamayan: ${unmatched.join(" | ")}`).toEqual(
      [],
    );
  });

  it("türler doğru ayrılıyor", () => {
    expect(categorise("Linen shirt")).toContain("top");
    expect(categorise("Straight-fit jeans")).toContain("bottom");
    expect(categorise("Waterproof boots")).toContain("shoes");
    expect(categorise("Heavy wool overcoat")).toContain("outer");
    expect(categorise("Thermal base layer")).toContain("base");
    expect(categorise("Straw hat")).toContain("head");
    expect(categorise("Silk scarf")).toContain("accessory");
    expect(categorise("Linen dress")).toContain("dress");
    expect(categorise("Swimwear")).toContain("swim");
  });

  it("bileşik maddeler iki türü birden veriyor", () => {
    const a = categorise("Tees and shorts");
    expect(a).toContain("top");
    expect(a).toContain("bottom");
    const b = categorise("Sandals / sneakers");
    expect(b).toEqual(["shoes"]);
  });

  it("giysi olmayanlar kombine girmiyor", () => {
    expect(categorise("Sunscreen")).toEqual(["care"]);
    expect(categorise("Insect repellent")).toEqual(["care"]);
  });

  it("termal üst, dış katman sayılmıyor", () => {
    // "Thermal top" hem base hem top; ama ceket değil.
    expect(categorise("Thermal top")).not.toContain("outer");
  });
});
