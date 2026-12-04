import type { OccurrenceAmountOverrides } from '@/src/domain/build-installment-schedule'
import { getFixedInstallment } from '@/src/domain/get-fixed-installment'

/**
 * Sets or clears one month override against the default parcel.
 * If the amount matches the base parcel, the key is removed.
 */
export function upsertOccurrenceAmountOverride(params: {
  overrides: OccurrenceAmountOverrides | null
  yearMonth: string
  amountCents: number
  baseAmountCents: number
  occurredOn: string
  recurrenceMonths: number
}): OccurrenceAmountOverrides | null {
  const {
    overrides,
    yearMonth,
    amountCents,
    baseAmountCents,
    occurredOn,
    recurrenceMonths,
  } = params

  const installment = getFixedInstallment(
    {
      occurredOn,
      recurrenceType: 'fixed',
      recurrenceMonths,
    },
    yearMonth,
  )

  if (installment == null) {
    return overrides
  }

  const next: OccurrenceAmountOverrides = { ...(overrides ?? {}) }

  if (amountCents === baseAmountCents) {
    delete next[yearMonth]
  } else {
    next[yearMonth] = amountCents
  }

  if (Object.keys(next).length === 0) {
    return null
  }

  return next
}
