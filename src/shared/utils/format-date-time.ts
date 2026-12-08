import { format, parseISO } from 'date-fns'

/** Formats ISO datetime as dd/MM/yyyy HH:mm for display. */
export function formatDateTime(isoDateTime: string): string {
  return format(parseISO(isoDateTime), 'dd/MM/yyyy HH:mm')
}
