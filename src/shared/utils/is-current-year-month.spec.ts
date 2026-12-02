import { isCurrentYearMonth } from '@/src/shared/utils/is-current-year-month'

describe('isCurrentYearMonth', () => {
  it('returns true when the year-month matches the given date', () => {
    expect(isCurrentYearMonth('2026-12', new Date('2026-12-15T12:00:00'))).toBe(
      true,
    )
  })

  it('returns false when the year-month is different', () => {
    expect(isCurrentYearMonth('2026-11', new Date('2026-12-15T12:00:00'))).toBe(
      false,
    )
  })
})
