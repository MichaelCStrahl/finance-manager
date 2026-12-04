import { FC, type ReactNode } from 'react'

import {
  useKeyboardOverlayViewModel,
  type KeyboardOverlayViewModelParams,
} from '@/src/shared/components/keyboard-overlay/use-keyboard-overlay.viewModel'
import { KeyboardOverlayView } from '@/src/shared/components/keyboard-overlay/keyboard-overlay.view'

export type KeyboardOverlayProps = KeyboardOverlayViewModelParams & {
  children: ReactNode
}

export const KeyboardOverlay: FC<KeyboardOverlayProps> = ({
  children,
  pointerEvents,
  style,
}) => {
  const viewModel = useKeyboardOverlayViewModel({ pointerEvents, style })

  return <KeyboardOverlayView {...viewModel}>{children}</KeyboardOverlayView>
}
