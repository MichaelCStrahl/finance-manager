import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'
import { ChevronLeft, ChevronRight } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'

import { homeMonthNavigatorStyles } from '@/src/presentation/home/components/home-month-navigator/home-month-navigator.styles'

type HomeMonthNavigatorViewProps = {
  monthLabel: string
  onPreviousMonth: () => void
  onNextMonth: () => void
}

export const HomeMonthNavigatorView: FC<HomeMonthNavigatorViewProps> = ({
  monthLabel,
  onPreviousMonth,
  onNextMonth,
}) => {
  return (
    <View style={homeMonthNavigatorStyles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Mês anterior"
        onPress={onPreviousMonth}
        style={({ pressed }) => [
          homeMonthNavigatorStyles.button,
          pressed && homeMonthNavigatorStyles.pressed,
        ]}
      >
        <ChevronLeft size={24} color={colors.text.primary} />
      </Pressable>

      <Text style={homeMonthNavigatorStyles.monthLabel}>{monthLabel}</Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Próximo mês"
        onPress={onNextMonth}
        style={({ pressed }) => [
          homeMonthNavigatorStyles.button,
          pressed && homeMonthNavigatorStyles.pressed,
        ]}
      >
        <ChevronRight size={24} color={colors.text.primary} />
      </Pressable>
    </View>
  )
}
