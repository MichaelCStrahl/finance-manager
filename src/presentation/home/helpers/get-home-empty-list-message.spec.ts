import { getHomeEmptyListMessage } from '@/src/presentation/home/helpers/get-home-empty-list-message'

describe('getHomeEmptyListMessage', () => {
  it('should describe an empty unfiltered list month', () => {
    expect(
      getHomeEmptyListMessage({
        viewMode: 'list',
        kindFilter: 'all',
        isCategoryDrillDown: false,
      }),
    ).toEqual({
      title: 'Nenhum lançamento',
      description: 'Registre a primeira transação deste mês.',
    })
  })

  it('should describe an empty income filter', () => {
    expect(
      getHomeEmptyListMessage({
        viewMode: 'list',
        kindFilter: 'income',
        isCategoryDrillDown: false,
      }),
    ).toEqual({
      title: 'Sem receitas',
      description: 'Nenhuma receita neste mês.',
    })
  })

  it('should describe an empty expense filter', () => {
    expect(
      getHomeEmptyListMessage({
        viewMode: 'list',
        kindFilter: 'expense',
        isCategoryDrillDown: false,
      }),
    ).toEqual({
      title: 'Sem despesas',
      description: 'Nenhuma despesa neste mês.',
    })
  })

  it('should describe an empty category breakdown', () => {
    expect(
      getHomeEmptyListMessage({
        viewMode: 'category',
        kindFilter: 'all',
        isCategoryDrillDown: false,
      }),
    ).toEqual({
      title: 'Sem despesas',
      description: 'Nenhuma despesa neste mês para agrupar.',
    })
  })

  it('should describe an empty category drill-down', () => {
    expect(
      getHomeEmptyListMessage({
        viewMode: 'category',
        kindFilter: 'all',
        isCategoryDrillDown: true,
      }),
    ).toEqual({
      title: 'Categoria vazia',
      description: 'Nenhuma despesa nesta categoria.',
    })
  })
})
