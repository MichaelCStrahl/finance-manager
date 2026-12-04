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
import { useFixedInstallmentFields } from '@/src/shared/hooks/use-fixed-installment-fields/useFixedInstallmentFields'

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
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const form = useForm<IncomeFormValues>({
    resolver: zodResolver(incomeFormSchema),
    defaultValues: toIncomeDefaultValues(initialOccurredOn),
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
    setIsSubmitting(false)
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
    if (isSubmitting || isDeleting) {
      return
    }

    Keyboard.dismiss()
    syncOccurredOn()
    setSubmitError(undefined)
    setIsSubmitting(true)

    void form
      .handleSubmit(
        async (values) => {
          await persist(values)
        },
        () => {
          setSubmitError('Verifique os campos destacados.')
        },
      )()
      .catch((unexpectedError) => {
        if (__DEV__) {
          console.error('[useIncomeViewModel] submit failed:', unexpectedError)
        }
        setSubmitError('Não foi possível salvar a receita.')
      })
      .finally(() => {
        setIsSubmitting(false)
      })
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
    if (isSubmitting || isDeleting) {
      return
    }

    Keyboard.dismiss()
    confirmDeleteTransaction(() => {
      void remove()
    })
  }

  return {
    ...fields,
    fixedInstallment,
    isSubmitting,
    isDeleting,
    submitTitle: entry ? 'Salvar' : 'Cadastrar',
    submitError,
    onSubmit,
    onDelete: entry ? onDelete : undefined,
  }
}
