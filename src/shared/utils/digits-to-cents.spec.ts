import { digitsToCents } from '@/src/shared/utils/digits-to-cents'

describe('digitsToCents', () => {
  it('should parse digit string as cents', () => {
    expect(digitsToCents('150050')).toBe(150050)
  })

  it('should strip non-digits', () => {
    expect(digitsToCents('R$ 1.500,50')).toBe(150050)
  })

  it('should return 0 for empty input', () => {
    expect(digitsToCents('')).toBe(0)
    expect(digitsToCents('abc')).toBe(0)
  })
})
