import type { HomeEntryKind } from '@/src/presentation/home/home.types'
import type { NewIncomeViewModel } from '@/src/presentation/new-transaction/income/new-income.types'
import type { NewExpenseViewModel } from '@/src/presentation/new-transaction/expense/new-expense.types'
import type { AppSegmentedOption } from '@/src/shared/components/app-segmented-control/app-segmented-control'

export type NewTransactionViewModelParams = {
  isOpen: boolean
  onCreated: () => void
}

export type NewTransactionViewModel = {
  kind: HomeEntryKind
  kindOptions: AppSegmentedOption<HomeEntryKind>[]
  income: NewIncomeViewModel
  expense: NewExpenseViewModel
  onChangeKind: (kind: HomeEntryKind) => void
}
