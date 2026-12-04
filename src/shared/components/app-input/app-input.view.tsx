import { FC } from 'react'
import { Text, TextInput, View } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

import { appInputStyles } from '@/src/shared/components/app-input/app-input.styles'
import type { AppInputViewModel } from '@/src/shared/components/app-input/use-app-input.viewModel'

export const AppInputView: FC<AppInputViewModel> = ({
  label,
  error,
  isFocused,
  remainingCount,
  containerStyle,
  editable = true,
  multiline,
  style,
  rightAccessory,
  placeholderTextColor = colors.text.muted,
  ...rest
}) => {
  const isDisabled = editable === false
  const showCounter = remainingCount != null
  const hasRightAccessory = rightAccessory != null

  const fieldStateStyle = [
    isFocused && appInputStyles.fieldFocused,
    !!error && appInputStyles.fieldError,
    isDisabled && appInputStyles.fieldDisabled,
  ]

  const textInput = (
    <TextInput
      {...rest}
      multiline={multiline}
      editable={editable}
      placeholderTextColor={placeholderTextColor}
      textAlignVertical={multiline ? 'top' : undefined}
      style={[
        appInputStyles.field,
        hasRightAccessory && appInputStyles.fieldWithAccessory,
        multiline && appInputStyles.fieldMultiline,
        !hasRightAccessory && fieldStateStyle,
        style,
      ]}
    />
  )

  return (
    <View style={[appInputStyles.wrapper, containerStyle]}>
      {!!label && <Text style={appInputStyles.label}>{label}</Text>}

      {!hasRightAccessory && textInput}

      {hasRightAccessory && (
        <View style={[appInputStyles.fieldShell, fieldStateStyle]}>
          {textInput}
          <View style={appInputStyles.rightAccessory}>{rightAccessory}</View>
        </View>
      )}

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
