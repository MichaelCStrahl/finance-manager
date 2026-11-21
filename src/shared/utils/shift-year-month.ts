import { addMonths, format, parseISO } from 'date-fns'

export function shiftYearMonth(yearMonth: string, delta: number): string {
  const date = parseISO(`${yearMonth}-01`)
  return format(addMonths(date, delta), 'yyyy-MM')
}
