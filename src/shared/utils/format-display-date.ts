import { format, parseISO } from 'date-fns'

/** Formats ISO date string as dd/MM/yyyy for display. */
export function formatDisplayDate(occurredOn: string): string {
  return format(parseISO(occurredOn), 'dd/MM/yyyy')
}
