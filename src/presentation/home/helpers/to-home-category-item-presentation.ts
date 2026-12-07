import { formatCents } from '@/src/shared/utils/format-cents'

import type { HomeCategoryBreakdownItem } from '@/src/presentation/home/helpers/to-home-category-breakdown'

export type HomeCategoryItemPresentation = {
  categoryName: string
  amountLabel: string
  percentLabel: string
  barWidthPercent: number
  entryCountLabel: string
  accessibilityLabel: string
}

export function toHomeCategoryItemPresentation(
  item: HomeCategoryBreakdownItem,
): HomeCategoryItemPresentation {
  const amountLabel = formatCents(item.totalCents)
  const percentLabel = `${item.percent}%`
  const barWidthPercent = Math.max(0, Math.min(100, item.percent))
  const entryCountLabel =
    item.entryCount === 1
      ? '1 lançamento'
      : `${item.entryCount} lançamentos`

  return {
    categoryName: item.categoryName,
    amountLabel,
    percentLabel,
    barWidthPercent,
    entryCountLabel,
    accessibilityLabel: `${item.categoryName}. ${amountLabel}. ${percentLabel} das despesas. ${entryCountLabel}.`,
  }
}
