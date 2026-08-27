import { Keyboard, Platform } from 'react-native'

export type KeyboardContainerViewModelParams = {
  withSafeArea?: boolean
}

export type KeyboardContainerViewModel = {
  withSafeArea: boolean
  keyboardBehavior: 'padding' | 'height'
  onDismissKeyboard: () => void
}

export const useKeyboardContainerViewModel = ({
  withSafeArea = true,
}: KeyboardContainerViewModelParams = {}): KeyboardContainerViewModel => {
  return {
    withSafeArea,
    keyboardBehavior:
      Platform.OS === 'ios' ? ('padding' as const) : ('height' as const),
    onDismissKeyboard: () => {
      Keyboard.dismiss()
    },
  }
}
