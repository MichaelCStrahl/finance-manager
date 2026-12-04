export function toExpenseSubmitErrorMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return 'Não foi possível salvar a despesa.'
  }

  switch (error.message) {
    case 'Category not found.':
      return 'A categoria selecionada não foi encontrada.'
    case 'Payment method not found.':
      return 'A forma de pagamento selecionada não foi encontrada.'
    case 'One or more tags were not found.':
      return 'Uma ou mais etiquetas selecionadas não foram encontradas.'
    case 'Expense not found.':
      return 'Esta despesa não foi encontrada.'
    default:
      return 'Não foi possível salvar a despesa.'
  }
}
