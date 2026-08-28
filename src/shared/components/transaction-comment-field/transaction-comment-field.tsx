import { FC } from 'react'

import {
  useTransactionCommentFieldViewModel,
  type TransactionCommentFieldViewModelParams,
} from '@/src/shared/components/transaction-comment-field/useTransactionCommentField.viewModel'
import { TransactionCommentFieldView } from '@/src/shared/components/transaction-comment-field/transaction-comment-field.view'

export type TransactionCommentFieldProps = TransactionCommentFieldViewModelParams

export const TransactionCommentField: FC<TransactionCommentFieldProps> = (
  props,
) => {
  const viewModel = useTransactionCommentFieldViewModel(props)

  return <TransactionCommentFieldView {...viewModel} />
}
