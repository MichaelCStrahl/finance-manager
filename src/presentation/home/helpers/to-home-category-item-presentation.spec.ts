import { toHomeCategoryItemPresentation } from '@/src/presentation/home/helpers/to-home-category-item-presentation'

const normalizeCurrency = (value: string): string => {
  return value.replace(/\u00a0/g, ' ')
}

describe('toHomeCategoryItemPresentation', () => {
  it('formats amount, percent and entry count for the category row', () => {
    const presentation = toHomeCategoryItemPresentation({
      categoryId: 'cat-1',
      categoryName: 'Custos fixos',
      totalCents: 12_550,
      percent: 40,
      entryCount: 2,
      entries: [],
    })

    expect(presentation.categoryName).toBe('Custos fixos')
    expect(normalizeCurrency(presentation.amountLabel)).toBe('R$ 125,50')
    expect(presentation.percentLabel).toBe('40%')
    expect(presentation.barWidthPercent).toBe(40)
    expect(presentation.entryCountLabel).toBe('2 lançamentos')
    expect(normalizeCurrency(presentation.accessibilityLabel)).toContain(
      '40% das despesas',
    )
  })

  it('uses singular entry count and clamps the bar width', () => {
    expect(
      toHomeCategoryItemPresentation({
        categoryId: 'cat-2',
        categoryName: 'Outros',
        totalCents: 100,
        percent: 150,
        entryCount: 1,
        entries: [],
      }),
    ).toEqual(
      expect.objectContaining({
        entryCountLabel: '1 lançamento',
        barWidthPercent: 100,
      }),
    )
  })
})
