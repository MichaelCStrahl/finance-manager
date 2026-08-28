import type { HomeEntry } from '@/src/presentation/home/home.types'

/** Title shown on the home transaction bottom sheet. */
export function getTransactionSheetTitle(editingEntry: HomeEntry | null): string {
  if (editingEntry != null) {
    return 'Editar transação'
  }

  return 'Nova transação'
}
