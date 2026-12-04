import { toExpenseSubmitErrorMessage } from '@/src/presentation/transaction/expense/helpers/to-expense-submit-error-message'

describe('toExpenseSubmitErrorMessage', () => {
  it('should translate known domain errors to Portuguese', () => {
    expect(toExpenseSubmitErrorMessage(new Error('Category not found.'))).toBe(
      'A categoria selecionada não foi encontrada.',
    )
    expect(
      toExpenseSubmitErrorMessage(new Error('Payment method not found.')),
    ).toBe('A forma de pagamento selecionada não foi encontrada.')
    expect(
      toExpenseSubmitErrorMessage(
        new Error('One or more tags were not found.'),
      ),
    ).toBe('Uma ou mais etiquetas selecionadas não foram encontradas.')
    expect(toExpenseSubmitErrorMessage(new Error('Expense not found.'))).toBe(
      'Esta despesa não foi encontrada.',
    )
  })

  it('should return generic fallback for unknown errors', () => {
    expect(toExpenseSubmitErrorMessage(new Error('SQLITE_BUSY'))).toBe(
      'Não foi possível salvar a despesa.',
    )
    expect(toExpenseSubmitErrorMessage('unexpected')).toBe(
      'Não foi possível salvar a despesa.',
    )
  })
})
