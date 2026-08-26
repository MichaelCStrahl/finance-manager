import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import type { HomeEntryKind } from '@/src/presentation/home/home.types'
import {
  newTransactionFormSchema,
  type NewTransactionFormValues,
} from '@/src/presentation/new-transaction/new-transaction.schema'
import { currentIsoDate } from '@/src/shared/utils/current-iso-date'
import { displayDateToIso } from '@/src/shared/utils/display-date-to-iso'
import { formatDisplayDate } from '@/src/shared/utils/format-display-date'

type UseNewTransactionViewModelParams = {
  isOpen: boolean
}

function createDefaultValues(): NewTransactionFormValues {
  return {
    kind: 'income',
    name: '',
    amountCents: 0,
    occurredOn: currentIsoDate(),
    recurrenceType: 'once',
    recurrenceMonths: null,
  }
}

/**
 * New transaction form ViewModel — date and recurrence slice.
 * Comment and persistence come next.
 */
export const useNewTransactionViewModel = ({
  isOpen,
}: UseNewTransactionViewModelParams) => {
  const defaultValues = createDefaultValues()
  const [dateDraft, setDateDraft] = useState(() =>
    formatDisplayDate(defaultValues.occurredOn),
  )
  const [isRecurrenceSelectOpen, setIsRecurrenceSelectOpen] = useState(false)

  const {
    watch,
    reset,
    trigger,
    setValue,
    formState: { errors },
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

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const nextDefaults = createDefaultValues()
    reset(nextDefaults)
    setDateDraft(formatDisplayDate(nextDefaults.occurredOn))
    setIsRecurrenceSelectOpen(false)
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

    setIsRecurrenceSelectOpen(false)
  }

  const onOpenRecurrenceSelect = () => {
    setIsRecurrenceSelectOpen(true)
  }

  const onCloseRecurrenceSelect = () => {
    setIsRecurrenceSelectOpen(false)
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
    isRecurrenceSelectOpen,
    onChangeKind,
    onChangeName,
    onBlurName,
    onChangeAmountCents,
    onBlurAmount,
    onChangeOccurredOnDraft,
    onBlurOccurredOn,
    onChangeRecurrenceType,
    onOpenRecurrenceSelect,
    onCloseRecurrenceSelect,
    onChangeRecurrenceMonths,
    onBlurRecurrenceMonths,
  }
}
