import type {
  ExpenseFormEntry,
  ExpenseViewModel,
} from '@/src/presentation/transaction/expense/expense.types'
import type {
  IncomeFormEntry,
  IncomeViewModel,
} from '@/src/presentation/transaction/income/income.types'
import type { AppSegmentedOption } from '@/src/shared/components/app-segmented-control/app-segmented-control'

export type TransactionKind = 'income' | 'expense'

export type TransactionViewModelParams = {
  isOpen: boolean
  yearMonth: string
  incomeEntry: IncomeFormEntry | null
  expenseEntry: ExpenseFormEntry | null
  onSaved: () => void
  onDeleted: () => void
}

export type TransactionViewModel = {
  kind: TransactionKind
  kindOptions: AppSegmentedOption<TransactionKind>[]
  isKindLocked: boolean
  income: IncomeViewModel
  expense: ExpenseViewModel
  onChangeKind: (kind: TransactionKind) => void
}
