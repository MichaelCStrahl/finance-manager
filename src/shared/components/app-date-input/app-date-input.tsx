import { FC } from 'react'

import {
  useAppDateInputViewModel,
  type AppDateInputViewModelParams,
} from '@/src/shared/components/app-date-input/use-app-date-input.viewModel'
import { AppDateInputView } from '@/src/shared/components/app-date-input/app-date-input.view'

export type AppDateInputProps = AppDateInputViewModelParams

export const AppDateInput: FC<AppDateInputProps> = (props) => {
  const viewModel = useAppDateInputViewModel(props)

  return <AppDateInputView {...viewModel} />
}
