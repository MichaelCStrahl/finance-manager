import { buildInstallmentSchedule } from '@/src/domain/build-installment-schedule'

describe('buildInstallmentSchedule', () => {
  it('should use the base parcel for every month without overrides', () => {
    expect(
      buildInstallmentSchedule({
        amountCents: 3333,
        months: 3,
        occurredOn: '2026-07-15',
      }),
    ).toEqual([
      { index: 0, yearMonth: '2026-07', amountCents: 3333 },
      { index: 1, yearMonth: '2026-08', amountCents: 3333 },
      { index: 2, yearMonth: '2026-09', amountCents: 3333 },
    ])
  })

  it('should apply overrides over the base parcel', () => {
    expect(
      buildInstallmentSchedule({
        amountCents: 3333,
        months: 3,
        occurredOn: '2026-07-01',
        overrides: { '2026-09': 3334, '2026-08': 3400 },
      }),
    ).toEqual([
      { index: 0, yearMonth: '2026-07', amountCents: 3333 },
      { index: 1, yearMonth: '2026-08', amountCents: 3400 },
      { index: 2, yearMonth: '2026-09', amountCents: 3334 },
    ])
  })
})
