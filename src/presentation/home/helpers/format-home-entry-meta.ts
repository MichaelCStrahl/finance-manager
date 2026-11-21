import { formatDisplayDate } from '@/src/shared/utils/format-display-date'

import { getFixedInstallment } from '@/src/domain/get-fixed-installment'

import type { HomeEntry } from '@/src/presentation/home/home.types'

export function formatHomeEntryMeta(
  entry: HomeEntry,
  yearMonth: string,
): string {
  const kindLabel = entry.kind === 'income' ? 'Entrada' : 'Saída'
  const displayDate = formatDisplayDate(entry.occurredOn)
  const installment = getFixedInstallment(entry, yearMonth)

  if (installment == null) {
    return `${kindLabel} · ${displayDate}`
  }

  return `${kindLabel} · ${installment.current}/${installment.total} · ${displayDate}`
}
