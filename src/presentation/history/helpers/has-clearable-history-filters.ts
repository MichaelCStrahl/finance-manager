import type { HistoryFilters } from '@/src/presentation/history/helpers/filter-history-entries'
import { countAdvancedHistoryFilters } from '@/src/presentation/history/helpers/count-advanced-history-filters'

export function hasClearableHistoryFilters(filters: HistoryFilters): boolean {
  if (filters.kind !== 'all') {
    return true
  }

  if (filters.searchQuery.trim().length > 0) {
    return true
  }

  if (countAdvancedHistoryFilters(filters) > 0) {
    return true
  }

  return false
}
