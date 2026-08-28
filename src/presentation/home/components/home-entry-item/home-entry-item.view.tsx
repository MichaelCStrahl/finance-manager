import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'

import { formatCents } from '@/src/shared/utils/format-cents'
import { formatDisplayDate } from '@/src/shared/utils/format-display-date'

import type { HomeEntry } from '@/src/presentation/home/home.types'

import { homeEntryItemStyles } from '@/src/presentation/home/components/home-entry-item/home-entry-item.styles'

type HomeEntryItemViewProps = {
  entry: HomeEntry
  onPress: (entry: HomeEntry) => void
}

export const HomeEntryItemView: FC<HomeEntryItemViewProps> = ({
  entry,
  onPress,
}) => {
  const isIncome = entry.kind === 'income'
  const amountLabel = `${isIncome ? '+ ' : '- '}${formatCents(entry.amountCents)}`
  const comment = entry.comment?.trim()

  let accessibilityLabel = entry.name

  if (comment) {
    accessibilityLabel = `${entry.name}. ${comment}`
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
        <Text style={homeEntryItemStyles.meta}>
          {isIncome ? 'Entrada' : 'Saída'} ·{' '}
          {formatDisplayDate(entry.occurredOn)}
        </Text>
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
