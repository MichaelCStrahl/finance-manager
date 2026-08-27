import { blankToNull } from '@/src/shared/utils/blank-to-null'
import { currentIsoDate } from '@/src/shared/utils/current-iso-date'

import type { CreateIncomeUseCaseRequest } from '@/src/application/use-cases/create-income'

import type { NewTransactionFormValues } from '@/src/presentation/new-transaction/new-transaction.schema'

export const toNewTransactionDefaultValues = (): NewTransactionFormValues => {
  return {
    kind: 'income',
    name: '',
    amountCents: 0,
    occurredOn: currentIsoDate(),
    recurrenceType: 'once',
    recurrenceMonths: null,
    comment: '',
  }
}

export const toCreateIncomeRequest = (
  values: NewTransactionFormValues,
): CreateIncomeUseCaseRequest => {
  return {
    name: values.name,
    amountCents: values.amountCents,
    occurredOn: values.occurredOn,
    recurrenceType: values.recurrenceType,
    recurrenceMonths: values.recurrenceMonths,
    comment: blankToNull(values.comment),
  }
}
