import type { HomeEntry } from '@/src/presentation/home/home.types'
import type { HomeEntryKindFilter } from '@/src/presentation/home/helpers/filter-home-entries-by-kind'

export type HistoryFilters = {
  kind: HomeEntryKindFilter
  searchQuery: string
  categoryId: string | null
  tagId: string | null
  paymentMethodId: string | null
}

export function filterHistoryEntries(
  entries: HomeEntry[],
  filters: HistoryFilters,
): HomeEntry[] {
  const searchQuery = filters.searchQuery.trim().toLowerCase()
  const hasExpenseLookupFilter =
    filters.categoryId != null ||
    filters.tagId != null ||
    filters.paymentMethodId != null

  return entries.filter((entry) => {
    if (filters.kind !== 'all' && entry.kind !== filters.kind) {
      return false
    }

    if (searchQuery.length > 0) {
      const nameMatches = entry.name.toLowerCase().includes(searchQuery)
      const commentMatches = (entry.comment ?? '')
        .toLowerCase()
        .includes(searchQuery)

      if (!nameMatches && !commentMatches) {
        return false
      }
    }

    if (!hasExpenseLookupFilter) {
      return true
    }

    if (entry.kind !== 'expense') {
      return false
    }

    if (
      filters.categoryId != null &&
      entry.categoryId !== filters.categoryId
    ) {
      return false
    }

    if (
      filters.paymentMethodId != null &&
      entry.paymentMethodId !== filters.paymentMethodId
    ) {
      return false
    }

    if (filters.tagId != null && !entry.tagIds.includes(filters.tagId)) {
      return false
    }

    return true
  })
}
