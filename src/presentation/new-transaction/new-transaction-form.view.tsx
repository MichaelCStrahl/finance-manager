import { View } from 'react-native'

import { AppInput } from '@/src/shared/components/app-input/app-input'
import { AppMoneyInput } from '@/src/shared/components/app-money-input/app-money-input'
import { AppSegmentedControl } from '@/src/shared/components/app-segmented-control/app-segmented-control'

import type { HomeEntryKind } from '@/src/presentation/home/home.types'
import { newTransactionFormStyles } from '@/src/presentation/new-transaction/new-transaction-form.styles'

const KIND_OPTIONS: { value: HomeEntryKind; label: string }[] = [
  { value: 'income', label: 'Receita' },
  { value: 'expense', label: 'Despesa' },
]

type NewTransactionFormViewProps = {
  kind: HomeEntryKind
  name: string
  nameError?: string
  amountCents: number
  amountError?: string
  onChangeKind: (kind: HomeEntryKind) => void
  onChangeName: (name: string) => void
  onBlurName: () => void
  onChangeAmountCents: (cents: number) => void
  onBlurAmount: () => void
}

/**
 * New transaction form (§6.2) — kind, name and amount.
 */
export function NewTransactionFormView({
  kind,
  name,
  nameError,
  amountCents,
  amountError,
  onChangeKind,
  onChangeName,
  onBlurName,
  onChangeAmountCents,
  onBlurAmount,
}: NewTransactionFormViewProps) {
  return (
    <View style={newTransactionFormStyles.root}>
      <AppSegmentedControl
        options={KIND_OPTIONS}
        value={kind}
        onChange={onChangeKind}
        selectedTone={kind === 'expense' ? 'expense' : 'income'}
      />

      <AppInput
        label="Nome"
        placeholder="Ex.: Salário"
        value={name}
        error={nameError}
        onChangeText={onChangeName}
        onBlur={onBlurName}
        autoCapitalize="sentences"
        returnKeyType="next"
      />

      <AppMoneyInput
        label="Valor"
        valueCents={amountCents}
        error={amountError}
        onChangeCents={onChangeAmountCents}
        onBlur={onBlurAmount}
      />
    </View>
  )
}
