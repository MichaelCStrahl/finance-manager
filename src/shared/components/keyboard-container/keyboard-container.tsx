import { FC, type ReactNode } from 'react'

import {
  useKeyboardContainerViewModel,
  type KeyboardContainerViewModelParams,
} from '@/src/shared/components/keyboard-container/use-keyboard-container.viewModel'
import { KeyboardContainerView } from '@/src/shared/components/keyboard-container/keyboard-container.view'

export type KeyboardContainerProps = KeyboardContainerViewModelParams & {
  children: ReactNode
}

export const KeyboardContainer: FC<KeyboardContainerProps> = ({
  children,
  withSafeArea,
}) => {
  const viewModel = useKeyboardContainerViewModel({ withSafeArea })

  return (
    <KeyboardContainerView {...viewModel}>{children}</KeyboardContainerView>
  )
}
