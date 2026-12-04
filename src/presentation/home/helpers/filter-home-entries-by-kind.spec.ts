import { filterHomeEntriesByKind } from '@/src/presentation/home/helpers/filter-home-entries-by-kind'
import type { HomeEntry } from '@/src/presentation/home/home.types'

const entries: HomeEntry[] = [
  {
    id: 'i1',
    kind: 'income',
    name: 'Salário',
    amountCents: 100,
    occurredOn: '2026-12-01',
    recurrenceType: 'once',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: null,
  },
  {
    id: 'e1',
    kind: 'expense',
    name: 'Aluguel',
    amountCents: 50,
    occurredOn: '2026-12-02',
    recurrenceType: 'once',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: null,
    categoryId: 'c1',
    paymentMethodId: 'p1',
    tagIds: [],
    tagNames: [],
  },
]

describe('filterHomeEntriesByKind', () => {
  it('returns all entries when the filter is all', () => {
    expect(filterHomeEntriesByKind(entries, 'all')).toEqual(entries)
  })

  it('returns only incomes when the filter is income', () => {
    expect(filterHomeEntriesByKind(entries, 'income')).toEqual([entries[0]])
  })

  it('returns only expenses when the filter is expense', () => {
    expect(filterHomeEntriesByKind(entries, 'expense')).toEqual([entries[1]])
  })
})
