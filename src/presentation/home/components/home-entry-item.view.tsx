import { FC } from 'react'
import { Text, View } from 'react-native'

import { formatCents } from '@/src/shared/utils/format-cents'
import { formatDisplayDate } from '@/src/shared/utils/format-display-date'

import type { HomeEntry } from '@/src/presentation/home/home.types'

import { homeEntryItemStyles } from '@/src/presentation/home/components/home-entry-item.styles'

type HomeEntryItemViewProps = {
  entry: HomeEntry
}

export const HomeEntryItemView: FC<HomeEntryItemViewProps> = ({ entry }) => {
  const isIncome = entry.kind === 'income'
  const amountLabel = `${isIncome ? '+ ' : '- '}${formatCents(entry.amountCents)}`

  return (
    <View style={homeEntryItemStyles.container}>
      <View style={homeEntryItemStyles.info}>
        <Text style={homeEntryItemStyles.name}>{entry.name}</Text>
        <Text style={homeEntryItemStyles.meta}>
          {isIncome ? 'Entrada' : 'Saída'} ·{' '}
          {formatDisplayDate(entry.occurredOn)}
        </Text>
      </View>

      <Text
        style={[
          homeEntryItemStyles.amount,
          isIncome
            ? homeEntryItemStyles.amountIncome
            : homeEntryItemStyles.amountExpense,
        ]}
      >
        {amountLabel}
      </Text>
    </View>
  )
}
