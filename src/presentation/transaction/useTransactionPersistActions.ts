import { useEffect, useState } from 'react'
import { Keyboard } from 'react-native'
import type { FieldValues, UseFormReturn } from 'react-hook-form'

import { confirmDeleteTransaction } from '@/src/presentation/transaction/helpers/confirm-delete-transaction'

type UseTransactionPersistActionsParams<TFieldValues extends FieldValues> = {
  isActive: boolean
  entryKey: string
  form: UseFormReturn<TFieldValues>
  canDelete: boolean
  syncOccurredOn: () => void
  persist: (values: TFieldValues) => Promise<void>
  remove: () => Promise<void>
  logLabel: string
  toPersistErrorMessage: (error: unknown) => string
  unexpectedSubmitErrorMessage: string
  deleteErrorMessage: string
}

export type TransactionPersistActions = {
  submitError: string | undefined
  isSubmitting: boolean
  isDeleting: boolean
  onSubmit: () => void
  onDelete: (() => void) | undefined
}

export const useTransactionPersistActions = <
  TFieldValues extends FieldValues,
>({
  isActive,
  entryKey,
  form,
  canDelete,
  syncOccurredOn,
  persist,
  remove,
  logLabel,
  toPersistErrorMessage,
  unexpectedSubmitErrorMessage,
  deleteErrorMessage,
}: UseTransactionPersistActionsParams<TFieldValues>): TransactionPersistActions => {
  const [submitError, setSubmitError] = useState<string | undefined>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!isActive) {
      return
    }

    setSubmitError(undefined)
    setIsSubmitting(false)
    setIsDeleting(false)
  }, [isActive, entryKey])

  const onSubmit = () => {
    if (isSubmitting || isDeleting) {
      return
    }

    Keyboard.dismiss()
    syncOccurredOn()
    setSubmitError(undefined)
    setIsSubmitting(true)

    void form
      .handleSubmit(
        async (values) => {
          try {
            await persist(values)
          } catch (persistError) {
            setSubmitError(toPersistErrorMessage(persistError))
          }
        },
        () => {
          setSubmitError('Verifique os campos destacados.')
        },
      )()
      .catch((unexpectedError) => {
        if (__DEV__) {
          console.error(`[${logLabel}] submit failed:`, unexpectedError)
        }
        setSubmitError(unexpectedSubmitErrorMessage)
      })
      .finally(() => {
        setIsSubmitting(false)
      })
  }

  const runRemove = async () => {
    setSubmitError(undefined)
    setIsDeleting(true)

    try {
      await remove()
    } catch {
      setSubmitError(deleteErrorMessage)
    } finally {
      setIsDeleting(false)
    }
  }

  const onDelete = () => {
    if (isSubmitting || isDeleting) {
      return
    }

    Keyboard.dismiss()
    confirmDeleteTransaction(() => {
      void runRemove()
    })
  }

  return {
    submitError,
    isSubmitting,
    isDeleting,
    onSubmit,
    onDelete: canDelete ? onDelete : undefined,
  }
}
