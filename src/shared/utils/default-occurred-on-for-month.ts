import { currentIsoDate } from '@/src/shared/utils/current-iso-date'
import { currentYearMonth } from '@/src/shared/utils/current-year-month'
import { firstBusinessDayOfMonth } from '@/src/shared/utils/first-business-day-of-month'

/**
 * Default occurredOn (yyyy-MM-dd) when creating a transaction in a given month:
 * - Current month: today
 * - Any other month (past or future): first business day of that month
 */
export function defaultOccurredOnForMonth(
  yearMonth: string,
  now = new Date(),
): string {
  if (yearMonth === currentYearMonth(now)) {
    return currentIsoDate(now)
  }

  return firstBusinessDayOfMonth(yearMonth)
}
