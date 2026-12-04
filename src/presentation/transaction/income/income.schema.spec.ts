import { incomeFormSchema } from '@/src/presentation/transaction/income/income.schema'

describe('incomeFormSchema', () => {
  const validIncome = {
    name: 'Salário',
    amountCents: 350_000,
    occurredOn: '2026-08-01',
    recurrenceType: 'once' as const,
    recurrenceMonths: null,
    occurrenceAmountOverrides: null,
    comment: '',
  }

  it('should accept a valid once income', () => {
    expect(incomeFormSchema.parse(validIncome)).toEqual(validIncome)
  })

  it('should require name', () => {
    expect(
      incomeFormSchema.safeParse({ ...validIncome, name: '   ' }).success,
    ).toBe(false)
  })

  it('should require positive amountCents', () => {
    expect(
      incomeFormSchema.safeParse({ ...validIncome, amountCents: 0 }).success,
    ).toBe(false)
  })

  it('should require a valid occurredOn date', () => {
    expect(
      incomeFormSchema.safeParse({
        ...validIncome,
        occurredOn: '26/08/2026',
      }).success,
    ).toBe(false)
  })

  it('should require recurrenceMonths when recurrence is fixed', () => {
    expect(
      incomeFormSchema.safeParse({
        ...validIncome,
        recurrenceType: 'fixed',
        recurrenceMonths: null,
      }).success,
    ).toBe(false)
  })

  it('should accept an optional trimmed comment', () => {
    expect(
      incomeFormSchema.parse({
        ...validIncome,
        comment: '  Pagamento extra  ',
      }).comment,
    ).toBe('Pagamento extra')
  })
})
