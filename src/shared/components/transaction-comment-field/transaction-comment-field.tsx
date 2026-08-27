import { FC } from 'react'

import { AppInput } from '@/src/shared/components/app-input/app-input'
import { COMMENT_MAX_LENGTH } from '@/src/shared/validation/comment-schema'

export type TransactionCommentFieldProps = {
  comment: string
  commentError?: string
  onChangeComment: (value: string) => void
  onBlurComment: () => void
}

export const TransactionCommentField: FC<TransactionCommentFieldProps> = ({
  comment,
  commentError,
  onChangeComment,
  onBlurComment,
}) => {
  return (
    <AppInput
      label="Comentário"
      placeholder="Opcional"
      value={comment}
      error={commentError}
      onChangeText={onChangeComment}
      onBlur={onBlurComment}
      multiline
      maxLength={COMMENT_MAX_LENGTH}
      autoCapitalize="sentences"
    />
  )
}
