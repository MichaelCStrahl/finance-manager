import { countAdvancedHistoryFilters } from '@/src/presentation/history/helpers/count-advanced-history-filters'

describe('countAdvancedHistoryFilters', () => {
  it('should count only lookup filters', () => {
    expect(
      countAdvancedHistoryFilters({
        categoryId: 'c1',
        tagId: null,
        paymentMethodId: 'p1',
      }),
    ).toBe(2)
  })

  it('should return zero when empty', () => {
    expect(
      countAdvancedHistoryFilters({
        categoryId: null,
        tagId: null,
        paymentMethodId: null,
      }),
    ).toBe(0)
  })
})
