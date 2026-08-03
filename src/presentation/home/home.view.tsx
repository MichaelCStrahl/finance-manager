import { FC } from 'react'
import { FlatList, StatusBar, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { colors } from '@/src/shared/theme/colors'

import { AppButton } from '@/src/shared/components/app-button/app-button'

import { homeStyles } from '@/src/presentation/home/home.styles'
import { useHomeViewModel } from '@/src/presentation/home/useHome.viewModel'

import { HomeErrorView } from '@/src/presentation/home/components/home-error.view'
import { HomeLoadingView } from '@/src/presentation/home/components/home-loading.view'
import { HomeSummaryView } from '@/src/presentation/home/components/home-summary.view'
import { HomeEntryItemView } from '@/src/presentation/home/components/home-entry-item.view'


/**
 * View da Home (§6.1) — só UI; estado e ações vêm do ViewModel via props.
 */
export const HomeView: FC<ReturnType<typeof useHomeViewModel>> = ({
  monthLabel,
  summary,
  entries,
  isLoading,
  error,
  onPressNewTransaction,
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
    </SafeAreaView>
  )
}
