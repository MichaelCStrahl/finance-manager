import { FC } from 'react'

import type { ExpenseViewModel } from '@/src/presentation/transaction/expense/use-expense.viewModel'
import { ExpenseFieldsView } from '@/src/presentation/transaction/expense/components/expense-fields/expense-fields.view'

import { TransactionFormLayout } from '@/src/shared/components/transaction-form-layout/transaction-form-layout'
import { TransactionCommonFields } from '@/src/shared/components/transaction-common-fields/transaction-common-fields'
import { TransactionCommentField } from '@/src/shared/components/transaction-comment-field/transaction-comment-field'
import { TransactionRecurrenceFields } from '@/src/shared/components/transaction-recurrence-fields/transaction-recurrence-fields'

export const ExpenseView: FC<ExpenseViewModel> = ({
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
  onChangeCategoryId,
  onChangePaymentMethodId,
  onChangeTagIds,
  onCreateCategory,
  onCreateTag,
  onDeleteCategory,
  onDeleteTag,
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
        namePlaceholder="Ex.: Aluguel"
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

      <ExpenseFieldsView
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
        onCreateCategory={onCreateCategory}
        onCreateTag={onCreateTag}
        onDeleteCategory={onDeleteCategory}
        onDeleteTag={onDeleteTag}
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
