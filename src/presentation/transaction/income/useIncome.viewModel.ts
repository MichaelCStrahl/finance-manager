import { Keyboard } from 'react-native'
import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'

import { useDependencies } from '@/src/infra/dependencies'

import { defaultOccurredOnForMonth } from '@/src/shared/utils/default-occurred-on-for-month'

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
  yearMonth,
  entry,
  onSaved,
  onDeleted,
}: IncomeViewModelParams): IncomeViewModel => {
  const { useCases } = useDependencies()
  const initialOccurredOn = defaultOccurredOnForMonth(yearMonth)
  const [submitError, setSubmitError] = useState<string | undefined>()
  const [isDeleting, setIsDeleting] = useState(false)

  const form = useForm<IncomeFormValues>({
    resolver: zodResolver(incomeFormSchema),
    defaultValues: toIncomeDefaultValues(initialOccurredOn),
    mode: 'onBlur',
    reValidateMode: 'onChange',
  })

  const fields = useTransactionFormFields({
    form: toSharedForm(form),
    isActive,
    defaultOccurredOn: entry?.occurredOn ?? initialOccurredOn,
  })

  useEffect(() => {
    if (!isActive) {
      return
    }

    if (entry) {
      form.reset(toIncomeFormValues(entry))
    } else {
      form.reset(toIncomeDefaultValues(initialOccurredOn))
    }

    setSubmitError(undefined)
    setIsDeleting(false)
  }, [isActive, entry, initialOccurredOn, form])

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
    Keyboard.dismiss()
    fields.onBlurOccurredOn()
    setSubmitError(undefined)

    void form.handleSubmit(
      async (values) => {
        await persist(values)
      },
      () => {
        setSubmitError('Verifique os campos destacados.')
      },
    )()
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
