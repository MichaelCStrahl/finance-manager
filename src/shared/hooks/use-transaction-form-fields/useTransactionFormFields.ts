import { useEffect, useState } from 'react'
import type { UseFormReturn } from 'react-hook-form'

import { displayDateToIso } from '@/src/shared/utils/display-date-to-iso'
import { formatDisplayDate } from '@/src/shared/utils/format-display-date'
import { parseRecurrenceMonths } from '@/src/shared/utils/parse-recurrence-months'

import type {
  TransactionFormFieldsValues,
  TransactionFormFieldsViewModel,
} from '@/src/shared/hooks/use-transaction-form-fields/use-transaction-form-fields.types'
import { getRecurrenceOptions } from '@/src/shared/hooks/use-transaction-form-fields/helpers/get-recurrence-options'

type UseTransactionFormFieldsParams = {
  form: UseFormReturn<TransactionFormFieldsValues>
  isActive: boolean
  defaultOccurredOn: string
}

export type { TransactionFormFieldsViewModel }

export type UseTransactionFormFieldsResult = TransactionFormFieldsViewModel & {
  syncOccurredOn: () => void
}

export const useTransactionFormFields = ({
  form,
  isActive,
  defaultOccurredOn,
}: UseTransactionFormFieldsParams): UseTransactionFormFieldsResult => {
  const {
    watch,
    trigger,
    setValue,
    formState: { errors },
  } = form
  const [dateDraft, setDateDraft] = useState(() =>
    formatDisplayDate(defaultOccurredOn),
  )

  const name = watch('name')
  const amountCents = watch('amountCents')
  const recurrenceType = watch('recurrenceType')
  const recurrenceMonths = watch('recurrenceMonths')
  const occurrenceAmountOverrides = watch('occurrenceAmountOverrides')
  const occurredOn = watch('occurredOn')
  const comment = watch('comment')

  useEffect(() => {
    if (!isActive) {
      return
    }

    setDateDraft(formatDisplayDate(defaultOccurredOn))
  }, [isActive, defaultOccurredOn])

  const onChangeName = (nextName: string) => {
    setValue('name', nextName, {
      shouldDirty: true,
      shouldValidate: !!errors.name,
    })
  }

  const onBlurName = () => {
    void trigger('name')
  }

  const onChangeAmountCents = (nextAmountCents: number) => {
    setValue('amountCents', nextAmountCents, {
      shouldDirty: true,
      shouldValidate: !!errors.amountCents,
    })
  }

  const onBlurAmount = () => {
    void trigger('amountCents')
  }

  const onChangeOccurredOnDraft = (nextDraft: string) => {
    setDateDraft(nextDraft)
    const iso = displayDateToIso(nextDraft)

    if (iso) {
      setValue('occurredOn', iso, {
        shouldDirty: true,
        shouldValidate: !!errors.occurredOn,
      })
    }
  }

  const syncOccurredOn = () => {
    const iso = displayDateToIso(dateDraft)

    if (iso) {
      setValue('occurredOn', iso, { shouldValidate: false })
      setDateDraft(formatDisplayDate(iso))
      return
    }

    setValue('occurredOn', dateDraft, { shouldValidate: false })
  }

  const onBlurOccurredOn = () => {
    const iso = displayDateToIso(dateDraft)

    if (iso) {
      setValue('occurredOn', iso, { shouldValidate: true })
      setDateDraft(formatDisplayDate(iso))
      return
    }

    setValue('occurredOn', dateDraft, { shouldValidate: true })
  }

  const onChangeRecurrenceType = (nextType: RecurrenceType) => {
    setValue('recurrenceType', nextType, { shouldValidate: true })

    if (nextType !== 'fixed') {
      setValue('recurrenceMonths', null, { shouldValidate: true })
      setValue('occurrenceAmountOverrides', null, { shouldDirty: true })
    }
  }

  const onChangeRecurrenceMonths = (nextValue: string) => {
    const months = parseRecurrenceMonths(nextValue)

    setValue('recurrenceMonths', months, {
      shouldDirty: true,
      shouldValidate: !!errors.recurrenceMonths,
    })
    setValue('occurrenceAmountOverrides', null, { shouldDirty: true })
  }

  const onChangeOccurrenceAmountOverrides = (
    overrides: OccurrenceAmountOverrides | null,
  ) => {
    setValue('occurrenceAmountOverrides', overrides, { shouldDirty: true })
  }

  const onBlurRecurrenceMonths = () => {
    void trigger('recurrenceMonths')
  }

  const onChangeComment = (nextComment: string) => {
    setValue('comment', nextComment, {
      shouldDirty: true,
      shouldValidate: !!errors.comment,
    })
  }

  const onBlurComment = () => {
    void trigger('comment')
  }

  return {
    name,
    nameError: errors.name?.message,
    amountCents,
    amountError: errors.amountCents?.message,
    occurredOn,
    occurredOnDraft: dateDraft,
    occurredOnError: errors.occurredOn?.message,
    recurrenceType,
    recurrenceTypeError: errors.recurrenceType?.message,
    recurrenceMonths,
    recurrenceMonthsError: errors.recurrenceMonths?.message,
    occurrenceAmountOverrides,
    recurrenceOptions: getRecurrenceOptions(),
    comment,
    commentError: errors.comment?.message,
    onChangeName,
    onBlurName,
    onChangeAmountCents,
    onBlurAmount,
    onChangeOccurredOnDraft,
    onBlurOccurredOn,
    onChangeRecurrenceType,
    onChangeRecurrenceMonths,
    onBlurRecurrenceMonths,
    onChangeOccurrenceAmountOverrides,
    onChangeComment,
    onBlurComment,
    syncOccurredOn,
  }
}
