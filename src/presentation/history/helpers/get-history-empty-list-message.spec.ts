import { getHistoryEmptyListMessage } from '@/src/presentation/history/helpers/get-history-empty-list-message'

describe('getHistoryEmptyListMessage', () => {
  it('should return the plain empty month copy without filters', () => {
    expect(
      getHistoryEmptyListMessage({
        kind: 'all',
        searchQuery: '',
        categoryId: null,
        tagId: null,
        paymentMethodId: null,
      }),
    ).toBe('Nenhum lançamento neste mês.')
  })

  it('should return the filtered empty copy when any filter is active', () => {
    expect(
      getHistoryEmptyListMessage({
        kind: 'expense',
        searchQuery: '',
        categoryId: null,
        tagId: null,
        paymentMethodId: null,
      }),
    ).toBe('Nenhum lançamento com esses filtros.')
  })
})
