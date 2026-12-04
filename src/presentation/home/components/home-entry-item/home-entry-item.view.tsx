import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'

import { amountForMonth } from '@/src/domain/amount-for-month'
import { formatCents } from '@/src/shared/utils/format-cents'

import type { HomeEntry } from '@/src/presentation/home/home.types'
import { formatHomeEntryMeta } from '@/src/presentation/home/helpers/format-home-entry-meta'
import { getTagChipColors } from '@/src/shared/utils/get-tag-chip-colors'
import { toVisibleHomeTagNames } from '@/src/presentation/home/helpers/to-visible-home-tag-names'

import { homeEntryItemStyles } from '@/src/presentation/home/components/home-entry-item/home-entry-item.styles'

type HomeEntryItemViewProps = {
  entry: HomeEntry
  yearMonth: string
  onPress: (entry: HomeEntry) => void
}

export const HomeEntryItemView: FC<HomeEntryItemViewProps> = ({
  entry,
  yearMonth,
  onPress,
}) => {
  const isIncome = entry.kind === 'income'
  const monthAmountCents = amountForMonth(entry, yearMonth)
  const amountLabel = `${isIncome ? '+ ' : '- '}${formatCents(monthAmountCents)}`
  const comment = entry.comment?.trim()
  const meta = formatHomeEntryMeta(entry, yearMonth)
  const visibleTags =
    entry.kind === 'expense'
      ? toVisibleHomeTagNames(entry.tagNames)
      : { names: [], overflowCount: 0 }

  let accessibilityLabel = `${entry.name}. ${meta}`

  if (entry.kind === 'expense' && entry.tagNames.length > 0) {
    accessibilityLabel = `${accessibilityLabel}. Tags: ${entry.tagNames.join(', ')}`
  }

  if (comment) {
    accessibilityLabel = `${accessibilityLabel}. ${comment}`
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={() => onPress(entry)}
      style={({ pressed }) => [
        homeEntryItemStyles.container,
        pressed && homeEntryItemStyles.pressed,
      ]}
    >
      <View style={homeEntryItemStyles.info}>
        <Text style={homeEntryItemStyles.name}>{entry.name}</Text>
        <Text style={homeEntryItemStyles.meta}>{meta}</Text>

        {visibleTags.names.length > 0 && (
          <View style={homeEntryItemStyles.tagsRow}>
            {visibleTags.names.map((tagName) => {
              const chipColors = getTagChipColors(tagName)

              return (
                <View
                  key={tagName}
                  style={[
                    homeEntryItemStyles.tagChip,
                    { backgroundColor: chipColors.backgroundColor },
                  ]}
                >
                  <Text
                    style={[
                      homeEntryItemStyles.tagChipText,
                      { color: chipColors.textColor },
                    ]}
                  >
                    {tagName}
                  </Text>
                </View>
              )
            })}

            {visibleTags.overflowCount > 0 && (
              <View style={homeEntryItemStyles.tagChipOverflow}>
                <Text style={homeEntryItemStyles.tagChipOverflowText}>
                  +{visibleTags.overflowCount}
                </Text>
              </View>
            )}
          </View>
        )}

        {!!comment && (
          <Text style={homeEntryItemStyles.comment} numberOfLines={2}>
            {comment}
          </Text>
        )}
      </View>

      <Text
        style={[
          homeEntryItemStyles.amount,
          isIncome
            ? homeEntryItemStyles.amountIncome
            : homeEntryItemStyles.amountExpense,
        ]}
      >
        {amountLabel}
      </Text>
    </Pressable>
  )
}
