import { FC } from 'react'
import { Pressable, Text } from 'react-native'
import { ChevronLeft } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'

import { homeCategoryDrillDownStyles } from '@/src/presentation/home/components/home-category-drill-down/home-category-drill-down.styles'

type HomeCategoryDrillDownViewProps = {
  categoryName: string
  amountLabel: string
  accessibilityLabel: string
  onPressBack: () => void
}

export const HomeCategoryDrillDownView: FC<HomeCategoryDrillDownViewProps> = ({
  categoryName,
  amountLabel,
  accessibilityLabel,
  onPressBack,
}) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPressBack}
      style={({ pressed }) => [
        homeCategoryDrillDownStyles.container,
        pressed && homeCategoryDrillDownStyles.pressed,
      ]}
    >
      <ChevronLeft size={20} color={colors.text.secondary} />
      <Text style={homeCategoryDrillDownStyles.label} numberOfLines={1}>
        {categoryName}
      </Text>
      <Text style={homeCategoryDrillDownStyles.amount}>{amountLabel}</Text>
    </Pressable>
  )
}
