import { FC } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FlatList, Text, View } from 'react-native'

import { AppButton } from '@/src/shared/components/app-button/app-button'
import { AppBottomSheet } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet'
import { AppNavigationMenu } from '@/src/shared/components/app-navigation-menu/app-navigation-menu'

import { homeStyles } from '@/src/presentation/home/home.styles'
import type { HomeViewModel } from '@/src/presentation/home/use-home.viewModel'
import { Transaction } from '@/src/presentation/transaction/transaction'
import { HomeErrorView } from '@/src/presentation/home/components/home-error/home-error.view'
import { HomeLoadingView } from '@/src/presentation/home/components/home-loading/home-loading.view'
import { HomeSummaryView } from '@/src/presentation/home/components/home-summary/home-summary.view'
import { HomeEntryItem } from '@/src/presentation/home/components/home-entry-item/home-entry-item'
import { HomeEntryKindFilterView } from '@/src/presentation/home/components/home-entry-kind-filter/home-entry-kind-filter.view'

export const HomeView: FC<HomeViewModel> = ({
  yearMonth,
  monthLabel,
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
  onFilterIncome,
  onFilterExpense,
  onClearKindFilter,
}) => {
  if (isLoading && summary == null) {
    return <HomeLoadingView />
  }

  if (error) {
    return <HomeErrorView message={error.message} />
  }

  return (
    <SafeAreaView style={homeStyles.screen} edges={['top', 'left', 'right']}>
      <View style={homeStyles.content}>
        <HomeSummaryView
          monthLabel={monthLabel}
          isCurrentMonth
          kindFilter={kindFilter}
          totalIncomeCents={summary?.totalIncomeCents ?? 0}
          totalExpenseCents={summary?.totalExpenseCents ?? 0}
          balanceCents={summary?.balanceCents ?? 0}
          compact
          leadingAccessory={<AppNavigationMenu />}
          showMonthNavigator={false}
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
              <HomeEntryItem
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
