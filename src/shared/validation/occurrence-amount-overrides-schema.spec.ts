import { occurrenceAmountOverridesSchema } from '@/src/shared/validation/occurrence-amount-overrides-schema'

describe('occurrenceAmountOverridesSchema', () => {
  it('should accept null', () => {
    expect(occurrenceAmountOverridesSchema.parse(null)).toBeNull()
  })

  it('should accept a year-month map of positive cents', () => {
    expect(
      occurrenceAmountOverridesSchema.parse({
        '2026-08': 3400,
        '2026-09': 3334,
      }),
    ).toEqual({
      '2026-08': 3400,
      '2026-09': 3334,
    })
  })

  it('should reject zero or negative amounts', () => {
    expect(
      occurrenceAmountOverridesSchema.safeParse({ '2026-08': 0 }).success,
    ).toBe(false)
    expect(
      occurrenceAmountOverridesSchema.safeParse({ '2026-08': -1 }).success,
    ).toBe(false)
  })

  it('should reject non-integer amounts', () => {
    expect(
      occurrenceAmountOverridesSchema.safeParse({ '2026-08': 10.5 }).success,
    ).toBe(false)
  })
})
