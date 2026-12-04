import { FC } from 'react'

import {
  AppSelectField,
  type AppSelectOption,
} from '@/src/shared/components/app-select-field/app-select-field'

type ExpenseFieldsViewProps = {
  categoryId: string | null
  categoryError?: string
  categoryOptions: AppSelectOption[]
  paymentMethodId: string | null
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
  onDeleteTag,
}) => {
  return (
    <>
      <AppSelectField
        label="Categoria"
        title="Categoria"
        options={categoryOptions}
        value={categoryId}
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
        value={paymentMethodId}
        error={paymentMethodError}
        onChange={onChangePaymentMethodId}
      />

      <AppSelectField
        label="Etiquetas"
        title="Etiquetas"
        placeholder="Opcional"
        appearance="tag"
        options={tagOptions}
        value={tagIds}
        multiple
        onChange={onChangeTagIds}
        createLabel="Criar etiqueta"
        onCreateOption={onCreateTag}
        onDeleteOption={onDeleteTag}
      />
    </>
  )
}
