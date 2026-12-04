import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'

import type { HomeEntry } from '@/src/presentation/home/home.types'
import { toHomeEntryItemPresentation } from '@/src/presentation/home/helpers/to-home-entry-item-presentation'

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
  const presentation = toHomeEntryItemPresentation(entry, yearMonth)

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={presentation.accessibilityLabel}
      onPress={() => onPress(entry)}
      style={({ pressed }) => [
        homeEntryItemStyles.container,
        pressed && homeEntryItemStyles.pressed,
      ]}
    >
      <View style={homeEntryItemStyles.info}>
        <Text style={homeEntryItemStyles.name}>{presentation.name}</Text>
        <Text style={homeEntryItemStyles.meta}>{presentation.meta}</Text>

        {presentation.tagChips.length > 0 && (
          <View style={homeEntryItemStyles.tagsRow}>
            {presentation.tagChips.map((tagChip) => (
              <View
                key={tagChip.name}
                style={[
                  homeEntryItemStyles.tagChip,
                  { backgroundColor: tagChip.backgroundColor },
                ]}
              >
                <Text
                  style={[
                    homeEntryItemStyles.tagChipText,
                    { color: tagChip.textColor },
                  ]}
                >
                  {tagChip.name}
                </Text>
              </View>
            ))}

            {presentation.tagOverflowCount > 0 && (
              <View style={homeEntryItemStyles.tagChipOverflow}>
                <Text style={homeEntryItemStyles.tagChipOverflowText}>
                  +{presentation.tagOverflowCount}
                </Text>
              </View>
            )}
          </View>
        )}

        {presentation.comment != null && (
          <Text style={homeEntryItemStyles.comment} numberOfLines={2}>
            {presentation.comment}
          </Text>
        )}
      </View>

      <Text
        style={[
          homeEntryItemStyles.amount,
          presentation.isIncome
            ? homeEntryItemStyles.amountIncome
            : homeEntryItemStyles.amountExpense,
        ]}
      >
        {presentation.amountLabel}
      </Text>
    </Pressable>
  )
}
