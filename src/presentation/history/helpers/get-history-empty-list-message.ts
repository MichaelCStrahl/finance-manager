import type { HistoryFilters } from '@/src/presentation/history/helpers/filter-history-entries'

export function getHistoryEmptyListMessage(filters: HistoryFilters): string {
  const hasSearch = filters.searchQuery.trim().length > 0
  const hasLookupFilter =
    filters.categoryId != null ||
    filters.tagId != null ||
    filters.paymentMethodId != null

  if (hasSearch || hasLookupFilter || filters.kind !== 'all') {
    return 'Nenhum lançamento com esses filtros.'
  }

  return 'Nenhum lançamento neste mês.'
}
