import { sumFixedSeriesAmountCents } from '@/src/domain/sum-fixed-series-amount-cents'

describe('sumFixedSeriesAmountCents', () => {
  it('should return null for non-fixed entries', () => {
    expect(
      sumFixedSeriesAmountCents({
        amountCents: 1000,
        occurredOn: '2026-07-01',
        recurrenceType: 'once',
        recurrenceMonths: null,
      }),
    ).toBeNull()
  })

  it('should sum base parcels and overrides', () => {
    expect(
      sumFixedSeriesAmountCents({
        amountCents: 3333,
        occurredOn: '2026-07-01',
        recurrenceType: 'fixed',
        recurrenceMonths: 3,
        occurrenceAmountOverrides: { '2026-09': 3334 },
      }),
    ).toBe(10000)
  })

  it('should allow a sum that diverges from the original purchase total', () => {
    expect(
      sumFixedSeriesAmountCents({
        amountCents: 3333,
        occurredOn: '2026-07-01',
        recurrenceType: 'fixed',
        recurrenceMonths: 3,
        occurrenceAmountOverrides: {
          '2026-08': 3400,
          '2026-09': 3334,
        },
      }),
    ).toBe(10067)
  })
})
