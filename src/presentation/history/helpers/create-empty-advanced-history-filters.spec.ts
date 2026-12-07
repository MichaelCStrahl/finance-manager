import { createEmptyAdvancedHistoryFilters } from '@/src/presentation/history/helpers/create-empty-advanced-history-filters'

describe('createEmptyAdvancedHistoryFilters', () => {
  it('returns null lookup filters', () => {
    expect(createEmptyAdvancedHistoryFilters()).toEqual({
      categoryId: null,
      tagId: null,
      paymentMethodId: null,
    })
  })
})
