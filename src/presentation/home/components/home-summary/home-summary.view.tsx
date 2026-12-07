import { FC, type ReactNode } from 'react'
import { Text, View } from 'react-native'

import { formatCents } from '@/src/shared/utils/format-cents'

import type { HomeEntryKindFilter } from '@/src/presentation/home/helpers/filter-home-entries-by-kind'
import { homeSummaryStyles } from '@/src/presentation/home/components/home-summary/home-summary.styles'
import { HomeSummaryStatView } from '@/src/presentation/home/components/home-summary-stat/home-summary-stat.view'
import { HomeMonthNavigator } from '@/src/presentation/home/components/home-month-navigator/home-month-navigator'
import { HomeCurrentMonthBadgeView } from '@/src/presentation/home/components/home-current-month-badge/home-current-month-badge.view'

type HomeSummaryViewProps = {
  monthLabel: string
  isCurrentMonth: boolean
  kindFilter: HomeEntryKindFilter
  totalIncomeCents: number
  totalExpenseCents: number
  balanceCents: number
  compact?: boolean
  leadingAccessory?: ReactNode
  showMonthNavigator?: boolean
  onPreviousMonth?: () => void
  onNextMonth?: () => void
  onGoToCurrentMonth?: () => void
  onFilterIncome: () => void
  onFilterExpense: () => void
}

export const HomeSummaryView: FC<HomeSummaryViewProps> = ({
  monthLabel,
  isCurrentMonth,
  kindFilter,
  totalIncomeCents,
  totalExpenseCents,
  balanceCents,
  compact = false,
  leadingAccessory,
  showMonthNavigator = true,
  onPreviousMonth,
  onNextMonth,
  onGoToCurrentMonth,
  onFilterIncome,
  onFilterExpense,
}) => {
  const showNavigator =
    showMonthNavigator &&
    onPreviousMonth != null &&
    onNextMonth != null

  return (
    <View
      style={[
        homeSummaryStyles.container,
        compact && homeSummaryStyles.containerCompact,
      ]}
    >
      {showNavigator && (
        <HomeMonthNavigator
          monthLabel={monthLabel}
          isCurrentMonth={isCurrentMonth}
          onPreviousMonth={onPreviousMonth}
          onNextMonth={onNextMonth}
          startAccessory={leadingAccessory}
        />
      )}

      {!showNavigator && (
        <View style={homeSummaryStyles.topRow}>
          {leadingAccessory}
          <Text style={homeSummaryStyles.monthLabel}>{monthLabel}</Text>
        </View>
      )}

      <View
        style={[
          homeSummaryStyles.totalCard,
          compact && homeSummaryStyles.totalCardCompact,
        ]}
      >
        <View style={homeSummaryStyles.totalHeaderRow}>
          <Text style={homeSummaryStyles.totalLabel}>Total disponível</Text>
          <HomeCurrentMonthBadgeView
            isCurrentMonth={isCurrentMonth}
            onGoToCurrentMonth={onGoToCurrentMonth}
          />
        </View>

        <Text
          style={[
            homeSummaryStyles.totalValue,
            compact && homeSummaryStyles.totalValueCompact,
          ]}
        >
          {formatCents(balanceCents)}
        </Text>
      </View>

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
          selected={kindFilter === 'expense'}
          onPress={onFilterExpense}
        />
      </View>
    </View>
  )
}
