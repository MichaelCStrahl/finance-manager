import { toLookupActionErrorMessage } from '@/src/presentation/transaction/expense/helpers/to-lookup-action-error-message'

/** Runs a lookup use-case action and maps failures to pt-BR UI errors. */
export async function runLookupAction<T>(
  action: () => Promise<T>,
  fallbackMessage: string,
): Promise<T> {
  try {
    return await action()
  } catch (error) {
    throw new Error(toLookupActionErrorMessage(error, fallbackMessage))
  }
}
