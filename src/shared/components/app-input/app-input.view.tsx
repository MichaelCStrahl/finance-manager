import { FC } from 'react'
import { Text, TextInput, View } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

import { appInputStyles } from '@/src/shared/components/app-input/app-input.styles'
import type { AppInputViewModel } from '@/src/shared/components/app-input/useAppInput.viewModel'

export const AppInputView: FC<AppInputViewModel> = ({
  label,
  error,
  isFocused,
  remainingCount,
  containerStyle,
  editable = true,
  multiline,
  style,
  placeholderTextColor = colors.text.muted,
  ...rest
}) => {
  const isDisabled = editable === false
  const showCounter = remainingCount != null

  return (
    <View style={[appInputStyles.wrapper, containerStyle]}>
      {!!label && <Text style={appInputStyles.label}>{label}</Text>}

      <TextInput
        {...rest}
        multiline={multiline}
        editable={editable}
        placeholderTextColor={placeholderTextColor}
        textAlignVertical={multiline ? 'top' : undefined}
        style={[
          appInputStyles.field,
          multiline && appInputStyles.fieldMultiline,
          isFocused && appInputStyles.fieldFocused,
          !!error && appInputStyles.fieldError,
          isDisabled && appInputStyles.fieldDisabled,
          style,
        ]}
      />

      {(!!error || showCounter) && (
        <View style={appInputStyles.footer}>
          {!!error && <Text style={appInputStyles.error}>{error}</Text>}
          {showCounter && (
            <Text
              style={[
                appInputStyles.counter,
                remainingCount === 0 && appInputStyles.counterLimit,
              ]}
              accessibilityLiveRegion="polite"
              accessibilityLabel={`${remainingCount} caracteres restantes`}
            >
              {remainingCount}
            </Text>
          )}
        </View>
      )}
    </View>
  )
}
