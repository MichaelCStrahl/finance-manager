const EXPENSE_SUBMIT_ERROR_MESSAGE: Record<string, string> = {
  'Category not found.': 'A categoria selecionada não foi encontrada.',
  'Payment method not found.':
    'A forma de pagamento selecionada não foi encontrada.',
  'One or more tags were not found.':
    'Uma ou mais etiquetas selecionadas não foram encontradas.',
  'Expense not found.': 'Esta despesa não foi encontrada.',
}

const EXPENSE_SUBMIT_FALLBACK = 'Não foi possível salvar a despesa.'

export function toExpenseSubmitErrorMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return EXPENSE_SUBMIT_FALLBACK
  }

  return EXPENSE_SUBMIT_ERROR_MESSAGE[error.message] ?? EXPENSE_SUBMIT_FALLBACK
}
