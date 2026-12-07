import type { HistoryFilters } from '@/src/presentation/history/helpers/filter-history-entries'

export function countAdvancedHistoryFilters(
  filters: Pick<HistoryFilters, 'categoryId' | 'tagId' | 'paymentMethodId'>,
): number {
  return [filters.categoryId, filters.tagId, filters.paymentMethodId].filter(
    (value) => value != null,
  ).length
}
