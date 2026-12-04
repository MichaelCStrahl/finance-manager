import { formatCents } from '@/src/shared/utils/format-cents'
import type { InstallmentScheduleItem } from '@/src/domain/build-installment-schedule'

/**
 * Short pt-BR preview for a fixed schedule, e.g.:
 * "3× de R$ 33,33 (última R$ 33,34) · Soma R$ 100,00"
 */
export function formatInstallmentPreview(
  schedule: InstallmentScheduleItem[],
): string | null {
  if (schedule.length < 2) {
    return null
  }

  const firstCents = schedule[0].amountCents
  const lastCents = schedule[schedule.length - 1].amountCents
  const sumCents = schedule.reduce(
    (total, item) => total + item.amountCents,
    0,
  )
  const months = schedule.length
  const firstLabel = formatCents(firstCents)
  const sumLabel = formatCents(sumCents)

  const allEqual = schedule.every((item) => item.amountCents === firstCents)

  if (allEqual) {
    return `${months}× de ${firstLabel} · Soma ${sumLabel}`
  }

  if (firstCents === lastCents) {
    return `${months}× · Soma ${sumLabel}`
  }

  return `${months}× de ${firstLabel} (última ${formatCents(lastCents)}) · Soma ${sumLabel}`
}
