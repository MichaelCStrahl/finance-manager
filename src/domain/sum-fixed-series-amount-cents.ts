import { buildInstallmentSchedule } from '@/src/domain/build-installment-schedule'
import type { OccurrenceAmountOverrides } from '@/src/domain/build-installment-schedule'

type FixedSeriesEntry = {
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
  occurrenceAmountOverrides?: OccurrenceAmountOverrides | null
}

/**
 * Sum of all parcels in a fixed series (base + overrides).
 * Returns null when the entry is not a fixed series.
 */
export function sumFixedSeriesAmountCents(
  entry: FixedSeriesEntry,
): number | null {
  if (entry.recurrenceType !== 'fixed') {
    return null
  }

  if (entry.recurrenceMonths == null || entry.recurrenceMonths < 2) {
    return null
  }

  const schedule = buildInstallmentSchedule({
    amountCents: entry.amountCents,
    months: entry.recurrenceMonths,
    occurredOn: entry.occurredOn,
    overrides: entry.occurrenceAmountOverrides,
  })

  return schedule.reduce(
    (total, item) => total + item.amountCents,
    0,
  )
}
