import { useEffect, useRef } from 'react'
import { Keyboard, Platform, type TextInputProps } from 'react-native'

import { useTransactionFormScroll } from '@/src/shared/components/transaction-form-layout/transaction-form-scroll-context'

export type TransactionCommentFieldViewModelParams = {
  comment: string
  commentError?: string
  onChangeComment: (value: string) => void
  onBlurComment: () => void
}

export type TransactionCommentFieldViewModel = {
  comment: string
  commentError?: string
  onChangeComment: (value: string) => void
  onFocus: TextInputProps['onFocus']
  onBlur: TextInputProps['onBlur']
}

export const useTransactionCommentFieldViewModel = ({
  comment,
  commentError,
  onChangeComment,
  onBlurComment,
}: TransactionCommentFieldViewModelParams): TransactionCommentFieldViewModel => {
  const formScroll = useTransactionFormScroll()
  const keyboardSubscriptionRef = useRef<{ remove: () => void } | null>(null)

  const clearKeyboardSubscription = () => {
    keyboardSubscriptionRef.current?.remove()
    keyboardSubscriptionRef.current = null
  }

  useEffect(() => {
    return () => {
      clearKeyboardSubscription()
    }
  }, [])

  const scrollToEnd = () => {
    formScroll?.scrollToEnd()
  }

  const onFocus: TextInputProps['onFocus'] = () => {
    scrollToEnd()
    clearKeyboardSubscription()

    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow'

    keyboardSubscriptionRef.current = Keyboard.addListener(showEvent, () => {
      scrollToEnd()
      clearKeyboardSubscription()
    })
  }

  const onBlur: TextInputProps['onBlur'] = () => {
    clearKeyboardSubscription()
    onBlurComment()
  }

  return {
    comment,
    commentError,
    onChangeComment,
    onFocus,
    onBlur,
  }
}
