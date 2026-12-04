import { serializeOccurrenceAmountOverrides } from '@/src/shared/utils/serialize-occurrence-amount-overrides'

describe('serializeOccurrenceAmountOverrides', () => {
  it('should return null for empty overrides', () => {
    expect(serializeOccurrenceAmountOverrides(null)).toBeNull()
    expect(serializeOccurrenceAmountOverrides({})).toBeNull()
  })

  it('should serialize overrides as JSON', () => {
    expect(
      serializeOccurrenceAmountOverrides({ '2026-08': 3400 }),
    ).toBe('{"2026-08":3400}')
  })
})
