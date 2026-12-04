import { FC } from 'react'

import {
  useAppMoneyInputViewModel,
  type AppMoneyInputViewModelParams,
} from '@/src/shared/components/app-money-input/use-app-money-input.viewModel'
import { AppMoneyInputView } from '@/src/shared/components/app-money-input/app-money-input.view'

export type AppMoneyInputProps = AppMoneyInputViewModelParams

export const AppMoneyInput: FC<AppMoneyInputProps> = (props) => {
  const viewModel = useAppMoneyInputViewModel(props)

  return <AppMoneyInputView {...viewModel} />
}
