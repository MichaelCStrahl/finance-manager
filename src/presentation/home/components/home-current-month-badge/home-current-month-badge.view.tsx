import { FC } from 'react'
import { Pressable, Text } from 'react-native'
import { Undo2 } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'

import { homeCurrentMonthBadgeStyles } from '@/src/presentation/home/components/home-current-month-badge/home-current-month-badge.styles'

type HomeCurrentMonthBadgeViewProps = {
  isCurrentMonth: boolean
  onGoToCurrentMonth?: () => void
}

export const HomeCurrentMonthBadgeView: FC<HomeCurrentMonthBadgeViewProps> = ({
  isCurrentMonth,
  onGoToCurrentMonth,
}) => {
  if (isCurrentMonth) {
    return null
  }

  if (onGoToCurrentMonth == null) {
    return null
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Ir para o mês atual"
      onPress={onGoToCurrentMonth}
      style={({ pressed }) => [
        homeCurrentMonthBadgeStyles.button,
        pressed && homeCurrentMonthBadgeStyles.buttonPressed,
      ]}
    >
      <Undo2 size={14} color={colors.text.primary} />
      <Text style={homeCurrentMonthBadgeStyles.label}>Ir ao mês atual</Text>
    </Pressable>
  )
}
