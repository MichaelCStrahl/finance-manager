import { blankToNull } from '@/src/shared/utils/blank-to-null'

describe('blankToNull', () => {
  it('should return null for an empty string', () => {
    expect(blankToNull('')).toBeNull()
  })

  it('should return null for a whitespace-only string', () => {
    expect(blankToNull('   ')).toBeNull()
  })

  it('should return the trimmed value when there is content', () => {
    expect(blankToNull('  Pagamento extra  ')).toBe('Pagamento extra')
  })
})
