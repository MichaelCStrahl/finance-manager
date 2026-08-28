import type { TransactionKind } from '@/src/presentation/transaction/transaction.types'

import type { AppSegmentedOption } from '@/src/shared/components/app-segmented-control/app-segmented-control'

export function getKindOptions(): AppSegmentedOption<TransactionKind>[] {
  return [
    { value: 'income', label: 'Receita' },
    { value: 'expense', label: 'Despesa' },
  ]
}
