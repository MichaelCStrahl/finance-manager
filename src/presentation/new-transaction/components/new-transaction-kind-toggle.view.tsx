import { FC } from 'react'

import {
  AppSegmentedControl,
  type AppSegmentedOption,
} from '@/src/shared/components/app-segmented-control/app-segmented-control'

import type { HomeEntryKind } from '@/src/presentation/home/home.types'

type NewTransactionKindToggleViewProps = {
  kind: HomeEntryKind
  kindOptions: AppSegmentedOption<HomeEntryKind>[]
  onChangeKind: (kind: HomeEntryKind) => void
}

export const NewTransactionKindToggleView: FC<
  NewTransactionKindToggleViewProps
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
