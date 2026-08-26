import { centsToDigits } from '@/src/shared/utils/cents-to-digits'

describe('centsToDigits', () => {
  it('should convert cents to digit string', () => {
    expect(centsToDigits(150050)).toBe('150050')
  })

  it('should return empty string for zero or invalid', () => {
    expect(centsToDigits(0)).toBe('')
    expect(centsToDigits(-10)).toBe('')
  })
})
