import { FC, type ReactNode } from 'react'
import { KeyboardAvoidingView, Platform, View } from 'react-native'

import { useKeyboardHeight } from '@/src/shared/components/keyboard-overlay/use-keyboard-height'
import { keyboardOverlayStyles } from '@/src/shared/components/keyboard-overlay/keyboard-overlay.styles'

export type KeyboardOverlayProps = {
  children: ReactNode
}

/**
 * Lifts overlay content (Modal, bottom sheet) above the keyboard.
 * Wrap the full-screen overlay root — not a nested field wrapper.
 */
export const KeyboardOverlay: FC<KeyboardOverlayProps> = ({ children }) => {
  const keyboardHeight = useKeyboardHeight()
  const androidInset = Platform.OS === 'android' ? keyboardHeight : 0

  return (
    <KeyboardAvoidingView
      style={keyboardOverlayStyles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View
        style={[
          keyboardOverlayStyles.flex,
          { paddingBottom: androidInset },
        ]}
      >
        {children}
      </View>
    </KeyboardAvoidingView>
  )
}
