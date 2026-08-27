import { FC, type ReactNode } from 'react'
import { KeyboardAvoidingView, View } from 'react-native'

import { keyboardOverlayStyles } from '@/src/shared/components/keyboard-overlay/keyboard-overlay.styles'
import type { KeyboardOverlayViewModel } from '@/src/shared/components/keyboard-overlay/useKeyboardOverlay.viewModel'

type KeyboardOverlayViewProps = KeyboardOverlayViewModel & {
  children: ReactNode
}

export const KeyboardOverlayView: FC<KeyboardOverlayViewProps> = ({
  children,
  keyboardBehavior,
  androidInset,
}) => {
  return (
    <KeyboardAvoidingView
      style={keyboardOverlayStyles.flex}
      behavior={keyboardBehavior}
    >
      <View
        style={[keyboardOverlayStyles.flex, { paddingBottom: androidInset }]}
      >
        {children}
      </View>
    </KeyboardAvoidingView>
  )
}
