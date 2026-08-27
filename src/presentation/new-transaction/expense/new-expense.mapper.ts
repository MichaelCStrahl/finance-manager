import { blankToNull } from '@/src/shared/utils/blank-to-null'
import { currentIsoDate } from '@/src/shared/utils/current-iso-date'

import type { CreateExpenseUseCaseRequest } from '@/src/application/use-cases/create-expense'
import type { NewExpenseFormValues } from '@/src/presentation/new-transaction/expense/new-expense.schema'

export const toNewExpenseDefaultValues = (): NewExpenseFormValues => {
  return {
    name: '',
    amountCents: 0,
    occurredOn: currentIsoDate(),
    recurrenceType: 'once',
    recurrenceMonths: null,
    comment: '',
    categoryId: '',
    paymentMethodId: '',
    tagIds: [],
  }
}

export const toCreateExpenseRequest = (
  values: NewExpenseFormValues,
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
  }
}
