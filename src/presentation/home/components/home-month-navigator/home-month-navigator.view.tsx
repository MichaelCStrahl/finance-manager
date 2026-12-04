import { FC, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react-native'
import { Pressable, Text, View } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

import { homeMonthNavigatorStyles } from '@/src/presentation/home/components/home-month-navigator/home-month-navigator.styles'

type HomeMonthNavigatorViewProps = {
  monthLabel: string
  isCurrentMonth: boolean
  onPreviousMonth: () => void
  onNextMonth: () => void
  startAccessory?: ReactNode
}

export const HomeMonthNavigatorView: FC<HomeMonthNavigatorViewProps> = ({
  monthLabel,
  isCurrentMonth,
  onPreviousMonth,
  onNextMonth,
  startAccessory,
}) => {
  const hasStartAccessory = startAccessory != null

  return (
    <View style={homeMonthNavigatorStyles.container}>
      <View style={homeMonthNavigatorStyles.row}>
        {hasStartAccessory && (
          <View style={homeMonthNavigatorStyles.sideSlot}>{startAccessory}</View>
        )}

        <View style={homeMonthNavigatorStyles.navCluster}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Mês anterior"
            onPress={onPreviousMonth}
            hitSlop={8}
            style={({ pressed }) => [
              homeMonthNavigatorStyles.edgeHint,
              pressed && homeMonthNavigatorStyles.edgeHintPressed,
            ]}
          >
            <ChevronLeft size={16} color={colors.text.muted} strokeWidth={2} />
          </Pressable>

          <View style={homeMonthNavigatorStyles.monthCenter}>
            <Text style={homeMonthNavigatorStyles.monthLabel} numberOfLines={1}>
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
            hitSlop={8}
            style={({ pressed }) => [
              homeMonthNavigatorStyles.edgeHint,
              pressed && homeMonthNavigatorStyles.edgeHintPressed,
            ]}
          >
            <ChevronRight size={16} color={colors.text.muted} strokeWidth={2} />
          </Pressable>
        </View>

        {hasStartAccessory && (
          <View style={homeMonthNavigatorStyles.sideSlot} />
        )}
      </View>
    </View>
  )
}
