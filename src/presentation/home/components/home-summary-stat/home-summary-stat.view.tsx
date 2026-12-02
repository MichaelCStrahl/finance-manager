import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'
import { ArrowDown, ArrowUp } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'

import { formatCents } from '@/src/shared/utils/format-cents'

import { homeSummaryStatStyles } from '@/src/presentation/home/components/home-summary-stat/home-summary-stat.styles'

type HomeSummaryStatViewProps = {
  label: string
  amountCents: number
  variant: 'income' | 'expense'
  align?: 'start' | 'end'
  selected?: boolean
  onPress?: () => void
}

export const HomeSummaryStatView: FC<HomeSummaryStatViewProps> = ({
  label,
  amountCents,
  variant,
  align = 'start',
  selected = false,
  onPress,
}) => {
  const isIncome = variant === 'income'
  const Icon = isIncome ? ArrowUp : ArrowDown
  const iconColor = isIncome ? colors.income : colors.expense

  const content = (
    <>
      <View style={homeSummaryStatStyles.statHeader}>
        <Icon size={16} color={iconColor} strokeWidth={2.5} />
        <Text style={homeSummaryStatStyles.statLabel}>{label}</Text>
      </View>
      <Text
        style={[
          homeSummaryStatStyles.statValue,
          isIncome
            ? homeSummaryStatStyles.statValueIncome
            : homeSummaryStatStyles.statValueExpense,
        ]}
      >
        {formatCents(amountCents)}
      </Text>
    </>
  )

  const style = [
    homeSummaryStatStyles.stat,
    align === 'end' && homeSummaryStatStyles.statAlignEnd,
    selected &&
      (isIncome
        ? homeSummaryStatStyles.statSelectedIncome
        : homeSummaryStatStyles.statSelectedExpense),
  ]

  if (onPress == null) {
    return <View style={style}>{content}</View>
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={
        isIncome ? 'Filtrar lista por entradas' : 'Filtrar lista por saídas'
      }
      onPress={onPress}
      style={({ pressed }) => [
        ...style,
        pressed && homeSummaryStatStyles.pressed,
      ]}
    >
      {content}
    </Pressable>
  )
}
