import { FC } from 'react'
import { View } from 'react-native'

import { newTransactionStyles } from '@/src/presentation/new-transaction/new-transaction.styles'
import type { NewTransactionViewModel } from '@/src/presentation/new-transaction/useNewTransaction.viewModel'

import { NewIncomeView } from '@/src/presentation/new-transaction/income/new-income.view'
import { NewExpenseView } from '@/src/presentation/new-transaction/expense/new-expense.view'
import { NewTransactionKindToggleView } from '@/src/presentation/new-transaction/components/new-transaction-kind-toggle.view'

export const NewTransactionView: FC<NewTransactionViewModel> = ({
  kind,
  kindOptions,
  income,
  expense,
  onChangeKind,
}) => {
  return (
    <View style={newTransactionStyles.root}>
      <NewTransactionKindToggleView
        kind={kind}
        kindOptions={kindOptions}
        onChangeKind={onChangeKind}
      />

      {kind === 'income' && <NewIncomeView {...income} />}

      {kind === 'expense' && <NewExpenseView {...expense} />}
    </View>
  )
}
