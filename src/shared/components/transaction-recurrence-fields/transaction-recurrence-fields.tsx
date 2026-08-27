import { FC } from 'react'

import {
  AppSelectField,
  type AppSelectOption,
} from '@/src/shared/components/app-select-field/app-select-field'
import { AppInput } from '@/src/shared/components/app-input/app-input'

export type TransactionRecurrenceFieldsProps = {
  recurrenceType: RecurrenceType
  recurrenceTypeError?: string
  recurrenceMonths: number | null
  recurrenceMonthsError?: string
  recurrenceOptions: AppSelectOption<RecurrenceType>[]
  onChangeRecurrenceType: (value: RecurrenceType) => void
  onChangeRecurrenceMonths: (value: string) => void
  onBlurRecurrenceMonths: () => void
}

export const TransactionRecurrenceFields: FC<
  TransactionRecurrenceFieldsProps
> = ({
  recurrenceType,
  recurrenceTypeError,
  recurrenceMonths,
  recurrenceMonthsError,
  recurrenceOptions,
  onChangeRecurrenceType,
  onChangeRecurrenceMonths,
  onBlurRecurrenceMonths,
}) => {
    const recurrenceMonthsDraft =
      recurrenceMonths != null ? String(recurrenceMonths) : ''

    return (
      <>
        <AppSelectField
          label="Recorrência"
          title="Recorrência"
          options={recurrenceOptions}
          value={recurrenceType}
          error={recurrenceTypeError}
          onChange={onChangeRecurrenceType}
        />

        {recurrenceType === 'fixed' && (
          <AppInput
            label="Quantidade de meses"
            placeholder="Ex.: 3"
            value={recurrenceMonthsDraft}
            error={recurrenceMonthsError}
            onChangeText={onChangeRecurrenceMonths}
            onBlur={onBlurRecurrenceMonths}
            keyboardType="number-pad"
            returnKeyType="done"
          />
        )}
      </>
    )
  }
