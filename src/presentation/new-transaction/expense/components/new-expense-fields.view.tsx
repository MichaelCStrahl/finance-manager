import { FC } from 'react'

import {
  AppSelectField,
  type AppSelectOption,
} from '@/src/shared/components/app-select-field/app-select-field'

type NewExpenseFieldsViewProps = {
  categoryId: string
  categoryError?: string
  categoryOptions: AppSelectOption[]
  paymentMethodId: string
  paymentMethodError?: string
  paymentMethodOptions: AppSelectOption[]
  tagIds: string[]
  tagOptions: AppSelectOption[]
  onChangeCategoryId: (value: string) => void
  onChangePaymentMethodId: (value: string) => void
  onChangeTagIds: (value: string[]) => void
}

export const NewExpenseFieldsView: FC<NewExpenseFieldsViewProps> = ({
  categoryId,
  categoryError,
  categoryOptions,
  paymentMethodId,
  paymentMethodError,
  paymentMethodOptions,
  tagIds,
  tagOptions,
  onChangeCategoryId,
  onChangePaymentMethodId,
  onChangeTagIds,
}) => {
  const selectedCategoryId = categoryId === '' ? null : categoryId
  const selectedPaymentMethodId =
    paymentMethodId === '' ? null : paymentMethodId

  return (
    <>
      <AppSelectField
        label="Categoria"
        title="Categoria"
        options={categoryOptions}
        value={selectedCategoryId}
        error={categoryError}
        onChange={onChangeCategoryId}
      />

      <AppSelectField
        label="Forma de pagamento"
        title="Forma de pagamento"
        options={paymentMethodOptions}
        value={selectedPaymentMethodId}
        error={paymentMethodError}
        onChange={onChangePaymentMethodId}
      />

      <AppSelectField
        label="Tags"
        title="Tags"
        placeholder="Opcional"
        options={tagOptions}
        value={tagIds}
        multiple
        onChange={onChangeTagIds}
      />
    </>
  )
}
