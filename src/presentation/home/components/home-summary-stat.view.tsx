import { FC } from 'react'
import { Text, View } from 'react-native'
import { ArrowDown, ArrowUp } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'

import { formatCents } from '@/src/shared/utils/format-cents'

import { homeSummaryStyles } from '@/src/presentation/home/components/home-summary.styles'

type HomeSummaryStatViewProps = {
  label: string
  amountCents: number
  variant: 'income' | 'expense'
  align?: 'start' | 'end'
}

export const HomeSummaryStatView: FC<HomeSummaryStatViewProps> = ({
  label,
  amountCents,
  variant,
  align = 'start',
}) => {
  const isIncome = variant === 'income'
  const Icon = isIncome ? ArrowUp : ArrowDown
  const iconColor = isIncome ? colors.income : colors.expense

  return (
    <View
      style={[
        homeSummaryStyles.stat,
        align === 'end' && homeSummaryStyles.statAlignEnd,
      ]}
    >
      <View style={homeSummaryStyles.statHeader}>
        <Icon size={16} color={iconColor} strokeWidth={2.5} />
        <Text style={homeSummaryStyles.statLabel}>{label}</Text>
      </View>
      <Text
        style={[
          homeSummaryStyles.statValue,
          isIncome
            ? homeSummaryStyles.statValueIncome
            : homeSummaryStyles.statValueExpense,
        ]}
      >
        {formatCents(amountCents)}
      </Text>
    </View>
  )
}
