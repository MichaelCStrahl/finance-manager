import { escapeCsvCell } from '@/src/shared/utils/escape-csv-cell'

describe('escapeCsvCell', () => {
  it('returns plain text unchanged', () => {
    expect(escapeCsvCell('Aluguel')).toBe('Aluguel')
  })

  it('quotes values with commas', () => {
    expect(escapeCsvCell('a,b')).toBe('"a,b"')
  })

  it('escapes double quotes', () => {
    expect(escapeCsvCell('say "hi"')).toBe('"say ""hi"""')
  })

  it('prefixes formula-like values', () => {
    expect(escapeCsvCell('=1+1')).toBe("'=1+1")
  })
})
