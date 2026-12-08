import { FC } from 'react'

import { AppConfirmDialogView } from '@/src/shared/components/app-confirm-dialog/app-confirm-dialog.view'
import type { AppConfirmDialogProps } from '@/src/shared/components/app-confirm-dialog/app-confirm-dialog.types'

export type { AppConfirmDialogProps } from '@/src/shared/components/app-confirm-dialog/app-confirm-dialog.types'

export const AppConfirmDialog: FC<AppConfirmDialogProps> = (props) => {
  return <AppConfirmDialogView {...props} />
}
