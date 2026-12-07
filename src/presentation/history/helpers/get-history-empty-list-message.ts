import type { HistoryFilters } from '@/src/presentation/history/helpers/filter-history-entries'

const HISTORY_EMPTY_LIST_MESSAGE = {
  filtered: 'Nenhum lançamento com esses filtros.',
  month: 'Nenhum lançamento neste mês.',
} as const

export function getHistoryEmptyListMessage(filters: HistoryFilters): string {
  const hasSearch = filters.searchQuery.trim().length > 0
  const hasLookupFilter =
    filters.categoryId != null ||
    filters.tagId != null ||
    filters.paymentMethodId != null
  const hasActiveFilters =
    hasSearch || hasLookupFilter || filters.kind !== 'all'

  if (hasActiveFilters) {
    return HISTORY_EMPTY_LIST_MESSAGE.filtered
  }

  return HISTORY_EMPTY_LIST_MESSAGE.month
}
