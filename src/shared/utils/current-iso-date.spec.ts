import { currentIsoDate } from '@/src/shared/utils/current-iso-date'

describe('currentIsoDate', () => {
  it('should format the given date as yyyy-MM-dd', () => {
    expect(currentIsoDate(new Date(2026, 7, 26))).toBe('2026-08-26')
  })
})
