import {
  differenceInCalendarMonths,
  parseISO,
  startOfMonth,
} from 'date-fns'

import { isActiveInMonth } from '@/src/domain/is-active-in-month'

type RecurrenceEntry = {
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
}

export type FixedInstallment = {
  current: number
  total: number
}

/**
 * For fixed (personalizado) recurrence, returns the installment index
 * of yearMonth within the series (1-based), or null when not applicable.
 */
export function getFixedInstallment(
  entry: RecurrenceEntry,
  yearMonth: string,
): FixedInstallment | null {
  if (entry.recurrenceType !== 'fixed') {
    return null
  }

  if (entry.recurrenceMonths == null) {
    return null
  }

  if (!isActiveInMonth(entry, yearMonth)) {
    return null
  }

  const start = startOfMonth(parseISO(entry.occurredOn))
  const target = startOfMonth(parseISO(`${yearMonth}-01`))
  const current = differenceInCalendarMonths(target, start) + 1

  return {
    current,
    total: entry.recurrenceMonths,
  }
}
