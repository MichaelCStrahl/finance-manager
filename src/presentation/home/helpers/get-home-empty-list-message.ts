import type { HomeEntryKindFilter } from '@/src/presentation/home/helpers/filter-home-entries-by-kind'
import type { HomeViewMode } from '@/src/presentation/home/home.types'

export type GetHomeEmptyListMessageParams = {
  viewMode: HomeViewMode
  kindFilter: HomeEntryKindFilter
  isCategoryDrillDown: boolean
}

export type HomeEmptyListCopy = {
  title: string
  description: string
}

const LIST_EMPTY_COPY: Record<HomeEntryKindFilter, HomeEmptyListCopy> = {
  all: {
    title: 'Nenhum lançamento',
    description: 'Registre a primeira transação deste mês.',
  },
  income: {
    title: 'Sem receitas',
    description: 'Nenhuma receita neste mês.',
  },
  expense: {
    title: 'Sem despesas',
    description: 'Nenhuma despesa neste mês.',
  },
}

const CATEGORY_EMPTY_COPY = {
  overview: {
    title: 'Sem despesas',
    description: 'Nenhuma despesa neste mês para agrupar.',
  },
  drillDown: {
    title: 'Categoria vazia',
    description: 'Nenhuma despesa nesta categoria.',
  },
} as const satisfies Record<string, HomeEmptyListCopy>

export function getHomeEmptyListMessage(
  params: GetHomeEmptyListMessageParams,
): HomeEmptyListCopy {
  if (params.viewMode === 'category') {
    return params.isCategoryDrillDown
      ? CATEGORY_EMPTY_COPY.drillDown
      : CATEGORY_EMPTY_COPY.overview
  }

  return LIST_EMPTY_COPY[params.kindFilter]
}
