import { newIncomeFormSchema } from '@/src/presentation/new-transaction/income/new-income.schema'

describe('newIncomeFormSchema', () => {
  const validIncome = {
    name: 'Salário',
    amountCents: 350_000,
    occurredOn: '2026-08-01',
    recurrenceType: 'once' as const,
    recurrenceMonths: null,
    comment: '',
  }

  it('should accept a valid once income', () => {
    expect(newIncomeFormSchema.parse(validIncome)).toEqual(validIncome)
  })

  it('should require name', () => {
    expect(
      newIncomeFormSchema.safeParse({ ...validIncome, name: '   ' }).success,
    ).toBe(false)
  })

  it('should require positive amountCents', () => {
    expect(
      newIncomeFormSchema.safeParse({ ...validIncome, amountCents: 0 }).success,
    ).toBe(false)
  })

  it('should require a valid occurredOn date', () => {
    expect(
      newIncomeFormSchema.safeParse({
        ...validIncome,
        occurredOn: '26/08/2026',
      }).success,
    ).toBe(false)
  })

  it('should require recurrenceMonths when recurrence is fixed', () => {
    expect(
      newIncomeFormSchema.safeParse({
        ...validIncome,
        recurrenceType: 'fixed',
        recurrenceMonths: null,
      }).success,
    ).toBe(false)
  })

  it('should accept an optional trimmed comment', () => {
    expect(
      newIncomeFormSchema.parse({
        ...validIncome,
        comment: '  Pagamento extra  ',
      }).comment,
    ).toBe('Pagamento extra')
  })
})
