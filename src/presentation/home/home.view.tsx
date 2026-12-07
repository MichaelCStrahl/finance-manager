import { FC } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FlatList, View } from 'react-native'

import { AppButton } from '@/src/shared/components/app-button/app-button'
import { AppBottomSheet } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet'
import { AppEmptyState } from '@/src/shared/components/app-empty-state/app-empty-state'
import { AppNavigationMenu } from '@/src/shared/components/app-navigation-menu/app-navigation-menu'
import { AppSegmentedControl } from '@/src/shared/components/app-segmented-control/app-segmented-control'

import { homeStyles } from '@/src/presentation/home/home.styles'
import type { HomeViewModel } from '@/src/presentation/home/use-home.viewModel'
import { Transaction } from '@/src/presentation/transaction/transaction'
import { HomeErrorView } from '@/src/presentation/home/components/home-error/home-error.view'
import { HomeLoadingView } from '@/src/presentation/home/components/home-loading/home-loading.view'
import { HomeSummaryView } from '@/src/presentation/home/components/home-summary/home-summary.view'
import { HomeEntryItem } from '@/src/presentation/home/components/home-entry-item/home-entry-item'
import { HomeEntryKindFilterView } from '@/src/presentation/home/components/home-entry-kind-filter/home-entry-kind-filter.view'
import { HomeCategoryItem } from '@/src/presentation/home/components/home-category-item/home-category-item'
import { HomeCategoryDrillDown } from '@/src/presentation/home/components/home-category-drill-down/home-category-drill-down'

export const HomeView: FC<HomeViewModel> = ({
  yearMonth,
  monthLabel,
  viewMode,
  viewModeOptions,
  showExpenseViewModeToggle,
  kindFilter,
  summary,
  entries,
  categoryBreakdown,
  selectedCategory,
  isLoading,
  error,
  isTransactionSheetOpen,
  sheetTitle,
  transactionSheet,
  emptyListCopy,
  onChangeViewMode,
  onPressNewTransaction,
  onPressEntry,
  onPressCategory,
  onClearSelectedCategory,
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

  const showCategoryOverview =
    viewMode === 'category' && selectedCategory == null

  const emptyState = (
    <AppEmptyState
      title={emptyListCopy.title}
      description={emptyListCopy.description}
    />
  )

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
          <View style={homeStyles.toolbar}>
            {showExpenseViewModeToggle && (
              <AppSegmentedControl
                options={viewModeOptions}
                value={viewMode}
                onChange={onChangeViewMode}
              />
            )}

            {kindFilter !== 'all' && (
              <HomeEntryKindFilterView
                kindFilter={kindFilter}
                onClearKindFilter={onClearKindFilter}
              />
            )}

            {selectedCategory != null && (
              <HomeCategoryDrillDown
                categoryName={selectedCategory.categoryName}
                totalCents={selectedCategory.totalCents}
                onPressBack={onClearSelectedCategory}
              />
            )}
          </View>

          {showCategoryOverview && (
            <FlatList
              style={homeStyles.list}
              contentContainerStyle={homeStyles.listContent}
              data={categoryBreakdown}
              keyExtractor={(item) => item.categoryId}
              ListEmptyComponent={emptyState}
              renderItem={({ item }) => (
                <HomeCategoryItem item={item} onPress={onPressCategory} />
              )}
            />
          )}

          {!showCategoryOverview && (
            <FlatList
              style={homeStyles.list}
              contentContainerStyle={homeStyles.listContent}
              data={entries}
              keyExtractor={(item) => `${item.kind}-${item.id}`}
              ListEmptyComponent={emptyState}
              renderItem={({ item }) => (
                <HomeEntryItem
                  entry={item}
                  yearMonth={yearMonth}
                  onPress={onPressEntry}
                />
              )}
            />
          )}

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
