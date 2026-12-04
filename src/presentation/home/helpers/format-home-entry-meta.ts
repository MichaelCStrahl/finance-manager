import { formatDisplayDate } from '@/src/shared/utils/format-display-date'
import { formatCents } from '@/src/shared/utils/format-cents'

import { getFixedInstallment } from '@/src/domain/get-fixed-installment'
import { sumFixedSeriesAmountCents } from '@/src/domain/sum-fixed-series-amount-cents'

import type { HomeEntry } from '@/src/presentation/home/home.types'

export function formatHomeEntryMeta(
  entry: HomeEntry,
  yearMonth: string,
): string {
  const displayDate = formatDisplayDate(entry.occurredOn)
  const installment = getFixedInstallment(entry, yearMonth)

  if (installment == null) {
    return displayDate
  }

  const seriesTotalCents = sumFixedSeriesAmountCents(entry)

  if (seriesTotalCents == null) {
    return `${installment.current}/${installment.total} · ${displayDate}`
  }

  return `${installment.current}/${installment.total} · Total ${formatCents(seriesTotalCents)} · ${displayDate}`
}
