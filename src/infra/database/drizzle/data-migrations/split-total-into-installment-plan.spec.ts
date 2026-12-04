import { splitTotalIntoInstallmentPlan } from '@/src/infra/database/drizzle/data-migrations/split-total-into-installment-plan'

describe('splitTotalIntoInstallmentPlan', () => {
  it('should store an equal base parcel when the total divides cleanly', () => {
    expect(
      splitTotalIntoInstallmentPlan({
        totalCents: 9000,
        months: 3,
        occurredOn: '2026-07-01',
      }),
    ).toEqual({
      amountCents: 3000,
      occurrenceAmountOverrides: null,
    })
  })

  it('should put remainder on the last month as an override', () => {
    expect(
      splitTotalIntoInstallmentPlan({
        totalCents: 10000,
        months: 3,
        occurredOn: '2026-07-15',
      }),
    ).toEqual({
      amountCents: 3333,
      occurrenceAmountOverrides: { '2026-09': 3334 },
    })
  })
})
