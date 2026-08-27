import type { StyleProp, ViewStyle } from 'react-native'

import { digitsToCents } from '@/src/shared/utils/digits-to-cents'
import { formatCents } from '@/src/shared/utils/format-cents'

export type AppMoneyInputViewModelParams = {
  label?: string
  error?: string
  valueCents: number
  onChangeCents: (cents: number) => void
  onBlur?: () => void
  containerStyle?: StyleProp<ViewStyle>
  placeholder?: string
  editable?: boolean
}

export type AppMoneyInputViewModel = {
  label: string
  error?: string
  displayValue: string
  onChangeText: (text: string) => void
  onBlur?: () => void
  containerStyle?: StyleProp<ViewStyle>
  placeholder: string
  editable: boolean
}

export const useAppMoneyInputViewModel = ({
  label = 'Valor',
  error,
  valueCents,
  onChangeCents,
  onBlur,
  containerStyle,
  placeholder = 'R$ 0,00',
  editable = true,
}: AppMoneyInputViewModelParams): AppMoneyInputViewModel => {
  const displayValue = valueCents > 0 ? formatCents(valueCents) : ''

  const onChangeText = (text: string) => {
    onChangeCents(digitsToCents(text))
  }

  return {
    label,
    error,
    displayValue,
    onChangeText,
    onBlur,
    containerStyle,
    placeholder,
    editable,
  }
}
