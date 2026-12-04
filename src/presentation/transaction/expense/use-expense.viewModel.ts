import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { useDependencies } from '@/src/infra/dependencies'

import { defaultOccurredOnForMonth } from '@/src/shared/utils/default-occurred-on-for-month'
import { emptyIdToNull } from '@/src/shared/utils/empty-id-to-null'

import type {
  ExpenseViewModel,
  ExpenseViewModelParams,
} from '@/src/presentation/transaction/expense/expense.types'
import {
  toCreateExpenseRequest,
  toExpenseDefaultValues,
  toExpenseFormValues,
  toUpdateExpenseRequest,
} from '@/src/presentation/transaction/expense/expense.mapper'
import {
  expenseFormSchema,
  type ExpenseFormValues,
} from '@/src/presentation/transaction/expense/expense.schema'
import { toExpenseSubmitErrorMessage } from '@/src/presentation/transaction/expense/helpers/to-expense-submit-error-message'
import { useExpenseLookups } from '@/src/presentation/transaction/expense/use-expense-lookups'
import { toSharedForm } from '@/src/shared/hooks/use-transaction-form-fields/helpers/to-shared-form'
import { useTransactionFormFields } from '@/src/shared/hooks/use-transaction-form-fields/use-transaction-form-fields'
import { useFixedInstallmentFields } from '@/src/shared/hooks/use-fixed-installment-fields/use-fixed-installment-fields'
import { useTransactionPersistActions } from '@/src/presentation/transaction/use-transaction-persist-actions'

export type { ExpenseViewModel } from '@/src/presentation/transaction/expense/expense.types'

export const useExpenseViewModel = ({
  isActive,
  yearMonth,
  entry,
  onSaved,
  onDeleted,
}: ExpenseViewModelParams): ExpenseViewModel => {
  const { useCases } = useDependencies()
  const initialOccurredOn = defaultOccurredOnForMonth(yearMonth)

  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: toExpenseDefaultValues(initialOccurredOn),
    mode: 'onBlur',
    reValidateMode: 'onChange',
  })

  const { syncOccurredOn, ...fields } = useTransactionFormFields({
    form: toSharedForm(form),
    isActive,
    defaultOccurredOn: entry?.occurredOn ?? initialOccurredOn,
  })

  const fixedInstallment = useFixedInstallmentFields({
    isActive,
    isEditing: entry != null,
    entryKey: entry?.id ?? 'new',
    yearMonth,
    amountCents: fields.amountCents,
    recurrenceType: fields.recurrenceType,
    recurrenceMonths: fields.recurrenceMonths,
    occurredOn: fields.occurredOn,
    occurrenceAmountOverrides: fields.occurrenceAmountOverrides,
    onChangeAmountCents: fields.onChangeAmountCents,
    onChangeOccurrenceAmountOverrides: fields.onChangeOccurrenceAmountOverrides,
  })

  const categoryId = form.watch('categoryId')
  const paymentMethodId = form.watch('paymentMethodId')
  const tagIds = form.watch('tagIds')

  const lookups = useExpenseLookups({
    isActive,
    form,
  })

  const persist = async (values: ExpenseFormValues) => {
    if (entry) {
      await useCases.updateExpense.execute(
        toUpdateExpenseRequest(entry.id, values),
      )
    } else {
      await useCases.createExpense.execute(toCreateExpenseRequest(values))
    }

    onSaved()
  }

  const remove = async () => {
    if (!entry) {
      return
    }

    await useCases.deleteExpense.execute({ id: entry.id })
    onDeleted()
  }

  const { submitError, isSubmitting, isDeleting, onSubmit, onDelete } =
    useTransactionPersistActions({
      isActive,
      entryKey: entry?.id ?? `new-${initialOccurredOn}`,
      form,
      canDelete: entry != null,
      syncOccurredOn,
      persist,
      remove,
      logLabel: 'useExpenseViewModel',
      toPersistErrorMessage: toExpenseSubmitErrorMessage,
      unexpectedSubmitErrorMessage: 'Não foi possível salvar a despesa.',
      deleteErrorMessage: 'Não foi possível excluir a despesa.',
    })

  useEffect(() => {
    if (!isActive) {
      return
    }

    if (entry) {
      form.reset(toExpenseFormValues(entry))
    } else {
      form.reset(toExpenseDefaultValues(initialOccurredOn))
    }
  }, [isActive, entry, initialOccurredOn, form])

  return {
    ...fields,
    categoryId: emptyIdToNull(categoryId),
    categoryError: form.formState.errors.categoryId?.message,
    categoryOptions: lookups.categoryOptions,
    paymentMethodId: emptyIdToNull(paymentMethodId),
    paymentMethodError: form.formState.errors.paymentMethodId?.message,
    paymentMethodOptions: lookups.paymentMethodOptions,
    tagIds,
    tagOptions: lookups.tagOptions,
    fixedInstallment,
    isSubmitting,
    isDeleting,
    submitTitle: entry ? 'Salvar' : 'Cadastrar',
    submitError: submitError ?? lookups.lookupError,
    onChangeCategoryId: lookups.onChangeCategoryId,
    onChangePaymentMethodId: lookups.onChangePaymentMethodId,
    onChangeTagIds: lookups.onChangeTagIds,
    onCreateCategory: lookups.onCreateCategory,
    onCreateTag: lookups.onCreateTag,
    onDeleteCategory: lookups.onDeleteCategory,
    onDeleteTag: lookups.onDeleteTag,
    onSubmit,
    onDelete,
  }
}
