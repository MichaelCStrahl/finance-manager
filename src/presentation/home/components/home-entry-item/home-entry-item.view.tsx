import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'
import { ArrowDown, ArrowUp } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'

import type { HomeEntryItemPresentation } from '@/src/presentation/home/helpers/to-home-entry-item-presentation'

import { homeEntryItemStyles } from '@/src/presentation/home/components/home-entry-item/home-entry-item.styles'

type HomeEntryItemViewProps = {
  presentation: HomeEntryItemPresentation
  onPress: () => void
}

export const HomeEntryItemView: FC<HomeEntryItemViewProps> = ({
  presentation,
  onPress,
}) => {
  const Icon = presentation.isIncome ? ArrowUp : ArrowDown
  const iconColor = presentation.isIncome ? colors.income : colors.expense

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={presentation.accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        homeEntryItemStyles.container,
        pressed && homeEntryItemStyles.pressed,
      ]}
    >
      <View style={homeEntryItemStyles.leading}>
        <View
          style={[
            homeEntryItemStyles.iconWrap,
            presentation.isIncome && homeEntryItemStyles.iconWrapIncome,
            !presentation.isIncome && homeEntryItemStyles.iconWrapExpense,
          ]}
        >
          <Icon size={18} color={iconColor} strokeWidth={2.5} />
        </View>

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
      </View>

      <Text
        style={[
          homeEntryItemStyles.amount,
          presentation.isIncome && homeEntryItemStyles.amountIncome,
          !presentation.isIncome && homeEntryItemStyles.amountExpense,
        ]}
      >
        {presentation.amountLabel}
      </Text>
    </Pressable>
  )
}
