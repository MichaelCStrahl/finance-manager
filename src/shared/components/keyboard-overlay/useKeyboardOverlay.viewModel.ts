import { useEffect, useState } from 'react'
import { Keyboard, Platform } from 'react-native'

export type KeyboardOverlayViewModel = {
  keyboardBehavior: 'padding' | undefined
  androidInset: number
}

export const useKeyboardOverlayViewModel = (): KeyboardOverlayViewModel => {
  const [keyboardHeight, setKeyboardHeight] = useState(0)

  useEffect(() => {
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow'
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide'

    const showSubscription = Keyboard.addListener(showEvent, (event) => {
      setKeyboardHeight(event.endCoordinates.height)
    })
    const hideSubscription = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0)
    })

    return () => {
      showSubscription.remove()
      hideSubscription.remove()
    }
  }, [])

  return {
    keyboardBehavior:
      Platform.OS === 'ios' ? ('padding' as const) : undefined,
    androidInset: Platform.OS === 'android' ? keyboardHeight : 0,
  }
}
