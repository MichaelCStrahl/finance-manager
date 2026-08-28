import { maskDisplayDate } from '@/src/shared/utils/mask-display-date'

describe('maskDisplayDate', () => {
  it('should return only the day while typing the first digits', () => {
    expect(maskDisplayDate('2')).toBe('2')
    expect(maskDisplayDate('26')).toBe('26')
  })

  it('should insert the day/month separator', () => {
    expect(maskDisplayDate('260')).toBe('26/0')
    expect(maskDisplayDate('2608')).toBe('26/08')
  })

  it('should format a complete date as dd/mm/aaaa', () => {
    expect(maskDisplayDate('26082026')).toBe('26/08/2026')
  })

  it('should strip non-digits and limit to 8 digits', () => {
    expect(maskDisplayDate('26a08b2026c99')).toBe('26/08/2026')
  })
})
