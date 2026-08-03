import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
} from 'react-native'
import { FC } from 'react'

import { formatCents } from '@/src/shared/utils/format-cents'
import { useHomeViewModel } from '@/src/presentation/home/useHome.viewModel'
import { HomeEntryItemView } from '@/src/presentation/home/home-entry-item.view'

/**
 * View da Home (§6.1) — só UI; estado e ações vêm do ViewModel via props.
 */
export const HomeView: FC<ReturnType<typeof useHomeViewModel>> = ({
  monthLabel,
  summary,
  entries,
  isLoading,
  error,
}) => {
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator />
      </View>
    )
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
        <Text>Não foi possível carregar o mês.</Text>
        <Text>{error.message}</Text>
      </View>
    )
  }

  return (
    <View style={{ flex: 1, padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: '600' }}>{monthLabel}</Text>

      <View style={{ gap: 4 }}>
        <Text>Entradas: {formatCents(summary?.totalIncomeCents ?? 0)}</Text>
        <Text>Saídas: {formatCents(summary?.totalExpenseCents ?? 0)}</Text>
        <Text>Saldo: {formatCents(summary?.balanceCents ?? 0)}</Text>
      </View>

      <FlatList
        data={entries}
        keyExtractor={(item) => `${item.kind}-${item.id}`}
        ListEmptyComponent={<Text>Nenhum lançamento neste mês.</Text>}
        renderItem={({ item }) => <HomeEntryItemView entry={item} />}
      />
    </View>
  )
}
