import { HISTORY_FILTER_ALL_VALUE } from '@/src/presentation/history/helpers/to-history-filter-options'

export function parseHistoryFilterSelectValue(value: string): string | null {
  if (value === HISTORY_FILTER_ALL_VALUE) {
    return null
  }

  return value
}
