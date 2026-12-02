import { formatHomeEntryMeta } from '@/src/presentation/home/helpers/format-home-entry-meta'
import type { HomeEntry } from '@/src/presentation/home/home.types'

const fixedExpense: HomeEntry = {
  id: 'e1',
  kind: 'expense',
  name: 'Curso',
  amountCents: 10_000,
  occurredOn: '2026-07-01',
  recurrenceType: 'fixed',
  recurrenceMonths: 3,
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
  comment: null,
}

describe('formatHomeEntryMeta', () => {
  it('should include installment for fixed recurrence', () => {
    expect(formatHomeEntryMeta(fixedExpense, '2026-08')).toBe(
      'Saída · 2/3 · 01/07/2026',
    )
  })

  it('should omit installment for once recurrence', () => {
    expect(formatHomeEntryMeta(onceIncome, '2026-07')).toBe(
      'Entrada · 15/07/2026',
    )
  })
})
