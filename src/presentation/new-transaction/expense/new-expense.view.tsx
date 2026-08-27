import { FC } from 'react'

import type { NewExpenseViewModel } from '@/src/presentation/new-transaction/expense/useNewExpense.viewModel'
import { NewExpenseFieldsView } from '@/src/presentation/new-transaction/expense/components/new-expense-fields.view'

import { TransactionFormLayout } from '@/src/shared/components/transaction-form-layout/transaction-form-layout'
import { TransactionCommonFields } from '@/src/shared/components/transaction-common-fields/transaction-common-fields'
import { TransactionCommentField } from '@/src/shared/components/transaction-comment-field/transaction-comment-field'
import { TransactionRecurrenceFields } from '@/src/shared/components/transaction-recurrence-fields/transaction-recurrence-fields'

export const NewExpenseView: FC<NewExpenseViewModel> = ({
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
  categoryId,
  categoryError,
  categoryOptions,
  paymentMethodId,
  paymentMethodError,
  paymentMethodOptions,
  tagIds,
  tagOptions,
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
  onChangeCategoryId,
  onChangePaymentMethodId,
  onChangeTagIds,
  onSubmit,
}) => {
  return (
    <TransactionFormLayout
      isSubmitting={isSubmitting}
      submitError={submitError}
      onSubmit={onSubmit}
    >
      <TransactionCommonFields
        namePlaceholder="Ex.: Aluguel"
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

      <NewExpenseFieldsView
        categoryId={categoryId}
        categoryError={categoryError}
        categoryOptions={categoryOptions}
        paymentMethodId={paymentMethodId}
        paymentMethodError={paymentMethodError}
        paymentMethodOptions={paymentMethodOptions}
        tagIds={tagIds}
        tagOptions={tagOptions}
        onChangeCategoryId={onChangeCategoryId}
        onChangePaymentMethodId={onChangePaymentMethodId}
        onChangeTagIds={onChangeTagIds}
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
