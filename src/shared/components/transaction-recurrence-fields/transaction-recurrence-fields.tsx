import { FC } from 'react'
import { Pressable, ScrollView, Text, View } from 'react-native'
import { ChevronDown } from 'lucide-react-native'

import {
  AppSelectField,
  type AppSelectOption,
} from '@/src/shared/components/app-select-field/app-select-field'
import { AppInput } from '@/src/shared/components/app-input/app-input'
import { AppMoneyInput } from '@/src/shared/components/app-money-input/app-money-input'
import type { FixedInstallmentFieldsViewModel } from '@/src/shared/hooks/use-fixed-installment-fields/use-fixed-installment-fields.types'
import { transactionRecurrenceFieldsStyles } from '@/src/shared/components/transaction-recurrence-fields/transaction-recurrence-fields.styles'
import { colors } from '@/src/shared/theme/colors'

export type TransactionRecurrenceFieldsProps = {
  recurrenceType: RecurrenceType
  recurrenceTypeError?: string
  recurrenceMonths: number | null
  recurrenceMonthsError?: string
  amountError?: string
  recurrenceOptions: AppSelectOption<RecurrenceType>[]
  fixedInstallment: FixedInstallmentFieldsViewModel
  onChangeRecurrenceType: (value: RecurrenceType) => void
  onChangeRecurrenceMonths: (value: string) => void
  onBlurRecurrenceMonths: () => void
  onBlurAmount: () => void
}

export const TransactionRecurrenceFields: FC<
  TransactionRecurrenceFieldsProps
> = ({
  recurrenceType,
  recurrenceTypeError,
  recurrenceMonths,
  recurrenceMonthsError,
  amountError,
  recurrenceOptions,
  fixedInstallment,
  onChangeRecurrenceType,
  onChangeRecurrenceMonths,
  onBlurRecurrenceMonths,
  onBlurAmount,
}) => {
  const recurrenceMonthsDraft =
    recurrenceMonths != null ? String(recurrenceMonths) : ''
  const installmentCount = fixedInstallment.installmentSchedule.length
  const showInstallmentScrollHint = installmentCount > 2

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
        <>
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

          {fixedInstallment.parcelAmountLabel != null &&
            fixedInstallment.parcelAmountCents != null && (
              <AppMoneyInput
                label={fixedInstallment.parcelAmountLabel}
                valueCents={fixedInstallment.parcelAmountCents}
                error={amountError}
                onChangeCents={fixedInstallment.onChangeParcelAmountCents}
                onBlur={onBlurAmount}
              />
            )}

          {fixedInstallment.monthAmountLabel != null &&
            fixedInstallment.monthAmountCents != null && (
              <AppMoneyInput
                label={fixedInstallment.monthAmountLabel}
                valueCents={fixedInstallment.monthAmountCents}
                onChangeCents={fixedInstallment.onChangeMonthAmountCents}
              />
            )}

          {fixedInstallment.installmentPreview != null && (
            <Text style={transactionRecurrenceFieldsStyles.preview}>
              {fixedInstallment.installmentPreview}
            </Text>
          )}

          {fixedInstallment.showCustomizeInstallments && (
            <Pressable
              accessibilityRole="button"
              onPress={fixedInstallment.onToggleCustomizeInstallments}
              style={transactionRecurrenceFieldsStyles.customizeToggle}
            >
              <Text
                style={transactionRecurrenceFieldsStyles.customizeToggleText}
              >
                {fixedInstallment.customizeToggleLabel}
              </Text>
            </Pressable>
          )}

          {fixedInstallment.isCustomizingInstallments && (
            <View style={transactionRecurrenceFieldsStyles.installmentPanel}>
              <Text style={transactionRecurrenceFieldsStyles.installmentPanelTitle}>
                Parcelas personalizadas
              </Text>

              <ScrollView
                nestedScrollEnabled
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator
                persistentScrollbar
                style={transactionRecurrenceFieldsStyles.installmentScroll}
                contentContainerStyle={
                  transactionRecurrenceFieldsStyles.installmentList
                }
              >
                {fixedInstallment.installmentSchedule.map((item) => (
                  <AppMoneyInput
                    key={item.yearMonth}
                    label={`Parcela ${item.index + 1}/${installmentCount}`}
                    valueCents={item.amountCents}
                    onChangeCents={(cents) => {
                      fixedInstallment.onChangeInstallmentAmount(
                        item.index,
                        cents,
                      )
                    }}
                  />
                ))}
              </ScrollView>

              {showInstallmentScrollHint && (
                <View
                  style={transactionRecurrenceFieldsStyles.installmentScrollHint}
                >
                  <ChevronDown size={14} color={colors.text.muted} />
                  <Text
                    style={
                      transactionRecurrenceFieldsStyles.installmentScrollHintText
                    }
                  >
                    Deslize para ver as demais parcelas
                  </Text>
                </View>
              )}
            </View>
          )}
        </>
      )}
    </>
  )
}
