import type { HistoryFilters } from '@/src/presentation/history/helpers/filter-history-entries'

export function createEmptyHistoryFilters(): HistoryFilters {
  return {
    kind: 'all',
    searchQuery: '',
    categoryId: null,
    tagId: null,
    paymentMethodId: null,
  }
}
