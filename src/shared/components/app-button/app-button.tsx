import { FC } from 'react'
import {
  Text,
  TouchableOpacity,
  ActivityIndicator,
  type TouchableOpacityProps,
} from 'react-native'

import { colors } from '@/src/shared/theme/colors'

import { appButtonStyles } from '@/src/shared/components/app-button/app-button.styles'

export type AppButtonVariant = 'primary' | 'secondary' | 'danger'

export type AppButtonProps = TouchableOpacityProps & {
  title: string
  variant?: AppButtonVariant
  isLoading?: boolean
  fullWidth?: boolean
}

export const AppButton: FC<AppButtonProps> = ({
  title,
  variant = 'primary',
  isLoading = false,
  fullWidth = false,
  disabled,
  style,
  ...rest
}) => {
  const isDisabled = !!disabled || isLoading

  return (
    <TouchableOpacity
      accessibilityRole="button"
      disabled={isDisabled}
      activeOpacity={0.8}
      style={[
        appButtonStyles.base,
        appButtonStyles[variant],
        fullWidth && appButtonStyles.fullWidth,
        isDisabled && appButtonStyles.disabled,
        style,
      ]}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator color={colors.text.inverse} />
      ) : (
        <Text style={appButtonStyles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  )
}
