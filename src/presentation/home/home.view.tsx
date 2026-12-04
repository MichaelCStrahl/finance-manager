import { FC } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { GestureDetector } from 'react-native-gesture-handler'
import { FlatList, Text, View } from 'react-native'

import { AppButton } from '@/src/shared/components/app-button/app-button'
import { AppBottomSheet } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet'

import { homeStyles } from '@/src/presentation/home/home.styles'
import type { HomeViewModel } from '@/src/presentation/home/use-home.viewModel'
import { Transaction } from '@/src/presentation/transaction/transaction'
import { HomeErrorView } from '@/src/presentation/home/components/home-error/home-error.view'
import { HomeLoadingView } from '@/src/presentation/home/components/home-loading/home-loading.view'
import { HomeSummaryView } from '@/src/presentation/home/components/home-summary/home-summary.view'
import { HomeEntryItemView } from '@/src/presentation/home/components/home-entry-item/home-entry-item.view'
import { HomeMonthFade } from '@/src/presentation/home/components/home-month-fade/home-month-fade'
import { HomeEntryKindFilterView } from '@/src/presentation/home/components/home-entry-kind-filter/home-entry-kind-filter.view'

/**
 * Home View (§6.1) — UI only; state and actions come from the ViewModel via props.
 */
export const HomeView: FC<HomeViewModel> = ({
  yearMonth,
  monthLabel,
  isCurrentMonth,
  kindFilter,
  summary,
  entries,
  isLoading,
  error,
  isTransactionSheetOpen,
  sheetTitle,
  transactionSheet,
  emptyListMessage,
  onPressNewTransaction,
  onPressEntry,
  onCloseTransactionSheet,
  onPreviousMonth,
  onNextMonth,
  onGoToCurrentMonth,
  onFilterIncome,
  onFilterExpense,
  onClearKindFilter,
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
          <HomeMonthFade yearMonth={yearMonth}>
            <HomeSummaryView
              monthLabel={monthLabel}
              isCurrentMonth={isCurrentMonth}
              kindFilter={kindFilter}
              totalIncomeCents={summary?.totalIncomeCents ?? 0}
              totalExpenseCents={summary?.totalExpenseCents ?? 0}
              balanceCents={summary?.balanceCents ?? 0}
              onPreviousMonth={onPreviousMonth}
              onNextMonth={onNextMonth}
              onGoToCurrentMonth={onGoToCurrentMonth}
              onFilterIncome={onFilterIncome}
              onFilterExpense={onFilterExpense}
            />

            <View style={homeStyles.body}>
              <View style={homeStyles.filterBar}>
                <HomeEntryKindFilterView
                  kindFilter={kindFilter}
                  onClearKindFilter={onClearKindFilter}
                />
              </View>

              <FlatList
                style={homeStyles.list}
                contentContainerStyle={homeStyles.listContent}
                data={entries}
                keyExtractor={(item) => `${item.kind}-${item.id}`}
                ListEmptyComponent={
                  <Text style={homeStyles.emptyText}>{emptyListMessage}</Text>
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
          </HomeMonthFade>
        </View>
      </GestureDetector>

      <AppBottomSheet
        visible={isTransactionSheetOpen}
        onClose={onCloseTransactionSheet}
        title={sheetTitle}
      >
        <Transaction {...transactionSheet} />
      </AppBottomSheet>
    </SafeAreaView>
  )
}
