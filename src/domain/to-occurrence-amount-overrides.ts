import {
  buildInstallmentSchedule,
  type OccurrenceAmountOverrides,
} from '@/src/domain/build-installment-schedule'

/**
 * Keeps only amounts that differ from the default parcel (amountCents).
 * Returns null when every amount matches the base parcel.
 */
export function toOccurrenceAmountOverrides(params: {
  amountCents: number
  months: number
  occurredOn: string
  amounts: number[]
}): OccurrenceAmountOverrides | null {
  const { amountCents, months, occurredOn, amounts } = params

  if (amounts.length !== months) {
    throw new Error('amounts length must match months.')
  }

  const schedule = buildInstallmentSchedule({
    amountCents,
    months,
    occurredOn,
  })

  const overrides: OccurrenceAmountOverrides = {}

  for (let index = 0; index < months; index += 1) {
    if (amounts[index] !== amountCents) {
      overrides[schedule[index].yearMonth] = amounts[index]
    }
  }

  if (Object.keys(overrides).length === 0) {
    return null
  }

  return overrides
}
