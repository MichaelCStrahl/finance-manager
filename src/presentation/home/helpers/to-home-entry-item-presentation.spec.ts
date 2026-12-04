import { toHomeEntryItemPresentation } from '@/src/presentation/home/helpers/to-home-entry-item-presentation'
import type { HomeEntry } from '@/src/presentation/home/home.types'

const normalizeCurrency = (value: string): string => {
  return value.replace(/\u00a0/g, ' ')
}

const onceIncome: HomeEntry = {
  id: 'i1',
  kind: 'income',
  name: 'Bônus',
  amountCents: 50_000,
  occurredOn: '2026-07-15',
  recurrenceType: 'once',
  recurrenceMonths: null,
  occurrenceAmountOverrides: null,
  comment: '  Extra  ',
}

const expenseWithTags: HomeEntry = {
  id: 'e1',
  kind: 'expense',
  name: 'Mercado',
  amountCents: 3333,
  occurredOn: '2026-07-01',
  recurrenceType: 'fixed',
  recurrenceMonths: 3,
  occurrenceAmountOverrides: { '2026-09': 3334 },
  comment: null,
  categoryId: 'c1',
  paymentMethodId: 'p1',
  tagIds: ['t1', 't2', 't3', 't4'],
  tagNames: ['Alimentação', 'Casa', 'Mensal', 'Extra'],
}

describe('toHomeEntryItemPresentation', () => {
  it('should format income amount, meta, trimmed comment, and accessibility', () => {
    const presentation = toHomeEntryItemPresentation(onceIncome, '2026-07')

    expect(presentation.isIncome).toBe(true)
    expect(normalizeCurrency(presentation.amountLabel)).toBe('+ R$ 500,00')
    expect(presentation.meta).toBe('15/07/2026')
    expect(presentation.comment).toBe('Extra')
    expect(presentation.tagChips).toEqual([])
    expect(presentation.tagOverflowCount).toBe(0)
    expect(presentation.accessibilityLabel).toBe(
      'Bônus. 15/07/2026. Extra',
    )
  })

  it('should include visible tag chips, overflow, and series meta for expenses', () => {
    const presentation = toHomeEntryItemPresentation(expenseWithTags, '2026-08')

    expect(presentation.isIncome).toBe(false)
    expect(normalizeCurrency(presentation.amountLabel)).toBe('- R$ 33,33')
    expect(normalizeCurrency(presentation.meta)).toBe(
      '2/3 · Total R$ 100,00 · 01/07/2026',
    )
    expect(presentation.tagChips.map((chip) => chip.name)).toEqual([
      'Alimentação',
      'Casa',
      'Mensal',
    ])
    expect(presentation.tagOverflowCount).toBe(1)
    expect(presentation.accessibilityLabel).toContain(
      'Etiquetas: Alimentação, Casa, Mensal, Extra',
    )
  })
})
