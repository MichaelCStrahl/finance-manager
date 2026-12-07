import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'

import type { HomeCategoryItemPresentation } from '@/src/presentation/home/helpers/to-home-category-item-presentation'

import { homeCategoryItemStyles } from '@/src/presentation/home/components/home-category-item/home-category-item.styles'

type HomeCategoryItemViewProps = {
  presentation: HomeCategoryItemPresentation
  onPress: () => void
}

export const HomeCategoryItemView: FC<HomeCategoryItemViewProps> = ({
  presentation,
  onPress,
}) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={presentation.accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        homeCategoryItemStyles.container,
        pressed && homeCategoryItemStyles.pressed,
      ]}
    >
      <View style={homeCategoryItemStyles.topRow}>
        <View style={homeCategoryItemStyles.info}>
          <Text style={homeCategoryItemStyles.name}>
            {presentation.categoryName}
          </Text>
          <Text style={homeCategoryItemStyles.meta}>
            {presentation.entryCountLabel}
          </Text>
        </View>

        <View style={homeCategoryItemStyles.amounts}>
          <Text style={homeCategoryItemStyles.amount}>
            {presentation.amountLabel}
          </Text>
          <Text style={homeCategoryItemStyles.percent}>
            {presentation.percentLabel}
          </Text>
        </View>
      </View>

      <View style={homeCategoryItemStyles.barTrack}>
        <View
          style={[
            homeCategoryItemStyles.barFill,
            { width: `${presentation.barWidthPercent}%` },
          ]}
        />
      </View>
    </Pressable>
  )
}
