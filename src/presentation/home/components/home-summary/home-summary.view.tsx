import { FC } from 'react'
import { Text, View } from 'react-native'

import { formatCents } from '@/src/shared/utils/format-cents'

import type { HomeEntryKindFilter } from '@/src/presentation/home/helpers/filter-home-entries-by-kind'
import { homeSummaryStyles } from '@/src/presentation/home/components/home-summary/home-summary.styles'
import { HomeSummaryStatView } from '@/src/presentation/home/components/home-summary-stat/home-summary-stat.view'
import { HomeMonthNavigatorView } from '@/src/presentation/home/components/home-month-navigator/home-month-navigator.view'

type HomeSummaryViewProps = {
  monthLabel: string
  isCurrentMonth: boolean
  kindFilter: HomeEntryKindFilter
  totalIncomeCents: number
  totalExpenseCents: number
  balanceCents: number
  onPreviousMonth: () => void
  onNextMonth: () => void
  onGoToCurrentMonth: () => void
  onFilterIncome: () => void
  onFilterExpense: () => void
}

/**
 * Resumo do mês: navegação de mês → total em destaque → entradas/saídas.
 */
export const HomeSummaryView: FC<HomeSummaryViewProps> = ({
  monthLabel,
  isCurrentMonth,
  kindFilter,
  totalIncomeCents,
  totalExpenseCents,
  balanceCents,
  onPreviousMonth,
  onNextMonth,
  onGoToCurrentMonth,
  onFilterIncome,
  onFilterExpense,
}) => {
  return (
    <View style={homeSummaryStyles.container}>
      <HomeMonthNavigatorView
        monthLabel={monthLabel}
        isCurrentMonth={isCurrentMonth}
        onPreviousMonth={onPreviousMonth}
        onNextMonth={onNextMonth}
        onGoToCurrentMonth={onGoToCurrentMonth}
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
          selected={kindFilter === 'income'}
          onPress={onFilterIncome}
        />
        <HomeSummaryStatView
          label="Saídas"
          amountCents={totalExpenseCents}
          variant="expense"
          align="end"
          selected={kindFilter === 'expense'}
          onPress={onFilterExpense}
        />
      </View>
    </View>
  )
}
