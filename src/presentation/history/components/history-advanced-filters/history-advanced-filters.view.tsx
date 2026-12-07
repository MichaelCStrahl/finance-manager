import { FC } from 'react'
import { View } from 'react-native'

import {
  AppSelectField,
  type AppSelectOption,
} from '@/src/shared/components/app-select-field/app-select-field'
import { AppButton } from '@/src/shared/components/app-button/app-button'
import { HISTORY_FILTER_ALL_VALUE } from '@/src/presentation/history/helpers/to-history-filter-options'
import { historyAdvancedFiltersStyles } from '@/src/presentation/history/components/history-advanced-filters/history-advanced-filters.styles'

type HistoryAdvancedFiltersViewProps = {
  categoryId: string | null
  tagId: string | null
  paymentMethodId: string | null
  categoryOptions: AppSelectOption[]
  tagOptions: AppSelectOption[]
  paymentMethodOptions: AppSelectOption[]
  onChangeCategoryId: (value: string) => void
  onChangeTagId: (value: string) => void
  onChangePaymentMethodId: (value: string) => void
  onClearAdvancedFilters: () => void
  onApplyAdvancedFilters: () => void
}

export const HistoryAdvancedFiltersView: FC<
  HistoryAdvancedFiltersViewProps
> = (props) => {
  return (
    <View style={historyAdvancedFiltersStyles.root}>
      <AppSelectField
        label="Categoria"
        placeholder="Todas"
        options={props.categoryOptions}
        value={props.categoryId ?? HISTORY_FILTER_ALL_VALUE}
        onChange={props.onChangeCategoryId}
      />
      <AppSelectField
        label="Tag"
        placeholder="Todas"
        options={props.tagOptions}
        value={props.tagId ?? HISTORY_FILTER_ALL_VALUE}
        onChange={props.onChangeTagId}
      />
      <AppSelectField
        label="Forma de pagamento"
        placeholder="Todas"
        options={props.paymentMethodOptions}
        value={props.paymentMethodId ?? HISTORY_FILTER_ALL_VALUE}
        onChange={props.onChangePaymentMethodId}
      />

      <View style={historyAdvancedFiltersStyles.actions}>
        <AppButton
          title="Aplicar filtros"
          fullWidth
          onPress={props.onApplyAdvancedFilters}
        />
        <AppButton
          title="Limpar"
          variant="secondary"
          fullWidth
          onPress={props.onClearAdvancedFilters}
        />
      </View>
    </View>
  )
}
