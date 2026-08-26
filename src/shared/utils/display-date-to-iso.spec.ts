import { displayDateToIso } from '@/src/shared/utils/display-date-to-iso'

describe('displayDateToIso', () => {
  it('should parse a formatted pt-BR date', () => {
    expect(displayDateToIso('26/08/2026')).toBe('2026-08-26')
  })

  it('should parse an 8-digit string', () => {
    expect(displayDateToIso('26082026')).toBe('2026-08-26')
  })

  it('should return null for incomplete input', () => {
    expect(displayDateToIso('26/08')).toBeNull()
  })

  it('should return null for an invalid calendar date', () => {
    expect(displayDateToIso('31/02/2026')).toBeNull()
  })
})
