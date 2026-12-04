import { FC } from 'react'

import type { IncomeViewModel } from '@/src/presentation/transaction/income/use-income.viewModel'

import { TransactionFormLayout } from '@/src/shared/components/transaction-form-layout/transaction-form-layout'
import { TransactionCommentField } from '@/src/shared/components/transaction-comment-field/transaction-comment-field'
import { TransactionCommonFields } from '@/src/shared/components/transaction-common-fields/transaction-common-fields'
import { TransactionRecurrenceFields } from '@/src/shared/components/transaction-recurrence-fields/transaction-recurrence-fields'

export const IncomeView: FC<IncomeViewModel> = ({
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
  fixedInstallment,
  isSubmitting,
  isDeleting,
  submitTitle,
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
  onDelete,
}) => {
  return (
    <TransactionFormLayout
      submitTitle={submitTitle}
      isSubmitting={isSubmitting}
      isDeleting={isDeleting}
      submitError={submitError}
      onSubmit={onSubmit}
      onDelete={onDelete}
    >
      <TransactionCommonFields
        namePlaceholder="Ex.: Salário"
        name={name}
        nameError={nameError}
        showAmountField={fixedInstallment.showMainAmountField}
        amountLabel="Valor"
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
        amountError={amountError}
        recurrenceOptions={recurrenceOptions}
        fixedInstallment={fixedInstallment}
        onChangeRecurrenceType={onChangeRecurrenceType}
        onChangeRecurrenceMonths={onChangeRecurrenceMonths}
        onBlurRecurrenceMonths={onBlurRecurrenceMonths}
        onBlurAmount={onBlurAmount}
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
