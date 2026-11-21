import { getFixedInstallment } from '@/src/domain/get-fixed-installment'

describe('getFixedInstallment', () => {
  const fixedEntry = {
    occurredOn: '2026-07-01',
    recurrenceType: 'fixed' as const,
    recurrenceMonths: 3,
  }

  it('should return null for once recurrence', () => {
    expect(
      getFixedInstallment(
        {
          occurredOn: '2026-07-15',
          recurrenceType: 'once',
          recurrenceMonths: null,
        },
        '2026-07',
      ),
    ).toBeNull()
  })

  it('should return null for indefinite recurrence', () => {
    expect(
      getFixedInstallment(
        {
          occurredOn: '2026-07-01',
          recurrenceType: 'indefinite',
          recurrenceMonths: null,
        },
        '2026-07',
      ),
    ).toBeNull()
  })

  it('should return installment numbers for each active month', () => {
    expect(getFixedInstallment(fixedEntry, '2026-07')).toEqual({
      current: 1,
      total: 3,
    })
    expect(getFixedInstallment(fixedEntry, '2026-08')).toEqual({
      current: 2,
      total: 3,
    })
    expect(getFixedInstallment(fixedEntry, '2026-09')).toEqual({
      current: 3,
      total: 3,
    })
  })

  it('should return null outside the fixed window', () => {
    expect(getFixedInstallment(fixedEntry, '2026-06')).toBeNull()
    expect(getFixedInstallment(fixedEntry, '2026-10')).toBeNull()
  })
})
