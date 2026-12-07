import type { HomeEntry } from '@/src/presentation/home/home.types'

const TRANSACTION_SHEET_TITLE = {
  edit: 'Editar transação',
  create: 'Nova transação',
} as const

/** Title shown on the home transaction bottom sheet. */
export function getTransactionSheetTitle(editingEntry: HomeEntry | null): string {
  if (editingEntry != null) {
    return TRANSACTION_SHEET_TITLE.edit
  }

  return TRANSACTION_SHEET_TITLE.create
}
