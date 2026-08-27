import { currentIsoDate } from '@/src/shared/utils/current-iso-date'

import {
  toCreateIncomeRequest,
  toNewTransactionDefaultValues,
} from '@/src/presentation/new-transaction/new-transaction.mapper'
import type { NewTransactionFormValues } from '@/src/presentation/new-transaction/new-transaction.schema'

function makeFormValues(
  overrides: Partial<NewTransactionFormValues> = {},
): NewTransactionFormValues {
  return {
    kind: 'income',
    name: 'Salário',
    amountCents: 350_000,
    occurredOn: '2026-08-26',
    recurrenceType: 'once',
    recurrenceMonths: null,
    comment: '  Pagamento extra  ',
    ...overrides,
  }
}

describe('toNewTransactionDefaultValues', () => {
  it('should return empty income form defaults for today', () => {
    expect(toNewTransactionDefaultValues()).toEqual({
      kind: 'income',
      name: '',
      amountCents: 0,
      occurredOn: currentIsoDate(),
      recurrenceType: 'once',
      recurrenceMonths: null,
      comment: '',
    })
  })
})

describe('toCreateIncomeRequest', () => {
  it('should map form values to a create-income request', () => {
    expect(toCreateIncomeRequest(makeFormValues())).toEqual({
      name: 'Salário',
      amountCents: 350_000,
      occurredOn: '2026-08-26',
      recurrenceType: 'once',
      recurrenceMonths: null,
      comment: 'Pagamento extra',
    })
  })

  it('should omit fields that are not part of a create-income request', () => {
    expect(toCreateIncomeRequest(makeFormValues())).not.toHaveProperty('kind')
  })

  it('should map a blank comment to null', () => {
    expect(
      toCreateIncomeRequest(makeFormValues({ comment: '   ' })).comment,
    ).toBeNull()
  })

  it('should map an empty comment to null', () => {
    expect(
      toCreateIncomeRequest(makeFormValues({ comment: '' })).comment,
    ).toBeNull()
  })

  it('should keep recurrenceMonths when recurrence is fixed', () => {
    expect(
      toCreateIncomeRequest(
        makeFormValues({
          recurrenceType: 'fixed',
          recurrenceMonths: 3,
        }),
      ),
    ).toEqual(
      expect.objectContaining({
        recurrenceType: 'fixed',
        recurrenceMonths: 3,
      }),
    )
  })
})
