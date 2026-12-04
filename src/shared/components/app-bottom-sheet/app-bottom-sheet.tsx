import { FC } from 'react'

import {
  useAppBottomSheetViewModel,
  type AppBottomSheetViewModelParams,
} from '@/src/shared/components/app-bottom-sheet/use-app-bottom-sheet.viewModel'
import { AppBottomSheetView } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet.view'

export type AppBottomSheetProps = AppBottomSheetViewModelParams

export const AppBottomSheet: FC<AppBottomSheetProps> = (props) => {
  const viewModel = useAppBottomSheetViewModel(props)

  return <AppBottomSheetView {...viewModel} />
}
