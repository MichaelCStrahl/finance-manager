import { FC } from 'react'
import { View } from 'react-native'

import { transactionStyles } from '@/src/presentation/transaction/transaction.styles'
import type { TransactionViewModel } from '@/src/presentation/transaction/use-transaction.viewModel'

import { IncomeView } from '@/src/presentation/transaction/income/income.view'
import { ExpenseView } from '@/src/presentation/transaction/expense/expense.view'
import { TransactionKindToggleView } from '@/src/presentation/transaction/components/transaction-kind-toggle/transaction-kind-toggle.view'

export const TransactionView: FC<TransactionViewModel> = ({
  kind,
  kindOptions,
  isKindLocked,
  income,
  expense,
  onChangeKind,
}) => {
  return (
    <View style={transactionStyles.root}>
      {!isKindLocked && (
        <TransactionKindToggleView
          kind={kind}
          kindOptions={kindOptions}
          onChangeKind={onChangeKind}
        />
      )}

      {kind === 'income' && <IncomeView {...income} />}

      {kind === 'expense' && <ExpenseView {...expense} />}
    </View>
  )
}
