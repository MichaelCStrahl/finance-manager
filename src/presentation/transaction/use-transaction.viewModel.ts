import { useState } from 'react'

import type {
  TransactionKind,
  TransactionViewModel,
  TransactionViewModelParams,
} from '@/src/presentation/transaction/transaction.types'

import { getKindOptions } from '@/src/presentation/transaction/helpers/get-kind-options'
import { useIncomeViewModel } from '@/src/presentation/transaction/income/use-income.viewModel'
import { useExpenseViewModel } from '@/src/presentation/transaction/expense/use-expense.viewModel'

export type {
  TransactionViewModel,
  TransactionViewModelParams,
} from '@/src/presentation/transaction/transaction.types'

export const useTransactionViewModel = ({
  yearMonth,
  incomeEntry,
  expenseEntry,
  onSaved,
  onDeleted,
}: TransactionViewModelParams): TransactionViewModel => {
  const [createKind, setCreateKind] = useState<TransactionKind>('income')

  const isEditingIncome = incomeEntry != null
  const isEditingExpense = expenseEntry != null
  const isKindLocked = isEditingIncome || isEditingExpense

  let kind: TransactionKind = createKind

  if (isEditingIncome) {
    kind = 'income'
  }

  if (isEditingExpense) {
    kind = 'expense'
  }

  const onChangeKind = (nextKind: TransactionKind) => {
    if (isKindLocked) {
      return
    }

    setCreateKind(nextKind)
  }

  const income = useIncomeViewModel({
    isActive: kind === 'income',
    yearMonth,
    entry: incomeEntry,
    onSaved,
    onDeleted,
  })

  const expense = useExpenseViewModel({
    isActive: kind === 'expense',
    yearMonth,
    entry: expenseEntry,
    onSaved,
    onDeleted,
  })

  return {
    kind,
    kindOptions: getKindOptions(),
    isKindLocked,
    income,
    expense,
    onChangeKind,
  }
}
