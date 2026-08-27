import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'

import { useDependencies } from '@/src/infra/dependencies'

import { displayDateToIso } from '@/src/shared/utils/display-date-to-iso'
import { formatDisplayDate } from '@/src/shared/utils/format-display-date'


import {
  toCreateIncomeRequest,
  toNewTransactionDefaultValues,
} from '@/src/presentation/new-transaction/new-transaction.mapper'
import {
  COMMENT_MAX_LENGTH,
  newTransactionFormSchema,
  type NewTransactionFormValues,
} from '@/src/presentation/new-transaction/new-transaction.schema'
import type { HomeEntryKind } from '@/src/presentation/home/home.types'

type NewTransactionViewModelParams = {
  isOpen: boolean
  onCreated: () => void
}

export type NewTransactionViewModel = {
  kind: HomeEntryKind
  name: string
  nameError?: string
  amountCents: number
  amountError?: string
  occurredOnDraft: string
  occurredOnError?: string
  recurrenceType: RecurrenceType
  recurrenceTypeError?: string
  recurrenceMonths: number | null
  recurrenceMonthsError?: string
  comment: string
  commentError?: string
  commentMaxLength: number
  isSubmitting: boolean
  submitError?: string
  onChangeKind: (kind: HomeEntryKind) => void
  onChangeName: (name: string) => void
  onBlurName: () => void
  onChangeAmountCents: (cents: number) => void
  onBlurAmount: () => void
  onChangeOccurredOnDraft: (value: string) => void
  onBlurOccurredOn: () => void
  onChangeRecurrenceType: (value: RecurrenceType) => void
  onChangeRecurrenceMonths: (value: string) => void
  onBlurRecurrenceMonths: () => void
  onChangeComment: (value: string) => void
  onBlurComment: () => void
  onSubmit: () => void
}

/**
 * New transaction form ViewModel — income persist slice.
 * Expense fields (category, payment method, tags) come next.
 */
export const useNewTransactionViewModel = ({
  isOpen,
  onCreated,
}: NewTransactionViewModelParams): NewTransactionViewModel => {
  const { useCases } = useDependencies()
  const defaultValues = toNewTransactionDefaultValues()
  const [dateDraft, setDateDraft] = useState(() =>
    formatDisplayDate(defaultValues.occurredOn),
  )
  const [submitError, setSubmitError] = useState<string | undefined>()

  const {
    watch,
    reset,
    trigger,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NewTransactionFormValues>({
    resolver: zodResolver(newTransactionFormSchema),
    defaultValues,
    mode: 'onBlur',
    reValidateMode: 'onChange',
  })

  const kind = watch('kind')
  const name = watch('name')
  const amountCents = watch('amountCents')
  const recurrenceType = watch('recurrenceType')
  const recurrenceMonths = watch('recurrenceMonths')
  const comment = watch('comment')

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const nextDefaults = toNewTransactionDefaultValues()
    reset(nextDefaults)
    setDateDraft(formatDisplayDate(nextDefaults.occurredOn))
    setSubmitError(undefined)
  }, [isOpen, reset])

  const onChangeKind = (nextKind: HomeEntryKind) => {
    setValue('kind', nextKind, { shouldValidate: true })
  }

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
    }
  }

  const onChangeRecurrenceMonths = (nextValue: string) => {
    const digits = nextValue.replace(/\D/g, '')
    const months = digits.length > 0 ? Number.parseInt(digits, 10) : null

    setValue('recurrenceMonths', months, {
      shouldDirty: true,
      shouldValidate: !!errors.recurrenceMonths,
    })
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

  const persistIncome = async (values: NewTransactionFormValues) => {
    setSubmitError(undefined)

    try {
      await useCases.createIncome.execute(toCreateIncomeRequest(values))

      onCreated()
    } catch {
      setSubmitError('Não foi possível salvar a transação.')
    }
  }

  const onSubmit = () => {
    onBlurOccurredOn()

    void handleSubmit(async (values) => {
      if (values.kind !== 'income') {
        return
      }

      await persistIncome(values)
    })()
  }

  return {
    kind,
    name,
    nameError: errors.name?.message,
    amountCents,
    amountError: errors.amountCents?.message,
    occurredOnDraft: dateDraft,
    occurredOnError: errors.occurredOn?.message,
    recurrenceType,
    recurrenceTypeError: errors.recurrenceType?.message,
    recurrenceMonths,
    recurrenceMonthsError: errors.recurrenceMonths?.message,
    comment,
    commentError: errors.comment?.message,
    commentMaxLength: COMMENT_MAX_LENGTH,
    isSubmitting,
    submitError,
    onChangeKind,
    onChangeName,
    onBlurName,
    onChangeAmountCents,
    onBlurAmount,
    onChangeOccurredOnDraft,
    onBlurOccurredOn,
    onChangeRecurrenceType,
    onChangeRecurrenceMonths,
    onBlurRecurrenceMonths,
    onChangeComment,
    onBlurComment,
    onSubmit,
  }
}
