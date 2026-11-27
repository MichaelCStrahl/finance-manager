import { addDays, format, isWeekend, parseISO } from 'date-fns'

/**
 * Returns the first business day (Monday-Friday) of the given YYYY-MM month
 * formatted as yyyy-MM-dd.
 */
export function firstBusinessDayOfMonth(yearMonth: string): string {
  let day = parseISO(`${yearMonth}-01`)

  while (isWeekend(day)) {
    day = addDays(day, 1)
  }

  return format(day, 'yyyy-MM-dd')
}
