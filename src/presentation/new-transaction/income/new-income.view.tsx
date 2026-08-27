import { FC } from 'react'

import type { NewIncomeViewModel } from '@/src/presentation/new-transaction/income/useNewIncome.viewModel'

import { TransactionFormLayout } from '@/src/shared/components/transaction-form-layout/transaction-form-layout'
import { TransactionCommentField } from '@/src/shared/components/transaction-comment-field/transaction-comment-field'
import { TransactionCommonFields } from '@/src/shared/components/transaction-common-fields/transaction-common-fields'
import { TransactionRecurrenceFields } from '@/src/shared/components/transaction-recurrence-fields/transaction-recurrence-fields'

export const NewIncomeView: FC<NewIncomeViewModel> = ({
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
  recurrenceOptions,
  comment,
  commentError,
  isSubmitting,
  submitError,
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
}) => {
  return (
    <TransactionFormLayout
      isSubmitting={isSubmitting}
      submitError={submitError}
      onSubmit={onSubmit}
    >
      <TransactionCommonFields
        namePlaceholder="Ex.: Salário"
        name={name}
        nameError={nameError}
        amountCents={amountCents}
        amountError={amountError}
        occurredOnDraft={occurredOnDraft}
        occurredOnError={occurredOnError}
        onChangeName={onChangeName}
        onBlurName={onBlurName}
        onChangeAmountCents={onChangeAmountCents}
        onBlurAmount={onBlurAmount}
        onChangeOccurredOnDraft={onChangeOccurredOnDraft}
        onBlurOccurredOn={onBlurOccurredOn}
      />

      <TransactionRecurrenceFields
        recurrenceType={recurrenceType}
        recurrenceTypeError={recurrenceTypeError}
        recurrenceMonths={recurrenceMonths}
        recurrenceMonthsError={recurrenceMonthsError}
        recurrenceOptions={recurrenceOptions}
        onChangeRecurrenceType={onChangeRecurrenceType}
        onChangeRecurrenceMonths={onChangeRecurrenceMonths}
        onBlurRecurrenceMonths={onBlurRecurrenceMonths}
      />

      <TransactionCommentField
        comment={comment}
        commentError={commentError}
        onChangeComment={onChangeComment}
        onBlurComment={onBlurComment}
      />
    </TransactionFormLayout>
  )
}
