import {
  Keyboard,
  Platform,
  type ScrollView,
  type StyleProp,
  type ViewStyle,
} from 'react-native'
import { useEffect, useRef, useState, type RefObject } from 'react'

import {
  FIELD_PADDING_BOTTOM,
  getKeyboardFieldScrollPadding,
} from '@/src/shared/components/transaction-form-layout/helpers/keyboard-field-scroll-padding'
import { transactionFormLayoutStyles } from '@/src/shared/components/transaction-form-layout/transaction-form-layout.styles'

export type TransactionFormLayoutViewModelParams = {
  hasDeleteAction: boolean
}

export type TransactionFormLayoutViewModel = {
  scrollRef: RefObject<ScrollView | null>
  scrollToEnd: () => void
  onContentSizeChange: () => void
  fieldsContentStyle: StyleProp<ViewStyle>
}

export const useTransactionFormLayoutViewModel = ({
  hasDeleteAction,
}: TransactionFormLayoutViewModelParams): TransactionFormLayoutViewModel => {
  const scrollRef = useRef<ScrollView>(null)
  const pendingScrollToEndRef = useRef(false)
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false)

  useEffect(() => {
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow'
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide'

    const showSubscription = Keyboard.addListener(showEvent, () => {
      setIsKeyboardVisible(true)
    })
    const hideSubscription = Keyboard.addListener(hideEvent, () => {
      setIsKeyboardVisible(false)
      pendingScrollToEndRef.current = false
    })

    return () => {
      showSubscription.remove()
      hideSubscription.remove()
    }
  }, [])

  const runScrollToEnd = () => {
    scrollRef.current?.scrollToEnd({ animated: true })
  }

  const scrollToEnd = () => {
    pendingScrollToEndRef.current = true

    const delayMs = Platform.OS === 'android' ? 100 : 50

    requestAnimationFrame(() => {
      setTimeout(() => {
        runScrollToEnd()
      }, delayMs)
    })
  }

  const onContentSizeChange = () => {
    if (!pendingScrollToEndRef.current) {
      return
    }

    runScrollToEnd()
    pendingScrollToEndRef.current = false
  }

  const keyboardPadding = isKeyboardVisible
    ? getKeyboardFieldScrollPadding(hasDeleteAction)
    : 0

  const fieldsContentStyle = [
    transactionFormLayoutStyles.fields,
    { paddingBottom: FIELD_PADDING_BOTTOM + keyboardPadding },
  ]

  return {
    scrollRef,
    scrollToEnd,
    onContentSizeChange,
    fieldsContentStyle,
  }
}
