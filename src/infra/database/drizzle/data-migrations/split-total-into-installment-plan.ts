import { addMonths, format, parseISO, startOfMonth } from 'date-fns'

import type { OccurrenceAmountOverrides } from '@/src/domain/build-installment-schedule'

export type InstallmentPlan = {
  amountCents: number
  occurrenceAmountOverrides: OccurrenceAmountOverrides | null
}

/**
 * One-shot helper for migrate-fixed-total-to-base-parcel.
 * Turns a series total into base parcel + last-month remainder override.
 */
export function splitTotalIntoInstallmentPlan(params: {
  totalCents: number
  months: number
  occurredOn: string
}): InstallmentPlan {
  const { totalCents, months, occurredOn } = params

  if (months < 1) {
    throw new Error('months must be at least 1.')
  }

  const baseCents = Math.floor(totalCents / months)
  const remainderCents = totalCents - baseCents * months

  if (remainderCents === 0) {
    return {
      amountCents: baseCents,
      occurrenceAmountOverrides: null,
    }
  }

  const start = startOfMonth(parseISO(occurredOn))
  const lastYearMonth = format(addMonths(start, months - 1), 'yyyy-MM')

  return {
    amountCents: baseCents,
    occurrenceAmountOverrides: {
      [lastYearMonth]: baseCents + remainderCents,
    },
  }
}
