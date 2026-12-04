import type { OccurrenceAmountOverrides } from '@/src/domain/build-installment-schedule'
import { getFixedInstallment } from '@/src/domain/get-fixed-installment'

type AmountForMonthEntry = {
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths: number | null
  occurrenceAmountOverrides?: OccurrenceAmountOverrides | null
}

/**
 * Amount that counts for yearMonth.
 * For fixed recurrence, amountCents is the default parcel; overrides win per month.
 * For once / indefinite, amountCents is used as-is.
 */
export function amountForMonth(
  entry: AmountForMonthEntry,
  yearMonth: string,
): number {
  if (entry.recurrenceType !== 'fixed') {
    return entry.amountCents
  }

  if (!getFixedInstallment(entry, yearMonth)) {
    return 0
  }

  const overrideAmount = entry.occurrenceAmountOverrides?.[yearMonth]

  if (overrideAmount != null) {
    return overrideAmount
  }

  return entry.amountCents
}
