import { normalizeOccurrenceAmountOverrides } from '@/src/domain/normalize-occurrence-amount-overrides'

describe('normalizeOccurrenceAmountOverrides', () => {
  const overrides = { '2026-08': 3400 }

  it('should keep overrides for fixed recurrence', () => {
    expect(normalizeOccurrenceAmountOverrides('fixed', overrides)).toEqual(
      overrides,
    )
  })

  it('should return null for fixed recurrence when overrides are missing', () => {
    expect(normalizeOccurrenceAmountOverrides('fixed', null)).toBeNull()
    expect(normalizeOccurrenceAmountOverrides('fixed', undefined)).toBeNull()
  })

  it('should clear overrides for once and indefinite recurrence', () => {
    expect(normalizeOccurrenceAmountOverrides('once', overrides)).toBeNull()
    expect(
      normalizeOccurrenceAmountOverrides('indefinite', overrides),
    ).toBeNull()
  })
})
