import {
  newIncomeFormSchema,
  transactionKindSchema,
  newTransactionFormSchema,
} from '@/src/presentation/new-transaction/new-transaction.schema'

describe('transactionKindSchema', () => {
  it('should accept income and expense', () => {
    expect(transactionKindSchema.parse('income')).toBe('income')
    expect(transactionKindSchema.parse('expense')).toBe('expense')
  })

  it('should reject invalid kind', () => {
    expect(transactionKindSchema.safeParse('transfer').success).toBe(false)
  })
})

describe('newTransactionFormSchema', () => {
  const validDraft = {
    kind: 'income' as const,
    name: 'Salário',
    amountCents: 350_000,
    occurredOn: '2026-08-26',
    recurrenceType: 'once' as const,
    recurrenceMonths: null,
    comment: '',
  }

  it('should accept a valid draft', () => {
    expect(newTransactionFormSchema.parse(validDraft)).toEqual(validDraft)
  })

  it('should require name', () => {
    expect(
      newTransactionFormSchema.safeParse({ ...validDraft, name: '   ' })
        .success,
    ).toBe(false)
  })

  it('should require positive amountCents', () => {
    expect(
      newTransactionFormSchema.safeParse({ ...validDraft, amountCents: 0 })
        .success,
    ).toBe(false)
  })

  it('should require a valid occurredOn date', () => {
    expect(
      newTransactionFormSchema.safeParse({
        ...validDraft,
        occurredOn: '26/08/2026',
      }).success,
    ).toBe(false)
  })

  it('should require recurrenceMonths when recurrence is fixed', () => {
    expect(
      newTransactionFormSchema.safeParse({
        ...validDraft,
        recurrenceType: 'fixed',
        recurrenceMonths: null,
      }).success,
    ).toBe(false)
  })

  it('should accept an optional comment', () => {
    expect(
      newTransactionFormSchema.parse({
        ...validDraft,
        comment: '  Pagamento extra  ',
      }).comment,
    ).toBe('Pagamento extra')
  })

  it('should reject a comment longer than 500 characters', () => {
    expect(
      newTransactionFormSchema.safeParse({
        ...validDraft,
        comment: 'a'.repeat(501),
      }).success,
    ).toBe(false)
  })
})

describe('newIncomeFormSchema', () => {
  const validIncome = {
    kind: 'income' as const,
    name: 'Salário',
    amountCents: 350_000,
    occurredOn: '2026-08-01',
    recurrenceType: 'once' as const,
    recurrenceMonths: null,
    comment: null,
  }

  it('should accept a valid once income', () => {
    expect(newIncomeFormSchema.parse(validIncome)).toEqual(validIncome)
  })

  it('should require name', () => {
    const result = newIncomeFormSchema.safeParse({
      ...validIncome,
      name: '   ',
    })

    expect(result.success).toBe(false)
  })

  it('should require positive amountCents', () => {
    const result = newIncomeFormSchema.safeParse({
      ...validIncome,
      amountCents: 0,
    })

    expect(result.success).toBe(false)
  })

  it('should require recurrenceMonths when recurrence is fixed', () => {
    const result = newIncomeFormSchema.safeParse({
      ...validIncome,
      recurrenceType: 'fixed',
      recurrenceMonths: null,
    })

    expect(result.success).toBe(false)
  })

  it('should accept fixed recurrence with months', () => {
    const result = newIncomeFormSchema.safeParse({
      ...validIncome,
      recurrenceType: 'fixed',
      recurrenceMonths: 3,
    })

    expect(result.success).toBe(true)
  })

  it('should reject recurrenceMonths when recurrence is not fixed', () => {
    const result = newIncomeFormSchema.safeParse({
      ...validIncome,
      recurrenceType: 'indefinite',
      recurrenceMonths: 3,
    })

    expect(result.success).toBe(false)
  })

  it('should reject a comment longer than 500 characters', () => {
    const result = newIncomeFormSchema.safeParse({
      ...validIncome,
      comment: 'a'.repeat(501),
    })

    expect(result.success).toBe(false)
  })
})
