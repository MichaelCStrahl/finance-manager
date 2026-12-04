import { filterHistoryEntries } from '@/src/presentation/history/helpers/filter-history-entries'
import type { HomeEntry } from '@/src/presentation/home/home.types'

const income: HomeEntry = {
  id: 'i1',
  kind: 'income',
  name: 'Salário',
  amountCents: 10000,
  occurredOn: '2026-12-01',
  recurrenceType: 'once',
  recurrenceMonths: null,
  occurrenceAmountOverrides: null,
  comment: 'Mensal',
}

const expense: HomeEntry = {
  id: 'e1',
  kind: 'expense',
  name: 'Aluguel',
  amountCents: 5000,
  occurredOn: '2026-12-02',
  recurrenceType: 'once',
  recurrenceMonths: null,
  occurrenceAmountOverrides: null,
  comment: 'Apartamento',
  categoryId: 'cat-1',
  paymentMethodId: 'pay-1',
  tagIds: ['tag-1'],
  tagNames: ['Moradia'],
}

const entries = [income, expense]

describe('filterHistoryEntries', () => {
  it('should return all entries when filters are empty', () => {
    expect(
      filterHistoryEntries(entries, {
        kind: 'all',
        searchQuery: '',
        categoryId: null,
        tagId: null,
        paymentMethodId: null,
      }),
    ).toEqual(entries)
  })

  it('should filter by kind and search query', () => {
    expect(
      filterHistoryEntries(entries, {
        kind: 'expense',
        searchQuery: 'alu',
        categoryId: null,
        tagId: null,
        paymentMethodId: null,
      }),
    ).toEqual([expense])
  })

  it('should match search against comment', () => {
    expect(
      filterHistoryEntries(entries, {
        kind: 'all',
        searchQuery: 'mensal',
        categoryId: null,
        tagId: null,
        paymentMethodId: null,
      }),
    ).toEqual([income])
  })

  it('should keep only matching expenses for lookup filters', () => {
    expect(
      filterHistoryEntries(entries, {
        kind: 'all',
        searchQuery: '',
        categoryId: 'cat-1',
        tagId: 'tag-1',
        paymentMethodId: 'pay-1',
      }),
    ).toEqual([expense])
  })

  it('should drop expenses that miss a lookup filter', () => {
    expect(
      filterHistoryEntries(entries, {
        kind: 'all',
        searchQuery: '',
        categoryId: 'other',
        tagId: null,
        paymentMethodId: null,
      }),
    ).toEqual([])
  })
})
