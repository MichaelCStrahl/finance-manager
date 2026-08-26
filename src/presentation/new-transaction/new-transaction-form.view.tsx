import { ScrollView } from 'react-native'

import { AppInput } from '@/src/shared/components/app-input/app-input'
import { AppMoneyInput } from '@/src/shared/components/app-money-input/app-money-input'
import { AppSelectField } from '@/src/shared/components/app-select-field/app-select-field'
import { AppSegmentedControl } from '@/src/shared/components/app-segmented-control/app-segmented-control'

import type { HomeEntryKind } from '@/src/presentation/home/home.types'
import { newTransactionFormStyles } from '@/src/presentation/new-transaction/new-transaction-form.styles'

const KIND_OPTIONS: { value: HomeEntryKind; label: string }[] = [
  { value: 'income', label: 'Receita' },
  { value: 'expense', label: 'Despesa' },
]

const RECURRENCE_OPTIONS: { value: RecurrenceType; label: string }[] = [
  { value: 'once', label: 'Pontual' },
  { value: 'fixed', label: 'Personalizado' },
  { value: 'indefinite', label: 'Indeterminada' },
]

type NewTransactionFormViewProps = {
  kind: HomeEntryKind
  name: string
  nameError?: string
  amountCents: number
  amountError?: string
  occurredOnDraft: string
  occurredOnError?: string
  recurrenceType: RecurrenceType
  recurrenceTypeError?: string
  recurrenceMonths: number | null
  recurrenceMonthsError?: string
  isRecurrenceSelectOpen: boolean
  onChangeKind: (kind: HomeEntryKind) => void
  onChangeName: (name: string) => void
  onBlurName: () => void
  onChangeAmountCents: (cents: number) => void
  onBlurAmount: () => void
  onChangeOccurredOnDraft: (value: string) => void
  onBlurOccurredOn: () => void
  onChangeRecurrenceType: (value: RecurrenceType) => void
  onOpenRecurrenceSelect: () => void
  onCloseRecurrenceSelect: () => void
  onChangeRecurrenceMonths: (value: string) => void
  onBlurRecurrenceMonths: () => void
}

/**
 * New transaction form (§6.2) — kind, name, amount, date and recurrence.
 */
export function NewTransactionFormView({
  kind,
  name,
  nameError,
  amountCents,
  amountError,
  occurredOnDraft,
  occurredOnError,
  recurrenceType,
  recurrenceTypeError,
  recurrenceMonths,
  recurrenceMonthsError,
  isRecurrenceSelectOpen,
  onChangeKind,
  onChangeName,
  onBlurName,
  onChangeAmountCents,
  onBlurAmount,
  onChangeOccurredOnDraft,
  onBlurOccurredOn,
  onChangeRecurrenceType,
  onOpenRecurrenceSelect,
  onCloseRecurrenceSelect,
  onChangeRecurrenceMonths,
  onBlurRecurrenceMonths,
}: NewTransactionFormViewProps) {
  return (
    <ScrollView
      style={newTransactionFormStyles.scroll}
      contentContainerStyle={newTransactionFormStyles.root}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      showsVerticalScrollIndicator={false}
    >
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

      <AppInput
        label="Data"
        placeholder="dd/mm/aaaa"
        value={occurredOnDraft}
        error={occurredOnError}
        onChangeText={onChangeOccurredOnDraft}
        onBlur={onBlurOccurredOn}
        keyboardType="number-pad"
        returnKeyType="done"
      />

      <AppSelectField
        label="Recorrência"
        title="Recorrência"
        options={RECURRENCE_OPTIONS}
        value={recurrenceType}
        error={recurrenceTypeError}
        isOpen={isRecurrenceSelectOpen}
        onOpen={onOpenRecurrenceSelect}
        onClose={onCloseRecurrenceSelect}
        onChange={(value) => onChangeRecurrenceType(value as RecurrenceType)}
      />

      {recurrenceType === 'fixed' && (
        <AppInput
          label="Quantidade de meses"
          placeholder="Ex.: 3"
          value={recurrenceMonths != null ? String(recurrenceMonths) : ''}
          error={recurrenceMonthsError}
          onChangeText={onChangeRecurrenceMonths}
          onBlur={onBlurRecurrenceMonths}
          keyboardType="number-pad"
          returnKeyType="done"
        />
      )}
    </ScrollView>
  )
}
