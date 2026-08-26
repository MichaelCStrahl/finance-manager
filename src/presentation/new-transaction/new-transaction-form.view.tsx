import { Text, View } from 'react-native'

import { AppSegmentedControl } from '@/src/shared/components/app-segmented-control/app-segmented-control'

import type { HomeEntryKind } from '@/src/presentation/home/home.types'
import { newTransactionFormStyles } from '@/src/presentation/new-transaction/new-transaction-form.styles'

const KIND_OPTIONS: { value: HomeEntryKind; label: string }[] = [
  { value: 'income', label: 'Receita' },
  { value: 'expense', label: 'Despesa' },
]

type NewTransactionFormViewProps = {
  kind: HomeEntryKind
  onChangeKind: (kind: HomeEntryKind) => void
}

/**
 * New transaction form (§6.2) — first slice: kind toggle only.
 * Remaining fields (name, amount, recurrence…) come in next steps.
 */
export function NewTransactionFormView({
  kind,
  onChangeKind,
}: NewTransactionFormViewProps) {
  return (
    <View style={newTransactionFormStyles.root}>
      <AppSegmentedControl
        options={KIND_OPTIONS}
        value={kind}
        onChange={onChangeKind}
        selectedTone={kind === 'expense' ? 'expense' : 'income'}
      />

      <Text style={newTransactionFormStyles.hint}>
        {kind === 'income'
          ? 'Campos de receita serão adicionados a seguir.'
          : 'Campos de despesa serão adicionados depois da receita.'}
      </Text>
    </View>
  )
}
