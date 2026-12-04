import { toOccurrenceAmountOverrides } from '@/src/domain/to-occurrence-amount-overrides'

describe('toOccurrenceAmountOverrides', () => {
  it('should return null when every amount matches the base parcel', () => {
    expect(
      toOccurrenceAmountOverrides({
        amountCents: 3333,
        months: 3,
        occurredOn: '2026-07-01',
        amounts: [3333, 3333, 3333],
      }),
    ).toBeNull()
  })

  it('should keep only divergent months', () => {
    expect(
      toOccurrenceAmountOverrides({
        amountCents: 3333,
        months: 3,
        occurredOn: '2026-07-01',
        amounts: [3333, 3400, 3334],
      }),
    ).toEqual({
      '2026-08': 3400,
      '2026-09': 3334,
    })
  })
})
