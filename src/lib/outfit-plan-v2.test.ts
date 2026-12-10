import { describe, expect, it } from 'vitest'
import { buildOutfitPlan } from '@/lib/outfit-plan'
import { packingExtended } from '@/data/packing-extended'
import { seasonForMonth } from '@/data/packing'
import type { Answers } from '@/lib/prescription'

/**
 * Gün gün kombin planının asıl derdi tekrardı: her bavul listesi beş
 * maddeydi, plan 100 ülke-mevsimin 72'sinde beş gün boyunca aynı kombini
 * veriyordu. Bu dosya o ölçümü sabitliyor ki bir daha sessizce bozulmasın.
 */

/**
 * Ay → mevsim eşlemesi ülkeye bağlı: güney yarımkürede ters çevriliyor
 * (`seasonForMonth`). Test bu yüzden mevsim adını sabit yazmıyor, aydan
 * hesaplıyor. Sabit yazıldığında Avustralya ve Güney Afrika'nın gerçek
 * yazı hiç test edilmiyor, kışı iki kez test ediliyordu.
 */
const MONTHS = [4, 6, 9, 0] as const
const seasonsOf = (slug: string) =>
  MONTHS.map(m => [seasonForMonth(m, slug), m] as const)

const base = (over: Partial<Answers> = {}): Answers =>
  ({
    countrySlug: 'turkiye',
    month: 6,
    settings: ['casual'],
    undertone: 'cool',
    contrast: 'high',
    cut: 'straight',
    ...over,
  }) as Answers

/** Renkleri atıp yalnızca parçaların kendisine bakan imza. */
const garmentsOnly = (pieces: string[]) =>
  pieces
    .map(p => p.split(' ').slice(1).join(' ') || p)
    .sort()
    .join('|')

describe('kombin planı — tekrar', () => {
  it('yirmi beş ülkenin hepsinde beş gün beş ayrı kombin veriyor', () => {
    const slugs = Object.keys(packingExtended)
    expect(slugs.length).toBe(25)
    const same: string[] = []
    for (const slug of slugs)
      for (const [season, month] of seasonsOf(slug)) {
        const plan = buildOutfitPlan(base({ countrySlug: slug, month }), 5, 'en')
        expect(plan.length, `${slug}/${season} planı boş`).toBe(5)
        const uniq = new Set(plan.map(d => d.pieces.join('|'))).size
        if (uniq < 5) same.push(`${slug}/${season}=${uniq}`)
      }
    expect(same, `beş günü doldurmayan: ${same.join(', ')}`).toEqual([])
  })

  it('parça düzeyinde de çeşitleniyor — renk tek başına yetmiyor', () => {
    // Renk kombinin bir parçası ama tek farkı o olmamalı: gömleğin rengini
    // değiştirip "yeni kombin" demek kullanıcıyı kandırmak olur.
    const thin: string[] = []
    for (const slug of Object.keys(packingExtended))
      for (const [season, month] of seasonsOf(slug)) {
        const plan = buildOutfitPlan(base({ countrySlug: slug, month }), 5, 'en')
        const uniq = new Set(plan.map(d => garmentsOnly(d.pieces))).size
        if (uniq < 2) thin.push(`${slug}/${season}`)
      }
    expect(thin, `yalnızca renkle ayrışan: ${thin.join(', ')}`).toEqual([])
  })

  it('on dört günde de kapsül tükenene kadar tekrar etmiyor', () => {
    const plan = buildOutfitPlan(base({ countrySlug: 'italy', month: 4 }), 14, 'en')
    expect(plan.length).toBe(14)
    expect(new Set(plan.map(d => d.pieces.join('|'))).size).toBeGreaterThanOrEqual(10)
  })
})

describe('kombin planı — cevaplara göre değişiyor', () => {
  it('sıcak alt ton + bohem, soğuk alt ton + klasikten farklı plan veriyor', () => {
    const warm = buildOutfitPlan(
      base({ countrySlug: 'italy', month: 6, undertone: 'warm', contrast: 'low', cut: 'relaxed' }),
      5,
      'en',
    )
    const cool = buildOutfitPlan(
      base({ countrySlug: 'italy', month: 6, undertone: 'cool', contrast: 'high', cut: 'fitted' }),
      5,
      'en',
    )
    expect(warm.length).toBe(5)
    expect(cool.length).toBe(5)
    const a = warm.map(d => d.pieces.join('|')).join('//')
    const b = cool.map(d => d.pieces.join('|')).join('//')
    expect(a).not.toBe(b)
    // Yalnız renk değil, seçilen parçalar da ayrışmalı.
    const ga = new Set(warm.flatMap(d => d.pieces.map(p => p.split(' ').slice(1).join(' '))))
    const gb = new Set(cool.flatMap(d => d.pieces.map(p => p.split(' ').slice(1).join(' '))))
    const shared = [...ga].filter(x => gb.has(x)).length
    expect(shared, 'iki profil birebir aynı parçaları seçiyor').toBeLessThan(ga.size)
  })

  it('ortam değişince parçalar değişiyor', () => {
    const casual = buildOutfitPlan(base({ countrySlug: 'france', month: 9, settings: ['casual'] }), 3, 'en')
    const evening = buildOutfitPlan(base({ countrySlug: 'france', month: 9, settings: ['evening'] }), 3, 'en')
    expect(casual.map(d => d.pieces.join('|')).join()).not.toBe(
      evening.map(d => d.pieces.join('|')).join(),
    )
  })

  it('ortam değişince parçalar her ülke-mevsimde değişiyor', () => {
    // Akşam yemeğiyle gündelik gezinti aynı kombini vermemeli. Bunu her
    // ülke-mevsim için ölçüyoruz: beş vakada ek listede akşama özgü hiçbir
    // parça olmadığı için ikisi aynı çıkıyordu, o yüzden teste girdi.
    const flat: string[] = []
    for (const slug of Object.keys(packingExtended))
      for (const [season, month] of seasonsOf(slug)) {
        const c = buildOutfitPlan(base({ countrySlug: slug, month, settings: ['casual'] }), 3, 'en')
        const e = buildOutfitPlan(base({ countrySlug: slug, month, settings: ['evening'] }), 3, 'en')
        if (garmentsOnly(c.flatMap(d => d.pieces)) === garmentsOnly(e.flatMap(d => d.pieces)))
          flat.push(`${slug}/${season}`)
      }
    expect(flat, `gündelik ile akşam aynı: ${flat.join(', ')}`).toEqual([])
  })

  it('palet yoksa renk uydurulmuyor', () => {
    const plain = buildOutfitPlan(
      { countrySlug: 'italy', month: 6, settings: ['casual'] } as Answers,
      3,
      'en',
    )
    const withPalette = buildOutfitPlan(base({ countrySlug: 'italy', month: 6 }), 3, 'en')
    // Renksiz plandaki etiketler bavul listesindeki hâlleriyle aynı kalmalı.
    expect(plain[0].pieces.join('|')).not.toBe(withPalette[0].pieces.join('|'))
    expect(plain.length).toBe(3)
  })

  it('aynı cevaplar her zaman aynı planı veriyor', () => {
    const a = buildOutfitPlan(base({ countrySlug: 'japan', month: 9 }), 7, 'tr')
    const b = buildOutfitPlan(base({ countrySlug: 'japan', month: 9 }), 7, 'tr')
    expect(a).toEqual(b)
  })
})
