import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'

import { useDependencies } from '@/src/infra/dependencies'

import type {
  NewIncomeViewModel,
  NewIncomeViewModelParams,
} from '@/src/presentation/new-transaction/income/new-income.types'
import {
  toCreateIncomeRequest,
  toNewIncomeDefaultValues,
} from '@/src/presentation/new-transaction/income/new-income.mapper'
import {
  newIncomeFormSchema,
  type NewIncomeFormValues,
} from '@/src/presentation/new-transaction/income/new-income.schema'

import { toSharedForm } from '@/src/shared/hooks/use-transaction-form-fields/helpers/to-shared-form'
import { useTransactionFormFields } from '@/src/shared/hooks/use-transaction-form-fields/useTransactionFormFields'

export type { NewIncomeViewModel } from '@/src/presentation/new-transaction/income/new-income.types'

export const useNewIncomeViewModel = ({
  isActive,
  onCreated,
}: NewIncomeViewModelParams): NewIncomeViewModel => {
  const { useCases } = useDependencies()
  const defaultValues = toNewIncomeDefaultValues()
  const [submitError, setSubmitError] = useState<string | undefined>()

  const form = useForm<NewIncomeFormValues>({
    resolver: zodResolver(newIncomeFormSchema),
    defaultValues,
    mode: 'onBlur',
    reValidateMode: 'onChange',
  })

  const fields = useTransactionFormFields({
    form: toSharedForm(form),
    isActive,
    defaultOccurredOn: defaultValues.occurredOn,
  })

  useEffect(() => {
    if (!isActive) {
      return
    }

    form.reset(toNewIncomeDefaultValues())
    setSubmitError(undefined)
  }, [isActive, form])

  const persist = async (values: NewIncomeFormValues) => {
    setSubmitError(undefined)

    try {
      await useCases.createIncome.execute(toCreateIncomeRequest(values))
      onCreated()
    } catch {
      setSubmitError('Não foi possível salvar a receita.')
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
    isSubmitting: form.formState.isSubmitting,
    submitError,
    onSubmit,
  }
}
