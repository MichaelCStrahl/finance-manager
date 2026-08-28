import { FC } from 'react'
import { Text, View } from 'react-native'

import { formatCents } from '@/src/shared/utils/format-cents'

import { homeSummaryStyles } from '@/src/presentation/home/components/home-summary/home-summary.styles'
import { HomeSummaryStatView } from '@/src/presentation/home/components/home-summary-stat/home-summary-stat.view'

type HomeSummaryViewProps = {
  monthLabel: string
  totalIncomeCents: number
  totalExpenseCents: number
  balanceCents: number
}

/**
 * Resumo do mês: mês como contexto → total em destaque → entradas/saídas.
 * Mês no topo do bloco (melhor UX e pronto para seletor futuro).
 */
export const HomeSummaryView: FC<HomeSummaryViewProps> = ({
  monthLabel,
  totalIncomeCents,
  totalExpenseCents,
  balanceCents,
}) => {
  return (
    <View style={homeSummaryStyles.container}>
      <Text style={homeSummaryStyles.monthLabel}>{monthLabel}</Text>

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
