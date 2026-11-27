import { defaultOccurredOnForMonth } from '@/src/shared/utils/default-occurred-on-for-month'

describe('defaultOccurredOnForMonth', () => {
  const referenceNow = new Date(2026, 10, 26) // 2026-11-26

  it('should return today when yearMonth is the current month', () => {
    expect(defaultOccurredOnForMonth('2026-11', referenceNow)).toBe(
      '2026-11-26',
    )
  })

  it('should return the first business day for a future month', () => {
    // 2026-12-01 is Tuesday
    expect(defaultOccurredOnForMonth('2026-12', referenceNow)).toBe(
      '2026-12-01',
    )
  })

  it('should return the first business day for a past month starting on a weekend', () => {
    // 2026-08-01 is Saturday -> 2026-08-03
    expect(defaultOccurredOnForMonth('2026-08', referenceNow)).toBe(
      '2026-08-03',
    )
  })
})
