import { FC, type ReactNode } from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { keyboardContainerStyles } from '@/src/shared/components/keyboard-container/keyboard-container.styles'

type KeyboardContainerProps = {
  children: ReactNode
  /** When false, does not wrap with SafeAreaView. */
  withSafeArea?: boolean
}

/**
 * Full-screen form container: avoids the keyboard and dismisses it on outside tap.
 * For Modal / bottom sheet, wrap the overlay root with KeyboardOverlay instead.
 */
export const KeyboardContainer: FC<KeyboardContainerProps> = ({
  children,
  withSafeArea = true,
}) => {
  const content = (
    <KeyboardAvoidingView
      style={keyboardContainerStyles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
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
