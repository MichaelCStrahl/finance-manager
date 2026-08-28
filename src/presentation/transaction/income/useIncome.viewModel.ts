import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'

import { useDependencies } from '@/src/infra/dependencies'

import type {
  IncomeViewModel,
  IncomeViewModelParams,
} from '@/src/presentation/transaction/income/income.types'
import {
  toCreateIncomeRequest,
  toIncomeDefaultValues,
  toIncomeFormValues,
  toUpdateIncomeRequest,
} from '@/src/presentation/transaction/income/income.mapper'
import {
  incomeFormSchema,
  type IncomeFormValues,
} from '@/src/presentation/transaction/income/income.schema'
import { confirmDeleteTransaction } from '@/src/presentation/transaction/helpers/confirm-delete-transaction'

import { toSharedForm } from '@/src/shared/hooks/use-transaction-form-fields/helpers/to-shared-form'
import { useTransactionFormFields } from '@/src/shared/hooks/use-transaction-form-fields/useTransactionFormFields'

export type { IncomeViewModel } from '@/src/presentation/transaction/income/income.types'

export const useIncomeViewModel = ({
  isActive,
  entry,
  onSaved,
  onDeleted,
}: IncomeViewModelParams): IncomeViewModel => {
  const { useCases } = useDependencies()
  const defaultValues = toIncomeDefaultValues()
  const [submitError, setSubmitError] = useState<string | undefined>()
  const [isDeleting, setIsDeleting] = useState(false)

  const form = useForm<IncomeFormValues>({
    resolver: zodResolver(incomeFormSchema),
    defaultValues,
    mode: 'onBlur',
    reValidateMode: 'onChange',
  })

  const fields = useTransactionFormFields({
    form: toSharedForm(form),
    isActive,
    defaultOccurredOn: entry?.occurredOn ?? defaultValues.occurredOn,
  })

  useEffect(() => {
    if (!isActive) {
      return
    }

    if (entry) {
      form.reset(toIncomeFormValues(entry))
    } else {
      form.reset(toIncomeDefaultValues())
    }

    setSubmitError(undefined)
    setIsDeleting(false)
  }, [isActive, entry, form])

  const persist = async (values: IncomeFormValues) => {
    setSubmitError(undefined)

    try {
      if (entry) {
        await useCases.updateIncome.execute(
          toUpdateIncomeRequest(entry.id, values),
        )
      } else {
        await useCases.createIncome.execute(toCreateIncomeRequest(values))
      }

      onSaved()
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

  const remove = async () => {
    if (!entry) {
      return
    }

    setSubmitError(undefined)
    setIsDeleting(true)

    try {
      await useCases.deleteIncome.execute({ id: entry.id })
      onDeleted()
    } catch {
      setSubmitError('Não foi possível excluir a receita.')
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
    isSubmitting: form.formState.isSubmitting,
    isDeleting,
    submitTitle: entry ? 'Salvar' : 'Cadastrar',
    submitError,
    onSubmit,
    onDelete: entry ? onDelete : undefined,
  }
}
