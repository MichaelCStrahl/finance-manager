import { FC, type ReactNode } from 'react'

import { KeyboardOverlayView } from '@/src/shared/components/keyboard-overlay/keyboard-overlay.view'
import { useKeyboardOverlayViewModel } from '@/src/shared/components/keyboard-overlay/useKeyboardOverlay.viewModel'

export type KeyboardOverlayProps = {
  children: ReactNode
}

export const KeyboardOverlay: FC<KeyboardOverlayProps> = ({ children }) => {
  const viewModel = useKeyboardOverlayViewModel()

  return (
    <KeyboardOverlayView {...viewModel}>{children}</KeyboardOverlayView>
  )
}
