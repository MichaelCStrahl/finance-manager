import type { HistoryFilters } from '@/src/presentation/history/helpers/filter-history-entries'

export function countAdvancedHistoryFilters(
  filters: Pick<HistoryFilters, 'categoryId' | 'tagId' | 'paymentMethodId'>,
): number {
  let count = 0

  if (filters.categoryId != null) {
    count += 1
  }

  if (filters.tagId != null) {
    count += 1
  }

  if (filters.paymentMethodId != null) {
    count += 1
  }

  return count
}
