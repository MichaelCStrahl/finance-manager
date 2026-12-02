import { currentYearMonth } from '@/src/shared/utils/current-year-month'

export function isCurrentYearMonth(
  yearMonth: string,
  now = new Date(),
): boolean {
  return yearMonth === currentYearMonth(now)
}
