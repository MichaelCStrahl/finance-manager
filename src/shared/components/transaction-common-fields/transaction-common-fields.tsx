import { FC } from 'react'

import { AppInput } from '@/src/shared/components/app-input/app-input'
import { AppMoneyInput } from '@/src/shared/components/app-money-input/app-money-input'

export type TransactionCommonFieldsProps = {
  namePlaceholder: string
  name: string
  nameError?: string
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
    </>
  )
}
