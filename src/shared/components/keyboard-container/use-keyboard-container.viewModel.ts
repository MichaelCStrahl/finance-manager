import { Keyboard } from 'react-native'

export type KeyboardContainerViewModelParams = {
  withSafeArea?: boolean
}

export type KeyboardContainerViewModel = {
  withSafeArea: boolean
  keyboardBehavior: 'padding'
  onDismissKeyboard: () => void
}

export const useKeyboardContainerViewModel = ({
  withSafeArea = true,
}: KeyboardContainerViewModelParams = {}): KeyboardContainerViewModel => {
  return {
    withSafeArea,
    keyboardBehavior: 'padding',
    onDismissKeyboard: () => {
      Keyboard.dismiss()
    },
  }
}
