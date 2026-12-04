import { getHomeEmptyListMessage } from '@/src/presentation/home/helpers/get-home-empty-list-message'

describe('getHomeEmptyListMessage', () => {
  it('should describe an empty unfiltered month', () => {
    expect(getHomeEmptyListMessage('all')).toBe(
      'Nenhum lançamento neste mês.',
    )
  })

  it('should describe an empty income filter', () => {
    expect(getHomeEmptyListMessage('income')).toBe(
      'Nenhuma receita neste mês.',
    )
  })

  it('should describe an empty expense filter', () => {
    expect(getHomeEmptyListMessage('expense')).toBe(
      'Nenhuma despesa neste mês.',
    )
  })
})
