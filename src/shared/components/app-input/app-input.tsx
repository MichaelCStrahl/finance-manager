import { FC } from 'react'

import {
  useAppInputViewModel,
  type AppInputViewModelParams,
} from '@/src/shared/components/app-input/use-app-input.viewModel'
import { AppInputView } from '@/src/shared/components/app-input/app-input.view'

export type AppInputProps = AppInputViewModelParams

/**
 * Public AppInput API — widget composition root (ViewModel → View).
 */
export const AppInput: FC<AppInputProps> = (props) => {
  const viewModel = useAppInputViewModel(props)

  return <AppInputView {...viewModel} />
}
