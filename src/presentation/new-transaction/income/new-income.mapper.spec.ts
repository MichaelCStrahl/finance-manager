import { currentIsoDate } from '@/src/shared/utils/current-iso-date'

import {
  toCreateIncomeRequest,
  toNewIncomeDefaultValues,
} from '@/src/presentation/new-transaction/income/new-income.mapper'
import type { NewIncomeFormValues } from '@/src/presentation/new-transaction/income/new-income.schema'

function makeFormValues(
  overrides: Partial<NewIncomeFormValues> = {},
): NewIncomeFormValues {
  return {
    name: 'Salário',
    amountCents: 350_000,
    occurredOn: '2026-08-26',
    recurrenceType: 'once',
    recurrenceMonths: null,
    comment: '  Pagamento extra  ',
    ...overrides,
  }
}

describe('toNewIncomeDefaultValues', () => {
  it('should return empty income form defaults for today', () => {
    expect(toNewIncomeDefaultValues()).toEqual({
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

  it('should map a blank comment to null', () => {
    expect(toCreateIncomeRequest(makeFormValues({ comment: '   ' })).comment).toBeNull()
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
