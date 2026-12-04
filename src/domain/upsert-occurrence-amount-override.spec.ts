import { upsertOccurrenceAmountOverride } from '@/src/domain/upsert-occurrence-amount-override'

describe('upsertOccurrenceAmountOverride', () => {
  const base = {
    baseAmountCents: 3333,
    occurredOn: '2026-07-01',
    recurrenceMonths: 3,
  }

  it('should add an override when amount differs from the base parcel', () => {
    expect(
      upsertOccurrenceAmountOverride({
        ...base,
        overrides: null,
        yearMonth: '2026-08',
        amountCents: 3400,
      }),
    ).toEqual({ '2026-08': 3400 })
  })

  it('should remove an override when amount matches the base parcel', () => {
    expect(
      upsertOccurrenceAmountOverride({
        ...base,
        overrides: { '2026-08': 3400 },
        yearMonth: '2026-08',
        amountCents: 3333,
      }),
    ).toBeNull()
  })

  it('should keep other overrides when updating one month', () => {
    expect(
      upsertOccurrenceAmountOverride({
        ...base,
        overrides: { '2026-07': 3300, '2026-08': 3400 },
        yearMonth: '2026-08',
        amountCents: 3333,
      }),
    ).toEqual({ '2026-07': 3300 })
  })
})
