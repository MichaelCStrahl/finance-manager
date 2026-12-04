import { parseOccurrenceAmountOverrides } from '@/src/shared/utils/parse-occurrence-amount-overrides'

describe('parseOccurrenceAmountOverrides', () => {
  it('should return null for empty values', () => {
    expect(parseOccurrenceAmountOverrides(null)).toBeNull()
    expect(parseOccurrenceAmountOverrides('')).toBeNull()
  })

  it('should parse a valid overrides map', () => {
    expect(
      parseOccurrenceAmountOverrides('{"2026-08":3400,"2026-09":3330}'),
    ).toEqual({
      '2026-08': 3400,
      '2026-09': 3330,
    })
  })

  it('should return null for invalid JSON', () => {
    expect(parseOccurrenceAmountOverrides('{bad')).toBeNull()
  })
})
