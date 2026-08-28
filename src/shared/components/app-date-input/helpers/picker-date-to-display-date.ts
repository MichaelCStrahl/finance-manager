import { format } from 'date-fns'

/** Formats a picker Date as a masked pt-BR display date (dd/MM/yyyy). */
export function pickerDateToDisplayDate(date: Date): string {
  return format(date, 'dd/MM/yyyy')
}
