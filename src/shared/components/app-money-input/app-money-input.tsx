import { FC } from 'react'
import type { StyleProp, ViewStyle } from 'react-native'

import { formatCents } from '@/src/shared/utils/format-cents'
import { digitsToCents } from '@/src/shared/utils/digits-to-cents'

import { AppInput } from '@/src/shared/components/app-input/app-input'

export type AppMoneyInputProps = {
  label?: string
  error?: string
  valueCents: number
  onChangeCents: (cents: number) => void
  onBlur?: () => void
  containerStyle?: StyleProp<ViewStyle>
  placeholder?: string
  editable?: boolean
}

/**
 * Money field backed by integer cents.
 * Accepts digit input and shows a BRL-formatted preview.
 */
export const AppMoneyInput: FC<AppMoneyInputProps> = ({
  label = 'Valor',
  error,
  valueCents,
  onChangeCents,
  onBlur,
  containerStyle,
  placeholder = 'R$ 0,00',
  editable = true,
}) => {
  const displayValue = valueCents > 0 ? formatCents(valueCents) : ''

  return (
    <AppInput
      label={label}
      error={error}
      containerStyle={containerStyle}
      editable={editable}
      keyboardType="number-pad"
      placeholder={placeholder}
      value={displayValue}
      onBlur={onBlur}
      onChangeText={(text) => {
        onChangeCents(digitsToCents(text))
      }}
    />
  )
}
