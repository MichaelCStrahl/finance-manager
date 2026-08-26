import {
  View,
  Keyboard,
  Platform,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
} from 'react-native'
import { FC, type ReactNode } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

import { keyboardContainerStyles } from '@/src/shared/components/keyboard-container/keyboard-container.styles'

type KeyboardContainerProps = {
  children: ReactNode
  /** When false, does not wrap with SafeAreaView (useful inside Bottom Sheet). */
  withSafeArea?: boolean
}

/**
 * Usability container for forms:
 * prevents keyboard from covering fields and allows dismiss by touching outside.
 */
export const KeyboardContainer: FC<KeyboardContainerProps> = ({
  children,
  withSafeArea = true,
}) => {
  const content = (
    <KeyboardAvoidingView
      style={withSafeArea ? keyboardContainerStyles.flex : undefined}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={withSafeArea ? keyboardContainerStyles.flex : undefined}>
          {children}
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  )

  if (!withSafeArea) {
    return content
  }

  return (
    <SafeAreaView style={keyboardContainerStyles.safeArea}>
      {content}
    </SafeAreaView>
  )
}
