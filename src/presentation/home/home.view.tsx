import { FC, type ReactNode } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FlatList, StatusBar, Text, View } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

import { AppButton } from '@/src/shared/components/app-button/app-button'
import { AppBottomSheet } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet'
import { KeyboardContainer } from '@/src/shared/components/keyboard-container/keyboard-container'

import { homeStyles } from '@/src/presentation/home/home.styles'
import { useHomeViewModel } from '@/src/presentation/home/useHome.viewModel'
import { HomeErrorView } from '@/src/presentation/home/components/home-error.view'
import { HomeLoadingView } from '@/src/presentation/home/components/home-loading.view'
import { HomeSummaryView } from '@/src/presentation/home/components/home-summary.view'
import { HomeEntryItemView } from '@/src/presentation/home/components/home-entry-item.view'

type HomeViewProps = ReturnType<typeof useHomeViewModel> & {
  children?: ReactNode
}

/**
 * Home View (§6.1) — UI only; state and actions come from the ViewModel via props.
 * Sheet content is injected by the route (new-transaction form).
 */
export const HomeView: FC<HomeViewProps> = ({
  monthLabel,
  summary,
  entries,
  isLoading,
  error,
  isNewTransactionSheetOpen,
  onPressNewTransaction,
  onCloseNewTransactionSheet,
  children,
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
        <KeyboardContainer withSafeArea={false}>{children}</KeyboardContainer>
      </AppBottomSheet>
    </SafeAreaView>
  )
}
