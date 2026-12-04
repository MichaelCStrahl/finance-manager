import { blankToNull } from '@/src/shared/utils/blank-to-null'
import { currentIsoDate } from '@/src/shared/utils/current-iso-date'

import type { CreateExpenseUseCaseRequest } from '@/src/application/use-cases/create-expense'
import type { UpdateExpenseUseCaseRequest } from '@/src/application/use-cases/update-expense'

import type { ExpenseFormEntry } from '@/src/presentation/transaction/expense/expense.types'
import type { ExpenseFormValues } from '@/src/presentation/transaction/expense/expense.schema'

export const toExpenseDefaultValues = (
  occurredOn = currentIsoDate(),
): ExpenseFormValues => {
  return {
    name: '',
    amountCents: 0,
    occurredOn,
    recurrenceType: 'once',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: '',
    categoryId: '',
    paymentMethodId: '',
    tagIds: [],
  }
}

export const toExpenseFormValues = (
  entry: ExpenseFormEntry,
): ExpenseFormValues => {
  return {
    name: entry.name,
    amountCents: entry.amountCents,
    occurredOn: entry.occurredOn,
    recurrenceType: entry.recurrenceType,
    recurrenceMonths: entry.recurrenceMonths,
    occurrenceAmountOverrides: entry.occurrenceAmountOverrides,
    comment: entry.comment ?? '',
    categoryId: entry.categoryId,
    paymentMethodId: entry.paymentMethodId,
    tagIds: [...entry.tagIds],
  }
}

export const toCreateExpenseRequest = (
  values: ExpenseFormValues,
): CreateExpenseUseCaseRequest => {
  return {
    name: values.name,
    amountCents: values.amountCents,
    occurredOn: values.occurredOn,
    recurrenceType: values.recurrenceType,
    recurrenceMonths: values.recurrenceMonths,
    categoryId: values.categoryId,
    paymentMethodId: values.paymentMethodId,
    tagIds: values.tagIds,
    comment: blankToNull(values.comment),
    occurrenceAmountOverrides:
      values.recurrenceType === 'fixed'
        ? values.occurrenceAmountOverrides
        : null,
  }
}

export const toUpdateExpenseRequest = (
  id: string,
  values: ExpenseFormValues,
): UpdateExpenseUseCaseRequest => {
  return {
    id,
    ...toCreateExpenseRequest(values),
  }
}
