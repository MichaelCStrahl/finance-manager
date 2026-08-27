import { remainingCharacterCount } from '@/src/shared/utils/remaining-character-count'

describe('remainingCharacterCount', () => {
  it('should return maxLength when the value is empty', () => {
    expect(remainingCharacterCount('', 500)).toBe(500)
  })

  it('should subtract the current length from maxLength', () => {
    expect(remainingCharacterCount('abc', 10)).toBe(7)
  })

  it('should not go below zero when the value exceeds maxLength', () => {
    expect(remainingCharacterCount('abcdefghij', 4)).toBe(0)
  })
})
