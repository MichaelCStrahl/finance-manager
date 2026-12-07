import type { HistoryFilters } from '@/src/presentation/history/helpers/filter-history-entries'
import { countAdvancedHistoryFilters } from '@/src/presentation/history/helpers/count-advanced-history-filters'

export function hasClearableHistoryFilters(filters: HistoryFilters): boolean {
  return (
    filters.kind !== 'all' ||
    filters.searchQuery.trim().length > 0 ||
    countAdvancedHistoryFilters(filters) > 0
  )
}
