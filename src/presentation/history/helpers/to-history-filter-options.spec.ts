import { toHistoryFilterOptions } from '@/src/presentation/history/helpers/to-history-filter-options'

describe('toHistoryFilterOptions', () => {
  it('should prepend the all option to each lookup list', () => {
    const options = toHistoryFilterOptions({
      categories: [{ id: 'c1', name: 'Pessoal' }],
      paymentMethods: [{ id: 'p1', name: 'Pix' }],
      tags: [{ id: 't1', name: 'Moradia' }],
    })

    expect(options.categoryOptions.map((item) => item.value)).toEqual([
      '',
      'c1',
    ])
    expect(options.categoryOptions[0]?.label).toBe('Todas')
    expect(options.paymentMethodOptions.map((item) => item.value)).toEqual([
      '',
      'p1',
    ])
    expect(options.tagOptions.map((item) => item.value)).toEqual(['', 't1'])
  })
})
