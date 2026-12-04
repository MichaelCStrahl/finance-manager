import { currentIsoDate } from '@/src/shared/utils/current-iso-date'

import {
  toCreateIncomeRequest,
  toIncomeDefaultValues,
  toIncomeFormValues,
  toUpdateIncomeRequest,
} from '@/src/presentation/transaction/income/income.mapper'
import type { IncomeFormEntry } from '@/src/presentation/transaction/income/income.types'
import type { IncomeFormValues } from '@/src/presentation/transaction/income/income.schema'

function makeFormValues(
  overrides: Partial<IncomeFormValues> = {},
): IncomeFormValues {
  return {
    name: 'Salário',
    amountCents: 350_000,
    occurredOn: '2026-08-26',
    recurrenceType: 'once',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: '  Pagamento extra  ',
    ...overrides,
  }
}

function makeIncomeEntry(
  overrides: Partial<IncomeFormEntry> = {},
): IncomeFormEntry {
  return {
    id: 'income-1',
    name: 'Salário',
    amountCents: 350_000,
    occurredOn: '2026-08-01',
    recurrenceType: 'once',
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: 'Mensal',
    ...overrides,
  }
}

describe('toIncomeDefaultValues', () => {
  it('should return empty income form defaults for today', () => {
    expect(toIncomeDefaultValues()).toEqual({
      name: '',
      amountCents: 0,
      occurredOn: currentIsoDate(),
      recurrenceType: 'once',
      recurrenceMonths: null,
      occurrenceAmountOverrides: null,
      comment: '',
    })
  })
})

describe('toIncomeFormValues', () => {
  it('should map an income entry to form values', () => {
    expect(toIncomeFormValues(makeIncomeEntry())).toEqual({
      name: 'Salário',
      amountCents: 350_000,
      occurredOn: '2026-08-01',
      recurrenceType: 'once',
      recurrenceMonths: null,
      occurrenceAmountOverrides: null,
      comment: 'Mensal',
    })
  })

  it('should map a null comment to an empty string', () => {
    expect(toIncomeFormValues(makeIncomeEntry({ comment: null })).comment).toBe(
      '',
    )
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
      occurrenceAmountOverrides: null,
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

describe('toUpdateIncomeRequest', () => {
  it('should map form values to an update-income request with id', () => {
    expect(toUpdateIncomeRequest('income-1', makeFormValues())).toEqual({
      id: 'income-1',
      name: 'Salário',
      amountCents: 350_000,
      occurredOn: '2026-08-26',
      recurrenceType: 'once',
      recurrenceMonths: null,
      comment: 'Pagamento extra',
      occurrenceAmountOverrides: null,
    })
  })
})
