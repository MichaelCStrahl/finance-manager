import { useAnimatedStyle, type AnimatedStyle } from 'react-native-reanimated'
import { useReanimatedKeyboardAnimation } from 'react-native-keyboard-controller'
import type { StyleProp, ViewProps, ViewStyle } from 'react-native'

export type KeyboardOverlayViewModelParams = {
  pointerEvents?: ViewProps['pointerEvents']
  style?: StyleProp<ViewStyle>
}

export type KeyboardOverlayViewModel = {
  animatedStyle: AnimatedStyle<ViewStyle>
  pointerEvents?: ViewProps['pointerEvents']
  style?: StyleProp<ViewStyle>
}

export const useKeyboardOverlayViewModel = ({
  pointerEvents,
  style,
}: KeyboardOverlayViewModelParams = {}): KeyboardOverlayViewModel => {
  const { height } = useReanimatedKeyboardAnimation()

  const animatedStyle = useAnimatedStyle(() => {
    const keyboardInset = -height.value

    if (keyboardInset <= 0) {
      return { paddingBottom: 0 }
    }

    return { paddingBottom: keyboardInset }
  })

  return {
    animatedStyle,
    pointerEvents,
    style,
  }
}
