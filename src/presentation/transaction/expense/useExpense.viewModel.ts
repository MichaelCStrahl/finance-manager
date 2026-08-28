import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'

import { useDependencies } from '@/src/infra/dependencies'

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
import { confirmDeleteTransaction } from '@/src/presentation/transaction/helpers/confirm-delete-transaction'
import { useExpenseLookupsViewModel } from '@/src/presentation/transaction/expense/useExpenseLookups.viewModel'

import { toSharedForm } from '@/src/shared/hooks/use-transaction-form-fields/helpers/to-shared-form'
import { useTransactionFormFields } from '@/src/shared/hooks/use-transaction-form-fields/useTransactionFormFields'

export type { ExpenseViewModel } from '@/src/presentation/transaction/expense/expense.types'

export const useExpenseViewModel = ({
  isActive,
  entry,
  onSaved,
  onDeleted,
}: ExpenseViewModelParams): ExpenseViewModel => {
  const { useCases } = useDependencies()
  const lookups = useExpenseLookupsViewModel(isActive)
  const defaultValues = toExpenseDefaultValues()
  const [submitError, setSubmitError] = useState<string | undefined>()
  const [isDeleting, setIsDeleting] = useState(false)

  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues,
    mode: 'onBlur',
    reValidateMode: 'onChange',
  })

  const fields = useTransactionFormFields({
    form: toSharedForm(form),
    isActive,
    defaultOccurredOn: entry?.occurredOn ?? defaultValues.occurredOn,
  })

  const categoryId = form.watch('categoryId')
  const paymentMethodId = form.watch('paymentMethodId')
  const tagIds = form.watch('tagIds')

  useEffect(() => {
    if (!isActive) {
      return
    }

    if (entry) {
      form.reset(toExpenseFormValues(entry))
    } else {
      form.reset(toExpenseDefaultValues())
    }

    setSubmitError(undefined)
    setIsDeleting(false)
  }, [isActive, entry, form])

  const onChangeCategoryId = (nextCategoryId: string) => {
    form.setValue('categoryId', nextCategoryId, { shouldValidate: true })
  }

  const onChangePaymentMethodId = (nextPaymentMethodId: string) => {
    form.setValue('paymentMethodId', nextPaymentMethodId, {
      shouldValidate: true,
    })
  }

  const onChangeTagIds = (nextTagIds: string[]) => {
    form.setValue('tagIds', nextTagIds, { shouldDirty: true })
  }

  const persist = async (values: ExpenseFormValues) => {
    setSubmitError(undefined)

    try {
      if (entry) {
        await useCases.updateExpense.execute(
          toUpdateExpenseRequest(entry.id, values),
        )
      } else {
        await useCases.createExpense.execute(toCreateExpenseRequest(values))
      }

      onSaved()
    } catch {
      setSubmitError('Não foi possível salvar a despesa.')
    }
  }

  const onSubmit = () => {
    fields.onBlurOccurredOn()

    void form.handleSubmit(async (values) => {
      await persist(values)
    })()
  }

  const remove = async () => {
    if (!entry) {
      return
    }

    setSubmitError(undefined)
    setIsDeleting(true)

    try {
      await useCases.deleteExpense.execute({ id: entry.id })
      onDeleted()
    } catch {
      setSubmitError('Não foi possível excluir a despesa.')
    } finally {
      setIsDeleting(false)
    }
  }

  const onDelete = () => {
    confirmDeleteTransaction(() => {
      void remove()
    })
  }

  return {
    ...fields,
    categoryId,
    categoryError: form.formState.errors.categoryId?.message,
    categoryOptions: lookups.categoryOptions,
    paymentMethodId,
    paymentMethodError: form.formState.errors.paymentMethodId?.message,
    paymentMethodOptions: lookups.paymentMethodOptions,
    tagIds,
    tagOptions: lookups.tagOptions,
    isSubmitting: form.formState.isSubmitting,
    isDeleting,
    submitTitle: entry ? 'Salvar' : 'Cadastrar',
    submitError: submitError ?? lookups.lookupError,
    onChangeCategoryId,
    onChangePaymentMethodId,
    onChangeTagIds,
    onSubmit,
    onDelete: entry ? onDelete : undefined,
  }
}
