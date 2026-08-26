import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import type { HomeEntryKind } from '@/src/presentation/home/home.types'

import {
  newTransactionFormSchema,
  type NewTransactionFormValues,
} from '@/src/presentation/new-transaction/new-transaction.schema'

type UseNewTransactionViewModelParams = {
  isOpen: boolean
}

const defaultValues: NewTransactionFormValues = {
  kind: 'income',
  name: '',
  amountCents: 0,
}

/**
 * New transaction form ViewModel — name and amount slice.
 * Date, recurrence, comment and persistence come next.
 */
export const useNewTransactionViewModel = ({
  isOpen,
}: UseNewTransactionViewModelParams) => {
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

  useEffect(() => {
    if (isOpen) {
      reset(defaultValues)
    }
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

  return {
    kind,
    name,
    nameError: errors.name?.message,
    amountCents,
    amountError: errors.amountCents?.message,
    onChangeKind,
    onChangeName,
    onBlurName,
    onChangeAmountCents,
    onBlurAmount,
  }
}
