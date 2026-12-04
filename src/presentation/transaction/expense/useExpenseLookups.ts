import { useEffect, useState } from 'react'
import type { UseFormReturn } from 'react-hook-form'

import { useDependencies } from '@/src/infra/dependencies'

import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'
import type { ExpenseFormValues } from '@/src/presentation/transaction/expense/expense.schema'
import { runLookupAction } from '@/src/presentation/transaction/expense/helpers/run-lookup-action'
import { toExpenseLookupOptions } from '@/src/presentation/transaction/expense/helpers/to-expense-lookup-options'

type UseExpenseLookupsParams = {
  isActive: boolean
  form: UseFormReturn<ExpenseFormValues>
}

export type ExpenseLookupsViewModel = {
  categoryOptions: AppSelectOption[]
  paymentMethodOptions: AppSelectOption[]
  tagOptions: AppSelectOption[]
  lookupError?: string
  onChangeCategoryId: (value: string) => void
  onChangePaymentMethodId: (value: string) => void
  onChangeTagIds: (value: string[]) => void
  onCreateCategory: (name: string) => Promise<string>
  onCreateTag: (name: string) => Promise<string>
  onDeleteCategory: (id: string) => Promise<void>
  onDeleteTag: (id: string) => Promise<void>
}

export const useExpenseLookups = ({
  isActive,
  form,
}: UseExpenseLookupsParams): ExpenseLookupsViewModel => {
  const { useCases } = useDependencies()
  const [categoryOptions, setCategoryOptions] = useState<AppSelectOption[]>([])
  const [paymentMethodOptions, setPaymentMethodOptions] = useState<
    AppSelectOption[]
  >([])
  const [tagOptions, setTagOptions] = useState<AppSelectOption[]>([])
  const [lookupError, setLookupError] = useState<string | undefined>()
  const [lookupsReloadToken, setLookupsReloadToken] = useState(0)

  const reloadLookups = () => {
    setLookupsReloadToken((token) => token + 1)
  }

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

        const options = toExpenseLookupOptions({
          categories: categoriesResult.categories,
          paymentMethods: paymentMethodsResult.paymentMethods,
          tags: tagsResult.tags,
        })

        setCategoryOptions(options.categoryOptions)
        setPaymentMethodOptions(options.paymentMethodOptions)
        setTagOptions(options.tagOptions)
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
  }, [isActive, useCases, lookupsReloadToken])

  const onChangeCategoryId = (nextCategoryId: string) => {
    form.setValue('categoryId', nextCategoryId, { shouldValidate: true })
  }

  const onChangePaymentMethodId = (nextPaymentMethodId: string) => {
    form.setValue('paymentMethodId', nextPaymentMethodId, {
      shouldValidate: true,
    })
  }

  const onChangeTagIds = (nextTagIds: string[]) => {
    form.setValue('tagIds', nextTagIds, { shouldDirty: true })
  }

  const onCreateCategory = async (name: string) => {
    const { category } = await runLookupAction(
      () => useCases.createCategory.execute({ name }),
      'Não foi possível criar a categoria.',
    )
    reloadLookups()
    return category.id
  }

  const onCreateTag = async (name: string) => {
    const { tag } = await runLookupAction(
      () => useCases.createTag.execute({ name }),
      'Não foi possível criar a tag.',
    )
    reloadLookups()
    return tag.id
  }

  const onDeleteCategory = async (id: string) => {
    await runLookupAction(
      () => useCases.deleteCategory.execute({ id }),
      'Não foi possível excluir a categoria.',
    )
    reloadLookups()

    if (form.getValues('categoryId') === id) {
      form.setValue('categoryId', '', { shouldValidate: true })
    }
  }

  const onDeleteTag = async (id: string) => {
    await runLookupAction(
      () => useCases.deleteTag.execute({ id }),
      'Não foi possível excluir a tag.',
    )
    reloadLookups()

    const currentTagIds = form.getValues('tagIds')
    form.setValue(
      'tagIds',
      currentTagIds.filter((tagId) => tagId !== id),
      { shouldDirty: true },
    )
  }

  return {
    categoryOptions,
    paymentMethodOptions,
    tagOptions,
    lookupError,
    onChangeCategoryId,
    onChangePaymentMethodId,
    onChangeTagIds,
    onCreateCategory,
    onCreateTag,
    onDeleteCategory,
    onDeleteTag,
  }
}
