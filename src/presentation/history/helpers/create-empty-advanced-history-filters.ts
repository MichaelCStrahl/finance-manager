export type HistoryAdvancedFilters = {
  categoryId: string | null
  tagId: string | null
  paymentMethodId: string | null
}

export function createEmptyAdvancedHistoryFilters(): HistoryAdvancedFilters {
  return {
    categoryId: null,
    tagId: null,
    paymentMethodId: null,
  }
}
