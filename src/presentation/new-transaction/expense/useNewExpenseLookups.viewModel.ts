import { useEffect, useState } from 'react'

import { useDependencies } from '@/src/infra/dependencies'

import { toSelectOptions } from '@/src/shared/utils/to-select-options'
import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'

export type NewExpenseLookupsViewModel = {
  categoryOptions: AppSelectOption[]
  paymentMethodOptions: AppSelectOption[]
  tagOptions: AppSelectOption[]
  lookupError?: string
}

export const useNewExpenseLookupsViewModel = (
  isActive: boolean,
): NewExpenseLookupsViewModel => {
  const { useCases } = useDependencies()
  const [categoryOptions, setCategoryOptions] = useState<AppSelectOption[]>([])
  const [paymentMethodOptions, setPaymentMethodOptions] = useState<
    AppSelectOption[]
  >([])
  const [tagOptions, setTagOptions] = useState<AppSelectOption[]>([])
  const [lookupError, setLookupError] = useState<string | undefined>()

  useEffect(() => {
    if (!isActive) {
      return
    }

    let cancelled = false

    async function loadLookups() {
      setLookupError(undefined)

      try {
        const [categoriesResult, paymentMethodsResult, tagsResult] =
          await Promise.all([
            useCases.listCategories.execute(),
            useCases.listPaymentMethods.execute(),
            useCases.listTags.execute(),
          ])

        if (cancelled) {
          return
        }

        setCategoryOptions(toSelectOptions(categoriesResult.categories))
        setPaymentMethodOptions(
          toSelectOptions(paymentMethodsResult.paymentMethods),
        )
        setTagOptions(toSelectOptions(tagsResult.tags))
      } catch {
        if (!cancelled) {
          setLookupError('Não foi possível carregar os dados da despesa.')
        }
      }
    }

    void loadLookups()

    return () => {
      cancelled = true
    }
  }, [isActive, useCases])

  return {
    categoryOptions,
    paymentMethodOptions,
    tagOptions,
    lookupError,
  }
}
