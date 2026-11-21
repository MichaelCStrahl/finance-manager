import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'

import { formatCents } from '@/src/shared/utils/format-cents'

import type { HomeEntry } from '@/src/presentation/home/home.types'
import { formatHomeEntryMeta } from '@/src/presentation/home/helpers/format-home-entry-meta'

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
  const amountLabel = `${isIncome ? '+ ' : '- '}${formatCents(entry.amountCents)}`
  const comment = entry.comment?.trim()
  const meta = formatHomeEntryMeta(entry, yearMonth)

  let accessibilityLabel = `${entry.name}. ${meta}`

  if (comment) {
    accessibilityLabel = `${entry.name}. ${meta}. ${comment}`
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
