import { type ReactNode } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export type AppBottomSheetViewModelParams = {
  visible: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

export type AppBottomSheetViewModel = {
  visible: boolean
  onClose: () => void
  children: ReactNode
  title: string
  sheetPaddingBottom: number
}

export const useAppBottomSheetViewModel = ({
  visible,
  onClose,
  title,
  children,
}: AppBottomSheetViewModelParams): AppBottomSheetViewModel => {
  const insets = useSafeAreaInsets()

  return {
    visible,
    onClose,
    children: visible ? children : null,
    title: title ?? 'Detalhes',
    sheetPaddingBottom: Math.max(insets.bottom, 32),
  }
}
