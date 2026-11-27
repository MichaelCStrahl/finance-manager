import { FC } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { GestureDetector } from 'react-native-gesture-handler'
import { FlatList, Text, View } from 'react-native'

import { AppButton } from '@/src/shared/components/app-button/app-button'
import { AppBottomSheet } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet'

import { homeStyles } from '@/src/presentation/home/home.styles'
import type { HomeViewModel } from '@/src/presentation/home/useHome.viewModel'
import { TransactionView } from '@/src/presentation/transaction/transaction.view'
import { HomeErrorView } from '@/src/presentation/home/components/home-error/home-error.view'
import { HomeLoadingView } from '@/src/presentation/home/components/home-loading/home-loading.view'
import { HomeSummaryView } from '@/src/presentation/home/components/home-summary/home-summary.view'
import { HomeEntryItemView } from '@/src/presentation/home/components/home-entry-item/home-entry-item.view'

/**
 * Home View (§6.1) — UI only; state and actions come from the ViewModel via props.
 */
export const HomeView: FC<HomeViewModel> = ({
  yearMonth,
  monthLabel,
  summary,
  entries,
  isLoading,
  error,
  isTransactionSheetOpen,
  sheetTitle,
  transaction,
  onPressNewTransaction,
  onPressEntry,
  onCloseTransactionSheet,
  onPreviousMonth,
  onNextMonth,
  monthSwipeGesture,
}) => {
  if (isLoading && summary == null) {
    return <HomeLoadingView />
  }

  if (error) {
    return <HomeErrorView message={error.message} />
  }

  return (
    <SafeAreaView
      style={homeStyles.screen}
      edges={['top', 'left', 'right']}
    >
      <GestureDetector gesture={monthSwipeGesture}>
        <View style={homeStyles.content}>
          <HomeSummaryView
            monthLabel={monthLabel}
            totalIncomeCents={summary?.totalIncomeCents ?? 0}
            totalExpenseCents={summary?.totalExpenseCents ?? 0}
            balanceCents={summary?.balanceCents ?? 0}
            onPreviousMonth={onPreviousMonth}
            onNextMonth={onNextMonth}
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
              renderItem={({ item }) => (
                <HomeEntryItemView
                  entry={item}
                  yearMonth={yearMonth}
                  onPress={onPressEntry}
                />
              )}
            />

            <SafeAreaView edges={['bottom']} style={homeStyles.footer}>
              <AppButton
                title="Nova transação"
                fullWidth
                onPress={onPressNewTransaction}
              />
            </SafeAreaView>
          </View>
        </View>
      </GestureDetector>

      <AppBottomSheet
        visible={isTransactionSheetOpen}
        onClose={onCloseTransactionSheet}
        title={sheetTitle}
      >
        <TransactionView {...transaction} />
      </AppBottomSheet>
    </SafeAreaView>
  )
}
