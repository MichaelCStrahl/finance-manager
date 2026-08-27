import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'

import { useDependencies } from '@/src/infra/dependencies'

import type {
  NewExpenseViewModel,
  NewExpenseViewModelParams,
} from '@/src/presentation/new-transaction/expense/new-expense.types'
import {
  toCreateExpenseRequest,
  toNewExpenseDefaultValues,
} from '@/src/presentation/new-transaction/expense/new-expense.mapper'
import {
  newExpenseFormSchema,
  type NewExpenseFormValues,
} from '@/src/presentation/new-transaction/expense/new-expense.schema'
import { useNewExpenseLookupsViewModel } from '@/src/presentation/new-transaction/expense/useNewExpenseLookups.viewModel'

import { toSharedForm } from '@/src/shared/hooks/use-transaction-form-fields/helpers/to-shared-form'
import { useTransactionFormFields } from '@/src/shared/hooks/use-transaction-form-fields/useTransactionFormFields'

export type { NewExpenseViewModel } from '@/src/presentation/new-transaction/expense/new-expense.types'

export const useNewExpenseViewModel = ({
  isActive,
  onCreated,
}: NewExpenseViewModelParams): NewExpenseViewModel => {
  const { useCases } = useDependencies()
  const lookups = useNewExpenseLookupsViewModel(isActive)
  const defaultValues = toNewExpenseDefaultValues()
  const [submitError, setSubmitError] = useState<string | undefined>()

  const form = useForm<NewExpenseFormValues>({
    resolver: zodResolver(newExpenseFormSchema),
    defaultValues,
    mode: 'onBlur',
    reValidateMode: 'onChange',
  })

  const fields = useTransactionFormFields({
    form: toSharedForm(form),
    isActive,
    defaultOccurredOn: defaultValues.occurredOn,
  })

  const categoryId = form.watch('categoryId')
  const paymentMethodId = form.watch('paymentMethodId')
  const tagIds = form.watch('tagIds')

  useEffect(() => {
    if (!isActive) {
      return
    }

    form.reset(toNewExpenseDefaultValues())
    setSubmitError(undefined)
  }, [isActive, form])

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

  const persist = async (values: NewExpenseFormValues) => {
    setSubmitError(undefined)

    try {
      await useCases.createExpense.execute(toCreateExpenseRequest(values))
      onCreated()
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
    submitError: submitError ?? lookups.lookupError,
    onChangeCategoryId,
    onChangePaymentMethodId,
    onChangeTagIds,
    onSubmit,
  }
}
