import type { HomeEntryKind } from '@/src/presentation/home/home.types'

import type { AppSegmentedOption } from '@/src/shared/components/app-segmented-control/app-segmented-control'

export function getKindOptions(): AppSegmentedOption<HomeEntryKind>[] {
  return [
    { value: 'income', label: 'Receita' },
    { value: 'expense', label: 'Despesa' },
  ]
}
