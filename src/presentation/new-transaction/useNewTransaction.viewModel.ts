import { useEffect, useState } from 'react'

import type {
  NewTransactionViewModel,
  NewTransactionViewModelParams,
} from '@/src/presentation/new-transaction/new-transaction.types'
import type { HomeEntryKind } from '@/src/presentation/home/home.types'

import { getKindOptions } from '@/src/presentation/new-transaction/helpers/get-kind-options'
import { useNewExpenseViewModel } from '@/src/presentation/new-transaction/expense/useNewExpense.viewModel'
import { useNewIncomeViewModel } from '@/src/presentation/new-transaction/income/useNewIncome.viewModel'

export type {
  NewTransactionViewModel,
  NewTransactionViewModelParams,
} from '@/src/presentation/new-transaction/new-transaction.types'

export const useNewTransactionViewModel = ({
  isOpen,
  onCreated,
}: NewTransactionViewModelParams): NewTransactionViewModel => {
  const [kind, setKind] = useState<HomeEntryKind>('income')

  useEffect(() => {
    if (!isOpen) {
      return
    }

    setKind('income')
  }, [isOpen])

  const income = useNewIncomeViewModel({
    isActive: isOpen && kind === 'income',
    onCreated,
  })

  const expense = useNewExpenseViewModel({
    isActive: isOpen && kind === 'expense',
    onCreated,
  })

  return {
    kind,
    kindOptions: getKindOptions(),
    income,
    expense,
    onChangeKind: setKind,
  }
}
