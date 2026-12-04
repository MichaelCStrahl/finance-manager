import { FC } from 'react'

import { AppInput } from '@/src/shared/components/app-input/app-input'
import { AppDateInput } from '@/src/shared/components/app-date-input/app-date-input'
import { AppMoneyInput } from '@/src/shared/components/app-money-input/app-money-input'

export type TransactionCommonFieldsProps = {
  namePlaceholder: string
  name: string
  nameError?: string
  showAmountField?: boolean
  amountLabel: string
  amountCents: number
  amountError?: string
  occurredOnDraft: string
  occurredOnError?: string
  onChangeName: (name: string) => void
  onBlurName: () => void
  onChangeAmountCents: (cents: number) => void
  onBlurAmount: () => void
  onChangeOccurredOnDraft: (value: string) => void
  onBlurOccurredOn: () => void
}

export const TransactionCommonFields: FC<TransactionCommonFieldsProps> = ({
  namePlaceholder,
  name,
  nameError,
  showAmountField = true,
  amountLabel,
  amountCents,
  amountError,
  occurredOnDraft,
  occurredOnError,
  onChangeName,
  onBlurName,
  onChangeAmountCents,
  onBlurAmount,
  onChangeOccurredOnDraft,
  onBlurOccurredOn,
}) => {
  return (
    <>
      <AppInput
        label="Nome"
        placeholder={namePlaceholder}
        value={name}
        error={nameError}
        onChangeText={onChangeName}
        onBlur={onBlurName}
        autoCapitalize="sentences"
        returnKeyType="next"
      />

      {showAmountField && (
        <AppMoneyInput
          label={amountLabel}
          valueCents={amountCents}
          error={amountError}
          onChangeCents={onChangeAmountCents}
          onBlur={onBlurAmount}
        />
      )}

      <AppDateInput
        label="Data"
        value={occurredOnDraft}
        error={occurredOnError}
        onChangeText={onChangeOccurredOnDraft}
        onBlur={onBlurOccurredOn}
      />
    </>
  )
}
