import { blankToNull } from '@/src/shared/utils/blank-to-null'
import { currentIsoDate } from '@/src/shared/utils/current-iso-date'

import type { CreateIncomeUseCaseRequest } from '@/src/application/use-cases/create-income'
import type { UpdateIncomeUseCaseRequest } from '@/src/application/use-cases/update-income'

import type { IncomeFormEntry } from '@/src/presentation/transaction/income/income.types'
import type { IncomeFormValues } from '@/src/presentation/transaction/income/income.schema'

export const toIncomeDefaultValues = (
  occurredOn = currentIsoDate(),
): IncomeFormValues => {
  return {
    name: '',
    amountCents: 0,
    occurredOn,
    recurrenceType: 'once',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: '',
  }
}

export const toIncomeFormValues = (
  entry: IncomeFormEntry,
): IncomeFormValues => {
  return {
    name: entry.name,
    amountCents: entry.amountCents,
    occurredOn: entry.occurredOn,
    recurrenceType: entry.recurrenceType,
    recurrenceMonths: entry.recurrenceMonths,
    occurrenceAmountOverrides: entry.occurrenceAmountOverrides,
    comment: entry.comment ?? '',
  }
}

export const toCreateIncomeRequest = (
  values: IncomeFormValues,
): CreateIncomeUseCaseRequest => {
  return {
    name: values.name,
    amountCents: values.amountCents,
    occurredOn: values.occurredOn,
    recurrenceType: values.recurrenceType,
    recurrenceMonths: values.recurrenceMonths,
    comment: blankToNull(values.comment),
    occurrenceAmountOverrides:
      values.recurrenceType === 'fixed'
        ? values.occurrenceAmountOverrides
        : null,
  }
}

export const toUpdateIncomeRequest = (
  id: string,
  values: IncomeFormValues,
): UpdateIncomeUseCaseRequest => {
  return {
    id,
    ...toCreateIncomeRequest(values),
  }
}
