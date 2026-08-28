import { toExpenseLookupOptions } from '@/src/presentation/transaction/expense/helpers/to-expense-lookup-options'

describe('toExpenseLookupOptions', () => {
  it('should map lookup lists into select options', () => {
    const options = toExpenseLookupOptions({
      categories: [
        { id: 'c1', name: 'Pessoal', isSystem: true },
        { id: 'c2', name: 'Custom', isSystem: false },
      ],
      paymentMethods: [{ id: 'pm1', name: 'PIX', isSystem: true }],
      tags: [{ id: 't1', name: 'Moradia', isSystem: true }],
    })

    expect(options.categoryOptions).toEqual([
      { value: 'c1', label: 'Pessoal', canDelete: false },
      { value: 'c2', label: 'Custom', canDelete: true },
    ])
    expect(options.paymentMethodOptions).toEqual([
      { value: 'pm1', label: 'PIX', canDelete: false },
    ])
    expect(options.tagOptions).toEqual([
      { value: 't1', label: 'Moradia', canDelete: false },
    ])
  })
})
