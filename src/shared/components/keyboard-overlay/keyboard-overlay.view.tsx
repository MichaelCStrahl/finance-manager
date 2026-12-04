import { FC, type ReactNode } from 'react'
import Reanimated from 'react-native-reanimated'

import { keyboardOverlayStyles } from '@/src/shared/components/keyboard-overlay/keyboard-overlay.styles'
import type { KeyboardOverlayViewModel } from '@/src/shared/components/keyboard-overlay/use-keyboard-overlay.viewModel'

type KeyboardOverlayViewProps = KeyboardOverlayViewModel & {
  children: ReactNode
}

export const KeyboardOverlayView: FC<KeyboardOverlayViewProps> = ({
  children,
  animatedStyle,
  pointerEvents,
  style,
}) => {
  return (
    <Reanimated.View
      pointerEvents={pointerEvents}
      style={[keyboardOverlayStyles.flex, style, animatedStyle]}
    >
      {children}
    </Reanimated.View>
  )
}
