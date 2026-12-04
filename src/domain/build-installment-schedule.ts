import { addMonths, format, parseISO, startOfMonth } from 'date-fns'

export type OccurrenceAmountOverrides = Record<string, number>

export type InstallmentScheduleItem = {
  index: number
  yearMonth: string
  amountCents: number
}

/**
 * Builds the month-by-month schedule for a fixed series.
 * amountCents is the default parcel; overrides replace specific months.
 */
export function buildInstallmentSchedule(params: {
  amountCents: number
  months: number
  occurredOn: string
  overrides?: OccurrenceAmountOverrides | null
}): InstallmentScheduleItem[] {
  const { amountCents, months, occurredOn, overrides } = params
  const start = startOfMonth(parseISO(occurredOn))
  const items: InstallmentScheduleItem[] = []

  for (let index = 0; index < months; index += 1) {
    const yearMonth = format(addMonths(start, index), 'yyyy-MM')
    const overrideAmount = overrides?.[yearMonth]

    items.push({
      index,
      yearMonth,
      amountCents: overrideAmount != null ? overrideAmount : amountCents,
    })
  }

  return items
}
