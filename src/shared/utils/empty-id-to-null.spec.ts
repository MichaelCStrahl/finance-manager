import { emptyIdToNull } from '@/src/shared/utils/empty-id-to-null'

describe('emptyIdToNull', () => {
  it('should return null for an empty string', () => {
    expect(emptyIdToNull('')).toBeNull()
  })

  it('should return the same id when it is not empty', () => {
    expect(emptyIdToNull('category-1')).toBe('category-1')
  })
})
