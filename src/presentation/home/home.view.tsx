import { FC } from 'react'
import { FlatList, StatusBar, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { colors } from '@/src/shared/theme/colors'

import { AppBottomSheet } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet'
import { AppButton } from '@/src/shared/components/app-button/app-button'

import { homeStyles } from '@/src/presentation/home/home.styles'
import { useHomeViewModel } from '@/src/presentation/home/useHome.viewModel'

import { HomeErrorView } from '@/src/presentation/home/components/home-error.view'
import { HomeLoadingView } from '@/src/presentation/home/components/home-loading.view'
import { HomeSummaryView } from '@/src/presentation/home/components/home-summary.view'
import { HomeEntryItemView } from '@/src/presentation/home/components/home-entry-item.view'

/**
 * Home View (§6.1) — UI only; state and actions come from the ViewModel via props.
 */
export const HomeView: FC<ReturnType<typeof useHomeViewModel>> = ({
  monthLabel,
  summary,
  entries,
  isLoading,
  error,
  isNewTransactionSheetOpen,
  onPressNewTransaction,
  onCloseNewTransactionSheet,
}) => {
  if (isLoading) {
    return <HomeLoadingView />
  }

  if (error) {
    return <HomeErrorView message={error.message} />
  }

  return (
    <SafeAreaView
      style={homeStyles.screen}
      edges={['top', 'left', 'right', 'bottom']}
    >
      <StatusBar
        translucent={false}
        barStyle="light-content"
        backgroundColor={colors.header}
      />

      <HomeSummaryView
        monthLabel={monthLabel}
        totalIncomeCents={summary?.totalIncomeCents ?? 0}
        totalExpenseCents={summary?.totalExpenseCents ?? 0}
        balanceCents={summary?.balanceCents ?? 0}
      />

      <View style={homeStyles.body}>
        <FlatList
          style={homeStyles.list}
          contentContainerStyle={homeStyles.listContent}
          data={entries}
          keyExtractor={(item) => `${item.kind}-${item.id}`}
          ListEmptyComponent={
            <Text style={homeStyles.emptyText}>
              Nenhum lançamento neste mês.
            </Text>
          }
          renderItem={({ item }) => <HomeEntryItemView entry={item} />}
        />

        <View style={homeStyles.footer}>
          <AppButton
            title="Nova transação"
            fullWidth
            onPress={onPressNewTransaction}
          />
        </View>
      </View>

      <AppBottomSheet
        visible={isNewTransactionSheetOpen}
        onClose={onCloseNewTransactionSheet}
        title="Nova transação"
      >
        <Text style={homeStyles.emptyText}>
          Formulário de cadastro em breve.
        </Text>
      </AppBottomSheet>
    </SafeAreaView>
  )
}
