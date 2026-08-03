import { format } from 'date-fns'

export const currentYearMonth = (date = new Date()): string => {
  return format(date, 'yyyy-MM')
}
