import { parseHistoryFilterSelectValue } from '@/src/presentation/history/helpers/parse-history-filter-select-value'

describe('parseHistoryFilterSelectValue', () => {
  it('should map the all sentinel to null', () => {
    expect(parseHistoryFilterSelectValue('')).toBeNull()
  })

  it('should keep concrete ids', () => {
    expect(parseHistoryFilterSelectValue('cat-1')).toBe('cat-1')
  })
})
