import { FC } from 'react'

import {
  AppSegmentedControl,
  type AppSegmentedOption,
} from '@/src/shared/components/app-segmented-control/app-segmented-control'

import type { TransactionKind } from '@/src/presentation/transaction/transaction.types'

type TransactionKindToggleViewProps = {
  kind: TransactionKind
  kindOptions: AppSegmentedOption<TransactionKind>[]
  onChangeKind: (kind: TransactionKind) => void
}

export const TransactionKindToggleView: FC<
  TransactionKindToggleViewProps
> = ({ kind, kindOptions, onChangeKind }) => {
  return (
    <AppSegmentedControl
      options={kindOptions}
      value={kind}
      onChange={onChangeKind}
      selectedTone={kind}
    />
  )
}
