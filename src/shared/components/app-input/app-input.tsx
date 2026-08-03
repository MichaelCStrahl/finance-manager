import {
  Text,
  View,
  TextInput,
  type StyleProp,
  type ViewStyle,
  type TextInputProps,
} from 'react-native'
import { FC, useState } from 'react'

import { colors } from '@/src/shared/theme/colors'
import { appInputStyles } from '@/src/shared/components/app-input/app-input.styles'

export type AppInputProps = TextInputProps & {
  label?: string
  error?: string
  containerStyle?: StyleProp<ViewStyle>
}

export const AppInput: FC<AppInputProps> = ({
  label,
  error,
  containerStyle,
  editable = true,
  onFocus,
  onBlur,
  style,
  placeholderTextColor = colors.text.muted,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const isDisabled = editable === false

  return (
    <View style={[appInputStyles.wrapper, containerStyle]}>
      {!!label && <Text style={appInputStyles.label}>{label}</Text>}

      <TextInput
        {...rest}
        editable={editable}
        placeholderTextColor={placeholderTextColor}
        onFocus={(event) => {
          setIsFocused(true)
          onFocus?.(event)
        }}
        onBlur={(event) => {
          setIsFocused(false)
          onBlur?.(event)
        }}
        style={[
          appInputStyles.field,
          isFocused && appInputStyles.fieldFocused,
          !!error && appInputStyles.fieldError,
          isDisabled && appInputStyles.fieldDisabled,
          style,
        ]}
      />

      {!!error && <Text style={appInputStyles.error}>{error}</Text>}
    </View>
  )
}
