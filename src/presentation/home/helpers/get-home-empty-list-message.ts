import type { HomeEntryKindFilter } from '@/src/presentation/home/helpers/filter-home-entries-by-kind'

export function getHomeEmptyListMessage(
  kindFilter: HomeEntryKindFilter,
): string {
  if (kindFilter === 'income') {
    return 'Nenhuma receita neste mês.'
  }

  if (kindFilter === 'expense') {
    return 'Nenhuma despesa neste mês.'
  }

  return 'Nenhum lançamento neste mês.'
}
