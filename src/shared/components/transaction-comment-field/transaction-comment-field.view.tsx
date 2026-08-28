import { FC } from 'react'

import { COMMENT_MAX_LENGTH } from '@/src/shared/validation/comment-schema'

import { AppInput } from '@/src/shared/components/app-input/app-input'
import type { TransactionCommentFieldViewModel } from '@/src/shared/components/transaction-comment-field/useTransactionCommentField.viewModel'

export const TransactionCommentFieldView: FC<
  TransactionCommentFieldViewModel
> = ({ comment, commentError, onChangeComment, onFocus, onBlur }) => {
  return (
    <AppInput
      label="Comentário"
      placeholder="Opcional"
      value={comment}
      error={commentError}
      onChangeText={onChangeComment}
      onFocus={onFocus}
      onBlur={onBlur}
      multiline
      maxLength={COMMENT_MAX_LENGTH}
      autoCapitalize="sentences"
    />
  )
}
