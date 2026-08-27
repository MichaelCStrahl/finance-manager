import { ScrollView, Text, View } from 'react-native'

import { AppInput } from '@/src/shared/components/app-input/app-input'
import { AppButton } from '@/src/shared/components/app-button/app-button'
import { AppMoneyInput } from '@/src/shared/components/app-money-input/app-money-input'
import { AppSelectField } from '@/src/shared/components/app-select-field/app-select-field'
import { AppSegmentedControl } from '@/src/shared/components/app-segmented-control/app-segmented-control'

import type { HomeEntryKind } from '@/src/presentation/home/home.types'
import { newTransactionFormStyles } from '@/src/presentation/new-transaction/new-transaction-form.styles'
import type { NewTransactionViewModel } from '@/src/presentation/new-transaction/useNewTransaction.viewModel'

const KIND_OPTIONS: { value: HomeEntryKind; label: string }[] = [
  { value: 'income', label: 'Receita' },
  { value: 'expense', label: 'Despesa' },
]

const RECURRENCE_OPTIONS: { value: RecurrenceType; label: string }[] = [
  { value: 'once', label: 'Pontual' },
  { value: 'fixed', label: 'Personalizado' },
  { value: 'indefinite', label: 'Indeterminada' },
]

/**
 * New transaction form (§6.2) — income fields including optional comment and submit.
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
  comment,
  commentError,
  commentMaxLength,
  isSubmitting,
  submitError,
  onChangeKind,
  onChangeName,
  onBlurName,
  onChangeAmountCents,
  onBlurAmount,
  onChangeOccurredOnDraft,
  onBlurOccurredOn,
  onChangeRecurrenceType,
  onChangeRecurrenceMonths,
  onBlurRecurrenceMonths,
  onChangeComment,
  onBlurComment,
  onSubmit,
}: NewTransactionViewModel) {
  return (
    <>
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
          onChange={onChangeRecurrenceType}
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

        <AppInput
          label="Comentário"
          placeholder="Opcional"
          value={comment}
          error={commentError}
          onChangeText={onChangeComment}
          onBlur={onBlurComment}
          multiline
          maxLength={commentMaxLength}
          autoCapitalize="sentences"
        />
      </ScrollView>

      <View style={newTransactionFormStyles.footer}>
        {!!submitError && (
          <Text style={newTransactionFormStyles.submitError}>
            {submitError}
          </Text>
        )}

        <AppButton
          title="Cadastrar"
          fullWidth
          isLoading={isSubmitting}
          onPress={onSubmit}
        />
      </View>
    </>
  )
}
