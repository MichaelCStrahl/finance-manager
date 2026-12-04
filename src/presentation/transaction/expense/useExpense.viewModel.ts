import { Keyboard } from 'react-native'
import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'

import { useDependencies } from '@/src/infra/dependencies'

import { defaultOccurredOnForMonth } from '@/src/shared/utils/default-occurred-on-for-month'
import { emptyIdToNull } from '@/src/shared/utils/empty-id-to-null'

import type {
  ExpenseViewModel,
  ExpenseViewModelParams,
} from '@/src/presentation/transaction/expense/expense.types'
import {
  toCreateExpenseRequest,
  toExpenseDefaultValues,
  toExpenseFormValues,
  toUpdateExpenseRequest,
} from '@/src/presentation/transaction/expense/expense.mapper'
import {
  expenseFormSchema,
  type ExpenseFormValues,
} from '@/src/presentation/transaction/expense/expense.schema'
import { runLookupAction } from '@/src/presentation/transaction/expense/helpers/run-lookup-action'
import { confirmDeleteTransaction } from '@/src/presentation/transaction/helpers/confirm-delete-transaction'
import { toExpenseLookupOptions } from '@/src/presentation/transaction/expense/helpers/to-expense-lookup-options'
import { toExpenseSubmitErrorMessage } from '@/src/presentation/transaction/expense/helpers/to-expense-submit-error-message'

import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'
import { toSharedForm } from '@/src/shared/hooks/use-transaction-form-fields/helpers/to-shared-form'
import { useTransactionFormFields } from '@/src/shared/hooks/use-transaction-form-fields/useTransactionFormFields'
import { useFixedInstallmentFields } from '@/src/shared/hooks/use-fixed-installment-fields/useFixedInstallmentFields'

export type { ExpenseViewModel } from '@/src/presentation/transaction/expense/expense.types'

export const useExpenseViewModel = ({
  isActive,
  yearMonth,
  entry,
  onSaved,
  onDeleted,
}: ExpenseViewModelParams): ExpenseViewModel => {
  const { useCases } = useDependencies()
  const initialOccurredOn = defaultOccurredOnForMonth(yearMonth)
  const [submitError, setSubmitError] = useState<string | undefined>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [categoryOptions, setCategoryOptions] = useState<AppSelectOption[]>([])
  const [paymentMethodOptions, setPaymentMethodOptions] = useState<
    AppSelectOption[]
  >([])
  const [tagOptions, setTagOptions] = useState<AppSelectOption[]>([])
  const [lookupError, setLookupError] = useState<string | undefined>()
  const [lookupsReloadToken, setLookupsReloadToken] = useState(0)

  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: toExpenseDefaultValues(initialOccurredOn),
    mode: 'onBlur',
    reValidateMode: 'onChange',
  })

  const { syncOccurredOn, ...fields } = useTransactionFormFields({
    form: toSharedForm(form),
    isActive,
    defaultOccurredOn: entry?.occurredOn ?? initialOccurredOn,
  })

  const fixedInstallment = useFixedInstallmentFields({
    isActive,
    isEditing: entry != null,
    entryKey: entry?.id ?? 'new',
    yearMonth,
    amountCents: fields.amountCents,
    recurrenceType: fields.recurrenceType,
    recurrenceMonths: fields.recurrenceMonths,
    occurredOn: fields.occurredOn,
    occurrenceAmountOverrides: fields.occurrenceAmountOverrides,
    onChangeAmountCents: fields.onChangeAmountCents,
    onChangeOccurrenceAmountOverrides: fields.onChangeOccurrenceAmountOverrides,
  })

  const categoryId = form.watch('categoryId')
  const paymentMethodId = form.watch('paymentMethodId')
  const tagIds = form.watch('tagIds')

  const reloadLookups = () => {
    setLookupsReloadToken((token) => token + 1)
  }

  useEffect(() => {
    if (!isActive) {
      return
    }

    if (entry) {
      form.reset(toExpenseFormValues(entry))
    } else {
      form.reset(toExpenseDefaultValues(initialOccurredOn))
    }

    setSubmitError(undefined)
    setIsSubmitting(false)
    setIsDeleting(false)
  }, [isActive, entry, initialOccurredOn, form])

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

  const persist = async (values: ExpenseFormValues) => {
    setSubmitError(undefined)

    try {
      if (entry) {
        await useCases.updateExpense.execute(
          toUpdateExpenseRequest(entry.id, values),
        )
      } else {
        await useCases.createExpense.execute(toCreateExpenseRequest(values))
      }

      onSaved()
    } catch (persistError) {
      setSubmitError(toExpenseSubmitErrorMessage(persistError))
    }
  }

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
          await persist(values)
        },
        () => {
          setSubmitError('Verifique os campos destacados.')
        },
      )()
      .catch((unexpectedError) => {
        if (__DEV__) {
          console.error('[useExpenseViewModel] submit failed:', unexpectedError)
        }
        setSubmitError('Não foi possível salvar a despesa.')
      })
      .finally(() => {
        setIsSubmitting(false)
      })
  }

  const remove = async () => {
    if (!entry) {
      return
    }

    setSubmitError(undefined)
    setIsDeleting(true)

    try {
      await useCases.deleteExpense.execute({ id: entry.id })
      onDeleted()
    } catch {
      setSubmitError('Não foi possível excluir a despesa.')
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
      void remove()
    })
  }

  return {
    ...fields,
    categoryId: emptyIdToNull(categoryId),
    categoryError: form.formState.errors.categoryId?.message,
    categoryOptions,
    paymentMethodId: emptyIdToNull(paymentMethodId),
    paymentMethodError: form.formState.errors.paymentMethodId?.message,
    paymentMethodOptions,
    tagIds,
    tagOptions,
    fixedInstallment,
    isSubmitting,
    isDeleting,
    submitTitle: entry ? 'Salvar' : 'Cadastrar',
    submitError: submitError ?? lookupError,
    onChangeCategoryId,
    onChangePaymentMethodId,
    onChangeTagIds,
    onCreateCategory,
    onCreateTag,
    onDeleteCategory,
    onDeleteTag,
    onSubmit,
    onDelete: entry ? onDelete : undefined,
  }
}
