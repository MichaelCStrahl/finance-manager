import { FC } from 'react'
import { Text, View } from 'react-native'

import { formatCents } from '@/src/shared/utils/format-cents'

import { homeSummaryStyles } from '@/src/presentation/home/components/home-summary/home-summary.styles'
import { HomeSummaryStatView } from '@/src/presentation/home/components/home-summary-stat/home-summary-stat.view'
import { HomeMonthNavigatorView } from '@/src/presentation/home/components/home-month-navigator/home-month-navigator.view'

type HomeSummaryViewProps = {
  monthLabel: string
  totalIncomeCents: number
  totalExpenseCents: number
  balanceCents: number
  onPreviousMonth: () => void
  onNextMonth: () => void
}

/**
 * Resumo do mês: navegação de mês → total em destaque → entradas/saídas.
 */
export const HomeSummaryView: FC<HomeSummaryViewProps> = ({
  monthLabel,
  totalIncomeCents,
  totalExpenseCents,
  balanceCents,
  onPreviousMonth,
  onNextMonth,
}) => {
  return (
    <View style={homeSummaryStyles.container}>
      <HomeMonthNavigatorView
        monthLabel={monthLabel}
        onPreviousMonth={onPreviousMonth}
        onNextMonth={onNextMonth}
      />

      <View style={homeSummaryStyles.totalBlock}>
        <Text style={homeSummaryStyles.totalLabel}>Total disponível</Text>
        <Text style={homeSummaryStyles.totalValue}>
          {formatCents(balanceCents)}
        </Text>
      </View>

      <View style={homeSummaryStyles.divider} />

      <View style={homeSummaryStyles.statsRow}>
        <HomeSummaryStatView
          label="Entradas"
          amountCents={totalIncomeCents}
          variant="income"
        />
        <HomeSummaryStatView
          label="Saídas"
          amountCents={totalExpenseCents}
          variant="expense"
          align="end"
        />
      </View>
    </View>
  )
}
