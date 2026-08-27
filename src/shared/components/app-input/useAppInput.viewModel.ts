import { useState } from 'react'
import type { StyleProp, TextInputProps, ViewStyle } from 'react-native'

import { remainingCharacterCount } from '@/src/shared/utils/remaining-character-count'

export type AppInputViewModelParams = TextInputProps & {
  label?: string
  error?: string
  containerStyle?: StyleProp<ViewStyle>
}

export type AppInputViewModel = AppInputViewModelParams & {
  isFocused: boolean
  remainingCount?: number
}

export const useAppInputViewModel = ({
  value,
  maxLength,
  multiline,
  onFocus,
  onBlur,
  ...rest
}: AppInputViewModelParams): AppInputViewModel => {
  const [isFocused, setIsFocused] = useState(false)
  const currentValue = typeof value === 'string' ? value : ''
  const remainingCount =
    multiline && maxLength != null && maxLength > 0
      ? remainingCharacterCount(currentValue, maxLength)
      : undefined

  const handleFocus: TextInputProps['onFocus'] = (event) => {
    setIsFocused(true)
    onFocus?.(event)
  }

  const handleBlur: TextInputProps['onBlur'] = (event) => {
    setIsFocused(false)
    onBlur?.(event)
  }

  return {
    ...rest,
    value,
    maxLength,
    multiline,
    isFocused,
    remainingCount,
    onFocus: handleFocus,
    onBlur: handleBlur,
  }
}
