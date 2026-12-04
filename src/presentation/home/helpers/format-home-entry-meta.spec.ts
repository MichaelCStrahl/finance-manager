import { formatHomeEntryMeta } from '@/src/presentation/home/helpers/format-home-entry-meta'
import type { HomeEntry } from '@/src/presentation/home/home.types'

const normalizeCurrency = (value: string): string => {
  return value.replace(/\u00a0/g, ' ')
}

const fixedExpense: HomeEntry = {
  id: 'e1',
  kind: 'expense',
  name: 'Curso',
  amountCents: 3333,
  occurredOn: '2026-07-01',
  recurrenceType: 'fixed',
  recurrenceMonths: 3,
  occurrenceAmountOverrides: { '2026-09': 3334 },
  comment: null,
  categoryId: 'c1',
  paymentMethodId: 'p1',
  tagIds: [],
  tagNames: [],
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
  comment: null,
}

describe('formatHomeEntryMeta', () => {
  it('should include installment and series total for fixed recurrence', () => {
    expect(normalizeCurrency(formatHomeEntryMeta(fixedExpense, '2026-08'))).toBe(
      '2/3 · Total R$ 100,00 · 01/07/2026',
    )
  })

  it('should show only the date for once recurrence', () => {
    expect(formatHomeEntryMeta(onceIncome, '2026-07')).toBe('15/07/2026')
  })
})
