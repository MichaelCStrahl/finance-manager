import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'

import { homeMonthNavigatorStyles } from '@/src/presentation/home/components/home-month-navigator/home-month-navigator.styles'

type HomeMonthNavigatorViewProps = {
  monthLabel: string
  isCurrentMonth: boolean
  onPreviousMonth: () => void
  onNextMonth: () => void
  onGoToCurrentMonth: () => void
}

export const HomeMonthNavigatorView: FC<HomeMonthNavigatorViewProps> = ({
  monthLabel,
  isCurrentMonth,
  onPreviousMonth,
  onNextMonth,
  onGoToCurrentMonth,
}) => {
  return (
    <View style={homeMonthNavigatorStyles.container}>
      <View style={homeMonthNavigatorStyles.row}>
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

        <View style={homeMonthNavigatorStyles.monthCenter}>
          <Text
            style={[
              homeMonthNavigatorStyles.monthLabel,
              isCurrentMonth && homeMonthNavigatorStyles.monthLabelCurrent,
            ]}
          >
            {monthLabel}
          </Text>

          {isCurrentMonth && (
            <View style={homeMonthNavigatorStyles.currentBadge}>
              <Text style={homeMonthNavigatorStyles.currentBadgeText}>
                Atual
              </Text>
            </View>
          )}
        </View>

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

      {!isCurrentMonth && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ir para o mês atual"
          onPress={onGoToCurrentMonth}
          style={({ pressed }) => [
            homeMonthNavigatorStyles.currentMonthButton,
            pressed && homeMonthNavigatorStyles.pressed,
          ]}
        >
          <Calendar size={14} color={colors.text.primary} />
          <Text style={homeMonthNavigatorStyles.currentMonthButtonText}>
            Mês atual
          </Text>
        </Pressable>
      )}
    </View>
  )
}
