import { FC } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { GestureDetector } from 'react-native-gesture-handler'
import { FlatList, View } from 'react-native'

import { AppBottomSheet } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet'
import { AppEmptyState } from '@/src/shared/components/app-empty-state/app-empty-state'
import { AppNavigationMenu } from '@/src/shared/components/app-navigation-menu/app-navigation-menu'

import { historyStyles } from '@/src/presentation/history/history.styles'
import type { HistoryViewModel } from '@/src/presentation/history/use-history.viewModel'
import { HistoryFiltersView } from '@/src/presentation/history/components/history-filters/history-filters.view'
import { HistoryAdvancedFiltersView } from '@/src/presentation/history/components/history-advanced-filters/history-advanced-filters.view'
import { Transaction } from '@/src/presentation/transaction/transaction'
import { AppScreenError } from '@/src/shared/components/app-screen-error/app-screen-error'
import { AppScreenLoading } from '@/src/shared/components/app-screen-loading/app-screen-loading'
import { HomeSummaryView } from '@/src/presentation/home/components/home-summary/home-summary.view'
import { HomeEntryItem } from '@/src/presentation/home/components/home-entry-item/home-entry-item'
import { HomeMonthFade } from '@/src/presentation/home/components/home-month-fade/home-month-fade'

export const HistoryView: FC<HistoryViewModel> = ({
  yearMonth,
  monthLabel,
  isCurrentMonth,
  kindFilter,
  searchQuery,
  draftCategoryId,
  draftTagId,
  draftPaymentMethodId,
  categoryOptions,
  tagOptions,
  paymentMethodOptions,
  advancedFilterCount,
  showClearButton,
  isAdvancedFiltersOpen,
  summary,
  entries,
  isLoading,
  error,
  isTransactionSheetOpen,
  sheetTitle,
  transactionSheet,
  emptyListMessage,
  onPressEntry,
  onCloseTransactionSheet,
  onPreviousMonth,
  onNextMonth,
  onGoToCurrentMonth,
  onFilterIncome,
  onFilterExpense,
  onChangeSearchQuery,
  onChangeDraftCategoryId,
  onChangeDraftTagId,
  onChangeDraftPaymentMethodId,
  onOpenAdvancedFilters,
  onCloseAdvancedFilters,
  onClearAdvancedFiltersDraft,
  onApplyAdvancedFilters,
  onClearFilters,
  monthSwipeGesture,
}) => {
  if (isLoading && summary == null) {
    return <AppScreenLoading />
  }

  if (error) {
    return (
      <AppScreenError
        title="Não foi possível carregar o mês."
        message={error.message}
      />
    )
  }

  return (
    <SafeAreaView style={historyStyles.screen} edges={['top', 'left', 'right']}>
      <GestureDetector gesture={monthSwipeGesture}>
        <View style={historyStyles.content}>
          <HomeMonthFade yearMonth={yearMonth}>
            <HomeSummaryView
              monthLabel={monthLabel}
              isCurrentMonth={isCurrentMonth}
              kindFilter={kindFilter}
              totalIncomeCents={summary?.totalIncomeCents ?? 0}
              totalExpenseCents={summary?.totalExpenseCents ?? 0}
              balanceCents={summary?.balanceCents ?? 0}
              compact
              leadingAccessory={<AppNavigationMenu />}
              showMonthNavigator
              onPreviousMonth={onPreviousMonth}
              onNextMonth={onNextMonth}
              onGoToCurrentMonth={onGoToCurrentMonth}
              onFilterIncome={onFilterIncome}
              onFilterExpense={onFilterExpense}
            />

            <View style={historyStyles.body}>
              <View style={historyStyles.filtersBlock}>
                <HistoryFiltersView
                  searchQuery={searchQuery}
                  advancedFilterCount={advancedFilterCount}
                  showClearButton={showClearButton}
                  onChangeSearchQuery={onChangeSearchQuery}
                  onOpenAdvancedFilters={onOpenAdvancedFilters}
                  onClearFilters={onClearFilters}
                />
              </View>

              <FlatList
                style={historyStyles.list}
                contentContainerStyle={historyStyles.listContent}
                data={entries}
                keyExtractor={(item) => `${item.kind}-${item.id}`}
                keyboardShouldPersistTaps="handled"
                ListEmptyComponent={
                  <AppEmptyState
                    title="Nenhum lançamento"
                    description={emptyListMessage}
                  />
                }
                renderItem={({ item }) => (
                  <HomeEntryItem
                    entry={item}
                    yearMonth={yearMonth}
                    onPress={onPressEntry}
                  />
                )}
              />
            </View>
          </HomeMonthFade>
        </View>
      </GestureDetector>

      <AppBottomSheet
        visible={isAdvancedFiltersOpen}
        onClose={onCloseAdvancedFilters}
        title="Filtros"
      >
        <HistoryAdvancedFiltersView
          categoryId={draftCategoryId}
          tagId={draftTagId}
          paymentMethodId={draftPaymentMethodId}
          categoryOptions={categoryOptions}
          tagOptions={tagOptions}
          paymentMethodOptions={paymentMethodOptions}
          onChangeCategoryId={onChangeDraftCategoryId}
          onChangeTagId={onChangeDraftTagId}
          onChangePaymentMethodId={onChangeDraftPaymentMethodId}
          onClearAdvancedFilters={onClearAdvancedFiltersDraft}
          onApplyAdvancedFilters={onApplyAdvancedFilters}
        />
      </AppBottomSheet>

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
