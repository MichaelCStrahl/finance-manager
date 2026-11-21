import { parseISO } from 'date-fns'

import { formatMonthLabel } from '@/src/shared/utils/format-month-label'

export function formatYearMonthLabel(yearMonth: string): string {
  return formatMonthLabel(parseISO(`${yearMonth}-01`))
}
