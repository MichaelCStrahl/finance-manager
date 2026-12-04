const LOOKUP_ACTION_ERROR_MESSAGE: Record<string, string> = {
  'Category name already exists.': 'Já existe uma categoria com esse nome.',
  'Tag name already exists.': 'Já existe uma etiqueta com esse nome.',
  'Category name is required.': 'Informe o nome da categoria.',
  'Tag name is required.': 'Informe o nome da etiqueta.',
  'Category is in use and cannot be deleted.': 'Categoria em uso.',
  'Tag is in use and cannot be deleted.': 'Etiqueta em uso.',
  'Payment method is in use and cannot be deleted.':
    'Forma de pagamento em uso.',
  'Category not found.': 'Categoria não encontrada.',
  'Tag not found.': 'Etiqueta não encontrada.',
  'Payment method not found.': 'Forma de pagamento não encontrada.',
}

/** Maps lookup use-case errors to pt-BR UI messages. */
export function toLookupActionErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (!(error instanceof Error)) {
    return fallback
  }

  const message = LOOKUP_ACTION_ERROR_MESSAGE[error.message]

  if (message == null) {
    return fallback
  }

  return message
}
