import { hasClearableHistoryFilters } from '@/src/presentation/history/helpers/has-clearable-history-filters'

describe('hasClearableHistoryFilters', () => {
  it('should be false when filters are empty', () => {
    expect(
      hasClearableHistoryFilters({
        kind: 'all',
        searchQuery: '',
        categoryId: null,
        tagId: null,
        paymentMethodId: null,
      }),
    ).toBe(false)
  })

  it('should be true for kind, search, or advanced filters', () => {
    expect(
      hasClearableHistoryFilters({
        kind: 'expense',
        searchQuery: '',
        categoryId: null,
        tagId: null,
        paymentMethodId: null,
      }),
    ).toBe(true)

    expect(
      hasClearableHistoryFilters({
        kind: 'all',
        searchQuery: 'aluguel',
        categoryId: null,
        tagId: null,
        paymentMethodId: null,
      }),
    ).toBe(true)

    expect(
      hasClearableHistoryFilters({
        kind: 'all',
        searchQuery: '',
        categoryId: 'c1',
        tagId: null,
        paymentMethodId: null,
      }),
    ).toBe(true)
  })
})
