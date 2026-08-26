import { format } from 'date-fns'

/** Today's date as ISO calendar day (yyyy-MM-dd). */
export function currentIsoDate(date = new Date()): string {
  return format(date, 'yyyy-MM-dd')
}
