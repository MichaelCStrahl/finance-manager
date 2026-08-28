import { FC } from 'react'

import {
  AppSelectField,
  type AppSelectOption,
} from '@/src/shared/components/app-select-field/app-select-field'
import { emptyIdToNull } from '@/src/shared/utils/empty-id-to-null'

type ExpenseFieldsViewProps = {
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
  onCreateCategory: (name: string) => Promise<string>
  onCreateTag: (name: string) => Promise<string>
  onDeleteCategory: (id: string) => Promise<void>
  onDeletePaymentMethod: (id: string) => Promise<void>
  onDeleteTag: (id: string) => Promise<void>
}

export const ExpenseFieldsView: FC<ExpenseFieldsViewProps> = ({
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
  onCreateCategory,
  onCreateTag,
  onDeleteCategory,
  onDeletePaymentMethod,
  onDeleteTag,
}) => {
  return (
    <>
      <AppSelectField
        label="Categoria"
        title="Categoria"
        options={categoryOptions}
        value={emptyIdToNull(categoryId)}
        error={categoryError}
        onChange={onChangeCategoryId}
        createLabel="Criar categoria"
        onCreateOption={onCreateCategory}
        onDeleteOption={onDeleteCategory}
      />

      <AppSelectField
        label="Forma de pagamento"
        title="Forma de pagamento"
        options={paymentMethodOptions}
        value={emptyIdToNull(paymentMethodId)}
        error={paymentMethodError}
        onChange={onChangePaymentMethodId}
        onDeleteOption={onDeletePaymentMethod}
      />

      <AppSelectField
        label="Tags"
        title="Tags"
        placeholder="Opcional"
        options={tagOptions}
        value={tagIds}
        multiple
        onChange={onChangeTagIds}
        createLabel="Criar tag"
        onCreateOption={onCreateTag}
        onDeleteOption={onDeleteTag}
      />
    </>
  )
}
