import { View, TouchableWithoutFeedback } from 'react-native'
import { FC, type ReactNode } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { KeyboardAvoidingView } from 'react-native-keyboard-controller'

import { keyboardContainerStyles } from '@/src/shared/components/keyboard-container/keyboard-container.styles'
import type { KeyboardContainerViewModel } from '@/src/shared/components/keyboard-container/use-keyboard-container.viewModel'

type KeyboardContainerViewProps = KeyboardContainerViewModel & {
  children: ReactNode
}

export const KeyboardContainerView: FC<KeyboardContainerViewProps> = ({
  children,
  withSafeArea,
  keyboardBehavior,
  onDismissKeyboard,
}) => {
  const content = (
    <KeyboardAvoidingView
      style={keyboardContainerStyles.flex}
      behavior={keyboardBehavior}
    >
      <TouchableWithoutFeedback onPress={onDismissKeyboard} accessible={false}>
        <View style={keyboardContainerStyles.flex}>{children}</View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  )

  if (!withSafeArea) {
    return content
  }

  return (
    <SafeAreaView style={keyboardContainerStyles.safeArea}>{content}</SafeAreaView>
  )
}
