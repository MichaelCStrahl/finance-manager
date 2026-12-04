import { amountForMonth } from '@/src/domain/amount-for-month'

describe('amountForMonth', () => {
  it('should return amountCents for once entries', () => {
    const entry = {
      amountCents: 5000,
      occurredOn: '2026-07-15',
      recurrenceType: 'once' as const,
      recurrenceMonths: null,
    }

    expect(amountForMonth(entry, '2026-07')).toBe(5000)
  })

  it('should return amountCents for indefinite entries', () => {
    const entry = {
      amountCents: 150000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite' as const,
      recurrenceMonths: null,
    }

    expect(amountForMonth(entry, '2026-07')).toBe(150000)
  })

  it('should use the base parcel for fixed months without overrides', () => {
    const entry = {
      amountCents: 3333,
      occurredOn: '2026-07-01',
      recurrenceType: 'fixed' as const,
      recurrenceMonths: 3,
      occurrenceAmountOverrides: { '2026-09': 3334 },
    }

    expect(amountForMonth(entry, '2026-07')).toBe(3333)
    expect(amountForMonth(entry, '2026-08')).toBe(3333)
    expect(amountForMonth(entry, '2026-09')).toBe(3334)
  })

  it('should return zero when fixed entry is inactive in the month', () => {
    const entry = {
      amountCents: 3333,
      occurredOn: '2026-07-01',
      recurrenceType: 'fixed' as const,
      recurrenceMonths: 3,
    }

    expect(amountForMonth(entry, '2026-06')).toBe(0)
    expect(amountForMonth(entry, '2026-10')).toBe(0)
  })

  it('should prefer occurrence overrides over the base parcel', () => {
    const entry = {
      amountCents: 3333,
      occurredOn: '2026-07-01',
      recurrenceType: 'fixed' as const,
      recurrenceMonths: 3,
      occurrenceAmountOverrides: { '2026-08': 3400 },
    }

    expect(amountForMonth(entry, '2026-08')).toBe(3400)
  })
})
