import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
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
import { toSharedForm } from '@/src/shared/hooks/use-transaction-form-fields/helpers/to-shared-form'
import { useTransactionFormFields } from '@/src/shared/hooks/use-transaction-form-fields/use-transaction-form-fields'
import { useFixedInstallmentFields } from '@/src/shared/hooks/use-fixed-installment-fields/use-fixed-installment-fields'
import { useTransactionPersistActions } from '@/src/presentation/transaction/use-transaction-persist-actions'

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

  const persist = async (values: IncomeFormValues) => {
    if (entry) {
      await useCases.updateIncome.execute(
        toUpdateIncomeRequest(entry.id, values),
      )
    } else {
      await useCases.createIncome.execute(toCreateIncomeRequest(values))
    }

    onSaved()
  }

  const remove = async () => {
    if (!entry) {
      return
    }

    await useCases.deleteIncome.execute({ id: entry.id })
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
      logLabel: 'useIncomeViewModel',
      toPersistErrorMessage: () => 'Não foi possível salvar a receita.',
      unexpectedSubmitErrorMessage: 'Não foi possível salvar a receita.',
      deleteErrorMessage: 'Não foi possível excluir a receita.',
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
  }, [isActive, entry, initialOccurredOn, form])

  return {
    ...fields,
    fixedInstallment,
    isSubmitting,
    isDeleting,
    submitTitle: entry ? 'Salvar' : 'Cadastrar',
    submitError,
    onSubmit,
    onDelete,
  }
}
