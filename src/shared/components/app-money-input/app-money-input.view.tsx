import { FC } from 'react'

import { AppInput } from '@/src/shared/components/app-input/app-input'

import type { AppMoneyInputViewModel } from '@/src/shared/components/app-money-input/use-app-money-input.viewModel'

export const AppMoneyInputView: FC<AppMoneyInputViewModel> = ({
  label,
  error,
  displayValue,
  onChangeText,
  onBlur,
  containerStyle,
  placeholder,
  editable,
}) => {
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
      onChangeText={onChangeText}
    />
  )
}
