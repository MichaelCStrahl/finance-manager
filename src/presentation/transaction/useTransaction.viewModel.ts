import { useEffect, useState } from 'react'

import type {
  TransactionKind,
  TransactionViewModel,
  TransactionViewModelParams,
} from '@/src/presentation/transaction/transaction.types'

import { getKindOptions } from '@/src/presentation/transaction/helpers/get-kind-options'
import { useIncomeViewModel } from '@/src/presentation/transaction/income/useIncome.viewModel'
import { useExpenseViewModel } from '@/src/presentation/transaction/expense/useExpense.viewModel'

export type {
  TransactionViewModel,
  TransactionViewModelParams,
} from '@/src/presentation/transaction/transaction.types'

export const useTransactionViewModel = ({
  isOpen,
  yearMonth,
  incomeEntry,
  expenseEntry,
  onSaved,
  onDeleted,
}: TransactionViewModelParams): TransactionViewModel => {
  const [createKind, setCreateKind] = useState<TransactionKind>('income')

  useEffect(() => {
    if (isOpen) {
      return
    }

    setCreateKind('income')
  }, [isOpen])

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
    isActive: isOpen && kind === 'income',
    yearMonth,
    entry: incomeEntry,
    onSaved,
    onDeleted,
  })

  const expense = useExpenseViewModel({
    isActive: isOpen && kind === 'expense',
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
