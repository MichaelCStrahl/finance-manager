import { useEffect, useState } from 'react'

import type { HomeEntryKind } from '@/src/presentation/home/home.types'
import { transactionKindSchema } from '@/src/presentation/new-transaction/new-transaction.schema'

type UseNewTransactionViewModelParams = {
  isOpen: boolean
}

/**
 * New transaction form ViewModel — first slice: kind only.
 * Field state, Zod parse on submit and persistence come next.
 */
export const useNewTransactionViewModel = ({
  isOpen,
}: UseNewTransactionViewModelParams) => {
  const [kind, setKind] = useState<HomeEntryKind>('income')

  useEffect(() => {
    if (isOpen) {
      setKind('income')
    }
  }, [isOpen])

  const onChangeKind = (nextKind: HomeEntryKind) => {
    const parsed = transactionKindSchema.safeParse(nextKind)

    if (parsed.success) {
      setKind(parsed.data)
    }
  }

  return {
    kind,
    onChangeKind,
  }
}
