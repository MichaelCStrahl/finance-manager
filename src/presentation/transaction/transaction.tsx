import { FC } from 'react'

import {
  useTransactionViewModel,
  type TransactionViewModelParams,
} from '@/src/presentation/transaction/use-transaction.viewModel'
import { TransactionView } from '@/src/presentation/transaction/transaction.view'

export type TransactionProps = TransactionViewModelParams

export const Transaction: FC<TransactionProps> = (props) => {
  const viewModel = useTransactionViewModel(props)

  return <TransactionView {...viewModel} />
}
