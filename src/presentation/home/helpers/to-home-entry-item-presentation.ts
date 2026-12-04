import { amountForMonth } from '@/src/domain/amount-for-month'
import { formatCents } from '@/src/shared/utils/format-cents'
import { getTagChipColors } from '@/src/shared/utils/get-tag-chip-colors'

import type { HomeEntry } from '@/src/presentation/home/home.types'
import { formatHomeEntryMeta } from '@/src/presentation/home/helpers/format-home-entry-meta'
import { toVisibleHomeTagNames } from '@/src/presentation/home/helpers/to-visible-home-tag-names'

export type HomeEntryItemTagChip = {
  name: string
  backgroundColor: string
  textColor: string
}

export type HomeEntryItemPresentation = {
  name: string
  meta: string
  comment: string | null
  amountLabel: string
  isIncome: boolean
  tagChips: HomeEntryItemTagChip[]
  tagOverflowCount: number
  accessibilityLabel: string
}

export function toHomeEntryItemPresentation(
  entry: HomeEntry,
  yearMonth: string,
): HomeEntryItemPresentation {
  const isIncome = entry.kind === 'income'
  const monthAmountCents = amountForMonth(entry, yearMonth)
  const amountLabel = `${isIncome ? '+ ' : '- '}${formatCents(monthAmountCents)}`
  const comment = entry.comment?.trim() || null
  const meta = formatHomeEntryMeta(entry, yearMonth)

  const visibleTags =
    entry.kind === 'expense'
      ? toVisibleHomeTagNames(entry.tagNames)
      : { names: [], overflowCount: 0 }

  const tagChips = visibleTags.names.map((tagName) => {
    const chipColors = getTagChipColors(tagName)

    return {
      name: tagName,
      backgroundColor: chipColors.backgroundColor,
      textColor: chipColors.textColor,
    }
  })

  let accessibilityLabel = `${entry.name}. ${meta}`

  if (entry.kind === 'expense' && entry.tagNames.length > 0) {
    accessibilityLabel = `${accessibilityLabel}. Etiquetas: ${entry.tagNames.join(', ')}`
  }

  if (comment) {
    accessibilityLabel = `${accessibilityLabel}. ${comment}`
  }

  return {
    name: entry.name,
    meta,
    comment,
    amountLabel,
    isIncome,
    tagChips,
    tagOverflowCount: visibleTags.overflowCount,
    accessibilityLabel,
  }
}
